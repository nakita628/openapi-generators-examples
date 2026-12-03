import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DraftSchema,
  JsonSuccessBaseSchema,
  CodedErrorSchema,
  SimpleSuccessResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const draftsHandler = new Hono()
  .get(
    '/drafts',
    describeRoute({
      operationId: 'get-drafts',
      tags: ['drafts'],
      summary: 'Get drafts',
      description: 'Fetch all drafts for the current user.\n',
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    JsonSuccessBaseSchema,
                    Type.Object(
                      {
                        result: Type.Optional(Type.Any()),
                        msg: Type.Optional(Type.Any()),
                        ignored_parameters_unsupported: Type.Optional(Type.Any()),
                        count: Type.Optional(
                          Type.Integer({
                            description:
                              'The number of drafts the user currently has. Also the\nnumber of drafts returned under "drafts".\n',
                            examples: [3],
                          }),
                        ),
                        drafts: Type.Optional(
                          Type.Array(DraftSchema, {
                            description:
                              "Returns all of the current user's drafts, in order of last edit time\n(with the most recently edited draft appearing first).\n",
                          }),
                        ),
                      },
                      {
                        additionalProperties: false,
                        examples: [
                          {
                            result: 'success',
                            msg: '',
                            count: 3,
                            drafts: [
                              {
                                id: 1,
                                type: 'stream',
                                to: [3],
                                topic: 'sync drafts',
                                content: "Let's add backend support for syncing drafts.",
                                timestamp: 1595479019,
                              },
                              {
                                id: 2,
                                type: 'private',
                                to: [4],
                                topic: '',
                                content: 'What if we made it possible to sync drafts in Zulip?',
                                timestamp: 1595479019,
                              },
                              {
                                id: 3,
                                type: 'private',
                                to: [4, 10],
                                topic: '',
                                content: 'What if we made it possible to sync drafts in Zulip?',
                                timestamp: 1595479019,
                              },
                            ],
                          },
                        ],
                      },
                    ),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/drafts',
    describeRoute({
      operationId: 'create-drafts',
      tags: ['drafts'],
      summary: 'Create drafts',
      description:
        'Create one or more drafts on the server. These drafts will be automatically\nsynchronized to other clients via `drafts` events.\n',
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    JsonSuccessBaseSchema,
                    Type.Object(
                      {
                        result: Type.Optional(Type.Any()),
                        msg: Type.Optional(Type.Any()),
                        ignored_parameters_unsupported: Type.Optional(Type.Any()),
                        ids: Type.Optional(
                          Type.Array(Type.Integer(), {
                            description:
                              'An array of the IDs for the drafts that were just created in the same\norder as they were submitted.\n',
                          }),
                        ),
                      },
                      {
                        additionalProperties: false,
                        examples: [{ result: 'success', msg: '', ids: [1, 2, 3] }],
                      },
                    ),
                  ]),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    CodedErrorSchema,
                    Type.Any({
                      description:
                        'JSON response for when a draft targeted towards a channel does not specify\nexactly one channel ID:\n',
                      examples: [
                        {
                          code: 'BAD_REQUEST',
                          msg: 'Must specify exactly 1 channel ID for channel messages',
                          result: 'error',
                        },
                      ],
                    }),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          drafts: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  id: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  type: Type.Union(
                    [Type.Literal(''), Type.Literal('stream'), Type.Literal('private')],
                    {
                      description:
                        'The type of the draft. Either unaddressed (empty string), `"stream"`,\nor `"private"` (for one-on-one and group direct messages).\n',
                    },
                  ),
                  to: Type.Array(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    {
                      description:
                        'An array of the tentative target audience IDs. For channel\nmessages, this should contain exactly 1 ID, the ID of the\ntarget channel. For direct messages, this should be an array\nof target user IDs. For unaddressed drafts, this is ignored,\nand clients should send an empty array.\n',
                    },
                  ),
                  topic: Type.String({
                    description:
                      'For channel message drafts, the tentative topic name. For direct\nor unaddressed messages, this will be ignored and should ideally\nbe the empty string. Should not contain null bytes.\n',
                  }),
                  content: Type.String({
                    description: 'The body of the draft. Should not contain null bytes.\n',
                  }),
                  timestamp: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                },
                {
                  additionalProperties: false,
                  description: 'A dictionary for representing a message draft.\n',
                },
              ),
              {
                description: 'A JSON-encoded list of containing new draft objects.\n',
                examples: [
                  [
                    {
                      type: 'stream',
                      to: [1],
                      topic: 'questions',
                      content: 'What are the contribution guidelines for this project?',
                      timestamp: 1595479019,
                    },
                  ],
                ],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/drafts/:draft_id',
    describeRoute({
      operationId: 'delete-draft',
      tags: ['drafts'],
      summary: 'Delete a draft',
      description:
        'Delete a single draft from the server. The deletion will be automatically\nsynchronized to other clients via a `drafts` event.\n',
      responses: {
        '200': SimpleSuccessResponse,
        '404': {
          description: 'Not Found.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    CodedErrorSchema,
                    Type.Any({
                      description:
                        'A typical failed JSON response for when no draft exists with\nthe provided ID:\n',
                      examples: [
                        { code: 'BAD_REQUEST', result: 'error', msg: 'Draft does not exist' },
                      ],
                    }),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          draft_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/drafts/:draft_id',
    describeRoute({
      operationId: 'edit-draft',
      tags: ['drafts'],
      summary: 'Edit a draft',
      description:
        'Edit a draft on the server. The edit will be automatically\nsynchronized to other clients via `drafts` events.\n',
      responses: {
        '200': SimpleSuccessResponse,
        '404': {
          description: 'Not Found.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    CodedErrorSchema,
                    Type.Any({
                      description:
                        'A typical failed JSON response for when no draft exists with\nthe provided ID:\n',
                      examples: [
                        { code: 'BAD_REQUEST', result: 'error', msg: 'Draft does not exist' },
                      ],
                    }),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          draft_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          draft: Type.Intersect([
            Type.Object(
              {
                id: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                type: Type.Union(
                  [Type.Literal(''), Type.Literal('stream'), Type.Literal('private')],
                  {
                    description:
                      'The type of the draft. Either unaddressed (empty string), `"stream"`,\nor `"private"` (for one-on-one and group direct messages).\n',
                  },
                ),
                to: Type.Array(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  {
                    description:
                      'An array of the tentative target audience IDs. For channel\nmessages, this should contain exactly 1 ID, the ID of the\ntarget channel. For direct messages, this should be an array\nof target user IDs. For unaddressed drafts, this is ignored,\nand clients should send an empty array.\n',
                  },
                ),
                topic: Type.String({
                  description:
                    'For channel message drafts, the tentative topic name. For direct\nor unaddressed messages, this will be ignored and should ideally\nbe the empty string. Should not contain null bytes.\n',
                }),
                content: Type.String({
                  description: 'The body of the draft. Should not contain null bytes.\n',
                }),
                timestamp: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              {
                additionalProperties: false,
                description: 'A dictionary for representing a message draft.\n',
              },
            ),
            Type.Any({
              description:
                'A JSON-encoded object containing a replacement draft object for this ID.\n',
              examples: [
                {
                  type: 'stream',
                  to: [1],
                  topic: 'questions',
                  content: 'how tough is a Lamy Safari?',
                  timestamp: 1595479019,
                },
              ],
            }),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
