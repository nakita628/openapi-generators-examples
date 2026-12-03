import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const UserBaseSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for this user.',
    jsonSchemaExamples: ['11446498'],
  }),
  type: Schema.Literal('user').annotate({
    description: 'The value will always be `user`.',
    jsonSchemaExamples: ['user'],
  }),
}).annotate({
  description: 'A mini representation of a user, used when\nnested within another resource.',
})

export type UserBase = Schema.Schema.Type<typeof UserBaseSchema>

export const AiSessionSchema = Schema.Struct({
  type: Schema.Literal('ai_session').annotate({
    description: 'The value is always `ai_session`.',
    jsonSchemaExamples: ['ai_session'],
  }),
  id: Schema.String.annotate({
    description:
      'The unique identifier for the AI session. This is also the A2A\n`contextId` for the conversation. Treat the value as opaque.',
    jsonSchemaExamples: ['23489723'],
  }),
  name: Schema.NullOr(Schema.String).annotate({
    description:
      'The display name of the AI session. Sessions created through the A2A API\nare named automatically. The value is `null` only when no name was\nrecorded.',
    jsonSchemaExamples: ['a2a-126bda90-ae78-4c81-b55f-c7ed9b678a8f'],
  }),
  source: Schema.Literal('api').annotate({
    description:
      'The origin of the AI session. Currently always `api`. New values\nmay be added, so clients must tolerate values they do not recognize.',
    jsonSchemaExamples: ['api'],
  }),
  client_id: Schema.NullOr(Schema.String).annotate({
    description:
      'The OAuth client ID of the application that created the AI session, as\nshown in the Developer Console. The value is `null` if the application is\nnot known.',
    jsonSchemaExamples: ['ly1nj6n11vionaie65emwzk575hnnmrk'],
  }),
  created_by: (() => {
    const M0 = UserBaseSchema
    const M1 = Schema.Unknown.annotate({ description: 'The user who created the AI session.' })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  updated_by: (() => {
    const M0 = UserBaseSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The user whose action last updated the AI session.',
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the AI session was created.',
    jsonSchemaExamples: ['2026-09-01T10:30:00Z'],
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time when the AI session was last updated. It advances on\neach turn of session activity, so it also serves as the most recently\nused ordering.',
    jsonSchemaExamples: ['2026-09-18T14:22:00Z'],
  }),
}).annotate({
  description:
    'A standard representation of an AI session. An AI session holds the\nconversation state for a series of interactions with a Box AI agent. Its `id`\nis the A2A context identifier for that conversation.',
})

export type AiSession = Schema.Schema.Type<typeof AiSessionSchema>

export const AiSessionsSchema = Schema.StructWithRest(
  Schema.Struct({
    entries: Schema.Array(AiSessionSchema).annotate({
      description: 'A list of AI sessions. The list is empty when there are no results.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['limit', 'next_marker'].every((key) => key in input)))
  .check(
    Schema.makeFilter((input) =>
      Schema.is(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
                jsonSchemaExamples: [1000],
              }),
          ),
          next_marker: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The marker for the start of the next page of results.',
              jsonSchemaExamples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
          ),
        }).annotate({
          description: 'The part of an API response that describes marker\nbased pagination.',
        }),
      )(input),
    ),
  )
  .annotate({ description: 'A paginated list of AI sessions.' })

export type AiSessions = Schema.Schema.Type<typeof AiSessionsSchema>

export const UserMiniSchema = (() => {
  const M0 = UserBaseSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({
        description: 'The display name of this user.',
        jsonSchemaExamples: ['Aaron Levie'],
      }),
    ),
    login: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ).annotate({
        description: 'The primary email address of this user.',
        jsonSchemaExamples: ['ceo@example.com'],
      }),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({
  description:
    'A mini representation of a user, as can be returned when nested within other\nresources.',
})

export type UserMini = Schema.Schema.Type<typeof UserMiniSchema>

export const AutomateWorkflowReferenceSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The identifier for the Automate workflow instance.',
    jsonSchemaExamples: ['545'],
  }),
  type: Schema.Literal('workflow').annotate({
    description: 'The object type.',
    jsonSchemaExamples: ['workflow'],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The display name for the Automate workflow.',
      jsonSchemaExamples: ['Contract approval workflow'],
    }),
  ),
}).annotate({ description: 'A reference to an Automate workflow.' })

export type AutomateWorkflowReference = Schema.Schema.Type<typeof AutomateWorkflowReferenceSchema>

export const AutomateWorkflowActionSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The identifier for the Automate action.',
    jsonSchemaExamples: ['981'],
  }),
  type: Schema.Literal('workflow_action').annotate({
    description: 'The object type for this workflow action wrapper.',
    jsonSchemaExamples: ['workflow_action'],
  }),
  action_type: Schema.Literal('run_workflow').annotate({
    description: 'The type that defines the behavior of this action.',
    jsonSchemaExamples: ['run_workflow'],
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable description of the workflow action.',
      jsonSchemaExamples: ['Runs workflow execution for selected files'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the action was created.',
      jsonSchemaExamples: ['2026-04-01T10:00:00.000Z'],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the action was last updated.',
      jsonSchemaExamples: ['2026-04-02T11:00:00.000Z'],
    }),
  ),
  created_by: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({ description: 'The user that created the action.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  updated_by: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({ description: 'The user that last updated the action.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  workflow: AutomateWorkflowReferenceSchema,
}).annotate({ description: 'An Automate action that can start a workflow.' })

export type AutomateWorkflowAction = Schema.Schema.Type<typeof AutomateWorkflowActionSchema>

export const AutomateWorkflowsSchema = Schema.Struct({
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(AutomateWorkflowActionSchema).annotate({
        description: 'Workflow actions available for manual start.',
      }),
    ),
  }).fields,
  ...Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          jsonSchemaExamples: [1000],
        }),
    ),
    next_marker: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The marker for the start of the next page of results.',
        jsonSchemaExamples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
      }),
    ),
  }).annotate({
    description: 'The part of an API response that describes marker\nbased pagination.',
  }).fields,
}).annotate({ description: 'A list of Automate workflow actions.' })

export type AutomateWorkflows = Schema.Schema.Type<typeof AutomateWorkflowsSchema>

export const AutomateWorkflowStartRequestSchema = Schema.Struct({
  workflow_action_id: Schema.String.annotate({
    description: 'The callable action ID used to trigger the selected workflow.',
    jsonSchemaExamples: ['981'],
  }),
  file_ids: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['123'] }))
    .check(Schema.isMinLength(1))
    .annotate({
      description: 'The files to process with the selected workflow.',
      jsonSchemaExamples: [['123']],
    }),
}).annotate({ description: 'Request body to start an Automate workflow.' })

export type AutomateWorkflowStartRequest = Schema.Schema.Type<
  typeof AutomateWorkflowStartRequestSchema
>

export const ClientErrorSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('error').annotate({
      description: 'The value will always be `error`.',
      jsonSchemaExamples: ['error'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The HTTP status of the response.',
      jsonSchemaExamples: [400],
    }),
  ),
  code: Schema.optionalKey(
    Schema.Literals([
      'created',
      'accepted',
      'no_content',
      'redirect',
      'not_modified',
      'bad_request',
      'unauthorized',
      'forbidden',
      'not_found',
      'method_not_allowed',
      'conflict',
      'precondition_failed',
      'too_many_requests',
      'internal_server_error',
      'unavailable',
      'item_name_invalid',
      'insufficient_scope',
    ]).annotate({
      description: 'A Box-specific error code.',
      jsonSchemaExamples: ['item_name_invalid'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A short message describing the error.',
      jsonSchemaExamples: ['Method Not Allowed'],
    }),
  ),
  context_info: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown)).annotate({
      description:
        'A free-form object that contains additional context\nabout the error. The possible fields are defined on\na per-endpoint basis. `message` is only one example.',
      jsonSchemaExamples: [{ message: 'Something went wrong' }],
    }),
  ),
  help_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URL that links to more information about why this error occurred.',
      jsonSchemaExamples: [
        'https://developer.box.com/guides/api-calls/permissions-and-errors/common-errors/',
      ],
    }),
  ),
  request_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique identifier for this response, which can be used\nwhen contacting Box support.',
      jsonSchemaExamples: ['abcdef123456'],
    }),
  ),
}).annotate({ description: 'A generic error.' })

export type ClientError = Schema.Schema.Type<typeof ClientErrorSchema>

export const DocumentFailuresSchema = Schema.Struct({
  errors: Schema.Array(Schema.String).annotate({
    description: 'A list of errors that occurred during the document job.',
    jsonSchemaExamples: [['The source file could not be processed.']],
  }),
  warnings: Schema.Array(Schema.String).annotate({
    description: 'A list of warnings that occurred during the document job.',
    jsonSchemaExamples: [['Some pages were skipped because they were blank.']],
  }),
}).annotate({ description: 'Errors and warnings that occurred during a document job.' })

export type DocumentFailures = Schema.Schema.Type<typeof DocumentFailuresSchema>

export const FileReferenceSchema = Schema.Struct({
  type: Schema.Literal('file').annotate({
    description: 'The value will always be `file`.',
    jsonSchemaExamples: ['file'],
  }),
  id: Schema.String.annotate({ description: 'ID of the file.', jsonSchemaExamples: ['42037322'] }),
}).annotate({ description: 'File reference.' })

export type FileReference = Schema.Schema.Type<typeof FileReferenceSchema>

export const DocumentSplitPageRangeSchema = Schema.StructWithRest(
  Schema.Struct({
    start: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'The first page (inclusive) included in this slice.',
      jsonSchemaExamples: [1],
    }),
    end: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'The last page (inclusive) included in this slice.',
      jsonSchemaExamples: [10],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['start', 'end'].includes(key))),
  )
  .annotate({
    description: 'An inclusive page range used to define one slice of a manual Document Split job.',
  })

export type DocumentSplitPageRange = Schema.Schema.Type<typeof DocumentSplitPageRangeSchema>

export const DocumentSplitCreateRequestManualSchema = Schema.Struct({
  split_type: Schema.Literal('manual').annotate({
    description: 'Discriminator. Must be `manual` for this variant.',
    jsonSchemaExamples: ['manual'],
  }),
  version: Schema.optionalKey(
    Schema.Literal('v_1').annotate({
      description:
        'The version of the manual split input format. Omitted or `v_1` is the\nlegacy `split_definition` format. Existing clients may omit this field.',
      jsonSchemaExamples: ['v_1'],
    }),
  ),
  split_definition: Schema.Array(DocumentSplitPageRangeSchema)
    .check(Schema.isMinLength(1))
    .annotate({
      description:
        'Page ranges that define the split. Each entry produces one output file\ncontaining the inclusive page range `[start, end]`.',
      jsonSchemaExamples: [
        [
          { start: 1, end: 5 },
          { start: 6, end: 14 },
        ],
      ],
    }),
}).annotate({
  description:
    'Validation rules for creating a Document Split job using caller-supplied page\nranges.',
})

export type DocumentSplitCreateRequestManual = Schema.Schema.Type<
  typeof DocumentSplitCreateRequestManualSchema
>

export const DocumentSplitPageSelectionSinglePageSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('single_page').annotate({
      description: 'Discriminator. Must be `single_page` for this variant.',
      jsonSchemaExamples: ['single_page'],
    }),
    page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'A single page number to include.',
      jsonSchemaExamples: [4],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['type', 'page'].includes(key))),
  )
  .annotate({
    description: 'A page selection segment that includes a single page from the source\ndocument.',
  })

export type DocumentSplitPageSelectionSinglePage = Schema.Schema.Type<
  typeof DocumentSplitPageSelectionSinglePageSchema
>

export const DocumentSplitPageSelectionPageRangeSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('page_range').annotate({
      description: 'Discriminator. Must be `page_range` for this variant.',
      jsonSchemaExamples: ['page_range'],
    }),
    start: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'The first page (inclusive) included in this segment.',
      jsonSchemaExamples: [6],
    }),
    end: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'The last page (inclusive) included in this segment.',
      jsonSchemaExamples: [8],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'start', 'end'].includes(key)),
    ),
  )
  .annotate({
    description:
      'A page selection segment that includes an inclusive page range from the\nsource document.',
  })

export type DocumentSplitPageSelectionPageRange = Schema.Schema.Type<
  typeof DocumentSplitPageSelectionPageRangeSchema
>

export const DocumentSplitPageSelectionSegmentSchema = Schema.Union([
  DocumentSplitPageSelectionSinglePageSchema,
  DocumentSplitPageSelectionPageRangeSchema,
]).annotate({
  description:
    'A single page segment within a page selection item. The `type` field\nidentifies whether the segment is a single page or an inclusive page range.',
})

export type DocumentSplitPageSelectionSegment = Schema.Schema.Type<
  typeof DocumentSplitPageSelectionSegmentSchema
>

export const DocumentSplitPageSelectionItemSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description:
        'Optional name for the output file (without extension). When omitted the\nsystem generates a sequential name based on the source file name.',
      jsonSchemaExamples: ['exhibits'],
    }),
  ),
  segments: Schema.Array(DocumentSplitPageSelectionSegmentSchema)
    .check(Schema.isMinLength(1))
    .annotate({
      description:
        'An ordered list of page segments to include in this output file. Each\nsegment specifies either a single page or a contiguous page range.',
      jsonSchemaExamples: [
        [
          { type: 'single_page', page: 4 },
          { type: 'page_range', start: 6, end: 8 },
        ],
      ],
    }),
}).annotate({
  description:
    'A single output file definition within a page selection request. Each item\nproduces one PDF containing the pages specified by its segments array.',
})

export type DocumentSplitPageSelectionItem = Schema.Schema.Type<
  typeof DocumentSplitPageSelectionItemSchema
>

export const DocumentSplitPageSelectionSchema = Schema.Array(DocumentSplitPageSelectionItemSchema)
  .check(Schema.isMinLength(1))
  .annotate({
    description:
      'Defines a non-sequential page selection for a Document Split job. Each item\nin the array produces one output PDF assembled from the declared page\nsegments.',
    jsonSchemaExamples: [
      [
        {
          name: 'exhibits',
          segments: [
            { type: 'single_page', page: 4 },
            { type: 'single_page', page: 8 },
            { type: 'page_range', start: 6, end: 8 },
          ],
        },
      ],
    ],
  })

export type DocumentSplitPageSelection = Schema.Schema.Type<typeof DocumentSplitPageSelectionSchema>

export const DocumentSplitCreateRequestPageSelectionSchema = Schema.Struct({
  split_type: Schema.Literal('page_selection').annotate({
    description: 'Discriminator. Must be `page_selection` for this variant.',
    jsonSchemaExamples: ['page_selection'],
  }),
  version: Schema.optionalKey(
    Schema.Literal('v_2').annotate({
      description:
        'The version of the page selection input format. Optional. When provided\nmust be `v_2`.',
      jsonSchemaExamples: ['v_2'],
    }),
  ),
  page_selection: DocumentSplitPageSelectionSchema,
}).annotate({
  description:
    'Validation rules for creating a Document Split job using non-linear page\nselections. Each item produces one output file from the declared page\nsegments.',
})

export type DocumentSplitCreateRequestPageSelection = Schema.Schema.Type<
  typeof DocumentSplitCreateRequestPageSelectionSchema
>

export const DocumentSplitCreateRequestSmartSchema = Schema.Struct({
  split_type: Schema.Literal('smart').annotate({
    description: 'Discriminator. Must be `smart` for this variant.',
    jsonSchemaExamples: ['smart'],
  }),
  prompt: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description: 'A natural language prompt that guides automatic page range detection.',
    jsonSchemaExamples: ['Split this contract into one file per signed section.'],
  }),
}).annotate({
  description:
    'Validation rules for creating a Document Split job using Box-generated page\nranges guided by a caller-supplied prompt.',
})

export type DocumentSplitCreateRequestSmart = Schema.Schema.Type<
  typeof DocumentSplitCreateRequestSmartSchema
>

export const DocumentSplitCreateRequestTypeSchema = Schema.Union([
  DocumentSplitCreateRequestManualSchema,
  DocumentSplitCreateRequestPageSelectionSchema,
  DocumentSplitCreateRequestSmartSchema,
]).annotate({
  description: 'Validation rules for the supported Document Split create request types.',
})

export type DocumentSplitCreateRequestType = Schema.Schema.Type<
  typeof DocumentSplitCreateRequestTypeSchema
>

export const DocumentSplitOutputSchema = Schema.Struct({
  generated_files: Schema.optionalKey(
    Schema.Array(FileReferenceSchema).annotate({
      description: 'References to the files that were created by the split.',
    }),
  ),
  split_definition: Schema.optionalKey(
    Schema.NullOr(Schema.Array(DocumentSplitPageRangeSchema)).annotate({
      description:
        'The page ranges that Box produced for a `smart` split. Each entry\ncorresponds to one generated file with the inclusive page range\n`[start, end]`. Omitted or `null` for `manual` splits, where the\ncaller-supplied ranges are available in `split_input.split_definition`.\nOmitted for `page_selection` splits, where the caller-supplied page\nlayout is available in `split_input.page_selection`.',
      jsonSchemaExamples: [
        [
          { start: 1, end: 10 },
          { start: 11, end: 25 },
        ],
      ],
    }),
  ),
}).annotate({ description: 'The set of files produced by a completed Document Split job.' })

export type DocumentSplitOutput = Schema.Schema.Type<typeof DocumentSplitOutputSchema>

export const FolderReferenceSchema = Schema.Struct({
  type: Schema.Literal('folder').annotate({
    description: 'The value will always be `folder`.',
    jsonSchemaExamples: ['folder'],
  }),
  id: Schema.String.annotate({
    description: 'ID of the folder.',
    jsonSchemaExamples: ['42037322'],
  }),
}).annotate({ description: 'Folder reference.' })

export type FolderReference = Schema.Schema.Type<typeof FolderReferenceSchema>

export const EnterpriseReferenceSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for this enterprise.',
    jsonSchemaExamples: ['1910967'],
  }),
  type: Schema.Literal('enterprise').annotate({
    description: 'The value will always be `enterprise`.',
    jsonSchemaExamples: ['enterprise'],
  }),
}).annotate({
  description: 'A reference to an enterprise, used when\nnested within another resource.',
})

export type EnterpriseReference = Schema.Schema.Type<typeof EnterpriseReferenceSchema>

export const DocumentSplitFailuresSchema = DocumentFailuresSchema.annotate({
  description: 'Errors and warnings that occurred during a Document Split job.',
})

export type DocumentSplitFailures = Schema.Schema.Type<typeof DocumentSplitFailuresSchema>

export const DocumentSplitSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for the Document Split job.',
    jsonSchemaExamples: ['1748426'],
  }),
  type: Schema.Literal('document_split').annotate({
    description: 'The value will always be `document_split`.',
    jsonSchemaExamples: ['document_split'],
  }),
  source_file: (() => {
    const M0 = FileReferenceSchema
    const M1 = Schema.Unknown.annotate({ description: 'The file to split.' })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  status: Schema.Literals(['submitted', 'completed', 'failed', 'completed_with_error']).annotate({
    description: 'The current state of the Document Split job.',
    jsonSchemaExamples: ['submitted'],
  }),
  split_input: (() => {
    const M0 = DocumentSplitCreateRequestTypeSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The caller-supplied input that was used to perform the split. The\nshape mirrors the request: for a `manual` split, `split_input`\ncontains `split_type` and `split_definition`; for a `page_selection`\nsplit, `split_input` contains `split_type` and `page_selection`; for\na `smart` split, `split_input` contains `split_type` and the\ncaller-supplied `prompt`. For smart splits, the page ranges that Box\nproduced are exposed under `output.split_definition`.',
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  output: Schema.optionalKey(
    Schema.Union([
      DocumentSplitOutputSchema,
      Schema.NullOr(
        Schema.StructWithRest(Schema.Struct({}), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
      ).annotate({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
    ]).annotate({
      description:
        'The result of the Document Split job. `null` until the job has produced\noutput.',
    }),
  ),
  destination_folder: (() => {
    const M0 = FolderReferenceSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The folder that received the generated files.',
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  input_source: Schema.Literals(['api', 'box', 'relay', 'salesforce']).annotate({
    description: 'The system that initiated the request, used for analytics and\ntraceability.',
    jsonSchemaExamples: ['api'],
  }),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the Document Split job was created.',
      jsonSchemaExamples: ['2023-10-26T15:30:00Z'],
    }),
  ),
  created_by: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The user who created the Document Split job.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  enterprise: Schema.optionalKey(
    (() => {
      const M0 = EnterpriseReferenceSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The enterprise that owns the Document Split job.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  failures: Schema.optionalKey(
    Schema.Union([
      DocumentSplitFailuresSchema,
      Schema.NullOr(
        Schema.StructWithRest(Schema.Struct({}), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
      ).annotate({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
    ]).annotate({
      description:
        'Errors and warnings that occurred during the document split. `null` when\nno failures were recorded.',
    }),
  ),
  external_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        'An optional identifier supplied by the caller when the Document Split\njob was created. Returned for correlation only. It is not a Box\nresource ID, is not required to be unique, and cannot be used to\nlook up the job.',
      jsonSchemaExamples: ['invoice-48291'],
    }),
  ),
}).annotate({
  description:
    'A standard representation of a Document Split job. The job represents a\nrequest to split a paginated source document into multiple files based on\neither a manual set of page ranges, a non-linear page selection, or a\nsmart prompt-driven analysis.',
})

export type DocumentSplit = Schema.Schema.Type<typeof DocumentSplitSchema>

export const DocumentSplitCreateRequestSchema = Schema.Struct({
  source_file_id: Schema.String.annotate({
    description: 'The ID of the source file to split.',
    jsonSchemaExamples: ['12345'],
  }),
  destination_folder_id: Schema.String.annotate({
    description: 'The ID of the folder where the resulting files will be uploaded.',
    jsonSchemaExamples: ['14047816008'],
  }),
  input_source: Schema.Literals(['api', 'box', 'relay', 'salesforce']).annotate({
    description: 'The system that initiated the request, used for analytics and\ntraceability.',
    jsonSchemaExamples: ['api'],
  }),
  split_input: DocumentSplitCreateRequestTypeSchema,
  external_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        'An optional identifier supplied by the caller for this Document Split job.\nThe value is returned on job responses for correlation only. It is not\na Box resource ID, is not required to be unique, and cannot be used to\nlook up the job.',
      jsonSchemaExamples: ['invoice-48291'],
    }),
  ),
}).annotate({
  description:
    'The request body for creating a Document Split job. The `split_input`\nproperty carries the caller-supplied input that determines how the split\nis performed.',
})

export type DocumentSplitCreateRequest = Schema.Schema.Type<typeof DocumentSplitCreateRequestSchema>

export const DocumentSplitCreateResponseSchema = Schema.Struct({
  type: Schema.Literal('document_split').annotate({
    description: 'The value will always be `document_split`.',
    jsonSchemaExamples: ['document_split'],
  }),
  id: Schema.String.annotate({
    description: 'The unique identifier of the created Document Split job.',
    jsonSchemaExamples: ['1748426'],
  }),
}).annotate({
  description:
    'A reference to a newly created Document Split job. Returned when a Document\nSplit job is accepted for asynchronous processing. Clients can poll the\nfull job representation using this ID.',
})

export type DocumentSplitCreateResponse = Schema.Schema.Type<
  typeof DocumentSplitCreateResponseSchema
>

export const DocumentSplitsSchema = Schema.Struct({
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(DocumentSplitSchema).annotate({ description: 'A list of Document Split jobs.' }),
    ),
  }).fields,
  ...Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          jsonSchemaExamples: [1000],
        }),
    ),
    next_marker: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The marker for the start of the next page of results.',
        jsonSchemaExamples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
      }),
    ),
  }).annotate({
    description: 'The part of an API response that describes marker\nbased pagination.',
  }).fields,
}).annotate({ description: 'A paginated list of Document Split jobs.' })

export type DocumentSplits = Schema.Schema.Type<typeof DocumentSplitsSchema>

export const NotesConvertRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    content: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1048576, {
        expected: 'a string of at most 1048576 characters',
      }),
    ).annotate({
      description:
        'The content to convert to a note. See the `content_format` field for supported formats.',
      jsonSchemaExamples: ['# My note\\n\\nHello from Markdown.'],
    }),
    content_format: Schema.Literal('markdown').annotate({
      description: 'Format of the content to convert.',
      jsonSchemaExamples: ['markdown'],
    }),
    parent: FolderReferenceSchema,
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 247, {
        expected: 'a string of at most 247 characters',
      }),
    ).annotate({
      description:
        'The name for the created note. The `.boxnote` extension is appended automatically.',
      jsonSchemaExamples: ['Quarterly plan'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['content', 'content_format', 'parent', 'name'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Request body for converting source content into a Box Note file.' })

export type NotesConvertRequestBody = Schema.Schema.Type<typeof NotesConvertRequestBodySchema>

export const NotesConvertResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('file').annotate({
      description: 'The Box resource type; always `file` for a Box file.',
      jsonSchemaExamples: ['file'],
    }),
    id: Schema.String.annotate({
      description: 'Box file ID of the created `.boxnote` file.',
      jsonSchemaExamples: ['1234567890'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['type', 'id'].includes(key))),
  )
  .annotate({ description: 'Identifies the created Box Note file.' })

export type NotesConvertResponse = Schema.Schema.Type<typeof NotesConvertResponseSchema>

export const QueryAncestorReferenceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: 'The unique identifier of the ancestor entity.',
      jsonSchemaExamples: ['789'],
    }),
    type: Schema.String.annotate({
      description: 'The type of the ancestor entity. Possible value: folder.',
      jsonSchemaExamples: ['folder'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'type'].includes(key))),
  )
  .annotate({
    description:
      'A reference to an ancestor entity used to restrict query results to that\nentity and its recursive descendants.',
  })

export type QueryAncestorReference = Schema.Schema.Type<typeof QueryAncestorReferenceSchema>

export const QueryInsightMetricResultSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.String.annotate({
      description: 'The metric type that was computed.',
      jsonSchemaExamples: ['sum'],
    }),
    values: Schema.Record(Schema.String, Schema.Number).annotate({
      description:
        'The computed metric result(s), keyed by the metric function (for example\n`sum`, `avg`, `min`, `max`, or `count`).',
      jsonSchemaExamples: [{ sum: 50 }],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'values'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The computed result for a single metric, including the metric type and its\ncomputed value(s).',
  })

export type QueryInsightMetricResult = Schema.Schema.Type<typeof QueryInsightMetricResultSchema>

export const QueryInsightEntrySchema = Schema.StructWithRest(
  Schema.Struct({
    key: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['ContractType1'] })).annotate({
      description:
        'The grouping key values associated with the entry. Contains one value per\n`group_by` field for `group` entries, and is empty for `overall` and\n`other` entries.',
      jsonSchemaExamples: [['ContractType1']],
    }),
    type: Schema.Literals(['group', 'overall', 'other']).annotate({
      description:
        'The type of insight entry, indicating how the associated metrics are\naggregated.',
      jsonSchemaExamples: ['group'],
    }),
    metrics: Schema.Record(Schema.String, QueryInsightMetricResultSchema).annotate({
      description:
        'A map of metric aliases to their computed results. For `other` entries, the\ncount is reported under the `totalCountBeyondTopGroups` key.',
      jsonSchemaExamples: [
        {
          totalContractValue: { type: 'sum', values: { sum: 180000 } },
          countContractType: { type: 'count', values: { count: 245 } },
        },
      ],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['key', 'type', 'metrics'].includes(key)),
    ),
  )
  .annotate({
    description:
      'A single computed insight entry, containing its grouping keys (if applicable)\nand the computed metrics.',
  })

export type QueryInsightEntry = Schema.Schema.Type<typeof QueryInsightEntrySchema>

export const QueryInsightsSchema = Schema.StructWithRest(
  Schema.Struct({
    insights: Schema.Array(QueryInsightEntrySchema).annotate({
      description:
        'The list of computed insight entries. Each entry corresponds to a group,\nthe overall dataset, or the aggregate of groups outside the top results.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['insights'].includes(key))),
  )
  .annotate({
    description: 'The computed results of an insights request, as a list of insight entries.',
    jsonSchemaExamples: [
      {
        insights: [
          {
            key: ['ContractType1'],
            type: 'group',
            metrics: {
              totalContractValue: { type: 'sum', values: { sum: 180000 } },
              countContractType: { type: 'count', values: { count: 245 } },
            },
          },
          {
            key: ['ContractType4'],
            type: 'group',
            metrics: {
              totalContractValue: { type: 'sum', values: { sum: 100000 } },
              countContractType: { type: 'count', values: { count: 185 } },
            },
          },
          {
            key: ['ContractType2'],
            type: 'group',
            metrics: {
              totalContractValue: { type: 'sum', values: { sum: 200000 } },
              countContractType: { type: 'count', values: { count: 150 } },
            },
          },
          {
            key: [],
            type: 'other',
            metrics: { totalCountBeyondTopGroups: { type: 'count', values: { count: 165 } } },
          },
        ],
      },
    ],
  })

export type QueryInsights = Schema.Schema.Type<typeof QueryInsightsSchema>

export const QueryInsightsGroupBySchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.String.annotate({
      description:
        'The fully qualified field name to group by. Supports metadata and item\nproperties.',
      jsonSchemaExamples: ['enterprise_12345678:sales:contractType'],
    }),
    bucket_limit: Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(10),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(5)))
      .annotate({
        description: 'The maximum number of buckets to return for the grouping. Defaults to `5`.',
        jsonSchemaExamples: [3],
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'bucket_limit'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Defines a single grouping criterion for an insights request. Currently only a\nsingle grouping field is supported.',
  })

export type QueryInsightsGroupBy = Schema.Schema.Type<typeof QueryInsightsGroupBySchema>

export const QueryInsightsMetricDefinitionSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['sum', 'avg', 'min', 'max', 'count']).annotate({
      description: 'The aggregation function to apply.',
      jsonSchemaExamples: ['sum'],
    }),
    field: Schema.String.annotate({
      description: 'The fully qualified field name on which the metric is computed.',
      jsonSchemaExamples: ['enterprise_12345678:sales:contractValue'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'field'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Defines a single metric to compute, including the aggregation function and the\nfield it is applied to.',
  })

export type QueryInsightsMetricDefinition = Schema.Schema.Type<
  typeof QueryInsightsMetricDefinitionSchema
>

export const QueryInsightsRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    query: Schema.StructWithRest(
      Schema.Struct({
        predicate: Schema.String.annotate({
          description:
            'A logical expression used to filter the dataset prior to metric\ncomputation, similar to an SQL `WHERE` clause. May include\nnamed parameters referenced as `:placeholder`.',
          jsonSchemaExamples: [
            'EXISTS(:templateArg) AND box:item:created_at >= :dateArg1 AND box:item:created_at < :dateArg2',
          ],
        }),
        params: Schema.optionalKey(
          Schema.Record(Schema.String, Schema.Unknown).annotate({
            description:
              'A map of placeholder names (without the `:` prefix) to their values.\nRequired only when the predicate contains parameter placeholders. The\ntype of each value must match the type of the field it is compared to.',
            jsonSchemaExamples: [
              {
                templateArg: 'enterprise_12345678:sales',
                dateArg1: '2025-06-01T00:00:00-07:00',
                dateArg2: '2025-07-01T00:00:00-07:00',
              },
            ],
          }),
        ),
        ancestors: Schema.optionalKey(
          Schema.Array(QueryAncestorReferenceSchema).annotate({
            description:
              'Restricts results to items contained within any of the specified\nancestors. The user must have access to every listed ancestor. When\nomitted, insights are computed across all accessible items.',
          }),
        ),
        group_by: Schema.optionalKey(
          Schema.Array(QueryInsightsGroupBySchema).annotate({
            description:
              'Defines how data is grouped for insights computation. Currently only a\nsingle grouping field is supported.',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['predicate', 'params', 'ancestors', 'group_by'].includes(key),
          ),
        ),
      )
      .annotate({
        description:
          'The filtering and grouping definition. Filters are applied first, followed\nby grouping, before metrics are computed.',
      }),
    metrics: Schema.Record(Schema.String, QueryInsightsMetricDefinitionSchema).annotate({
      description:
        'A map of user-defined metric aliases to their definitions. A maximum of 10\nmetrics may be defined. Each alias must be a unique, non-empty string of up\nto 256 characters, containing only letters, digits, `_`, `-`, or `.`, and\nmust not start with a digit, `_`, `-`, or `.`. May be empty to request\nonly a total count.',
      jsonSchemaExamples: [
        {
          totalContractValue: { type: 'sum', field: 'enterprise_12345678:sales:contractValue' },
          countContractType: { type: 'count', field: 'enterprise_12345678:sales:contractType' },
        },
      ],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['query', 'metrics'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Request body describing the filtering, grouping, and metrics for an insights\ncomputation.',
    jsonSchemaExamples: [
      {
        query: {
          predicate:
            'EXISTS(:templateArg) AND box:item:created_at >= :dateArg1 AND box:item:created_at < :dateArg2',
          params: {
            templateArg: 'enterprise_12345678:sales',
            dateArg1: '2025-06-01T00:00:00-07:00',
            dateArg2: '2025-07-01T00:00:00-07:00',
          },
          ancestors: [{ id: '123', type: 'folder' }],
          group_by: [{ field: 'enterprise_12345678:sales:contractType', bucket_limit: 3 }],
        },
        metrics: {
          totalContractValue: { type: 'sum', field: 'enterprise_12345678:sales:contractValue' },
          countContractType: { type: 'count', field: 'enterprise_12345678:sales:contractType' },
        },
      },
    ],
  })

export type QueryInsightsRequestBody = Schema.Schema.Type<typeof QueryInsightsRequestBodySchema>

export const QueryOrderBySchema = Schema.StructWithRest(
  Schema.Struct({
    field_key: Schema.String.annotate({
      description: 'The fully qualified field key to sort by.',
      jsonSchemaExamples: ['enterprise_12345678:book:purchasePrice'],
    }),
    direction: Schema.Literals(['asc', 'desc']).annotate({
      description: 'The direction in which results are ordered.',
      jsonSchemaExamples: ['asc'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field_key', 'direction'].includes(key)),
    ),
  )
  .annotate({
    description:
      'A single sorting criterion applied to the query result set. Multiple criteria\nare applied sequentially in the order specified.',
  })

export type QueryOrderBy = Schema.Schema.Type<typeof QueryOrderBySchema>

export const QueryRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    query: Schema.StructWithRest(
      Schema.Struct({
        predicate: Schema.String.annotate({
          description:
            'A logical expression used to filter the dataset, similar to an SQL\n`WHERE` clause. May include named parameters referenced as\n`:placeholder`.',
          jsonSchemaExamples: [
            'enterprise_12345678:book:purchasePrice >= :price AND box:item:name = :name',
          ],
        }),
        params: Schema.optionalKey(
          Schema.Record(Schema.String, Schema.Unknown).annotate({
            description:
              'A map of placeholder names (without the `:` prefix) to their values.\nRequired only when the predicate contains parameter placeholders. The\ntype of each value must match the type of the field it is compared to.',
            jsonSchemaExamples: [{ price: 100, name: 'The Hobbit' }],
          }),
        ),
        ancestors: Schema.optionalKey(
          Schema.Array(QueryAncestorReferenceSchema).annotate({
            description:
              'Restricts results to the specified ancestor entities and their\nrecursive descendants. The user must have read access to every listed\nancestor.',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['predicate', 'params', 'ancestors'].includes(key)),
        ),
      )
      .annotate({
        description:
          'The query definition, including the filtering predicate and its optional\nparameters and ancestor restrictions.',
      }),
    order_by: Schema.optionalKey(
      Schema.Array(QueryOrderBySchema).annotate({
        description:
          'The sorting criteria for the result set. Entries are applied sequentially\nto define multi-level sorting.',
      }),
    ),
    limit: Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(50)))
      .annotate({
        description:
          'The maximum number of results to return. Defaults to `50` when not\nprovided.',
        jsonSchemaExamples: [1],
      }),
    fields: Schema.optionalKey(
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['box:item:name'] })).annotate({
        description:
          'Controls which additional fields are included in each result entry. Each\nvalue must be one of: a fully qualified item field key (for example\n`box:item:name`), a metadata template key to hydrate the full template (for\nexample `enterprise_12345678:project`), or a specific metadata template\nfield key to hydrate a single field from the template (for example\n`enterprise_12345678:project:name`). When omitted, entries include only the\nitem type and identifier.',
        jsonSchemaExamples: [['box:item:name', 'enterprise_12345678:book']],
      }),
    ),
    marker: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'An opaque token returned from a previous response, used to continue\nretrieval. When provided, all other request parameters must exactly match\nthose of the original request.',
        jsonSchemaExamples: ['xppy0jjG1kBRSc7NBBSgQmBz1Gk6VaQdg5Vyb+Ob0iA='],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['query', 'order_by', 'limit', 'fields', 'marker'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Request body describing the query to run, including the filtering predicate,\noptional sorting, pagination, and the fields to return for each result.',
    jsonSchemaExamples: [
      {
        query: {
          predicate: 'enterprise_12345678:book:purchasePrice >= :price AND box:item:name = :name',
          params: { price: 100, name: 'The Hobbit' },
          ancestors: [{ id: '789', type: 'folder' }],
        },
        order_by: [{ field_key: 'enterprise_12345678:book:purchasePrice', direction: 'asc' }],
        limit: 1,
        fields: ['box:item:name', 'enterprise_12345678:book'],
      },
    ],
  })

export type QueryRequestBody = Schema.Schema.Type<typeof QueryRequestBodySchema>

export const QueryResultEntrySchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: 'The unique identifier of the matching item.',
      jsonSchemaExamples: ['12345'],
    }),
    type: Schema.String.annotate({
      description: 'The type of the matching item.',
      jsonSchemaExamples: ['file'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['id', 'type'].includes(key) || Schema.is(Schema.toEncoded(Schema.Unknown))(value),
      ),
    ),
  )
  .annotate({
    description:
      'A single item matching the query. Always includes the item `type` and `id`.\nIf a `fields` parameter was specified in the request, then additional item\nand/or metadata fields will be provided.',
  })

export type QueryResultEntry = Schema.Schema.Type<typeof QueryResultEntrySchema>

export const QueryResultsSchema = Schema.StructWithRest(
  Schema.Struct({
    entries: Schema.Array(QueryResultEntrySchema).annotate({
      description: 'The list of items matching the query predicate.',
    }),
    next_marker: Schema.NullOr(Schema.String).annotate({
      description:
        'The marker for the start of the next page of results. When `null`, there\nare no further results available.',
      jsonSchemaExamples: ['xppy0jjG1kBRSc7NBBSgQmBz1Gk6VaQdg5Vyb+Ob0iA='],
    }),
    limit: Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The limit that was used for this request. This will be the same as the limit query \nparameter unless that value exceeded the maximum value allowed.',
      jsonSchemaExamples: [50],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['entries', 'next_marker', 'limit'].includes(key)),
    ),
  )
  .annotate({
    description:
      'A paginated list of items matching the query, using milestone-based marker\npagination.',
    jsonSchemaExamples: [
      {
        entries: [
          {
            id: '12345',
            type: 'file',
            box: { item: { name: 'My Form' } },
            enterprise_12345678: {
              book: {
                $parent: 'file_12345',
                $scope: 'enterprise_12345678',
                $template: 'book',
                $version: 4,
                isbn: '1871263670',
                purchasePrice: 234.57,
                publicationYear: '1937',
              },
            },
          },
        ],
        next_marker: 'xppy0jjG1kBRSc7NBBSgQmBz1Gk6VaQdg5Vyb+Ob0iA=',
        limit: 1,
      },
    ],
  })

export type QueryResults = Schema.Schema.Type<typeof QueryResultsSchema>

export const ShuttleAgentCredentialsSchema = Schema.Struct({
  registration_token: Schema.String.annotate({
    description:
      'The installation token to paste into the Windows agent installer to\nregister the agent.',
    jsonSchemaExamples: ['eyJhbGciOi...'],
  }),
  expires_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'When the registration token expires and can no longer be used.',
    jsonSchemaExamples: ['2026-03-16T12:00:00Z'],
  }),
}).annotate({
  description:
    'The installation credentials issued for a Windows shuttle system. The\nregistration token is pasted into the Windows agent installer to register\nthe agent with its system.',
})

export type ShuttleAgentCredentials = Schema.Schema.Type<typeof ShuttleAgentCredentialsSchema>

export const ShuttleSubjectRoleSchema = Schema.Literals([
  'owner',
  'creator',
  'updater',
  'namespace_account',
  'sharee',
  'account_holder',
  'unknown',
]).annotate({
  description: 'A role a source subject holds on the source system.',
  jsonSchemaExamples: ['owner'],
})

export type ShuttleSubjectRole = Schema.Schema.Type<typeof ShuttleSubjectRoleSchema>

export const ShuttleSubjectSchema = Schema.Struct({
  type: Schema.Literals(['user', 'group']).annotate({
    description: 'Whether this subject is a user or a group.',
    jsonSchemaExamples: ['user'],
  }),
  id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The platform-native identifier of the subject. `null` when the system\ndoes not provide one.',
      jsonSchemaExamples: ['sp-user-001'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The email address of the subject. `null` when unknown.',
      jsonSchemaExamples: ['user@example.com'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The display name of the subject. `null` when unknown.',
      jsonSchemaExamples: ['Jane Doe'],
    }),
  ),
  roles: Schema.optionalKey(
    Schema.NullOr(Schema.Array(ShuttleSubjectRoleSchema)).annotate({
      description: 'Roles this subject holds on the source. `null` when no roles are known.',
      jsonSchemaExamples: [['owner']],
    }),
  ),
}).annotate({
  description: 'A subject discovered on the source migration system, such as a user or\ngroup.',
})

export type ShuttleSubject = Schema.Schema.Type<typeof ShuttleSubjectSchema>

export const ShuttleTargetSubjectSchema = Schema.Struct({
  type: Schema.Literals(['user', 'group']).annotate({
    description: 'Whether the Box target is a user or a group.',
    jsonSchemaExamples: ['user'],
  }),
  id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The Box user or group ID. `null` when the mapping was not created\nthrough this API and is identified by email (user) or name (group)\ninstead. Skip is represented by `target: null`, not a missing `id`.\nCreate and update always send `id`.',
      jsonSchemaExamples: ['12345678'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The email address of the target. `null` when unknown.',
      jsonSchemaExamples: ['user@example.com'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The display name of the target. `null` when unknown.',
      jsonSchemaExamples: ['Jane Doe'],
    }),
  ),
}).annotate({ description: 'A Box user or group that a source subject is mapped to.' })

export type ShuttleTargetSubject = Schema.Schema.Type<typeof ShuttleTargetSubjectSchema>

export const ShuttleDiscoveredSubjectSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for the discovered subject.',
    jsonSchemaExamples: ['6a315c0754833bfc5df067bf'],
  }),
  type: Schema.Literal('shuttle_discovered_subject').annotate({
    description: 'The value will always be `shuttle_discovered_subject`.',
    jsonSchemaExamples: ['shuttle_discovered_subject'],
  }),
  job_id: Schema.String.annotate({
    description: 'The unique identifier of the shuttle job this subject belongs to.',
    jsonSchemaExamples: ['6a3ba68e810d9156194530a1'],
  }),
  revision: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The scan revision this discovered subject belongs to.',
    jsonSchemaExamples: [3],
  }),
  source: (() => {
    const M0 = ShuttleSubjectSchema
    const M1 = Schema.Unknown.annotate({ description: 'The source subject as discovered.' })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  suggested_target: Schema.optionalKey(
    Schema.Union([
      ShuttleTargetSubjectSchema,
      Schema.NullOr(
        Schema.StructWithRest(Schema.Struct({}), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
      ).annotate({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
    ]).annotate({
      description:
        'A suggested Box target inferred during the scan. `null` when no\nsuggestion was made.',
      jsonSchemaExamples: [
        { type: 'user', id: '12345678', email: 'user@example.com', name: 'Jane Doe' },
      ],
    }),
  ),
}).annotate({
  description:
    'A subject discovered on the source system during a scan, with an optional\nsuggested Box target.',
})

export type ShuttleDiscoveredSubject = Schema.Schema.Type<typeof ShuttleDiscoveredSubjectSchema>

export const ShuttleDiscoveredSubjectsSchema = Schema.Struct({
  ...Schema.Struct({
    entries: Schema.Array(ShuttleDiscoveredSubjectSchema).annotate({
      description: 'A list of discovered subjects.',
    }),
  }).fields,
  ...Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          jsonSchemaExamples: [1000],
        }),
    ),
    next_marker: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The marker for the start of the next page of results.',
        jsonSchemaExamples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
      }),
    ),
    prev_marker: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The marker for the start of the previous page of results.',
        jsonSchemaExamples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
      }),
    ),
  }).annotate({
    description: 'The part of an API response that describes marker\nbased pagination.',
  }).fields,
}).annotate({ description: 'A paginated list of subjects discovered on the source system.' })

export type ShuttleDiscoveredSubjects = Schema.Schema.Type<typeof ShuttleDiscoveredSubjectsSchema>

export const ShuttleJobPermissionConflictStrategySchema = Schema.Literals([
  'preserve_structure_restrict_sharing',
  'preserve_structure_expand_sharing',
  'preserve_sharing_modify_structure',
  'warn_permissions_conflicts',
]).annotate({
  description: 'The strategy used to resolve permission conflicts.',
  jsonSchemaExamples: ['preserve_structure_restrict_sharing'],
})

export type ShuttleJobPermissionConflictStrategy = Schema.Schema.Type<
  typeof ShuttleJobPermissionConflictStrategySchema
>

export const ShuttleJobSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for the shuttle job.',
    jsonSchemaExamples: ['6a3ba68e810d9156194530a1'],
  }),
  type: Schema.Literal('shuttle_job').annotate({
    description: 'The value will always be `shuttle_job`.',
    jsonSchemaExamples: ['shuttle_job'],
  }),
  name: Schema.String.annotate({
    description: 'The human-readable name of the shuttle job.',
    jsonSchemaExamples: ['Q4 SharePoint to Box'],
  }),
  comment: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An optional free-form comment describing the shuttle job.',
      jsonSchemaExamples: ['Migrating the finance department archives.'],
    }),
  ),
  job_type: Schema.Literals(['transfer', 'analysis']).annotate({
    description: 'The type of work the shuttle job performs.',
    jsonSchemaExamples: ['transfer'],
  }),
  state: Schema.String.annotate({
    description:
      'The current state of the shuttle job. This is an open string whose set\nof values is expected to grow; the currently documented values include\n`created`, `started`, `stopped`, `completed`, `failed`, `invalid`, and\n`unknown`. Clients should treat any value they do not recognize as\n`unknown`.',
    jsonSchemaExamples: ['created'],
  }),
  mapping_state: Schema.String.annotate({
    description:
      'The current mapping-preparation state of the job. This is an open string\nwhose set of values is expected to grow; the currently documented values\ninclude `awaiting_path_mapping`, `importing_paths`,\n`paths_import_rejected`, `paths_invalid`, `paths_ready`,\n`scanning_source`, `source_scan_failed`, `source_scan_out_of_date`,\n`awaiting_subject_mapping`, `importing_subjects`,\n`subjects_import_rejected`, `mapping_complete`, `building_map`,\n`map_build_failed`, `map_out_of_date`, and `ready`.\n`paths_import_rejected` means the last path-mapping spreadsheet was\nrejected or failed and the path mappings have not been changed since;\nit clears on the next import or the next manual path-mapping change.\n`subjects_import_rejected` means the last subject-mapping spreadsheet\nwas rejected or failed and the subject mappings have not been changed\nsince; it clears on the next import or the next manual subject-mapping\nchange.',
    jsonSchemaExamples: ['awaiting_path_mapping'],
  }),
  source_system: Schema.Struct({
    type: Schema.Literal('shuttle_system').annotate({
      description: 'The value will always be `shuttle_system`.',
      jsonSchemaExamples: ['shuttle_system'],
    }),
    id: Schema.String.annotate({
      description: 'The unique identifier for the source system.',
      jsonSchemaExamples: ['6a3ba68e810d9156194530a1'],
    }),
    name: Schema.String.annotate({
      description: 'The human-readable name of the source system.',
      jsonSchemaExamples: ['SharePoint'],
    }),
  }).annotate({ description: 'The source system the shuttle job migrates content from.' }),
  account_mapping: Schema.optionalKey(
    Schema.Struct({
      is_enabled: Schema.Boolean.annotate({
        description: 'Whether account mapping is enabled for the shuttle job.',
        jsonSchemaExamples: [true],
      }),
      permission_conflict_strategy: Schema.optionalKey(
        Schema.Union([
          ShuttleJobPermissionConflictStrategySchema,
          Schema.NullOr(
            Schema.StructWithRest(Schema.Struct({}), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
          ).annotate({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
        ]).annotate({
          description: 'The strategy used to resolve permission conflicts. `null` when\nunset.',
          jsonSchemaExamples: ['preserve_structure_restrict_sharing'],
        }),
      ),
      are_external_shares_mapped: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether external shares are mapped during the migration.',
          jsonSchemaExamples: [false],
        }),
      ),
      are_permissions_mapped: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether permissions are mapped during the migration.',
          jsonSchemaExamples: [true],
        }),
      ),
    }).annotate({
      description:
        'The account mapping configuration that controls how source identities\nand permissions are translated into Box.',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: 'A single tag associated with the shuttle job.',
        jsonSchemaExamples: ['q4'],
      }),
    ).annotate({
      description: 'A list of free-form tags associated with the shuttle job.',
      jsonSchemaExamples: [['q4', 'hr']],
    }),
  ),
  settings: Schema.optionalKey(
    Schema.Struct({
      bandwidth_limit_bytes_per_sec: Schema.optionalKey(
        Schema.NullOr(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        ).annotate({
          description:
            'The maximum transfer bandwidth in bytes per second. `null` when\nunlimited.',
          jsonSchemaExamples: [10485760],
        }),
      ),
      are_deletions_mirrored: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether deletions in the source system are mirrored in Box.',
          jsonSchemaExamples: [false],
        }),
      ),
      are_file_versions_synced: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether prior file versions are synced during the migration.',
          jsonSchemaExamples: [true],
        }),
      ),
      max_file_versions: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
          description: 'The maximum number of file versions to sync. `null` when unlimited.',
          jsonSchemaExamples: [10],
        }),
      ),
      is_overwrite_enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether existing files in Box are overwritten.',
          jsonSchemaExamples: [false],
        }),
      ),
      are_completed_mappings_skipped_on_rerun: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether mappings that already completed successfully are skipped when\nthe job is rerun.',
          jsonSchemaExamples: [true],
        }),
      ),
      is_content_scanning_enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether migrated content is scanned during the migration. Applies\nonly when the source system supports content scanning; ignored\notherwise.',
          jsonSchemaExamples: [false],
        }),
      ),
      include_shared_source_folders: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether shared folders on the source are included in the migration.\nApplies only when the source system supports shared folders; ignored\notherwise.',
          jsonSchemaExamples: [true],
        }),
      ),
      include_shared_destination_folders: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether shared folders on the destination are included in the\nmigration. Applies only when the destination system supports shared\nfolders; ignored otherwise.',
          jsonSchemaExamples: [false],
        }),
      ),
    }).annotate({ description: 'The tunable settings that control how the shuttle job runs.' }),
  ),
}).annotate({
  description:
    'A standard representation of a shuttle job. A shuttle job describes a\nmigration of content from a source system into Box, including its current\nstate, mapping-preparation state, and mapping configuration.',
})

export type ShuttleJob = Schema.Schema.Type<typeof ShuttleJobSchema>

export const ShuttleJobCreateRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description: 'The human-readable name of the shuttle job.',
    jsonSchemaExamples: ['Q4 SharePoint to Box'],
  }),
  job_type: Schema.Literals(['transfer', 'analysis']).annotate({
    description: 'The type of work the shuttle job performs.',
    jsonSchemaExamples: ['transfer'],
  }),
  source_system_id: Schema.String.annotate({
    description: 'The unique identifier of the source system to migrate from.',
    jsonSchemaExamples: ['6a3ba68e810d9156194530a1'],
  }),
  comment: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An optional free-form comment describing the shuttle job.',
      jsonSchemaExamples: ['Migrating the finance department archives.'],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: 'A single tag associated with the shuttle job.',
        jsonSchemaExamples: ['q4'],
      }),
    ).annotate({
      description: 'A list of free-form tags associated with the shuttle job.',
      jsonSchemaExamples: [['q4', 'hr']],
    }),
  ),
  account_mapping: Schema.optionalKey(
    Schema.Struct({
      is_enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether account mapping is enabled for the shuttle job. Defaults to\n`false` when `account_mapping` is omitted on create.',
          jsonSchemaExamples: [true],
        }),
      ),
      permission_conflict_strategy: Schema.optionalKey(
        Schema.Union([
          ShuttleJobPermissionConflictStrategySchema,
          Schema.NullOr(
            Schema.StructWithRest(Schema.Struct({}), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
          ).annotate({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
        ]).annotate({
          description: 'The strategy used to resolve permission conflicts. `null` when\nunset.',
          jsonSchemaExamples: ['preserve_structure_restrict_sharing'],
        }),
      ),
      are_external_shares_mapped: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether external shares are mapped during the migration.',
          jsonSchemaExamples: [false],
        }),
      ),
      are_permissions_mapped: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether permissions are mapped during the migration.',
          jsonSchemaExamples: [true],
        }),
      ),
    }).annotate({
      description:
        'The account mapping configuration that controls how source identities\nand permissions are translated into Box. When this object is omitted,\nthe job is created with `is_enabled` set to `false`.',
    }),
  ),
  settings: Schema.optionalKey(
    Schema.Struct({
      bandwidth_limit_bytes_per_sec: Schema.optionalKey(
        Schema.NullOr(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        ).annotate({
          description:
            'The maximum transfer bandwidth in bytes per second. `null` when\nunlimited.',
          jsonSchemaExamples: [10485760],
        }),
      ),
      are_deletions_mirrored: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether deletions in the source system are mirrored in Box.',
          jsonSchemaExamples: [false],
        }),
      ),
      are_file_versions_synced: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether prior file versions are synced during the migration.',
          jsonSchemaExamples: [true],
        }),
      ),
      max_file_versions: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
          description: 'The maximum number of file versions to sync. `null` when unlimited.',
          jsonSchemaExamples: [10],
        }),
      ),
      is_overwrite_enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether existing files in Box are overwritten.',
          jsonSchemaExamples: [false],
        }),
      ),
      are_completed_mappings_skipped_on_rerun: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether mappings that already completed successfully are skipped when\nthe job is rerun.',
          jsonSchemaExamples: [true],
        }),
      ),
      is_content_scanning_enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether migrated content is scanned during the migration. Applies\nonly when the source system supports content scanning; ignored\notherwise.',
          jsonSchemaExamples: [false],
        }),
      ),
      include_shared_source_folders: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether shared folders on the source are included in the migration.\nApplies only when the source system supports shared folders; ignored\notherwise.',
          jsonSchemaExamples: [true],
        }),
      ),
      include_shared_destination_folders: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether shared folders on the destination are included in the\nmigration. Applies only when the destination system supports shared\nfolders; ignored otherwise.',
          jsonSchemaExamples: [false],
        }),
      ),
    }).annotate({ description: 'The tunable settings that control how the shuttle job runs.' }),
  ),
}).annotate({ description: 'The request body used to create a new shuttle job.' })

export type ShuttleJobCreateRequest = Schema.Schema.Type<typeof ShuttleJobCreateRequestSchema>

export const ShuttleJobsSchema = Schema.Struct({
  ...Schema.Struct({
    entries: Schema.Array(ShuttleJobSchema).annotate({ description: 'A list of shuttle jobs.' }),
  }).fields,
  ...Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          jsonSchemaExamples: [1000],
        }),
    ),
    next_marker: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The marker for the start of the next page of results.',
        jsonSchemaExamples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
      }),
    ),
    prev_marker: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The marker for the start of the previous page of results.',
        jsonSchemaExamples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
      }),
    ),
  }).annotate({
    description: 'The part of an API response that describes marker\nbased pagination.',
  }).fields,
}).annotate({ description: 'A paginated list of shuttle jobs.' })

export type ShuttleJobs = Schema.Schema.Type<typeof ShuttleJobsSchema>

export const ShuttleJobScheduleTriggerByTimeSchema = Schema.Struct({
  type: Schema.Literal('by_time').annotate({
    description: 'The value will always be `by_time`.',
    jsonSchemaExamples: ['by_time'],
  }),
  start_at: Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/)).annotate(
    {
      description:
        'The local wall-clock time when the schedule should first start a\nrun, without an offset or `Z` suffix. Combined with `time_zone` to\ndetermine the instant, including DST.',
      jsonSchemaExamples: ['2026-03-16T09:00:00'],
    },
  ),
  time_zone: Schema.String.annotate({
    description:
      'The IANA time zone that gives `start_at` its calendar meaning (for\nexample `America/Los_Angeles`). Recurrence and DST transitions are\nevaluated in this zone.',
    jsonSchemaExamples: ['America/Los_Angeles'],
  }),
  repeat: Schema.Literals(['none', 'daily', 'weekly', 'weekdays', 'weekends']).annotate({
    description: 'How often the schedule repeats after `start_at`.',
    jsonSchemaExamples: ['daily'],
  }),
}).annotate({
  description:
    'A time-based trigger that starts the schedule at a wall-clock time and\noptionally repeats.',
})

export type ShuttleJobScheduleTriggerByTime = Schema.Schema.Type<
  typeof ShuttleJobScheduleTriggerByTimeSchema
>

export const ShuttleJobScheduleTriggerByJobSchema = Schema.Struct({
  type: Schema.Literal('by_job').annotate({
    description: 'The value will always be `by_job`.',
    jsonSchemaExamples: ['by_job'],
  }),
  triggered_by_job_id: Schema.String.annotate({
    description: 'The unique identifier of the shuttle job whose run starts this\nschedule.',
    jsonSchemaExamples: ['8d2ca68e810d9156194530c3'],
  }),
  last_run_condition: Schema.Literals(['always', 'on_success', 'on_finish']).annotate({
    description:
      'When this schedule should start a run relative to the last run of\nthe triggering job.',
    jsonSchemaExamples: ['on_success'],
  }),
}).annotate({
  description:
    "A job-based trigger that starts this schedule after another shuttle\njob's run meets a condition.",
})

export type ShuttleJobScheduleTriggerByJob = Schema.Schema.Type<
  typeof ShuttleJobScheduleTriggerByJobSchema
>

export const ShuttleJobScheduleTriggerSchema = Schema.Union([
  ShuttleJobScheduleTriggerByTimeSchema,
  ShuttleJobScheduleTriggerByJobSchema,
]).annotate({
  description:
    'When a shuttle job schedule should start a run. Exactly one trigger\nvariant is present, discriminated by `type`.',
})

export type ShuttleJobScheduleTrigger = Schema.Schema.Type<typeof ShuttleJobScheduleTriggerSchema>

export const ShuttleJobScheduleSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for the shuttle job schedule.',
    jsonSchemaExamples: ['7c1ba68e810d9156194530b2'],
  }),
  type: Schema.Literal('shuttle_job_schedule').annotate({
    description: 'The value will always be `shuttle_job_schedule`.',
    jsonSchemaExamples: ['shuttle_job_schedule'],
  }),
  job_id: Schema.String.annotate({
    description: 'The unique identifier of the shuttle job this schedule belongs to.',
    jsonSchemaExamples: ['6a3ba68e810d9156194530a1'],
  }),
  state: Schema.Literals(['enabled', 'paused']).annotate({
    description: 'Whether the schedule is active.',
    jsonSchemaExamples: ['enabled'],
  }),
  run_mode: Schema.Literals(['transfer', 'simulation', 'analysis']).annotate({
    description: 'The kind of run the schedule starts. `scan` is not a valid schedule\nrun mode.',
    jsonSchemaExamples: ['transfer'],
  }),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An optional human-readable description of the schedule.',
      jsonSchemaExamples: ['Nightly finance share replay.'],
    }),
  ),
  last_attempt_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'When the schedule last attempted to start a run. `null` when the\nschedule has never started a run.',
      jsonSchemaExamples: ['2026-03-16T09:00:12Z'],
    }),
  ),
  trigger: ShuttleJobScheduleTriggerSchema,
}).annotate({
  description:
    "A schedule that starts runs of a shuttle job. A schedule is either\ntime-based or triggered by another job's run. Schedules cannot start a\nrun in `scan` mode.",
})

export type ShuttleJobSchedule = Schema.Schema.Type<typeof ShuttleJobScheduleSchema>

export const ShuttleJobScheduleCreateRequestSchema = Schema.Struct({
  job_id: Schema.String.annotate({
    description: 'The unique identifier of the shuttle job this schedule belongs to.',
    jsonSchemaExamples: ['6a3ba68e810d9156194530a1'],
  }),
  run_mode: Schema.Literals(['transfer', 'simulation', 'analysis']).annotate({
    description: 'The kind of run the schedule starts. `scan` is not a valid schedule\nrun mode.',
    jsonSchemaExamples: ['transfer'],
  }),
  state: Schema.Literals(['enabled', 'paused'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('enabled')))
    .annotate({
      description: 'Whether the schedule is active. When omitted, defaults to `enabled`.',
      jsonSchemaExamples: ['enabled'],
    }),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An optional human-readable description of the schedule.',
      jsonSchemaExamples: ['Nightly finance share replay.'],
    }),
  ),
  trigger: ShuttleJobScheduleTriggerSchema,
}).annotate({ description: 'The request body used to create a shuttle job schedule.' })

export type ShuttleJobScheduleCreateRequest = Schema.Schema.Type<
  typeof ShuttleJobScheduleCreateRequestSchema
>

export const ShuttleJobSchedulesSchema = Schema.Struct({
  ...Schema.Struct({
    entries: Schema.Array(ShuttleJobScheduleSchema).annotate({
      description: 'A list of shuttle job schedules.',
    }),
  }).fields,
  ...Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          jsonSchemaExamples: [1000],
        }),
    ),
    next_marker: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The marker for the start of the next page of results.',
        jsonSchemaExamples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
      }),
    ),
    prev_marker: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The marker for the start of the previous page of results.',
        jsonSchemaExamples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
      }),
    ),
  }).annotate({
    description: 'The part of an API response that describes marker\nbased pagination.',
  }).fields,
}).annotate({ description: 'A paginated list of shuttle job schedules.' })

export type ShuttleJobSchedules = Schema.Schema.Type<typeof ShuttleJobSchedulesSchema>

export const ShuttleJobScheduleUpdateRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    state: Schema.optionalKey(
      Schema.Literals(['enabled', 'paused']).annotate({
        description: 'Whether the schedule is active.',
        jsonSchemaExamples: ['paused'],
      }),
    ),
    run_mode: Schema.optionalKey(
      Schema.Literals(['transfer', 'simulation', 'analysis']).annotate({
        description:
          'The kind of run the schedule starts. `scan` is not a valid schedule\nrun mode.',
        jsonSchemaExamples: ['simulation'],
      }),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'An optional human-readable description of the schedule.',
        jsonSchemaExamples: ['Nightly finance share replay.'],
      }),
    ),
    trigger: Schema.optionalKey(ShuttleJobScheduleTriggerSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).length >= 1))
  .annotate({
    description:
      'The request body used to update an existing shuttle job schedule. Only\nthe fields supplied in the request body are changed.',
  })

export type ShuttleJobScheduleUpdateRequest = Schema.Schema.Type<
  typeof ShuttleJobScheduleUpdateRequestSchema
>

export const ShuttleJobStartRequestSchema = Schema.Struct({
  mode: Schema.optionalKey(
    Schema.Literals(['transfer', 'simulation', 'scan', 'analysis']).annotate({
      description: 'The run mode. Defaults to simulation when omitted.',
      jsonSchemaExamples: ['simulation'],
    }),
  ),
}).annotate({ description: 'The request body used to start a shuttle job.' })

export type ShuttleJobStartRequest = Schema.Schema.Type<typeof ShuttleJobStartRequestSchema>

export const ShuttleJobUpdateRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description: 'The human-readable name of the shuttle job.',
        jsonSchemaExamples: ['Q4 SharePoint to Box'],
      }),
    ),
    comment: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'An optional free-form comment describing the shuttle job.',
        jsonSchemaExamples: ['Migrating the finance department archives.'],
      }),
    ),
    tags: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({
          description: 'A single tag associated with the shuttle job.',
          jsonSchemaExamples: ['q4'],
        }),
      ).annotate({
        description: 'A list of free-form tags associated with the shuttle job.',
        jsonSchemaExamples: [['q4', 'hr']],
      }),
    ),
    account_mapping: Schema.optionalKey(
      Schema.Struct({
        is_enabled: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether account mapping is enabled for the shuttle job.',
            jsonSchemaExamples: [true],
          }),
        ),
        permission_conflict_strategy: Schema.optionalKey(
          Schema.Union([
            ShuttleJobPermissionConflictStrategySchema,
            Schema.NullOr(
              Schema.StructWithRest(Schema.Struct({}), [
                Schema.Record(Schema.String, Schema.Unknown),
              ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
            ).annotate({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
          ]).annotate({
            description: 'The strategy used to resolve permission conflicts. `null` when\nunset.',
            jsonSchemaExamples: ['preserve_structure_restrict_sharing'],
          }),
        ),
        are_external_shares_mapped: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether external shares are mapped during the migration.',
            jsonSchemaExamples: [false],
          }),
        ),
        are_permissions_mapped: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether permissions are mapped during the migration.',
            jsonSchemaExamples: [true],
          }),
        ),
      }).annotate({
        description:
          'The account mapping configuration that controls how source identities\nand permissions are translated into Box.',
      }),
    ),
    settings: Schema.optionalKey(
      Schema.Struct({
        bandwidth_limit_bytes_per_sec: Schema.optionalKey(
          Schema.NullOr(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ).annotate({
            description:
              'The maximum transfer bandwidth in bytes per second. `null` when\nunlimited.',
            jsonSchemaExamples: [10485760],
          }),
        ),
        are_deletions_mirrored: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether deletions in the source system are mirrored in Box.',
            jsonSchemaExamples: [false],
          }),
        ),
        are_file_versions_synced: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether prior file versions are synced during the migration.',
            jsonSchemaExamples: [true],
          }),
        ),
        max_file_versions: Schema.optionalKey(
          Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
            description: 'The maximum number of file versions to sync. `null` when unlimited.',
            jsonSchemaExamples: [10],
          }),
        ),
        is_overwrite_enabled: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether existing files in Box are overwritten.',
            jsonSchemaExamples: [false],
          }),
        ),
        are_completed_mappings_skipped_on_rerun: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Whether mappings that already completed successfully are skipped when\nthe job is rerun.',
            jsonSchemaExamples: [true],
          }),
        ),
        is_content_scanning_enabled: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Whether migrated content is scanned during the migration. Applies\nonly when the source system supports content scanning; ignored\notherwise.',
            jsonSchemaExamples: [false],
          }),
        ),
        include_shared_source_folders: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Whether shared folders on the source are included in the migration.\nApplies only when the source system supports shared folders; ignored\notherwise.',
            jsonSchemaExamples: [true],
          }),
        ),
        include_shared_destination_folders: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Whether shared folders on the destination are included in the\nmigration. Applies only when the destination system supports shared\nfolders; ignored otherwise.',
            jsonSchemaExamples: [false],
          }),
        ),
      }).annotate({ description: 'The tunable settings that control how the shuttle job runs.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).length >= 1))
  .annotate({
    description:
      'The request body used to update an existing shuttle job. Only the fields\nsupplied in the request body are changed.',
  })

export type ShuttleJobUpdateRequest = Schema.Schema.Type<typeof ShuttleJobUpdateRequestSchema>

export const ShuttleMappingErrorSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for the mapping error.',
    jsonSchemaExamples: ['6a3ba7c02ea17bc9461eeacf'],
  }),
  type: Schema.Literal('shuttle_mapping_error').annotate({
    description: 'The value will always be `shuttle_mapping_error`.',
    jsonSchemaExamples: ['shuttle_mapping_error'],
  }),
  job_id: Schema.String.annotate({
    description: 'The unique identifier of the shuttle job this error belongs to.',
    jsonSchemaExamples: ['6a3ba68e810d9156194530a1'],
  }),
  revision: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'The mapping revision this error belongs to.',
    jsonSchemaExamples: [3],
  }),
  category: Schema.String.annotate({
    description:
      'The category of mapping work that produced the error. This is an open\nstring whose set of values can grow.',
    jsonSchemaExamples: ['path'],
  }),
  path: Schema.String.annotate({
    description: 'The path or subject that the mapping error refers to.',
    jsonSchemaExamples: ['/Shared Documents/Projects'],
  }),
  messages: Schema.Array(
    Schema.String.annotate({ jsonSchemaExamples: ['The source path could not be resolved.'] }),
  )
    .check(Schema.isMinLength(1))
    .annotate({
      description: 'Human-readable messages describing the mapping error.',
      jsonSchemaExamples: [['The source path could not be resolved.']],
    }),
}).annotate({
  description:
    'A problem encountered while preparing path, subject, or permission\nmappings for a shuttle job.',
})

export type ShuttleMappingError = Schema.Schema.Type<typeof ShuttleMappingErrorSchema>

export const ShuttleMappingErrorsSchema = Schema.Struct({
  ...Schema.Struct({
    entries: Schema.Array(ShuttleMappingErrorSchema).annotate({
      description: 'A list of shuttle mapping errors.',
    }),
  }).fields,
  ...Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          jsonSchemaExamples: [1000],
        }),
    ),
    next_marker: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The marker for the start of the next page of results.',
        jsonSchemaExamples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
      }),
    ),
    prev_marker: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The marker for the start of the previous page of results.',
        jsonSchemaExamples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
      }),
    ),
  }).annotate({
    description: 'The part of an API response that describes marker\nbased pagination.',
  }).fields,
}).annotate({ description: 'A paginated list of shuttle mapping errors.' })

export type ShuttleMappingErrors = Schema.Schema.Type<typeof ShuttleMappingErrorsSchema>

export const ShuttlePathEntryAccountScopeSchema = Schema.Struct({
  type: Schema.Literal('account').annotate({
    description: 'The value will always be `account`.',
    jsonSchemaExamples: ['account'],
  }),
  id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The platform-native identifier of the account that owns this entry.\n`null` when the system does not provide one. This is not the path\nentry `id`. Maps to `account.id` on an account-scoped path mapping\nlocation.',
      jsonSchemaExamples: ['123456'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The email of the account that owns this entry. This is a\nsystem-native identifier and is not always an RFC 5322 address.\n`null` when unknown. Maps to `account.email` on an account-scoped\npath mapping location.',
      jsonSchemaExamples: ['user@example.com'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The display name of the account that owns this entry. `null` when\nunknown. Maps to `account.name` on an account-scoped path mapping\nlocation.',
      jsonSchemaExamples: ['Jane Doe'],
    }),
  ),
}).annotate({
  description:
    'The mapping scope of a path entry that lives under a user or service\naccount. `type` is the discriminator. The remaining fields are the\naccount itself, flattened onto this object — they are not a nested\n`account` wrapper. `id` here is the account identifier, not the path\nentry `id`. Copy these fields onto `account` when creating an\naccount-scoped path mapping.',
})

export type ShuttlePathEntryAccountScope = Schema.Schema.Type<
  typeof ShuttlePathEntryAccountScopeSchema
>

export const ShuttlePathEntrySharedSpaceScopeSchema = Schema.Struct({
  type: Schema.Literal('shared_space').annotate({
    description: 'The value will always be `shared_space`.',
    jsonSchemaExamples: ['shared_space'],
  }),
  space: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The display name of the shared container this entry belongs to.\n`null` when the system has a single implicit container. Maps to\n`space` on a shared-space path mapping location.',
      jsonSchemaExamples: ['HR Team Site'],
    }),
  ),
}).annotate({
  description:
    'The mapping scope of a path entry that lives under a shared container\nsuch as a site, team drive, bucket, or file share. `type` is the\ndiscriminator. Copy `space` onto a shared-space path mapping location\nwhen creating a mapping from this row.',
})

export type ShuttlePathEntrySharedSpaceScope = Schema.Schema.Type<
  typeof ShuttlePathEntrySharedSpaceScopeSchema
>

export const ShuttlePathEntryScopeSchema = Schema.Union([
  ShuttlePathEntryAccountScopeSchema,
  ShuttlePathEntrySharedSpaceScopeSchema,
]).annotate({
  description:
    'Which mapping namespace this path entry belongs to. Discriminated by\n`type`: `account` flattens the owning account onto the object;\n`shared_space` carries the shared container name. File versus folder\nis not part of scope. Use `is_directory` on the path entry.',
})

export type ShuttlePathEntryScope = Schema.Schema.Type<typeof ShuttlePathEntryScopeSchema>

export const ShuttlePathEntrySchema = Schema.Struct({
  id: Schema.String.annotate({
    description:
      'The unique identifier of this browse row. This is not the account\nidentifier; when `scope.type` is `account`, the account identifier is\n`scope.id`.',
    jsonSchemaExamples: ['6a3ba7c02ea17bc9461eeacf'],
  }),
  type: Schema.Literal('shuttle_path_entry').annotate({
    description: 'The value will always be `shuttle_path_entry`.',
    jsonSchemaExamples: ['shuttle_path_entry'],
  }),
  name: Schema.String.annotate({
    description: 'The display name of the path entry.',
    jsonSchemaExamples: ['Projects'],
  }),
  path: Schema.String.annotate({
    description: 'The human-readable path of the entry.',
    jsonSchemaExamples: ['/Shared Documents/Projects'],
  }),
  path_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The system-native identifier of the path. `null` when the selected\nsystem does not provide one. Maps to `path_id` on a path mapping\nlocation.',
      jsonSchemaExamples: ['01ABCDEF23456789'],
    }),
  ),
  parent_path: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The human-readable path of the parent entry, or `null` for a root\nentry.',
      jsonSchemaExamples: ['/Shared Documents'],
    }),
  ),
  scope: (() => {
    const M0 = ShuttlePathEntryScopeSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The mapping namespace of this entry. Exactly one variant is\npresent, discriminated by `type`. An `account` scope is the\nowning account flattened onto the object. A `shared_space`\nscope carries the container name. Whether the entry is a file\nor a folder is indicated by `is_directory`, not by `scope`.',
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  })().annotate({ jsonSchemaExamples: [{ type: 'shared_space', space: 'HR Team Site' }] }),
  is_directory: Schema.Boolean.annotate({
    description:
      'Whether the entry is a directory (`true`) or a single file\n(`false`). Maps to `is_directory` on a path mapping location.',
    jsonSchemaExamples: [true],
  }),
  can_map: Schema.Boolean.annotate({
    description: 'Whether the entry can be selected in a path mapping.',
    jsonSchemaExamples: [true],
  }),
}).annotate({
  description:
    'A browsable entry on the source or target system used to build shuttle\npath mappings. Shared fields describe the node. `scope` is a\ndiscriminated object that identifies the mapping namespace so a path\nmapping can be created from this row without extra browse state.',
})

export type ShuttlePathEntry = Schema.Schema.Type<typeof ShuttlePathEntrySchema>

export const ShuttlePathEntriesSchema = Schema.Struct({
  ...Schema.Struct({
    entries: Schema.Array(ShuttlePathEntrySchema).annotate({
      description: 'A list of shuttle path entries.',
    }),
  }).fields,
  ...Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          jsonSchemaExamples: [1000],
        }),
    ),
    next_marker: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The marker for the start of the next page of results.',
        jsonSchemaExamples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
      }),
    ),
    prev_marker: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The marker for the start of the previous page of results.',
        jsonSchemaExamples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
      }),
    ),
  }).annotate({
    description: 'The part of an API response that describes marker\nbased pagination.',
  }).fields,
}).annotate({ description: 'A paginated list of shuttle path entries.' })

export type ShuttlePathEntries = Schema.Schema.Type<typeof ShuttlePathEntriesSchema>

export const ShuttlePathMappingAccountSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The platform-native identifier of the account. `null` when the system\ndoes not provide one.',
      jsonSchemaExamples: ['123456'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The email address of the account. `null` when unknown.',
      jsonSchemaExamples: ['admin@company.box.com'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The display name of the account. `null` when unknown.',
      jsonSchemaExamples: ['Box Admin'],
    }),
  ),
}).annotate({ description: 'The account that owns an account-scoped path mapping location.' })

export type ShuttlePathMappingAccount = Schema.Schema.Type<typeof ShuttlePathMappingAccountSchema>

export const ShuttlePathMappingAccountLocationSchema = Schema.Struct({
  type: Schema.Literal('account').annotate({
    description: 'The value will always be `account`.',
    jsonSchemaExamples: ['account'],
  }),
  path: Schema.String.annotate({
    description: 'The human-readable path relative to the account root.',
    jsonSchemaExamples: ['/HR Migration'],
  }),
  path_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The stable identifier of the location. `null` when the system does not\nprovide one.',
      jsonSchemaExamples: ['1234567890'],
    }),
  ),
  account: Schema.optionalKey(
    (() => {
      const M0 = ShuttlePathMappingAccountSchema
      const M1 = Schema.Unknown.annotate({ description: 'The account that owns this location.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  is_directory: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether the location is a directory. `null` when unknown.',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({ description: 'A path mapping location scoped to a user or service account.' })

export type ShuttlePathMappingAccountLocation = Schema.Schema.Type<
  typeof ShuttlePathMappingAccountLocationSchema
>

export const ShuttlePathMappingSharedSpaceLocationSchema = Schema.Struct({
  type: Schema.Literal('shared_space').annotate({
    description: 'The value will always be `shared_space`.',
    jsonSchemaExamples: ['shared_space'],
  }),
  space: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The display name of the shared container. `null` when the system has a\nsingle implicit container.',
      jsonSchemaExamples: ['HR Team Site'],
    }),
  ),
  path: Schema.String.annotate({
    description: 'The human-readable path relative to the shared container.',
    jsonSchemaExamples: ['/Shared Documents'],
  }),
  path_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The stable identifier of the location. `null` when the system does not\nprovide one.',
      jsonSchemaExamples: ['sp-folder-001'],
    }),
  ),
  is_directory: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether the location is a directory. `null` when unknown.',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({
  description:
    'A path mapping location scoped to a shared container such as a site, team\ndrive, bucket, or file share.',
})

export type ShuttlePathMappingSharedSpaceLocation = Schema.Schema.Type<
  typeof ShuttlePathMappingSharedSpaceLocationSchema
>

export const ShuttlePathMappingLocationSchema = Schema.Union([
  ShuttlePathMappingAccountLocationSchema,
  ShuttlePathMappingSharedSpaceLocationSchema,
]).annotate({
  description: 'One side of a path mapping. The object shape is determined by `type`.',
})

export type ShuttlePathMappingLocation = Schema.Schema.Type<typeof ShuttlePathMappingLocationSchema>

export const ShuttlePathMappingSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for the shuttle path mapping.',
    jsonSchemaExamples: ['6a3ba7a24ea17bc9461eeacd'],
  }),
  type: Schema.Literal('shuttle_path_mapping').annotate({
    description: 'The value will always be `shuttle_path_mapping`.',
    jsonSchemaExamples: ['shuttle_path_mapping'],
  }),
  job_id: Schema.String.annotate({
    description: 'The unique identifier of the shuttle job this mapping belongs to.',
    jsonSchemaExamples: ['6a3ba68e810d9156194530a1'],
  }),
  is_path_skipped: Schema.Boolean.annotate({
    description: 'Whether this source path is skipped during the migration.',
    jsonSchemaExamples: [false],
  }),
  source: (() => {
    const M0 = ShuttlePathMappingLocationSchema
    const M1 = Schema.Unknown.annotate({ description: 'The source location being mapped.' })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  target: Schema.optionalKey(
    Schema.Union([
      ShuttlePathMappingLocationSchema,
      Schema.NullOr(
        Schema.StructWithRest(Schema.Struct({}), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
      ).annotate({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
    ]).annotate({
      description:
        'The destination location. `null` when the source path is skipped or\nthe job has no destination, such as an analysis job.',
      jsonSchemaExamples: [
        {
          type: 'account',
          path: '/HR Migration',
          path_id: '1234567890',
          account: { id: '123456', email: 'admin@company.box.com', name: 'Box Admin' },
          is_directory: true,
        },
      ],
    }),
  ),
}).annotate({
  description:
    'A standard representation of a shuttle path mapping. A path mapping\nconnects a source location on the migrated system to a destination in Box,\nor marks the source path as skipped.',
})

export type ShuttlePathMapping = Schema.Schema.Type<typeof ShuttlePathMappingSchema>

export const ShuttlePathMappingAccountInputSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The platform-native identifier of the account.',
        jsonSchemaExamples: ['123456'],
      }),
    ),
    email: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The email address of the account.',
        jsonSchemaExamples: ['admin@company.box.com'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).length >= 1),
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'email'].includes(key))),
  )
  .annotate({
    description:
      'The account that owns an account-scoped path mapping location. Provide at\nleast one of `id` or `email`.',
  })

export type ShuttlePathMappingAccountInput = Schema.Schema.Type<
  typeof ShuttlePathMappingAccountInputSchema
>

export const ShuttlePathMappingAccountLocationInputSchema = Schema.Struct({
  type: Schema.Literal('account').annotate({
    description: 'The value will always be `account`.',
    jsonSchemaExamples: ['account'],
  }),
  path: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description: 'The human-readable path relative to the account root.',
    jsonSchemaExamples: ['/Shared Documents'],
  }),
  path_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An optional stable identifier of the location, when obtained from\nbrowsing.',
      jsonSchemaExamples: ['sp-folder-001'],
    }),
  ),
  account: (() => {
    const M0 = ShuttlePathMappingAccountInputSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The account that owns this location. Provide at least one of `id`\nor `email`.',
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  is_directory: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the location is a directory. When set, the destination must be\nthe same kind of object.',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({
  description:
    'An account-scoped source location supplied when creating or updating a path\nmapping.',
})

export type ShuttlePathMappingAccountLocationInput = Schema.Schema.Type<
  typeof ShuttlePathMappingAccountLocationInputSchema
>

export const ShuttlePathMappingAccountLocationTargetInputSchema = Schema.Struct({
  type: Schema.Literal('account').annotate({
    description: 'The value will always be `account`.',
    jsonSchemaExamples: ['account'],
  }),
  path: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description: 'The human-readable path relative to the account root.',
    jsonSchemaExamples: ['/HR Migration'],
  }),
  path_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An optional stable identifier of the location, when obtained from\nbrowsing.',
      jsonSchemaExamples: ['1234567890'],
    }),
  ),
  account: (() => {
    const M0 = ShuttlePathMappingAccountInputSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The account that owns this location. Provide at least one of `id`\nor `email`.',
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({
  description:
    'An account-scoped destination location supplied when creating or updating a\npath mapping.',
})

export type ShuttlePathMappingAccountLocationTargetInput = Schema.Schema.Type<
  typeof ShuttlePathMappingAccountLocationTargetInputSchema
>

export const ShuttlePathMappingSharedSpaceLocationInputSchema = Schema.Struct({
  type: Schema.Literal('shared_space').annotate({
    description: 'The value will always be `shared_space`.',
    jsonSchemaExamples: ['shared_space'],
  }),
  space: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The display name of the shared container. Required for systems with\nmultiple containers.',
      jsonSchemaExamples: ['HR Team Site'],
    }),
  ),
  path: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description: 'The human-readable path relative to the shared container.',
    jsonSchemaExamples: ['/Shared Documents'],
  }),
  path_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An optional stable identifier of the location, when obtained from\nbrowsing.',
      jsonSchemaExamples: ['sp-folder-001'],
    }),
  ),
  is_directory: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the location is a directory. When set, the destination must be\nthe same kind of object.',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({
  description:
    'A shared-container source location supplied when creating or updating a\npath mapping.',
})

export type ShuttlePathMappingSharedSpaceLocationInput = Schema.Schema.Type<
  typeof ShuttlePathMappingSharedSpaceLocationInputSchema
>

export const ShuttlePathMappingLocationInputSchema = Schema.Union([
  ShuttlePathMappingAccountLocationInputSchema,
  ShuttlePathMappingSharedSpaceLocationInputSchema,
]).annotate({
  description:
    'A source location supplied when creating or updating a path mapping. The\nobject shape is determined by `type`.',
})

export type ShuttlePathMappingLocationInput = Schema.Schema.Type<
  typeof ShuttlePathMappingLocationInputSchema
>

export const ShuttlePathMappingSharedSpaceLocationTargetInputSchema = Schema.Struct({
  type: Schema.Literal('shared_space').annotate({
    description: 'The value will always be `shared_space`.',
    jsonSchemaExamples: ['shared_space'],
  }),
  space: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The display name of the shared container. Required for systems with\nmultiple containers.',
      jsonSchemaExamples: ['HR Team Site'],
    }),
  ),
  path: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description: 'The human-readable path relative to the shared container.',
    jsonSchemaExamples: ['/HR Migration'],
  }),
  path_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An optional stable identifier of the location, when obtained from\nbrowsing.',
      jsonSchemaExamples: ['1234567890'],
    }),
  ),
}).annotate({
  description:
    'A shared-container destination location supplied when creating or updating\na path mapping.',
})

export type ShuttlePathMappingSharedSpaceLocationTargetInput = Schema.Schema.Type<
  typeof ShuttlePathMappingSharedSpaceLocationTargetInputSchema
>

export const ShuttlePathMappingTargetLocationInputSchema = Schema.Union([
  ShuttlePathMappingAccountLocationTargetInputSchema,
  ShuttlePathMappingSharedSpaceLocationTargetInputSchema,
]).annotate({
  description:
    'A destination location supplied when creating or updating a path mapping.\nThe object shape is determined by `type`. Destination input does not\ninclude `is_directory`; that flag is taken from the source.',
})

export type ShuttlePathMappingTargetLocationInput = Schema.Schema.Type<
  typeof ShuttlePathMappingTargetLocationInputSchema
>

export const ShuttlePathMappingCreateRequestSchema = Schema.Struct({
  job_id: Schema.String.annotate({
    description: 'The unique identifier of the shuttle job this mapping belongs to.',
    jsonSchemaExamples: ['6a3ba68e810d9156194530a1'],
  }),
  is_path_skipped: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether this source path should be skipped during the migration.\nDefaults to `false`.',
    jsonSchemaExamples: [false],
  }),
  source: (() => {
    const M0 = ShuttlePathMappingLocationInputSchema
    const M1 = Schema.Unknown.annotate({ description: 'The source location to migrate from.' })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  target: Schema.optionalKey(
    Schema.Union([
      ShuttlePathMappingTargetLocationInputSchema,
      Schema.NullOr(
        Schema.StructWithRest(Schema.Struct({}), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
      ).annotate({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
    ]).annotate({
      description:
        'The destination location to migrate to. Omit or set to `null` when the\nsource path is skipped.',
      jsonSchemaExamples: [
        { type: 'account', path: '/HR Migration', account: { email: 'admin@company.box.com' } },
      ],
    }),
  ),
}).annotate({ description: 'The request body used to create a new shuttle path mapping.' })

export type ShuttlePathMappingCreateRequest = Schema.Schema.Type<
  typeof ShuttlePathMappingCreateRequestSchema
>

export const ShuttlePathMappingImportCreateRequestSchema = Schema.Struct({
  job_id: Schema.String.annotate({
    description: 'The unique identifier of the shuttle job whose path mappings are\nreplaced.',
    jsonSchemaExamples: ['6a3ba68e810d9156194530a1'],
  }),
  file_id: Schema.String.annotate({
    description:
      'The unique identifier of the Box file holding the mapping workbook. The\nfile is read as the calling user, so it must live somewhere that user can\ndownload from.',
    jsonSchemaExamples: ['12345678901'],
  }),
}).annotate({
  description:
    "The request body used to import a shuttle job's path mappings from a\nspreadsheet already stored in Box.",
})

export type ShuttlePathMappingImportCreateRequest = Schema.Schema.Type<
  typeof ShuttlePathMappingImportCreateRequestSchema
>

export const ShuttlePathMappingsSchema = Schema.Struct({
  ...Schema.Struct({
    entries: Schema.Array(ShuttlePathMappingSchema).annotate({
      description: 'A list of shuttle path mappings.',
    }),
  }).fields,
  ...Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          jsonSchemaExamples: [1000],
        }),
    ),
    next_marker: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The marker for the start of the next page of results.',
        jsonSchemaExamples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
      }),
    ),
    prev_marker: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The marker for the start of the previous page of results.',
        jsonSchemaExamples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
      }),
    ),
  }).annotate({
    description: 'The part of an API response that describes marker\nbased pagination.',
  }).fields,
}).annotate({ description: 'A paginated list of shuttle path mappings.' })

export type ShuttlePathMappings = Schema.Schema.Type<typeof ShuttlePathMappingsSchema>

export const ShuttlePathMappingUpdateRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    is_path_skipped: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether this source path should be skipped during the migration.',
        jsonSchemaExamples: [true],
      }),
    ),
    source: Schema.optionalKey(
      (() => {
        const M0 = ShuttlePathMappingLocationInputSchema
        const M1 = Schema.Unknown.annotate({ description: 'The source location to migrate from.' })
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    target: Schema.optionalKey(
      Schema.Union([
        ShuttlePathMappingTargetLocationInputSchema,
        Schema.NullOr(
          Schema.StructWithRest(Schema.Struct({}), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
        ).annotate({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
      ]).annotate({
        description:
          'The destination location to migrate to. Set to `null` to clear the\ndestination, for example when skipping the source path.',
        jsonSchemaExamples: [
          { type: 'account', path: '/HR Migration', account: { email: 'admin@company.box.com' } },
        ],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).length >= 1))
  .annotate({
    description:
      'The request body used to update an existing shuttle path mapping. Only the\nfields supplied in the request body are changed. `job_id`, `id`, and `type`\nare immutable.',
  })

export type ShuttlePathMappingUpdateRequest = Schema.Schema.Type<
  typeof ShuttlePathMappingUpdateRequestSchema
>

export const ShuttleReportOutputSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier of the generated Box file or folder.',
    jsonSchemaExamples: ['12345678'],
  }),
  type: Schema.Literals(['file', 'folder']).annotate({
    description: 'The Box object type of the generated file or folder.',
    jsonSchemaExamples: ['file'],
  }),
}).annotate({ description: 'A reference to the generated Box file or folder.' })

export type ShuttleReportOutput = Schema.Schema.Type<typeof ShuttleReportOutputSchema>

export const ShuttleReportSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for the shuttle report.',
    jsonSchemaExamples: ['6a3ba8d14f2c91e8370b4d12'],
  }),
  type: Schema.Literal('shuttle_report').annotate({
    description: 'The value will always be `shuttle_report`.',
    jsonSchemaExamples: ['shuttle_report'],
  }),
  run_id: Schema.String.annotate({
    description: 'The unique identifier of the shuttle run this report was generated\nfor.',
    jsonSchemaExamples: ['6a3ba68e810d9156194530a1:42'],
  }),
  status: Schema.String.annotate({
    description:
      'The generation status of the report. This is an open string whose set\nof values is expected to grow; the currently documented values include\n`pending`, `processing`, `complete`, `failed`, `canceled`, and\n`unknown`. Keep polling `pending` and `processing`. Stop on\n`complete`, `failed`, `canceled`, and `unknown`. Treat any value that\nis not recognized the same as `unknown`: do not fail parsing, and do\nnot keep polling.',
    jsonSchemaExamples: ['complete'],
  }),
  format: Schema.Literals(['xlsx', 'csv']).annotate({
    description: 'The output file format of the report.',
    jsonSchemaExamples: ['xlsx'],
  }),
  sections: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: 'A section included in the report.',
        jsonSchemaExamples: ['event_log'],
      }),
    )
      .check(Schema.isMinLength(1))
      .annotate({
        description:
          'The sections included in the report. Echoes the sections requested on\ncreate. This is an open list whose set of values is expected to grow;\nthe currently documented values include `files_and_folders`,\n`event_log`, `transfer_overview`, `source_users`, `target_users`,\n`source_collaborators`, `target_collaborators`,\n`source_collaborations`, and `target_collaborations`. Omitted on\nolder reports that have no stored section list. New reports always\ninclude this field.',
        jsonSchemaExamples: [['event_log', 'transfer_overview']],
      }),
  ),
  users_scope: Schema.optionalKey(
    Schema.Literals(['migrated', 'all']).annotate({
      description: 'Which users are included in user-related report sections.',
      jsonSchemaExamples: ['migrated'],
    }),
  ),
  output: Schema.Union([
    ShuttleReportOutputSchema,
    Schema.NullOr(
      Schema.StructWithRest(Schema.Struct({}), [
        Schema.Record(Schema.String, Schema.Unknown),
      ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
    ).annotate({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
  ]).annotate({
    description:
      'The generated Box file or folder. Always present; `null` until\n`status` is `complete`.',
    jsonSchemaExamples: [{ id: '12345678', type: 'file' }],
  }),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When report generation was requested.',
      jsonSchemaExamples: ['2026-03-15T06:35:00Z'],
    }),
  ),
  completed_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'When report generation finished. Always present; `null` while\ngeneration is still in progress.',
    jsonSchemaExamples: ['2026-03-15T06:36:12Z'],
  }),
}).annotate({
  description:
    'A report generated asynchronously for a shuttle job run. Keep polling\nwhile `status` is `pending` or `processing`. Stop when `status` is\n`complete`, `failed`, `canceled`, or `unknown`. The generated Box file\nor folder is `null` until generation finishes.',
})

export type ShuttleReport = Schema.Schema.Type<typeof ShuttleReportSchema>

export const ShuttleReportCreateRequestSchema = Schema.Struct({
  run_id: Schema.String.annotate({
    description: 'The unique identifier of the shuttle run to generate a report for.',
    jsonSchemaExamples: ['6a3ba68e810d9156194530a1:42'],
  }),
  format: Schema.Literals(['xlsx', 'csv']).annotate({
    description: 'The output file format of the report.',
    jsonSchemaExamples: ['xlsx'],
  }),
  sections: Schema.Array(
    Schema.String.annotate({
      description: 'A section to include in the report.',
      jsonSchemaExamples: ['event_log'],
    }),
  )
    .check(Schema.isMinLength(1))
    .annotate({
      description:
        "The sections to include in the report. Must be a non-empty subset of\nthe run's `available_report_sections`. This is an open list whose set\nof values is expected to grow; the currently documented values include\n`files_and_folders`, `event_log`, `transfer_overview`, `source_users`,\n`target_users`, `source_collaborators`, `target_collaborators`,\n`source_collaborations`, and `target_collaborations`.",
      jsonSchemaExamples: [['event_log', 'transfer_overview']],
    }),
  users_scope: Schema.Literals(['migrated', 'all'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('migrated')))
    .annotate({
      description:
        'Which users to include in user-related report sections. Defaults to\n`migrated` when omitted.',
      jsonSchemaExamples: ['migrated'],
    }),
}).annotate({
  description:
    'The request body used to generate a report for a shuttle run. Generation\nis asynchronous: the created report is returned immediately in `pending`\nor `processing` status. Poll `GET /shuttle_reports/{shuttle_report_id}`\nwhile `status` is `pending` or `processing`. Stop when `status` is\n`complete`, `failed`, `canceled`, or `unknown`. Repeating this request\nwith the same parameters reuses the existing report instead of creating\na duplicate.',
})

export type ShuttleReportCreateRequest = Schema.Schema.Type<typeof ShuttleReportCreateRequestSchema>

export const ShuttleReportsSchema = Schema.Struct({
  ...Schema.Struct({
    entries: Schema.Array(ShuttleReportSchema).annotate({
      description: 'A list of shuttle reports.',
    }),
  }).fields,
  ...Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          jsonSchemaExamples: [1000],
        }),
    ),
    next_marker: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The marker for the start of the next page of results.',
        jsonSchemaExamples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
      }),
    ),
    prev_marker: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The marker for the start of the previous page of results.',
        jsonSchemaExamples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
      }),
    ),
  }).annotate({
    description: 'The part of an API response that describes marker\nbased pagination.',
  }).fields,
}).annotate({ description: 'A paginated list of shuttle reports.' })

export type ShuttleReports = Schema.Schema.Type<typeof ShuttleReportsSchema>

export const ShuttleRunSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for the shuttle run, in the form\n`{job_id}:{run_number}`.',
    jsonSchemaExamples: ['6a3ba68e810d9156194530a1:42'],
  }),
  type: Schema.Literal('shuttle_run').annotate({
    description: 'The value will always be `shuttle_run`.',
    jsonSchemaExamples: ['shuttle_run'],
  }),
  job_id: Schema.String.annotate({
    description: 'The unique identifier of the shuttle job this run belongs to.',
    jsonSchemaExamples: ['6a3ba68e810d9156194530a1'],
  }),
  run_mode: Schema.String.annotate({
    description:
      'The mode the run was started in. This is an open string whose set of\nvalues is expected to grow; the currently documented values include\n`transfer`, `simulation`, `analysis`, `scan`, and `unknown`. Clients\nshould treat any value they do not recognize as `unknown`.',
    jsonSchemaExamples: ['transfer'],
  }),
  state: Schema.String.annotate({
    description:
      'The current state of the shuttle run. This is an open string whose set\nof values is expected to grow; the currently documented values include\n`running`, `stopping`, `completed`, `completed_with_errors`, `stopped`,\n`failed`, `timed_out`, and `unknown`. Clients should treat any value\nthey do not recognize as `unknown`.',
    jsonSchemaExamples: ['completed'],
  }),
  started_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the run started.',
      jsonSchemaExamples: ['2026-03-15T02:00:00Z'],
    }),
  ),
  ended_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'When the run ended. `null` while the run is still in progress.',
      jsonSchemaExamples: ['2026-03-15T06:30:00Z'],
    }),
  ),
  duration_seconds: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({
      description:
        'Total duration of the run in seconds. `null` while the run is still in\nprogress.',
      jsonSchemaExamples: [16200],
    }),
  ),
  stats: Schema.optionalKey(
    Schema.Struct({
      bytes_sent: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description: 'Bytes transferred during the run.',
            jsonSchemaExamples: [1073741824],
          }),
      ),
      files_sent: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description: 'Files transferred during the run.',
            jsonSchemaExamples: [4200],
          }),
      ),
      folders_created: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description: 'Folders created on the destination during the run.',
            jsonSchemaExamples: [350],
          }),
      ),
      is_estimated: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether these figures are estimates rather than final counts.',
          jsonSchemaExamples: [false],
        }),
      ),
    }).annotate({ description: 'Transfer statistics collected during the run.' }),
  ),
  created_by: Schema.optionalKey(
    Schema.Union([
      UserBaseSchema,
      Schema.NullOr(
        Schema.StructWithRest(Schema.Struct({}), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
      ).annotate({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
    ]).annotate({
      description: 'The user who started the run. `null` for schedule- or system-initiated\nruns.',
      jsonSchemaExamples: [{ id: '11446498', type: 'user' }],
    }),
  ),
  available_report_sections: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: 'A report section available for this run.',
        jsonSchemaExamples: ['event_log'],
      }),
    ).annotate({
      description:
        'Report sections that can be requested for this run. This is an open\nlist whose set of values is expected to grow; the currently documented\nvalues include `files_and_folders`, `event_log`, `transfer_overview`,\n`source_users`, `target_users`, `source_collaborators`,\n`target_collaborators`, `source_collaborations`, and\n`target_collaborations`.',
      jsonSchemaExamples: [['event_log', 'files_and_folders']],
    }),
  ),
}).annotate({
  description:
    'A historical instance of a shuttle job run. A run is created each time\na job is started. Run IDs have the form `{job_id}:{run_number}`.',
})

export type ShuttleRun = Schema.Schema.Type<typeof ShuttleRunSchema>

export const ShuttleRunsSchema = Schema.Struct({
  ...Schema.Struct({
    entries: Schema.Array(ShuttleRunSchema).annotate({ description: 'A list of shuttle runs.' }),
  }).fields,
  ...Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          jsonSchemaExamples: [1000],
        }),
    ),
    next_marker: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The marker for the start of the next page of results.',
        jsonSchemaExamples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
      }),
    ),
    prev_marker: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The marker for the start of the previous page of results.',
        jsonSchemaExamples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
      }),
    ),
  }).annotate({
    description: 'The part of an API response that describes marker\nbased pagination.',
  }).fields,
}).annotate({ description: 'A paginated list of shuttle runs.' })

export type ShuttleRuns = Schema.Schema.Type<typeof ShuttleRunsSchema>

export const ShuttleSubjectMappingSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for the shuttle subject mapping.',
    jsonSchemaExamples: ['6a3ba7b12ea17bc9461eeace'],
  }),
  type: Schema.Literal('shuttle_subject_mapping').annotate({
    description: 'The value will always be `shuttle_subject_mapping`.',
    jsonSchemaExamples: ['shuttle_subject_mapping'],
  }),
  job_id: Schema.String.annotate({
    description: 'The unique identifier of the shuttle job this mapping belongs to.',
    jsonSchemaExamples: ['6a3ba68e810d9156194530a1'],
  }),
  discovered_subject_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The unique identifier of the discovered subject this mapping applies to.\n`null` for legacy mappings created before this field was tracked.',
      jsonSchemaExamples: ['6a3ba7c02ea17bc9461eeacf'],
    }),
  ),
  revision: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'The discovery-requirements revision this mapping was resolved against.\n`null` for legacy mappings.',
      jsonSchemaExamples: [3],
    }),
  ),
  is_subject_skipped: Schema.Boolean.annotate({
    description: 'Whether this subject is skipped during the migration.',
    jsonSchemaExamples: [false],
  }),
  source: (() => {
    const M0 = ShuttleSubjectSchema
    const M1 = Schema.Unknown.annotate({ description: 'The source subject being mapped.' })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  target: Schema.optionalKey(
    Schema.Union([
      ShuttleTargetSubjectSchema,
      Schema.NullOr(
        Schema.StructWithRest(Schema.Struct({}), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
      ).annotate({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
    ]).annotate({
      description:
        'The Box target subject. `null` when the subject is skipped or not yet\nassigned.',
      jsonSchemaExamples: [
        { type: 'user', id: '12345678', email: 'jane.doe@company.box.com', name: 'Jane Doe' },
      ],
    }),
  ),
}).annotate({
  description:
    'A standard representation of a shuttle subject mapping. A subject mapping\nconnects a discovered source subject to a Box user or group, or marks the\nsubject as skipped.',
})

export type ShuttleSubjectMapping = Schema.Schema.Type<typeof ShuttleSubjectMappingSchema>

export const ShuttleTargetSubjectInputSchema = Schema.Struct({
  type: Schema.Literals(['user', 'group']).annotate({
    description: 'Whether the Box target is a user or a group.',
    jsonSchemaExamples: ['user'],
  }),
  id: Schema.String.annotate({
    description: 'The identifier of the target Box subject.',
    jsonSchemaExamples: ['12345678'],
  }),
}).annotate({ description: 'A Box user or group to map a source subject to.' })

export type ShuttleTargetSubjectInput = Schema.Schema.Type<typeof ShuttleTargetSubjectInputSchema>

export const ShuttleSubjectMappingCreateRequestSchema = Schema.Struct({
  job_id: Schema.String.annotate({
    description: 'The unique identifier of the shuttle job this mapping belongs to.',
    jsonSchemaExamples: ['6a3ba68e810d9156194530a1'],
  }),
  discovered_subject_id: Schema.String.annotate({
    description: 'The unique identifier of the discovered subject to map.',
    jsonSchemaExamples: ['6a3ba7c02ea17bc9461eeacf'],
  }),
  revision: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The discovery-requirements revision to resolve against. Omit to use the\nlatest revision.',
      jsonSchemaExamples: [3],
    }),
  ),
  is_subject_skipped: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Whether this subject should be skipped during the migration. Defaults\nto `false`.',
    jsonSchemaExamples: [false],
  }),
  target: Schema.optionalKey(
    Schema.Union([
      ShuttleTargetSubjectInputSchema,
      Schema.NullOr(
        Schema.StructWithRest(Schema.Struct({}), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
      ).annotate({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
    ]).annotate({
      description: 'The Box target to map to. Omit or set to `null` when the subject is\nskipped.',
      jsonSchemaExamples: [{ type: 'user', id: '12345678' }],
    }),
  ),
}).annotate({ description: 'The request body used to create a new shuttle subject mapping.' })

export type ShuttleSubjectMappingCreateRequest = Schema.Schema.Type<
  typeof ShuttleSubjectMappingCreateRequestSchema
>

export const ShuttleSubjectMappingImportCreateRequestSchema = Schema.Struct({
  job_id: Schema.String.annotate({
    description: 'The unique identifier of the shuttle job whose subject mappings are\nreplaced.',
    jsonSchemaExamples: ['6a3ba68e810d9156194530a1'],
  }),
  file_id: Schema.String.annotate({
    description:
      'The unique identifier of the Box file holding the mapping workbook. The\nfile is read as the calling user, so it must live somewhere that user can\ndownload from.',
    jsonSchemaExamples: ['12345678901'],
  }),
}).annotate({
  description:
    "The request body used to import a shuttle job's subject mappings from a\nspreadsheet already stored in Box.",
})

export type ShuttleSubjectMappingImportCreateRequest = Schema.Schema.Type<
  typeof ShuttleSubjectMappingImportCreateRequestSchema
>

export const ShuttleSubjectMappingsSchema = Schema.Struct({
  ...Schema.Struct({
    entries: Schema.Array(ShuttleSubjectMappingSchema).annotate({
      description: 'A list of shuttle subject mappings.',
    }),
  }).fields,
  ...Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          jsonSchemaExamples: [1000],
        }),
    ),
    next_marker: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The marker for the start of the next page of results.',
        jsonSchemaExamples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
      }),
    ),
    prev_marker: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The marker for the start of the previous page of results.',
        jsonSchemaExamples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
      }),
    ),
  }).annotate({
    description: 'The part of an API response that describes marker\nbased pagination.',
  }).fields,
}).annotate({ description: 'A paginated list of shuttle subject mappings.' })

export type ShuttleSubjectMappings = Schema.Schema.Type<typeof ShuttleSubjectMappingsSchema>

export const ShuttleSubjectMappingUpdateRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    is_subject_skipped: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether this subject should be skipped during the migration.',
        jsonSchemaExamples: [true],
      }),
    ),
    target: Schema.optionalKey(
      Schema.Union([
        ShuttleTargetSubjectInputSchema,
        Schema.NullOr(
          Schema.StructWithRest(Schema.Struct({}), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
        ).annotate({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
      ]).annotate({
        description:
          'The Box target to map to. Set to `null` only for a skipped subject.\nSetting it to `null` while the mapping is active fails validation.\nUpdating `is_subject_skipped` alone preserves the existing target.',
        jsonSchemaExamples: [{ type: 'user', id: '12345678' }],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).length >= 1))
  .annotate({
    description:
      'The request body used to update an existing shuttle subject mapping. Only\nthe fields supplied in the request body are changed. `job_id`, `id`,\n`type`, `source`, `discovered_subject_id`, and `revision` are immutable.',
  })

export type ShuttleSubjectMappingUpdateRequest = Schema.Schema.Type<
  typeof ShuttleSubjectMappingUpdateRequestSchema
>

export const ShuttleSystemSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for the shuttle system.',
    jsonSchemaExamples: ['6a315c0754833bfc5df067bf'],
  }),
  type: Schema.Literal('shuttle_system').annotate({
    description: 'The value will always be `shuttle_system`.',
    jsonSchemaExamples: ['shuttle_system'],
  }),
  name: Schema.String.annotate({
    description: 'The display name of the shuttle system.',
    jsonSchemaExamples: ['BoxProd'],
  }),
  system_type: Schema.String.annotate({
    description:
      'Identifies the kind of source or destination this system represents, for\nexample `box`, `windows`, `sharepoint`, or `amazon_s3`. New system types\nare added over time, so clients must tolerate values they do not\nrecognize rather than treating this as a fixed set.',
    jsonSchemaExamples: ['box'],
  }),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A server-computed display label for the system.',
      jsonSchemaExamples: ['Box (Production)'],
    }),
  ),
  state: Schema.Literals(['connected', 'disconnected', 'unknown']).annotate({
    description: 'The current connection state of the shuttle system.',
    jsonSchemaExamples: ['connected'],
  }),
}).annotate({
  description:
    'A standard representation of a shuttle system. A shuttle system describes a\nsource or destination that Shuttle can migrate content to or from, along\nwith its current connection state.',
})

export type ShuttleSystem = Schema.Schema.Type<typeof ShuttleSystemSchema>

export const ShuttleSystemCreateRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description: 'The display name for the new shuttle system.',
    jsonSchemaExamples: ['NYC File Server'],
  }),
  system_type: Schema.Literal('windows').annotate({
    description:
      'The public system type identifier for the new shuttle system. Only\n`windows` is currently supported through the public API.',
    jsonSchemaExamples: ['windows'],
  }),
}).annotate({
  description:
    'The request body for creating a shuttle system. Only Windows agent systems\ncan be created through the public API, so `system_type` must be `windows`.',
})

export type ShuttleSystemCreateRequest = Schema.Schema.Type<typeof ShuttleSystemCreateRequestSchema>

export const ShuttleSystemsSchema = Schema.Struct({
  ...Schema.Struct({
    entries: Schema.Array(ShuttleSystemSchema).annotate({
      description: 'A list of shuttle systems.',
    }),
  }).fields,
  ...Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          jsonSchemaExamples: [1000],
        }),
    ),
    next_marker: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The marker for the start of the next page of results.',
        jsonSchemaExamples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
      }),
    ),
    prev_marker: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The marker for the start of the previous page of results.',
        jsonSchemaExamples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
      }),
    ),
  }).annotate({
    description: 'The part of an API response that describes marker\nbased pagination.',
  }).fields,
}).annotate({ description: 'A paginated list of shuttle systems.' })

export type ShuttleSystems = Schema.Schema.Type<typeof ShuttleSystemsSchema>

export const ShuttleSystemUpdateRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description: 'The updated display name for the shuttle system.',
        jsonSchemaExamples: ['NYC File Server (Primary)'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).length >= 1))
  .annotate({
    description:
      'The request body for updating a shuttle system. Only the fields supplied are\nchanged.',
  })

export type ShuttleSystemUpdateRequest = Schema.Schema.Type<typeof ShuttleSystemUpdateRequestSchema>

export const BoxVersionHeaderParamsSchema = Schema.Literal('2026.0')

export const OAuth2SecuritySecurityScheme = {
  type: 'oauth2',
  description: 'The access token received from the authorization server in the OAuth 2.0 flow.',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://account.box.com/api/oauth2/authorize',
      tokenUrl: 'https://api.box.com/oauth2/token',
      scopes: {
        root_readonly: 'Read all files and folders stored in Box',
        root_readwrite: 'Read and write all files and folders stored in Box',
        manage_app_users: 'Provision and manage app users',
        manage_managed_users: 'Provision and manage managed users',
        manage_groups: "Manage an enterprise's groups",
        manage_webhook: 'Create webhooks programmatically through the API',
        manage_enterprise_properties: 'Manage enterprise properties',
        manage_data_retention: 'Manage data retention polices',
        manage_legal_hold: 'Manage Legal Holds',
      },
    },
  },
}

export const getAutomateWorkflowsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      folder_id: Schema.String,
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isLessThanOrEqualToBigInt(1000n),
        ),
      ),
      marker: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  response: Schema.toStandardSchemaV1(AutomateWorkflowsSchema),
})

export const postAutomateWorkflowsWorkflowIdStartHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workflow_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  json: Schema.toStandardSchemaV1(AutomateWorkflowStartRequestSchema),
})

export const postNotesConvertHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  json: Schema.toStandardSchemaV1(NotesConvertRequestBodySchema),
  response: Schema.toStandardSchemaV1(NotesConvertResponseSchema),
})

export const getDocumentSplitsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      marker: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isLessThanOrEqualToBigInt(1000n),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  response: Schema.toStandardSchemaV1(DocumentSplitsSchema),
})

export const postDocumentSplitsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  json: Schema.toStandardSchemaV1(DocumentSplitCreateRequestSchema),
  response: Schema.toStandardSchemaV1(DocumentSplitCreateResponseSchema),
})

export const getDocumentSplitsDocumentSplitIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ document_split_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  response: Schema.toStandardSchemaV1(DocumentSplitSchema),
})

export const postQueryHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  json: Schema.toStandardSchemaV1(QueryRequestBodySchema),
  response: Schema.toStandardSchemaV1(QueryResultsSchema),
})

export const postQueryInsightsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  json: Schema.toStandardSchemaV1(QueryInsightsRequestBodySchema),
  response: Schema.toStandardSchemaV1(QueryInsightsSchema),
})

export const getShuttleSystemsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      marker: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isLessThanOrEqualToBigInt(1000n),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  response: Schema.toStandardSchemaV1(ShuttleSystemsSchema),
})

export const postShuttleSystemsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  json: Schema.toStandardSchemaV1(ShuttleSystemCreateRequestSchema),
  response: Schema.toStandardSchemaV1(ShuttleSystemSchema),
})

export const getShuttleSystemsShuttleSystemIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shuttle_system_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  response: Schema.toStandardSchemaV1(ShuttleSystemSchema),
})

export const putShuttleSystemsShuttleSystemIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shuttle_system_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  json: Schema.toStandardSchemaV1(ShuttleSystemUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(ShuttleSystemSchema),
})

export const deleteShuttleSystemsShuttleSystemIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shuttle_system_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
})

export const postShuttleSystemsShuttleSystemIdIssueRegistrationTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shuttle_system_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  response: Schema.toStandardSchemaV1(ShuttleAgentCredentialsSchema),
})

export const getShuttleJobsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      marker: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isLessThanOrEqualToBigInt(1000n),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  response: Schema.toStandardSchemaV1(ShuttleJobsSchema),
})

export const postShuttleJobsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  json: Schema.toStandardSchemaV1(ShuttleJobCreateRequestSchema),
  response: Schema.toStandardSchemaV1(ShuttleJobSchema),
})

export const getShuttleJobsShuttleJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shuttle_job_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  response: Schema.toStandardSchemaV1(ShuttleJobSchema),
})

export const putShuttleJobsShuttleJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shuttle_job_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  json: Schema.toStandardSchemaV1(ShuttleJobUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(ShuttleJobSchema),
})

export const deleteShuttleJobsShuttleJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shuttle_job_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
})

export const postShuttleJobsShuttleJobIdStartHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shuttle_job_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  json: Schema.toStandardSchemaV1(ShuttleJobStartRequestSchema),
})

export const postShuttleJobsShuttleJobIdStopHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shuttle_job_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
})

export const postShuttleJobsShuttleJobIdPrepareMigrationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shuttle_job_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
})

export const getShuttleRunsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      job_id: Schema.String,
      marker: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isLessThanOrEqualToBigInt(1000n),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  response: Schema.toStandardSchemaV1(ShuttleRunsSchema),
})

export const getShuttleRunsShuttleRunIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shuttle_run_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  response: Schema.toStandardSchemaV1(ShuttleRunSchema),
})

export const getShuttleJobSchedulesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      job_id: Schema.String,
      marker: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isLessThanOrEqualToBigInt(1000n),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  response: Schema.toStandardSchemaV1(ShuttleJobSchedulesSchema),
})

export const postShuttleJobSchedulesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  json: Schema.toStandardSchemaV1(ShuttleJobScheduleCreateRequestSchema),
  response: Schema.toStandardSchemaV1(ShuttleJobScheduleSchema),
})

export const getShuttleJobSchedulesShuttleJobScheduleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shuttle_job_schedule_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  response: Schema.toStandardSchemaV1(ShuttleJobScheduleSchema),
})

export const putShuttleJobSchedulesShuttleJobScheduleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shuttle_job_schedule_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  json: Schema.toStandardSchemaV1(ShuttleJobScheduleUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(ShuttleJobScheduleSchema),
})

export const deleteShuttleJobSchedulesShuttleJobScheduleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shuttle_job_schedule_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
})

export const getShuttlePathMappingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      job_id: Schema.String,
      marker: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isLessThanOrEqualToBigInt(1000n),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  response: Schema.toStandardSchemaV1(ShuttlePathMappingsSchema),
})

export const postShuttlePathMappingsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  json: Schema.toStandardSchemaV1(ShuttlePathMappingCreateRequestSchema),
  response: Schema.toStandardSchemaV1(ShuttlePathMappingSchema),
})

export const getShuttlePathMappingsShuttlePathMappingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shuttle_path_mapping_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  response: Schema.toStandardSchemaV1(ShuttlePathMappingSchema),
})

export const putShuttlePathMappingsShuttlePathMappingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shuttle_path_mapping_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  json: Schema.toStandardSchemaV1(ShuttlePathMappingUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(ShuttlePathMappingSchema),
})

export const deleteShuttlePathMappingsShuttlePathMappingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shuttle_path_mapping_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
})

export const postShuttlePathMappingImportsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  json: Schema.toStandardSchemaV1(ShuttlePathMappingImportCreateRequestSchema),
})

export const postShuttleSubjectMappingImportsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  json: Schema.toStandardSchemaV1(ShuttleSubjectMappingImportCreateRequestSchema),
})

export const getShuttleSubjectMappingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      job_id: Schema.String,
      marker: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isLessThanOrEqualToBigInt(1000n),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  response: Schema.toStandardSchemaV1(ShuttleSubjectMappingsSchema),
})

export const postShuttleSubjectMappingsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  json: Schema.toStandardSchemaV1(ShuttleSubjectMappingCreateRequestSchema),
  response: Schema.toStandardSchemaV1(ShuttleSubjectMappingSchema),
})

export const getShuttleSubjectMappingsShuttleSubjectMappingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shuttle_subject_mapping_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  response: Schema.toStandardSchemaV1(ShuttleSubjectMappingSchema),
})

export const putShuttleSubjectMappingsShuttleSubjectMappingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shuttle_subject_mapping_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  json: Schema.toStandardSchemaV1(ShuttleSubjectMappingUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(ShuttleSubjectMappingSchema),
})

export const deleteShuttleSubjectMappingsShuttleSubjectMappingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shuttle_subject_mapping_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
})

export const getShuttleDiscoveredSubjectsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      job_id: Schema.String,
      marker: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isLessThanOrEqualToBigInt(1000n),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  response: Schema.toStandardSchemaV1(ShuttleDiscoveredSubjectsSchema),
})

export const getShuttlePathEntriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      job_id: Schema.String,
      side: Schema.Literals(['source', 'target']),
      path: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
      path_id: Schema.optionalKey(Schema.String),
      account_email: Schema.optionalKey(Schema.String),
      marker: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isLessThanOrEqualToBigInt(1000n),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  response: Schema.toStandardSchemaV1(ShuttlePathEntriesSchema),
})

export const getShuttleMappingErrorsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      job_id: Schema.String,
      marker: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isLessThanOrEqualToBigInt(1000n),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  response: Schema.toStandardSchemaV1(ShuttleMappingErrorsSchema),
})

export const getShuttleReportsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      run_id: Schema.String,
      marker: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isLessThanOrEqualToBigInt(1000n),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  response: Schema.toStandardSchemaV1(ShuttleReportsSchema),
})

export const postShuttleReportsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  json: Schema.toStandardSchemaV1(ShuttleReportCreateRequestSchema),
  response: Schema.toStandardSchemaV1(ShuttleReportSchema),
})

export const getShuttleReportsShuttleReportIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shuttle_report_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  response: Schema.toStandardSchemaV1(ShuttleReportSchema),
})

export const getAiSessionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      source: Schema.Literal('api'),
      marker: Schema.optionalKey(Schema.String),
      sort: Schema.Literals(['created_at', 'updated_at', 'name']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('updated_at')),
      ),
      direction: Schema.Literals(['asc', 'desc']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('desc')),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      client_ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  response: Schema.toStandardSchemaV1(AiSessionsSchema),
})

export const deleteAiSessionsAiSessionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ai_session_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
})
