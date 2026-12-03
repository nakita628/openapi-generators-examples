import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EndpointGetMessagesIDSchema,
  EndpointGetMessagesIDMetadataSchema,
  EndpointGetMessagesIDMetadataCollectionsSchema,
  EndpointPostMessagesIDMetadataSchema,
  EndpointPostMessagesMetadataFiltersSchema,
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

export const messagesHandler = new Hono()
  .post(
    '/messages/metadata/filters',
    describeRoute({
      description:
        'Paginated listing of messages filtered by arbitrary metadata criteria. Messages must match on all key/value pairs passed in. Messages may only match on one value of an array passed in. However, messages are sorted based on how many distinct values they match on (most matches first).',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EndpointPostMessagesMetadataFiltersSchema)),
            },
          },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
      tags: ['messages'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          metadata_0_key: Type.Optional(Type.String()),
          'metadata_0_values[]': Type.Optional(Type.Array(Type.String())),
          metadata_1_key: Type.Optional(Type.String()),
          'metadata_1_values[]': Type.Optional(Type.Array(Type.String())),
          metadata_2_key: Type.Optional(Type.String()),
          'metadata_2_values[]': Type.Optional(Type.Array(Type.String())),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messages/:ID',
    describeRoute({
      description:
        "Fetch an array of messages. You can only retrieve messages authored by you or by users who exist within the current access token's bubble.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EndpointGetMessagesIDSchema)),
            },
          },
          description: 'Valid Response',
        },
      },
      security: [
        { explicit_flow: ['conversations_read'] },
        { implicit_flow: ['conversations_read'] },
      ],
      tags: ['messages'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ID: Type.Array(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { maxItems: 100 },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messages/:ID/metadata',
    describeRoute({
      description:
        "Retrieve all key/value pairs attached to the current message that you have access to, so long as the user who authored the message exists within the current access token's bubble. This includes all public metadata, bubbled metadata that was created by an access token existing within the current bubble, user metadata that was created by you, or private metadata created by you from an access token existing within the current bubble.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EndpointGetMessagesIDMetadataSchema)),
            },
          },
          description: 'Valid Response',
        },
      },
      security: [
        { explicit_flow: ['conversations_read'] },
        { implicit_flow: ['conversations_read'] },
      ],
      tags: ['messages'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ID: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/:ID/metadata',
    describeRoute({
      description:
        "Attach one-to-many key/value pairs of metadata to a message, so long as the user who authored the message exists within the current access token's bubble. A key is unique for each author/bubble combination. Attaching metadata with an existing key that was previously created by you, from within the same bubble, overwrites the key with the new value or set of values. The privacy setting allows you to specify who will have access to the metadata: Public metadata by you or the other user in the message's conversation, using an access token which grants you access to the user who authored the message, if it wasn't you; Bubbled metadata by you or the other user in the message's conversation, using an access token existing within the current bubble; User metadata by you, so long as you are using an access token which grants you access to the user who authored the message, if it wasn't you; Private metadata by you, so long as you are using an access token existing within the current bubble.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EndpointPostMessagesIDMetadataSchema)),
            },
          },
          description: 'Valid Response',
        },
      },
      security: [
        { explicit_flow: ['conversations_read'] },
        { implicit_flow: ['conversations_read'] },
      ],
      tags: ['messages'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ID: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
          metadata_0_key: Type.Optional(Type.String()),
          metadata_0_privacy: Type.Optional(
            Type.Union([
              Type.Literal('Public'),
              Type.Literal('Private'),
              Type.Literal('Bubbled'),
              Type.Literal('User'),
            ]),
          ),
          'metadata_0_values[]': Type.Optional(Type.Array(Type.String())),
          metadata_1_key: Type.Optional(Type.String()),
          metadata_1_privacy: Type.Optional(
            Type.Union([
              Type.Literal('Public'),
              Type.Literal('Private'),
              Type.Literal('Bubbled'),
              Type.Literal('User'),
            ]),
          ),
          'metadata_1_values[]': Type.Optional(Type.Array(Type.String())),
          metadata_2_key: Type.Optional(Type.String()),
          metadata_2_privacy: Type.Optional(
            Type.Union([
              Type.Literal('Public'),
              Type.Literal('Private'),
              Type.Literal('Bubbled'),
              Type.Literal('User'),
            ]),
          ),
          'metadata_2_values[]': Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messages/:ID/metadata/collections',
    describeRoute({
      description:
        "Retrieve all key/value pairs attached to the current message that you have access to, so long as the user who authored the message exists within the current access token's bubble. This includes all public metadata, bubbled metadata that was created by an access token existing within the current bubble, user metadata that was created by you, or private metadata created by you from an access token existing within the current bubble. Metadata will be grouped by key.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EndpointGetMessagesIDMetadataCollectionsSchema)),
            },
          },
          description: 'Valid Response',
        },
      },
      security: [
        { explicit_flow: ['conversations_read'] },
        { implicit_flow: ['conversations_read'] },
      ],
      tags: ['messages'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ID: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
