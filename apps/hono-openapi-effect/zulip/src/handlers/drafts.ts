import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  DraftSchema,
  JsonSuccessBaseSchema,
  CodedErrorSchema,
  SimpleSuccessResponse,
} from '../components'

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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = JsonSuccessBaseSchema
                    const M1 = Schema.StructWithRest(
                      Schema.Struct({
                        result: Schema.optionalKey(Schema.Unknown),
                        msg: Schema.optionalKey(Schema.Unknown),
                        ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
                        count: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              'The number of drafts the user currently has. Also the\nnumber of drafts returned under "drafts".\n',
                            jsonSchemaExamples: [3],
                          }),
                        ),
                        drafts: Schema.optionalKey(
                          Schema.Array(DraftSchema).annotate({
                            description:
                              "Returns all of the current user's drafts, in order of last edit time\n(with the most recently edited draft appearing first).\n",
                          }),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'result',
                              'msg',
                              'ignored_parameters_unsupported',
                              'count',
                              'drafts',
                            ].includes(key),
                          ),
                        ),
                      )
                      .annotate({
                        jsonSchemaExamples: [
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
                      })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = JsonSuccessBaseSchema
                    const M1 = Schema.StructWithRest(
                      Schema.Struct({
                        result: Schema.optionalKey(Schema.Unknown),
                        msg: Schema.optionalKey(Schema.Unknown),
                        ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
                        ids: Schema.optionalKey(
                          Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                            description:
                              'An array of the IDs for the drafts that were just created in the same\norder as they were submitted.\n',
                          }),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['result', 'msg', 'ignored_parameters_unsupported', 'ids'].includes(
                              key,
                            ),
                          ),
                        ),
                      )
                      .annotate({
                        jsonSchemaExamples: [{ result: 'success', msg: '', ids: [1, 2, 3] }],
                      })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = CodedErrorSchema
                    const M1 = Schema.Unknown.annotate({
                      description:
                        'JSON response for when a draft targeted towards a channel does not specify\nexactly one channel ID:\n',
                      jsonSchemaExamples: [
                        {
                          code: 'BAD_REQUEST',
                          msg: 'Must specify exactly 1 channel ID for channel messages',
                          result: 'error',
                        },
                      ],
                    })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          drafts: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.StructWithRest(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .check(Schema.isInt())
                          .annotate({
                            description: 'The unique ID of the draft.\n',
                            readOnly: true,
                          }),
                      ),
                      type: Schema.Literals(['', 'stream', 'private']).annotate({
                        description:
                          'The type of the draft. Either unaddressed (empty string), `"stream"`,\nor `"private"` (for one-on-one and group direct messages).\n',
                      }),
                      to: Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                              .pipe(
                                Schema.decodeTo(
                                  Schema.Finite,
                                  SchemaTransformation.transform({
                                    decode: (input) => Number(input),
                                    encode: (output) => String(output),
                                  }),
                                ),
                              )
                              .check(Schema.isInt()),
                          ),
                        ),
                      ).annotate({
                        description:
                          'An array of the tentative target audience IDs. For channel\nmessages, this should contain exactly 1 ID, the ID of the\ntarget channel. For direct messages, this should be an array\nof target user IDs. For unaddressed drafts, this is ignored,\nand clients should send an empty array.\n',
                      }),
                      topic: Schema.String.annotate({
                        description:
                          'For channel message drafts, the tentative topic name. For direct\nor unaddressed messages, this will be ignored and should ideally\nbe the empty string. Should not contain null bytes.\n',
                      }),
                      content: Schema.String.annotate({
                        description: 'The body of the draft. Should not contain null bytes.\n',
                      }),
                      timestamp: Schema.optionalKey(
                        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .check(Schema.isInt())
                          .annotate({
                            description:
                              'A Unix timestamp (seconds only) representing when the draft was\nlast edited. When creating a draft, this key need not be present\nand it will be filled in automatically by the server.\n',
                            jsonSchemaExamples: [1595479019],
                          }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  )
                    .check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          ['id', 'type', 'to', 'topic', 'content', 'timestamp'].includes(key),
                        ),
                      ),
                    )
                    .annotate({ description: 'A dictionary for representing a message draft.\n' }),
                ),
              ),
            ).annotate({
              description: 'A JSON-encoded list of containing new draft objects.\n',
              jsonSchemaExamples: [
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
            }),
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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = CodedErrorSchema
                    const M1 = Schema.Unknown.annotate({
                      description:
                        'A typical failed JSON response for when no draft exists with\nthe provided ID:\n',
                      jsonSchemaExamples: [
                        { code: 'BAD_REQUEST', result: 'error', msg: 'Draft does not exist' },
                      ],
                    })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          draft_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = CodedErrorSchema
                    const M1 = Schema.Unknown.annotate({
                      description:
                        'A typical failed JSON response for when no draft exists with\nthe provided ID:\n',
                      jsonSchemaExamples: [
                        { code: 'BAD_REQUEST', result: 'error', msg: 'Draft does not exist' },
                      ],
                    })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          draft_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          draft: Schema.StructWithRest(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt())
                  .annotate({ description: 'The unique ID of the draft.\n', readOnly: true }),
              ),
              type: Schema.Literals(['', 'stream', 'private']).annotate({
                description:
                  'The type of the draft. Either unaddressed (empty string), `"stream"`,\nor `"private"` (for one-on-one and group direct messages).\n',
              }),
              to: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt()),
                  ),
                ),
              ).annotate({
                description:
                  'An array of the tentative target audience IDs. For channel\nmessages, this should contain exactly 1 ID, the ID of the\ntarget channel. For direct messages, this should be an array\nof target user IDs. For unaddressed drafts, this is ignored,\nand clients should send an empty array.\n',
              }),
              topic: Schema.String.annotate({
                description:
                  'For channel message drafts, the tentative topic name. For direct\nor unaddressed messages, this will be ignored and should ideally\nbe the empty string. Should not contain null bytes.\n',
              }),
              content: Schema.String.annotate({
                description: 'The body of the draft. Should not contain null bytes.\n',
              }),
              timestamp: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt())
                  .annotate({
                    description:
                      'A Unix timestamp (seconds only) representing when the draft was\nlast edited. When creating a draft, this key need not be present\nand it will be filled in automatically by the server.\n',
                    jsonSchemaExamples: [1595479019],
                  }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['id', 'type', 'to', 'topic', 'content', 'timestamp'].includes(key),
                ),
              ),
            )
            .annotate({ description: 'A dictionary for representing a message draft.\n' })
            .check(
              Schema.makeFilter((input) =>
                Schema.is(
                  Schema.Unknown.annotate({
                    description:
                      'A JSON-encoded object containing a replacement draft object for this ID.\n',
                    jsonSchemaExamples: [
                      {
                        type: 'stream',
                        to: [1],
                        topic: 'questions',
                        content: 'how tough is a Lamy Safari?',
                        timestamp: 1595479019,
                      },
                    ],
                  }),
                )(input),
              ),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
