import { Effect, Schema, SchemaTransformation } from 'effect'

export const FolderBaseSchema = Schema.Struct({
  id: Schema.String.annotate({
    description:
      'The unique identifier that represent a folder.\n\nThe ID for any folder can be determined\nby visiting a folder in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/folders/123`\nthe `folder_id` is `123`.',
    jsonSchemaExamples: ['12345'],
  }),
  etag: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The HTTP `etag` of this folder. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the folder if (no) changes have happened.',
      jsonSchemaExamples: ['1'],
    }),
  ),
  type: Schema.Literal('folder').annotate({
    description: 'The value will always be `folder`.',
    jsonSchemaExamples: ['folder'],
  }),
})
  .annotate({
    description:
      'The bare basic representation of a folder, the minimal\namount of fields returned when using the `fields` query\nparameter.',
  })
  .annotate({ identifier: 'Folder--Base' })

export type FolderBase = Schema.Schema.Type<typeof FolderBaseSchema>

export const FolderMiniSchema = (() => {
  const M0 = FolderBaseSchema
  const M1 = Schema.Struct({
    sequence_id: Schema.optionalKey(
      Schema.NullOr(Schema.String)
        .annotate({
          description:
            'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
          jsonSchemaExamples: ['3'],
        })
        .check(Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input))),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the folder.',
        jsonSchemaExamples: ['Contracts'],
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
})()
  .annotate({
    description:
      'A mini representation of a file version, used when\nnested under another resource.',
  })
  .annotate({ identifier: 'Folder--Mini' })

export type FolderMini = Schema.Schema.Type<typeof FolderMiniSchema>

export const FileBaseSchema = Schema.NullOr(
  Schema.Struct({
    id: Schema.String.annotate({
      description:
        'The unique identifier that represent a file.\n\nThe ID for any file can be determined\nby visiting a file in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/files/123`\nthe `file_id` is `123`.',
      jsonSchemaExamples: ['12345'],
    }),
    etag: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The HTTP `etag` of this file. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the file if (no) changes have happened.',
        jsonSchemaExamples: ['1'],
      }),
    ),
    type: Schema.Literal('file').annotate({
      description: 'The value will always be `file`.',
      jsonSchemaExamples: ['file'],
    }),
  }),
)
  .annotate({
    description:
      'The bare basic representation of a file, the minimal\namount of fields returned when using the `fields` query\nparameter.',
  })
  .annotate({ identifier: 'File--Base' })

export type FileBase = Schema.Schema.Type<typeof FileBaseSchema>

export const FileVersionBaseSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier that represent a file version.',
    jsonSchemaExamples: ['12345'],
  }),
  type: Schema.Literal('file_version').annotate({
    description: 'The value will always be `file_version`.',
    jsonSchemaExamples: ['file_version'],
  }),
})
  .annotate({
    description:
      'The bare basic representation of a file version, the minimal\namount of fields returned when using the `fields` query\nparameter.',
  })
  .annotate({ identifier: 'FileVersion--Base' })

export type FileVersionBase = Schema.Schema.Type<typeof FileVersionBaseSchema>

export const FileVersionMiniSchema = (() => {
  const M0 = FileVersionBaseSchema
  const M1 = Schema.Struct({
    sha1: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The SHA1 hash of this version of the file.',
        jsonSchemaExamples: ['134b65991ed521fcfe4724b7d814ab8ded5185dc'],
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
})()
  .annotate({
    description:
      'A mini representation of a file version, used when\nnested within another resource.',
  })
  .annotate({ identifier: 'FileVersion--Mini' })

export type FileVersionMini = Schema.Schema.Type<typeof FileVersionMiniSchema>

export const FileMiniSchema = Schema.NullOr(
  (() => {
    const M0 = FileBaseSchema
    const M1 = Schema.Struct({
      sequence_id: Schema.optionalKey(
        Schema.NullOr(Schema.String)
          .annotate({
            description:
              'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
            jsonSchemaExamples: ['3'],
          })
          .check(Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input))),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The name of the file.',
          jsonSchemaExamples: ['Contract.pdf'],
        }),
      ),
      sha1: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The SHA1 hash of the file. This can be used to compare the contents\nof a file on Box with a local file.',
          jsonSchemaExamples: ['85136C79CBF9FE36BB9D05D0639C70C265C18D37'],
        }),
      ),
      file_version: Schema.optionalKey(
        (() => {
          const M0 = FileVersionMiniSchema
          const M1 = Schema.Unknown.annotate({
            description: 'The information about the current version of the file.',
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
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
)
  .annotate({
    description: 'A mini representation of a file, used when\nnested under another resource.',
  })
  .annotate({ identifier: 'File--Mini' })

export type FileMini = Schema.Schema.Type<typeof FileMiniSchema>

export const ResourceSchema = Schema.Union([FolderMiniSchema, FileMiniSchema])
  .annotate({ description: 'The file or folder resource.' })
  .annotate({ identifier: 'Resource' })

export type Resource = Schema.Schema.Type<typeof ResourceSchema>

export const ResourceScopeSchema = Schema.Struct({
  scope: Schema.optionalKey(
    Schema.Literals([
      'annotation_edit',
      'annotation_view_all',
      'annotation_view_self',
      'base_explorer',
      'base_picker',
      'base_preview',
      'base_upload',
      'item_delete',
      'item_download',
      'item_preview',
      'item_rename',
      'item_share',
      'item_upload',
      'item_read',
    ]).annotate({
      description: 'The scopes for the resource access.',
      jsonSchemaExamples: ['item_download'],
    }),
  ),
  object: Schema.optionalKey(ResourceSchema),
})
  .annotate({
    description:
      'A relation between a resource (file or folder) and the scopes for which the resource can be accessed.',
  })
  .annotate({ identifier: 'ResourceScope' })

export type ResourceScope = Schema.Schema.Type<typeof ResourceScopeSchema>

export const AccessTokenSchema = Schema.Struct({
  access_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The requested access token.',
      jsonSchemaExamples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
    }),
  ),
  expires_in: Schema.optionalKey(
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
        description: 'The time in seconds by which this token will expire.',
        jsonSchemaExamples: [3600],
      }),
  ),
  token_type: Schema.optionalKey(
    Schema.Literal('bearer').annotate({
      description: 'The type of access token returned.',
      jsonSchemaExamples: ['bearer'],
    }),
  ),
  restricted_to: Schema.optionalKey(
    Schema.Array(ResourceScopeSchema).annotate({
      description:
        'The permissions that this access token permits,\nproviding a list of resources (files, folders, etc)\nand the scopes permitted for each of those resources.',
    }),
  ),
  refresh_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The refresh token for this access token, which can be used\nto request a new access token when the current one expires.',
      jsonSchemaExamples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
    }),
  ),
  issued_token_type: Schema.optionalKey(
    Schema.Literal('urn:ietf:params:oauth:token-type:access_token').annotate({
      description:
        'The type of downscoped access token returned. This is only\nreturned if an access token has been downscoped.',
      jsonSchemaExamples: ['urn:ietf:params:oauth:token-type:access_token'],
    }),
  ),
})
  .annotate({ description: 'A token that can be used to make authenticated API calls.' })
  .annotate({ identifier: 'AccessToken' })

export type AccessToken = Schema.Schema.Type<typeof AccessTokenSchema>

export const AiLlmEndpointParamsOpenAiSchema = Schema.Struct({
  type: Schema.Literal('openai_params').annotate({
    description:
      'The type of the AI LLM endpoint params object for OpenAI.\nThis parameter is **required**.',
    jsonSchemaExamples: ['openai_params'],
  }),
  temperature: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(2)),
    ).annotate({
      description:
        'What sampling temperature to use, between 0 and 2. Higher values like 0.8 will make the output more random, \nwhile lower values like 0.2 will make it more focused and deterministic. \nWe generally recommend altering this or `top_p` but not both.',
      jsonSchemaExamples: [0],
    }),
  ),
  top_p: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0.1), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        'An alternative to sampling with temperature, called nucleus sampling, where the model considers the results \nof the tokens with `top_p` probability mass. So 0.1 means only the tokens comprising the top 10% probability \nmass are considered. We generally recommend altering this or temperature but not both.',
      jsonSchemaExamples: [1],
    }),
  ),
  frequency_penalty: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(-2), Schema.isLessThanOrEqualTo(2)),
    ).annotate({
      description:
        "A number between -2.0 and 2.0. Positive values penalize new tokens based on their existing frequency in the \ntext so far, decreasing the model's likelihood to repeat the same line verbatim.",
      jsonSchemaExamples: [1.5],
    }),
  ),
  presence_penalty: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(-2), Schema.isLessThanOrEqualTo(2)),
    ).annotate({
      description:
        "A number between -2.0 and 2.0. Positive values penalize new tokens based on whether they appear in the text so far, increasing the model's likelihood to talk about new topics.",
      jsonSchemaExamples: [1.5],
    }),
  ),
  stop: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Up to 4 sequences where the API will stop generating further tokens.',
      jsonSchemaExamples: ['<|im_end|>'],
    }),
  ),
})
  .annotate({ description: 'AI LLM endpoint params OpenAI object.' })
  .annotate({ identifier: 'AiLlmEndpointParamsOpenAi' })

export type AiLlmEndpointParamsOpenAi = Schema.Schema.Type<typeof AiLlmEndpointParamsOpenAiSchema>

export const AiLlmEndpointParamsGoogleSchema = Schema.Struct({
  type: Schema.Literal('google_params').annotate({
    description:
      'The type of the AI LLM endpoint params object for Google.\nThis parameter is **required**.',
    jsonSchemaExamples: ['google_params'],
  }),
  temperature: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(2)),
    ).annotate({
      description:
        'The temperature is used for sampling during response generation, which occurs when `top-P` and `top-K` are applied. Temperature controls the degree of randomness in the token selection.',
      jsonSchemaExamples: [0],
    }),
  ),
  top_p: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0.1), Schema.isLessThanOrEqualTo(2)),
    ).annotate({
      description:
        '`Top-P` changes how the model selects tokens for output. Tokens are selected from the most (see `top-K`) to least probable until the sum of their probabilities equals the `top-P` value.',
      jsonSchemaExamples: [1],
    }),
  ),
  top_k: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0.1), Schema.isLessThanOrEqualTo(2)),
    ).annotate({
      description:
        "`Top-K` changes how the model selects tokens for output. A low `top-K` means the next selected token is\nthe most probable among all tokens in the model's vocabulary (also called greedy decoding),\nwhile a high `top-K` means that the next token is selected from among the three most probable tokens by using temperature.",
      jsonSchemaExamples: [1],
    }),
  ),
})
  .annotate({ description: 'AI LLM endpoint params Google object.' })
  .annotate({ identifier: 'AiLlmEndpointParamsGoogle' })

export type AiLlmEndpointParamsGoogle = Schema.Schema.Type<typeof AiLlmEndpointParamsGoogleSchema>

export const AiLlmEndpointParamsAWSSchema = Schema.Struct({
  type: Schema.Literal('aws_params').annotate({
    description:
      'The type of the AI LLM endpoint params object for AWS.\nThis parameter is **required**.',
    jsonSchemaExamples: ['aws_params'],
  }),
  temperature: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        'What sampling temperature to use, between 0 and 1. Higher values like 0.8 will make the output more random, \nwhile lower values like 0.2 will make it more focused and deterministic. \nWe generally recommend altering this or `top_p` but not both.',
      jsonSchemaExamples: [0.5],
    }),
  ),
  top_p: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        'An alternative to sampling with temperature, called nucleus sampling, where the model considers the results \nof the tokens with `top_p` probability mass. So 0.1 means only the tokens comprising the top 10% probability \nmass are considered. We generally recommend altering this or temperature but not both.',
      jsonSchemaExamples: [0.5],
    }),
  ),
})
  .annotate({ description: 'AI LLM endpoint params AWS object.' })
  .annotate({ identifier: 'AiLlmEndpointParamsAWS' })

export type AiLlmEndpointParamsAWS = Schema.Schema.Type<typeof AiLlmEndpointParamsAWSSchema>

export const AiLlmEndpointParamsIBMSchema = Schema.Struct({
  type: Schema.Literal('ibm_params').annotate({
    description:
      'The type of the AI LLM endpoint params object for IBM.\nThis parameter is **required**.',
    jsonSchemaExamples: ['ibm_params'],
  }),
  temperature: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'What sampling temperature to use, between 0 and 1. Higher values like 0.8 will make the output more random, \nwhile lower values like 0.2 will make it more focused and deterministic. \nWe generally recommend altering this or `top_p` but not both.',
      jsonSchemaExamples: [0.5],
    }),
  ),
  top_p: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0.1), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        'An alternative to sampling with temperature, called nucleus sampling, where the model considers the results \nof the tokens with `top_p` probability mass. So 0.1 means only the tokens comprising the top 10% probability \nmass are considered. We generally recommend altering this or temperature but not both.',
      jsonSchemaExamples: [0.5],
    }),
  ),
  top_k: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        "`Top-K` changes how the model selects tokens for output. A low `top-K` means the next selected token is\nthe most probable among all tokens in the model's vocabulary (also called greedy decoding),\nwhile a high `top-K` means that the next token is selected from among the three most probable tokens by using temperature.",
      jsonSchemaExamples: [1],
    }),
  ),
})
  .annotate({ description: 'AI LLM endpoint params IBM object.' })
  .annotate({ identifier: 'AiLlmEndpointParamsIBM' })

export type AiLlmEndpointParamsIBM = Schema.Schema.Type<typeof AiLlmEndpointParamsIBMSchema>

export const AiLlmEndpointParamsSchema = Schema.Union([
  AiLlmEndpointParamsOpenAiSchema,
  AiLlmEndpointParamsGoogleSchema,
  AiLlmEndpointParamsAWSSchema,
  AiLlmEndpointParamsIBMSchema,
])
  .annotate({ description: 'The parameters for the LLM endpoint specific to a model.' })
  .annotate({ identifier: 'AiLlmEndpointParams' })

export type AiLlmEndpointParams = Schema.Schema.Type<typeof AiLlmEndpointParamsSchema>

export const AiAgentBasicTextToolBaseSchema = Schema.Struct({
  model: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The model used for the AI agent for basic text. For specific model values, see the [available models list](https://developer.box.com/guides/box-ai/ai-models).',
      jsonSchemaExamples: ['azure__openai__gpt_4o_mini'],
    }),
  ),
  num_tokens_for_completion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'The number of tokens for completion.',
      jsonSchemaExamples: [8400],
    }),
  ),
  llm_endpoint_params: Schema.optionalKey(AiLlmEndpointParamsSchema),
})
  .annotate({ description: 'AI agent processor used to handle basic text.' })
  .annotate({ identifier: 'AiAgentBasicTextToolBase' })

export type AiAgentBasicTextToolBase = Schema.Schema.Type<typeof AiAgentBasicTextToolBaseSchema>

export const AiAgentBasicTextToolSchema = (() => {
  const M0 = AiAgentBasicTextToolBaseSchema
  const M1 = Schema.Struct({
    system_message: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'System messages try to help the LLM "understand" its role and what it is supposed to do.',
        jsonSchemaExamples: ['You are a helpful travel assistant specialized in budget travel'],
      }),
    ),
    prompt_template: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /(\{user_question\}[\s\S]*?\{content\}|\{content\}[\s\S]*?\{user_question\})/,
        ),
        Schema.makeFilter((input) => [...input].length <= 10000, {
          expected: 'a string of at most 10000 characters',
        }),
      ).annotate({
        description:
          'The prompt template contains contextual information of the request and the user prompt.\nWhen passing `prompt_template` parameters, you **must include** inputs for `{user_question}` and `{content}`.\n`{current_date}` is optional, depending on the use.',
        jsonSchemaExamples: [
          'It is `{current_date}`, consider these travel options `{content}` and answer the `{user_question}`.',
        ],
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
})()
  .annotate({ description: 'AI agent processor used to handle basic text.' })
  .annotate({ identifier: 'AiAgentBasicTextTool' })

export type AiAgentBasicTextTool = Schema.Schema.Type<typeof AiAgentBasicTextToolSchema>

export const AiAgentLongTextToolSchema = (() => {
  const M0 = AiAgentBasicTextToolSchema
  const M1 = Schema.Struct({
    embeddings: Schema.optionalKey(
      Schema.Struct({
        model: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The model used for the AI agent for calculating embeddings.',
            jsonSchemaExamples: ['azure__openai__text_embedding_ada_002'],
          }),
        ),
        strategy: Schema.optionalKey(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The strategy used for the AI agent for calculating embeddings.',
                jsonSchemaExamples: ['basic'],
              }),
            ),
            num_tokens_per_chunk: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(512),
              ).annotate({
                description: 'The number of tokens per chunk.',
                jsonSchemaExamples: [64],
              }),
            ),
          }),
        ),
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
})()
  .annotate({ description: 'AI agent processor used to to handle longer text.' })
  .annotate({ identifier: 'AiAgentLongTextTool' })

export type AiAgentLongTextTool = Schema.Schema.Type<typeof AiAgentLongTextToolSchema>

export const AiAgentSpreadsheetToolSchema = Schema.Struct({
  model: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The model used for the AI agent for spreadsheets. For specific model values, see the [available models list](https://developer.box.com/guides/box-ai/ai-models).',
      jsonSchemaExamples: ['azure__openai__gpt_4o_mini'],
    }),
  ),
  num_tokens_for_completion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'The number of tokens for completion.',
      jsonSchemaExamples: [8400],
    }),
  ),
  llm_endpoint_params: Schema.optionalKey(AiLlmEndpointParamsSchema),
})
  .annotate({ description: 'The AI agent tool used to handle spreadsheets and tabular data.' })
  .annotate({ identifier: 'AiAgentSpreadsheetTool' })

export type AiAgentSpreadsheetTool = Schema.Schema.Type<typeof AiAgentSpreadsheetToolSchema>

export const AiAgentAskSchema = Schema.Struct({
  type: Schema.Literal('ai_agent_ask').annotate({
    description: 'The type of AI agent used to handle queries.',
    jsonSchemaExamples: ['ai_agent_ask'],
  }),
  long_text: Schema.optionalKey(AiAgentLongTextToolSchema),
  basic_text: Schema.optionalKey(AiAgentBasicTextToolSchema),
  spreadsheet: Schema.optionalKey(AiAgentSpreadsheetToolSchema),
  long_text_multi: Schema.optionalKey(AiAgentLongTextToolSchema),
  basic_text_multi: Schema.optionalKey(AiAgentBasicTextToolSchema),
  basic_image: Schema.optionalKey(AiAgentBasicTextToolSchema),
  basic_image_multi: Schema.optionalKey(AiAgentBasicTextToolSchema),
})
  .annotate({ description: 'The AI agent used to handle queries.' })
  .annotate({ identifier: 'AiAgentAsk' })

export type AiAgentAsk = Schema.Schema.Type<typeof AiAgentAskSchema>

export const AiAgentBasicTextToolTextGenSchema = (() => {
  const M0 = AiAgentBasicTextToolBaseSchema
  const M1 = Schema.Struct({
    system_message: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'System messages aim at helping the LLM understand its role and what it is supposed to do.\nThe input for `{current_date}` is optional, depending on the use.',
        jsonSchemaExamples: ['You are a helpful travel assistant specialized in budget travel'],
      }),
    ),
    prompt_template: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/\{user_question\}/),
        Schema.makeFilter((input) => [...input].length <= 10000, {
          expected: 'a string of at most 10000 characters',
        }),
      ).annotate({
        description:
          'The prompt template contains contextual information of the request and the user prompt.\n\nWhen using the `prompt_template` parameter, you **must include** input for `{user_question}`.\nInputs for `{current_date}` and `{content}` are optional, depending on the use.',
        jsonSchemaExamples: [
          'It is `{current_date}`, and I have $8000 and want to spend a week in the Azores. `{user_question}`',
        ],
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
})()
  .annotate({ description: 'AI agent processor used to handle basic text.' })
  .annotate({ identifier: 'AiAgentBasicTextToolTextGen' })

export type AiAgentBasicTextToolTextGen = Schema.Schema.Type<
  typeof AiAgentBasicTextToolTextGenSchema
>

export const AiAgentLongTextToolTextGenSchema = (() => {
  const M0 = AiAgentBasicTextToolTextGenSchema
  const M1 = Schema.Struct({
    embeddings: Schema.optionalKey(
      Schema.Struct({
        model: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The model used for the AI agent for calculating embeddings.',
            jsonSchemaExamples: ['azure__openai__text_embedding_ada_002'],
          }),
        ),
        strategy: Schema.optionalKey(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The strategy used for the AI agent for calculating embeddings.',
                jsonSchemaExamples: ['basic'],
              }),
            ),
            num_tokens_per_chunk: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(512),
              ).annotate({
                description: 'The number of tokens per chunk.',
                jsonSchemaExamples: [64],
              }),
            ),
          }),
        ),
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
})()
  .annotate({ description: 'AI agent processor used to to handle longer text.' })
  .annotate({ identifier: 'AiAgentLongTextToolTextGen' })

export type AiAgentLongTextToolTextGen = Schema.Schema.Type<typeof AiAgentLongTextToolTextGenSchema>

export const AiAgentBasicGenToolSchema = (() => {
  const M0 = AiAgentLongTextToolTextGenSchema
  const M1 = Schema.Struct({
    content_template: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'How the content should be included in a request to the LLM.\nInput for `{content}` is optional, depending on the use.',
        jsonSchemaExamples: ['---{content}---'],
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
})()
  .annotate({ description: 'AI agent basic tool used to generate text.' })
  .annotate({ identifier: 'AiAgentBasicGenTool' })

export type AiAgentBasicGenTool = Schema.Schema.Type<typeof AiAgentBasicGenToolSchema>

export const AiAgentTextGenSchema = Schema.Struct({
  type: Schema.Literal('ai_agent_text_gen').annotate({
    description: 'The type of AI agent used for generating text.',
    jsonSchemaExamples: ['ai_agent_text_gen'],
  }),
  basic_gen: Schema.optionalKey(AiAgentBasicGenToolSchema),
})
  .annotate({ description: 'The AI agent used for generating text.' })
  .annotate({ identifier: 'AiAgentTextGen' })

export type AiAgentTextGen = Schema.Schema.Type<typeof AiAgentTextGenSchema>

export const AiAgentExtractSchema = Schema.Struct({
  type: Schema.Literal('ai_agent_extract').annotate({
    description: 'The type of AI agent to be used for extraction.',
    jsonSchemaExamples: ['ai_agent_extract'],
  }),
  long_text: Schema.optionalKey(AiAgentLongTextToolSchema),
  basic_text: Schema.optionalKey(AiAgentBasicTextToolSchema),
  basic_image: Schema.optionalKey(AiAgentBasicTextToolSchema),
})
  .annotate({ description: 'The AI agent to be used for extraction.' })
  .annotate({ identifier: 'AiAgentExtract' })

export type AiAgentExtract = Schema.Schema.Type<typeof AiAgentExtractSchema>

export const AiAgentExtractStructuredSchema = Schema.Struct({
  type: Schema.Literal('ai_agent_extract_structured').annotate({
    description: 'The type of AI agent to be used for extraction.',
    jsonSchemaExamples: ['ai_agent_extract_structured'],
  }),
  long_text: Schema.optionalKey(AiAgentLongTextToolSchema),
  basic_text: Schema.optionalKey(AiAgentBasicTextToolSchema),
  basic_image: Schema.optionalKey(AiAgentBasicTextToolSchema),
})
  .annotate({ description: 'The AI agent to be used for structured extraction.' })
  .annotate({ identifier: 'AiAgentExtractStructured' })

export type AiAgentExtractStructured = Schema.Schema.Type<typeof AiAgentExtractStructuredSchema>

export const AiAgentSchema = Schema.Union([
  AiAgentAskSchema,
  AiAgentTextGenSchema,
  AiAgentExtractSchema,
  AiAgentExtractStructuredSchema,
])
  .annotate({
    description:
      'Can be one of the following objects:\n  * AI agent for questions\n  * AI agent for text generation\n  * AI agent for freeform metadata extraction\n  * AI agent for structured metadata extraction.',
  })
  .annotate({ identifier: 'AiAgent' })

export type AiAgent = Schema.Schema.Type<typeof AiAgentSchema>

export const UserBaseSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for this user.',
    jsonSchemaExamples: ['11446498'],
  }),
  type: Schema.Literal('user').annotate({
    description: 'The value will always be `user`.',
    jsonSchemaExamples: ['user'],
  }),
})
  .annotate({
    description: 'A mini representation of a user, used when\nnested within another resource.',
  })
  .annotate({ identifier: 'User--Base' })

export type UserBase = Schema.Schema.Type<typeof UserBaseSchema>

export const GroupBaseSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for this object.',
    jsonSchemaExamples: ['11446498'],
  }),
  type: Schema.Literal('group').annotate({
    description: 'The value will always be `group`.',
    jsonSchemaExamples: ['group'],
  }),
})
  .annotate({ description: 'A base representation of a group.' })
  .annotate({ identifier: 'Group--Base' })

export type GroupBase = Schema.Schema.Type<typeof GroupBaseSchema>

export const AiAgentAllowedEntitySchema = Schema.Union([UserBaseSchema, GroupBaseSchema])
  .annotate({ description: 'The entity with type and ID.' })
  .annotate({ identifier: 'AiAgentAllowedEntity' })

export type AiAgentAllowedEntity = Schema.Schema.Type<typeof AiAgentAllowedEntitySchema>

export const AiAgentInfoSchema = Schema.Struct({
  models: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The name of the model used for the request.',
            jsonSchemaExamples: ['azure__openai__text_embedding_ada_002'],
          }),
        ),
        provider: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The provider that owns the model used for the request.',
            jsonSchemaExamples: ['azure'],
          }),
        ),
        supported_purpose: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The supported purpose utilized by the model used for the request.',
            jsonSchemaExamples: ['embedding'],
          }),
        ),
      }),
    ).annotate({ description: 'The models used for the request.' }),
  ),
  processor: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The processor used for the request.',
      jsonSchemaExamples: ['basic_text'],
    }),
  ),
})
  .annotate({ description: 'The information on the models and processors used in the request.' })
  .annotate({ identifier: 'AiAgentInfo' })

export type AiAgentInfo = Schema.Schema.Type<typeof AiAgentInfoSchema>

export const AiAgentReferenceSchema = Schema.Struct({
  type: Schema.Literal('ai_agent_id').annotate({
    description: 'The type of AI agent used to handle queries.',
    jsonSchemaExamples: ['ai_agent_id'],
  }),
  id: Schema.String.annotate({
    description:
      'The ID of an Agent. This can be a numeric ID for custom agents (for example, `14031`)\nor a unique identifier for pre-built agents (for example, `enhanced_extract_agent`\nfor the [Enhanced Extract Agent](https://developer.box.com/guides/box-ai/ai-tutorials/extract-metadata-structured#enhanced-extract-agent)).',
    jsonSchemaExamples: ['14031'],
  }),
})
  .annotate({ description: 'The AI agent used to handle queries.' })
  .annotate({ identifier: 'AiAgentReference' })

export type AiAgentReference = Schema.Schema.Type<typeof AiAgentReferenceSchema>

export const AiItemAskSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The ID of the file, or the ID of the Box Hub when `type` is `hubs`.',
    jsonSchemaExamples: ['123'],
  }),
  type: Schema.Literals(['file', 'hubs']).annotate({
    description:
      'The type of the item. Use `file` to ask a question about a file, or `hubs` to\nsearch across and ask a question about the entire contents of a Box Hub.\nA `hubs` item must be the only item in the request.',
    jsonSchemaExamples: ['file'],
  }),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the item, often the text representation.',
      jsonSchemaExamples: ['This is file content.'],
    }),
  ),
})
  .annotate({ description: 'The item to be processed by the LLM for ask requests.' })
  .annotate({ identifier: 'AiItemAsk' })

export type AiItemAsk = Schema.Schema.Type<typeof AiItemAskSchema>

export const AiDialogueHistorySchema = Schema.Struct({
  prompt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The prompt previously provided by the client and answered by the LLM.',
      jsonSchemaExamples: ['Make my email about public APIs sound more professional.'],
    }),
  ),
  answer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The answer previously provided by the LLM.',
      jsonSchemaExamples: ['Here is the first draft of your professional email about public APIs.'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The ISO date formatted timestamp of when the previous answer to the prompt was created.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
})
  .annotate({ description: 'A context object that can hold prior prompts and answers.' })
  .annotate({ identifier: 'AiDialogueHistory' })

export type AiDialogueHistory = Schema.Schema.Type<typeof AiDialogueHistorySchema>

export const AiAskAgentSchema = Schema.Union([AiAgentReferenceSchema, AiAgentAskSchema])
  .annotate({ description: 'The AI agent to be used to handle the AI ask request.' })
  .annotate({ identifier: 'AiAskAgent' })

export type AiAskAgent = Schema.Schema.Type<typeof AiAskAgentSchema>

export const AiAskSchema = Schema.Struct({
  mode: Schema.Literals(['multiple_item_qa', 'single_item_qa']).annotate({
    description:
      'Box AI handles text documents with text representations up to 2MB in size, or a maximum of 25 files,\nwhichever comes first. If the text file size exceeds 2MB, the first 2MB of text representation will be processed.\nBox AI handles image documents with a resolution of 1024 x 1024 pixels, with a maximum of 5 images or 5 pages\nfor multi-page images. If the number of image or image pages exceeds 5, the first 5 images or pages will\nbe processed. If you set mode parameter to `single_item_qa`, the items array can have one element only.\nCurrently Box AI does not support multi-modal requests. If both images and text are sent Box AI will only\nprocess the text.',
    jsonSchemaExamples: ['multiple_item_qa'],
  }),
  prompt: Schema.String.annotate({
    description:
      "The prompt provided by the client to be answered by the LLM.\nThe prompt's length is limited to 10000 characters.",
    jsonSchemaExamples: ['What is the value provided by public APIs based on this document?'],
  }),
  items: Schema.Array(AiItemAskSchema)
    .check(Schema.isMinLength(1), Schema.isMaxLength(25), Schema.isUnique())
    .annotate({
      description:
        'The items to be processed by the LLM, often files.\nTo search across and ask questions about the contents of a Box Hub,\npass a single item with `type` set to `hubs`. See the item `type`\nproperty for details.',
    }),
  dialogue_history: Schema.optionalKey(
    Schema.Array(AiDialogueHistorySchema).annotate({
      description:
        'The history of prompts and answers previously passed to the LLM. This provides additional context to the LLM in generating the response.',
    }),
  ),
  include_citations: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A flag to indicate whether citations should be returned.',
      jsonSchemaExamples: [true],
    }),
  ),
  ai_agent: Schema.optionalKey(
    (() => {
      const M0 = AiAskAgentSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The AI agent to be used to handle the request.',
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
})
  .annotate({ description: 'AI ask request object.' })
  .annotate({ identifier: 'AiAsk' })

export type AiAsk = Schema.Schema.Type<typeof AiAskSchema>

export const AiCitationSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The specific content from where the answer was referenced.',
      jsonSchemaExamples: ['Public APIs are key drivers of innovation and growth.'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the item.', jsonSchemaExamples: ['123'] }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('file').annotate({
      description: 'The type of the item.',
      jsonSchemaExamples: ['file'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the item.',
      jsonSchemaExamples: ['The importance of public APIs.pdf'],
    }),
  ),
})
  .annotate({ description: "The citation of the LLM's answer reference." })
  .annotate({ identifier: 'AiCitation' })

export type AiCitation = Schema.Schema.Type<typeof AiCitationSchema>

export const AiItemBaseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The ID of the file.', jsonSchemaExamples: ['123'] }),
  type: Schema.Literal('file').annotate({
    description: 'The type of the item. Currently the value can be `file` only.',
    jsonSchemaExamples: ['file'],
  }),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the item, often the text representation.',
      jsonSchemaExamples: ['This is file content.'],
    }),
  ),
})
  .annotate({ description: 'The item to be processed by the LLM.' })
  .annotate({ identifier: 'AiItem--Base' })

export type AiItemBase = Schema.Schema.Type<typeof AiItemBaseSchema>

export const AiExtractAgentSchema = Schema.Union([AiAgentReferenceSchema, AiAgentExtractSchema])
  .annotate({
    description: 'The AI agent to be used to handle the AI metadata freeform extraction request.',
  })
  .annotate({ identifier: 'AiExtractAgent' })

export type AiExtractAgent = Schema.Schema.Type<typeof AiExtractAgentSchema>

export const AiExtractSchema = Schema.Struct({
  prompt: Schema.String.annotate({
    description:
      'The prompt provided to a Large Language Model (LLM) in the request. The prompt can be up to 10000 characters long and it can be an XML or a JSON schema.',
    jsonSchemaExamples: [
      '\\"fields\\":[{\\"type\\":\\"string\\",\\"key\\":\\"name\\",\\"displayName\\":\\"Name\\",\\"description\\":\\"The customer name\\",\\"prompt\\":\\"Name is always the first word in the document\\"},{\\"type\\":\\"date\\",\\"key\\":\\"last_contacted_at\\",\\"displayName\\":\\"Last Contacted At\\",\\"description\\":\\"When this customer was last contacted at\\"}]',
    ],
  }),
  items: Schema.Array(AiItemBaseSchema)
    .check(Schema.isMinLength(1), Schema.isMaxLength(25), Schema.isUnique())
    .annotate({
      description: 'The items that LLM will process. Currently, you can use files only.',
    }),
  ai_agent: Schema.optionalKey(
    (() => {
      const M0 = AiExtractAgentSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The AI agent to be used for the extraction.',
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
})
  .annotate({ description: 'AI metadata freeform extraction request object.' })
  .annotate({ identifier: 'AiExtract' })

export type AiExtract = Schema.Schema.Type<typeof AiExtractSchema>

export const AiExtractFieldOptionSchema = Schema.Struct({
  key: Schema.String.annotate({
    description: 'A unique identifier for the option.',
    jsonSchemaExamples: ['First Name'],
  }),
})
  .annotate({ description: 'An option for an AI extract field.' })
  .annotate({ identifier: 'AiExtractFieldOption' })

export type AiExtractFieldOption = Schema.Schema.Type<typeof AiExtractFieldOptionSchema>

export const AiExtractResponseSchema = Schema.Record(Schema.String, Schema.Unknown)
  .annotate({
    description:
      'AI extract response.\nThe content of this response may vary depending on\nthe requested configuration.',
  })
  .annotate({ identifier: 'AiExtractResponse' })

export type AiExtractResponse = Schema.Schema.Type<typeof AiExtractResponseSchema>

export const AiExtractSubFieldSchema = Schema.Struct({
  key: Schema.String.annotate({
    description: 'A unique identifier for the nested field.',
    jsonSchemaExamples: ['street_name'],
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of the nested field.',
      jsonSchemaExamples: ['The street name of the address.'],
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The display name of the nested field.',
      jsonSchemaExamples: ['Street Name'],
    }),
  ),
  prompt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Context about the nested field that may include how to find and how to format it.',
      jsonSchemaExamples: ['The street name from the address section'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of the nested field. Allowed types include `string`, `float`, `date`, `number`, `text`, `boolean`, `enum` and `multiSelect`.',
      jsonSchemaExamples: ['string'],
    }),
  ),
  options: Schema.optionalKey(
    Schema.Array(AiExtractFieldOptionSchema).annotate({
      description:
        'A list of options for this nested field. Used with `enum` and `multiSelect` types.',
    }),
  ),
})
  .annotate({
    description:
      'A nested field definition for structured and table field types used in AI extraction.',
  })
  .annotate({ identifier: 'AiExtractSubField' })

export type AiExtractSubField = Schema.Schema.Type<typeof AiExtractSubFieldSchema>

export const AiOptionsRulesSchema = Schema.Struct({
  multi_select: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the field is a multi-select field.\nIf true, the field can have multiple values.',
      jsonSchemaExamples: [true],
    }),
  ),
  selectable_levels: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The level of the taxonomy that can be selected.',
        jsonSchemaExamples: [1],
      }),
    ).annotate({
      description:
        'The selectable levels for the field.\nThis is used to limit the levels of the taxonomy that can be selected.',
    }),
  ),
})
  .annotate({
    description:
      'An object for a `taxonomy` type template field containing configuration for taxonomy options. Required if using `taxonomy` type field.',
  })
  .annotate({ identifier: 'AiOptionsRules' })

export type AiOptionsRules = Schema.Schema.Type<typeof AiOptionsRulesSchema>

export const AiExtractStructuredAgentSchema = Schema.Union([
  AiAgentReferenceSchema,
  AiAgentExtractStructuredSchema,
])
  .annotate({ description: 'The AI agent to be used to handle the AI extract structured request.' })
  .annotate({ identifier: 'AiExtractStructuredAgent' })

export type AiExtractStructuredAgent = Schema.Schema.Type<typeof AiExtractStructuredAgentSchema>

export const AiTaxonomyReferenceSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('taxonomy').annotate({
      description: 'The type of the taxonomy source.',
      jsonSchemaExamples: ['taxonomy'],
    }),
  ),
  taxonomy_key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The identifier for a taxonomy, which corresponds to the `taxonomy_key` of the taxonomy source.',
      jsonSchemaExamples: ['certification_taxonomy'],
    }),
  ),
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The namespace of the taxonomy source.',
      jsonSchemaExamples: ['enterprise_123'],
    }),
  ),
})
  .annotate({
    description:
      'A taxonomy source to be used for the structured extraction. For your request to work, `fields` must also be provided.',
  })
  .annotate({ identifier: 'AiTaxonomyReference' })

export type AiTaxonomyReference = Schema.Schema.Type<typeof AiTaxonomyReferenceSchema>

export const AiTaxonomyFileReferenceSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('file').annotate({
      description: 'The type of the taxonomy source.',
      jsonSchemaExamples: ['file'],
    }),
  ),
  taxonomy_key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The identifier for a taxonomy, which corresponds to the `taxonomy_key` of the taxonomy source.',
      jsonSchemaExamples: ['certification_taxonomy'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the taxonomy source. Required if the type is `file` and unsupported if the type is `taxonomy`.',
      jsonSchemaExamples: ['1234567890'],
    }),
  ),
})
  .annotate({
    description:
      'A taxonomy `.csv` file to be used for the structured extraction. For your request to work, `fields` must also be provided.',
  })
  .annotate({ identifier: 'AiTaxonomyFileReference' })

export type AiTaxonomyFileReference = Schema.Schema.Type<typeof AiTaxonomyFileReferenceSchema>

export const AiTaxonomySourceSchema = Schema.Union([
  AiTaxonomyReferenceSchema,
  AiTaxonomyFileReferenceSchema,
])
  .annotate({
    description:
      'A taxonomy source to be used for the structured extraction. It can either be an existing CSV file or a taxonomy.',
  })
  .annotate({ identifier: 'AiTaxonomySource' })

export type AiTaxonomySource = Schema.Schema.Type<typeof AiTaxonomySourceSchema>

export const AiExtractStructuredSchema = Schema.Struct({
  items: Schema.Array(AiItemBaseSchema)
    .check(Schema.isMinLength(1), Schema.isMaxLength(25), Schema.isUnique())
    .annotate({
      description: 'The items to be processed by the LLM. Currently you can use files only.',
    }),
  metadata_template: Schema.optionalKey(
    Schema.Struct({
      template_key: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The name of the metadata template.',
          jsonSchemaExamples: ['invoiceTemplate'],
        }),
      ),
      type: Schema.optionalKey(
        Schema.Literal('metadata_template').annotate({
          description: 'Value is always `metadata_template`.',
          jsonSchemaExamples: ['metadata_template'],
        }),
      ),
      scope: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 40, {
            expected: 'a string of at most 40 characters',
          }),
        ).annotate({
          description:
            'The scope of the metadata template that can either be global or\nenterprise.\n* The **global** scope is used for templates that are\navailable to any Box enterprise.\n* The **enterprise** scope represents templates created within a specific enterprise,\n  containing the ID of that enterprise.',
          jsonSchemaExamples: ['enterprise_12345'],
        }),
      ),
    }).annotate({
      description:
        'The metadata template containing the fields to extract.\nFor your request to work, you must provide either `metadata_template` or `fields`, but not both.',
    }),
  ),
  fields: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        key: Schema.String.annotate({
          description: 'A unique identifier for the field.',
          jsonSchemaExamples: ['name'],
        }),
        description: Schema.optionalKey(
          Schema.String.annotate({
            description: 'A description of the field.',
            jsonSchemaExamples: ['The name of the person.'],
          }),
        ),
        displayName: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The display name of the field.',
            jsonSchemaExamples: ['Name'],
          }),
        ),
        prompt: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The context about the key that may include how to find and format it.',
            jsonSchemaExamples: ['Name is the first and last name from the email address'],
          }),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The type of the field. It can include but is not limited to `string`, `float`, `date`, `enum`, `multiSelect`,`taxonomy`, `struct`, and `table`.',
            jsonSchemaExamples: ['enum'],
          }),
        ),
        options: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              key: Schema.String.annotate({
                description: 'A unique identifier for the option.',
                jsonSchemaExamples: ['First Name'],
              }),
            }),
          ).annotate({
            description:
              'A list of options for this field. This is most often used in combination with the `enum` and `multiSelect` field types.',
            jsonSchemaExamples: [[{ key: 'First Name' }, { key: 'Last Name' }]],
          }),
        ),
        fields: Schema.optionalKey(
          Schema.Array(AiExtractSubFieldSchema).annotate({
            description:
              'The nested fields for this field. Used with `struct` and `table` field types to define the nested structure.',
          }),
        ),
        taxonomy_key: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The identifier for a taxonomy, which corresponds to the `key` of the taxonomy source. Required if using `taxonomy` type field.',
            jsonSchemaExamples: ['certification_taxonomy'],
          }),
        ),
        namespace: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The namespace of the taxonomy source. Required if using `taxonomy` type field from an existing taxonomy.',
            jsonSchemaExamples: ['enterprise_123'],
          }),
        ),
        options_rules: Schema.optionalKey(
          AiOptionsRulesSchema.annotate({
            jsonSchemaExamples: [{ multiSelect: false, selectableLevels: [1, 2] }],
          }),
        ),
      }).annotate({ description: 'The fields to be extracted from the provided items.' }),
    )
      .check(Schema.isMinLength(1), Schema.isUnique())
      .annotate({
        description:
          'The fields to be extracted from the provided items.\nFor your request to work, you must provide either `metadata_template` or `fields`, but not both.',
      }),
  ),
  ai_agent: Schema.optionalKey(
    (() => {
      const M0 = AiExtractStructuredAgentSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The AI agent to be used for the structured extraction. Defaults to the Standard Agent if not specified. If you want to use Enhanced Extract Agent, see [Enhanced Extract Agent](https://developer.box.com/guides/box-ai/ai-tutorials/extract-metadata-structured#enhanced-extract-agent) for details.',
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
  include_confidence_score: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A flag to indicate whether confidence scores for every extracted field should be returned. Estimates the likelihood that an extracted metadata field value is accurate and correct. Displays a numerical and categorical confidence score to help users and automated systems quickly determine extraction reliability.',
      jsonSchemaExamples: [true],
    }),
  ),
  include_reference: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A flag to indicate whether references for every extracted field should be returned. References and bounding boxes show where the agent extracted the metadata from. They help you check for accuracy and fix any mistakes. References are short, exact quotes from the original document used to verify results. Bounding boxes highlight the specific areas on the page where that text is found.',
      jsonSchemaExamples: [true],
    }),
  ),
  taxonomy_sources: Schema.optionalKey(
    Schema.Array(AiTaxonomySourceSchema)
      .check(Schema.isUnique())
      .annotate({
        description:
          'The taxonomy sources to be used for the structured extraction. They can either be an existing file or a taxonomy.\nFor your request to work, `fields` must also be provided. `taxonomy_sources` is not supported with `metadata_template`.',
        jsonSchemaExamples: [
          [
            {
              type: 'taxonomy',
              taxonomy_key: 'certification_taxonomy',
              namespace: 'enterprise_123',
            },
            { type: 'file', taxonomy_key: 'industry_taxonomy', id: '1234567890' },
          ],
        ],
      }),
  ),
})
  .annotate({ description: 'AI Extract Structured Request object.' })
  .annotate({ identifier: 'AiExtractStructured' })

export type AiExtractStructured = Schema.Schema.Type<typeof AiExtractStructuredSchema>

export const AiExtractStructuredResponseSchema = Schema.Struct({
  answer: AiExtractResponseSchema,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The ISO date formatted timestamp of when the answer to the prompt was created.',
    jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
  }),
  completion_reason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The reason the response finishes.',
      jsonSchemaExamples: ['done'],
    }),
  ),
  confidence_score: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description:
        'The confidence score levels and numeric values for each extracted field as a JSON dictionary. This can be empty if no field could be extracted.',
    }),
  ),
  reference: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description:
        'The reference for each extracted field as a JSON dictionary. This can be empty if no field could be extracted.',
    }),
  ),
  ai_agent_info: Schema.optionalKey(AiAgentInfoSchema),
})
  .annotate({ description: 'AI extract structured response.' })
  .annotate({ identifier: 'AiExtractStructuredResponse' })

export type AiExtractStructuredResponse = Schema.Schema.Type<
  typeof AiExtractStructuredResponseSchema
>

export const AiSingleAgentResponseSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier of the AI Agent.',
    jsonSchemaExamples: ['1234567890'],
  }),
  type: Schema.optionalKey(
    Schema.Literal('ai_agent').annotate({
      description: 'The type of agent used to handle queries.',
      jsonSchemaExamples: ['ai_agent'],
    }),
  ),
  origin: Schema.String.annotate({
    description: 'The provider of the AI Agent.',
    jsonSchemaExamples: ['CUSTOM'],
  }),
  name: Schema.String.annotate({
    description: 'The name of the AI Agent.',
    jsonSchemaExamples: ['This is my Agent'],
  }),
  access_state: Schema.String.annotate({
    description:
      'The state of the AI Agent. Possible values are: `enabled`, `disabled`, and `enabled_for_selected_users`.',
    jsonSchemaExamples: ['enabled'],
  }),
  created_by: Schema.optionalKey(
    UserBaseSchema.annotate({ description: 'The user who created this agent.' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The ISO date-time formatted timestamp of when this AI agent was created.',
      jsonSchemaExamples: ['2022-01-01T00:00:00Z'],
    }),
  ),
  modified_by: Schema.optionalKey(
    UserBaseSchema.annotate({ description: 'The user who most recently modified this agent.' }),
  ),
  modified_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The ISO date-time formatted timestamp of when this AI agent was recently modified.',
      jsonSchemaExamples: ['2022-01-01T00:00:00Z'],
    }),
  ),
  icon_reference: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description: 'The icon reference of the AI Agent.',
      jsonSchemaExamples: [
        'https://cdn01.boxcdn.net/app-assets/aistudio/avatars/logo_analytics.svg',
      ],
    }),
  ),
  allowed_entities: Schema.optionalKey(
    Schema.Array(AiAgentAllowedEntitySchema).annotate({
      description: 'List of allowed users or groups.',
    }),
  ),
})
  .annotate({ description: 'Standard representation of an AI Agent instance.' })
  .annotate({ identifier: 'AiSingleAgentResponse' })

export type AiSingleAgentResponse = Schema.Schema.Type<typeof AiSingleAgentResponseSchema>

export const AiStudioAgentLongTextToolSchema = (() => {
  const M0 = AiAgentLongTextToolSchema
  const M1 = Schema.Struct({
    is_custom_instructions_included: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'True if system message contains custom instructions placeholder, false otherwise.',
        jsonSchemaExamples: [false],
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
})()
  .annotate({ description: 'AI agent processor used to to handle longer text.' })
  .annotate({ identifier: 'AiStudioAgentLongTextTool' })

export type AiStudioAgentLongTextTool = Schema.Schema.Type<typeof AiStudioAgentLongTextToolSchema>

export const AiStudioAgentLongTextToolResponseSchema = (() => {
  const M0 = AiStudioAgentLongTextToolSchema
  const M1 = Schema.Struct({
    warnings: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Warnings concerning tool.',
        jsonSchemaExamples: [['MODEL_INACTIVE']],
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
})()
  .annotate({ description: 'AI agent processor used to to handle longer text.' })
  .annotate({ identifier: 'AiStudioAgentLongTextToolResponse' })

export type AiStudioAgentLongTextToolResponse = Schema.Schema.Type<
  typeof AiStudioAgentLongTextToolResponseSchema
>

export const AiStudioAgentBasicTextToolSchema = (() => {
  const M0 = AiAgentBasicTextToolSchema
  const M1 = Schema.Struct({
    is_custom_instructions_included: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'True if system message contains custom instructions placeholder, false otherwise.',
        jsonSchemaExamples: [false],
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
})()
  .annotate({ description: 'AI agent processor used to handle basic text.' })
  .annotate({ identifier: 'AiStudioAgentBasicTextTool' })

export type AiStudioAgentBasicTextTool = Schema.Schema.Type<typeof AiStudioAgentBasicTextToolSchema>

export const AiStudioAgentBasicTextToolResponseSchema = (() => {
  const M0 = AiStudioAgentBasicTextToolSchema
  const M1 = Schema.Struct({
    warnings: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Warnings concerning tool.',
        jsonSchemaExamples: [['MODEL_INACTIVE']],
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
})()
  .annotate({ description: 'AI agent processor used to handle basic text.' })
  .annotate({ identifier: 'AiStudioAgentBasicTextToolResponse' })

export type AiStudioAgentBasicTextToolResponse = Schema.Schema.Type<
  typeof AiStudioAgentBasicTextToolResponseSchema
>

export const AiStudioAgentSpreadsheetToolSchema = (() => {
  const M0 = AiAgentSpreadsheetToolSchema
  const M1 = Schema.Struct({})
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
})()
  .annotate({ description: 'The AI agent tool used to handle spreadsheets and tabular data.' })
  .annotate({ identifier: 'AiStudioAgentSpreadsheetTool' })

export type AiStudioAgentSpreadsheetTool = Schema.Schema.Type<
  typeof AiStudioAgentSpreadsheetToolSchema
>

export const AiStudioAgentSpreadsheetToolResponseSchema = (() => {
  const M0 = AiStudioAgentSpreadsheetToolSchema
  const M1 = Schema.Struct({
    warnings: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Warnings concerning tool.',
        jsonSchemaExamples: [['MODEL_INACTIVE']],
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
})()
  .annotate({ description: 'The AI agent tool used to handle spreadsheets and tabular data.' })
  .annotate({ identifier: 'AiStudioAgentSpreadsheetToolResponse' })

export type AiStudioAgentSpreadsheetToolResponse = Schema.Schema.Type<
  typeof AiStudioAgentSpreadsheetToolResponseSchema
>

export const AiStudioAgentAskResponseSchema = Schema.Struct({
  type: Schema.Literal('ai_agent_ask').annotate({
    description: 'The type of AI agent used to ask questions.',
    jsonSchemaExamples: ['ai_agent_ask'],
  }),
  access_state: Schema.String.annotate({
    description:
      'The state of the AI Agent capability. Possible values are: `enabled` and `disabled`.',
    jsonSchemaExamples: ['enabled'],
  }),
  description: Schema.String.annotate({
    description: 'The description of the AI agent.',
    jsonSchemaExamples: ['This is ASK Agent'],
  }),
  custom_instructions: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Custom instructions for the AI agent.',
      jsonSchemaExamples: ['This is a custom instruction'],
    }),
  ),
  suggested_questions: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMaxLength(4))
      .annotate({
        description:
          'Suggested questions for the AI agent. If null, suggested question will be generated. If empty, no suggested questions will be displayed.',
        jsonSchemaExamples: [
          ['What is in this file?', 'What are the main highlights of this document?'],
        ],
      }),
  ),
  long_text: Schema.optionalKey(AiStudioAgentLongTextToolResponseSchema),
  basic_text: Schema.optionalKey(AiStudioAgentBasicTextToolResponseSchema),
  basic_image: Schema.optionalKey(AiStudioAgentBasicTextToolResponseSchema),
  spreadsheet: Schema.optionalKey(AiStudioAgentSpreadsheetToolResponseSchema),
  long_text_multi: Schema.optionalKey(AiStudioAgentLongTextToolResponseSchema),
  basic_text_multi: Schema.optionalKey(AiStudioAgentBasicTextToolResponseSchema),
  basic_image_multi: Schema.optionalKey(AiStudioAgentBasicTextToolResponseSchema),
})
  .annotate({ description: 'The AI agent to be used to ask questions.' })
  .annotate({ identifier: 'AiStudioAgentAskResponse' })

export type AiStudioAgentAskResponse = Schema.Schema.Type<typeof AiStudioAgentAskResponseSchema>

export const AiStudioAgentBasicGenToolSchema = (() => {
  const M0 = AiAgentBasicGenToolSchema
  const M1 = Schema.Struct({
    is_custom_instructions_included: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'True if system message contains custom instructions placeholder, false otherwise.',
        jsonSchemaExamples: [false],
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
})()
  .annotate({ description: 'AI agent basic tool used to generate text.' })
  .annotate({ identifier: 'AiStudioAgentBasicGenTool' })

export type AiStudioAgentBasicGenTool = Schema.Schema.Type<typeof AiStudioAgentBasicGenToolSchema>

export const AiStudioAgentBasicGenToolResponseSchema = (() => {
  const M0 = AiStudioAgentBasicGenToolSchema
  const M1 = Schema.Struct({
    warnings: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Warnings concerning tool.',
        jsonSchemaExamples: [['MODEL_INACTIVE']],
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
})()
  .annotate({ description: 'AI agent basic tool used to generate text.' })
  .annotate({ identifier: 'AiStudioAgentBasicGenToolResponse' })

export type AiStudioAgentBasicGenToolResponse = Schema.Schema.Type<
  typeof AiStudioAgentBasicGenToolResponseSchema
>

export const AiStudioAgentTextGenResponseSchema = Schema.Struct({
  type: Schema.Literal('ai_agent_text_gen').annotate({
    description: 'The type of AI agent used for generating text.',
    jsonSchemaExamples: ['ai_agent_text_gen'],
  }),
  access_state: Schema.String.annotate({
    description:
      'The state of the AI Agent capability. Possible values are: `enabled` and `disabled`.',
    jsonSchemaExamples: ['enabled'],
  }),
  description: Schema.String.annotate({
    description: 'The description of the AI agent.',
    jsonSchemaExamples: ['This is ASK Agent'],
  }),
  custom_instructions: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Custom instructions for the AI agent.',
      jsonSchemaExamples: ['This is a custom instruction'],
    }),
  ),
  suggested_questions: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMaxLength(4))
      .annotate({
        description:
          'Suggested questions for the AI agent. If null, suggested question will be generated. If empty, no suggested questions will be displayed.',
        jsonSchemaExamples: [
          ['What is in this file?', 'What are the main highlights of this document?'],
        ],
      }),
  ),
  basic_gen: Schema.optionalKey(AiStudioAgentBasicGenToolResponseSchema),
})
  .annotate({ description: 'The AI agent to be used to generate text.' })
  .annotate({ identifier: 'AiStudioAgentTextGenResponse' })

export type AiStudioAgentTextGenResponse = Schema.Schema.Type<
  typeof AiStudioAgentTextGenResponseSchema
>

export const AiStudioAgentExtractResponseSchema = Schema.Struct({
  type: Schema.Literal('ai_agent_extract').annotate({
    description: 'The type of AI agent to be used for metadata extraction.',
    jsonSchemaExamples: ['ai_agent_extract'],
  }),
  access_state: Schema.String.annotate({
    description:
      'The state of the AI Agent capability. Possible values are: `enabled` and `disabled`.',
    jsonSchemaExamples: ['enabled'],
  }),
  description: Schema.String.annotate({
    description: 'The description of the AI agent.',
    jsonSchemaExamples: ['This is ASK Agent'],
  }),
  custom_instructions: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Custom instructions for the AI agent.',
      jsonSchemaExamples: ['This is a custom instruction'],
    }),
  ),
  long_text: Schema.optionalKey(AiStudioAgentLongTextToolResponseSchema),
  basic_text: Schema.optionalKey(AiStudioAgentBasicTextToolResponseSchema),
  basic_image: Schema.optionalKey(AiStudioAgentBasicTextToolResponseSchema),
})
  .annotate({ description: 'The AI agent to be used for metadata extraction.' })
  .annotate({ identifier: 'AiStudioAgentExtractResponse' })

export type AiStudioAgentExtractResponse = Schema.Schema.Type<
  typeof AiStudioAgentExtractResponseSchema
>

export const AiSingleAgentResponseFullSchema = (() => {
  const M0 = AiSingleAgentResponseSchema
  const M1 = Schema.Struct({
    ask: Schema.optionalKey(AiStudioAgentAskResponseSchema),
    text_gen: Schema.optionalKey(AiStudioAgentTextGenResponseSchema),
    extract: Schema.optionalKey(AiStudioAgentExtractResponseSchema),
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
})()
  .annotate({ description: 'Full representation of an AI Agent instance.' })
  .annotate({ identifier: 'AiSingleAgentResponse--Full' })

export type AiSingleAgentResponseFull = Schema.Schema.Type<typeof AiSingleAgentResponseFullSchema>

export const AiMultipleAgentResponseSchema = Schema.Struct({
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
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(AiSingleAgentResponseFullSchema).annotate({
        description: 'The list of AI Agents.',
      }),
    ),
  }).fields,
})
  .annotate({ description: 'List of AI Agents with pagination.' })
  .annotate({ identifier: 'AiMultipleAgentResponse' })

export type AiMultipleAgentResponse = Schema.Schema.Type<typeof AiMultipleAgentResponseSchema>

export const AiResponseSchema = Schema.Struct({
  answer: Schema.String.annotate({
    description: 'The answer provided by the LLM.',
    jsonSchemaExamples: ['Public APIs are important because of key and important reasons.'],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The ISO date formatted timestamp of when the answer to the prompt was created.',
    jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
  }),
  completion_reason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The reason the response finishes.',
      jsonSchemaExamples: ['done'],
    }),
  ),
  ai_agent_info: Schema.optionalKey(AiAgentInfoSchema),
})
  .annotate({ description: 'AI response.' })
  .annotate({ identifier: 'AiResponse' })

export type AiResponse = Schema.Schema.Type<typeof AiResponseSchema>

export const AiResponseFullSchema = (() => {
  const M0 = AiResponseSchema
  const M1 = Schema.Struct({
    citations: Schema.optionalKey(
      Schema.Array(AiCitationSchema).annotate({
        description: "The citations of the LLM's answer reference.",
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
})()
  .annotate({ description: 'AI ask response.' })
  .annotate({ identifier: 'AiResponse--Full' })

export type AiResponseFull = Schema.Schema.Type<typeof AiResponseFullSchema>

export const AiStudioAgentAskSchema = Schema.Struct({
  type: Schema.Literal('ai_agent_ask').annotate({
    description: 'The type of AI agent used to handle queries.',
    jsonSchemaExamples: ['ai_agent_ask'],
  }),
  access_state: Schema.String.annotate({
    description:
      'The state of the AI Agent capability. Possible values are: `enabled` and `disabled`.',
    jsonSchemaExamples: ['enabled'],
  }),
  description: Schema.String.annotate({
    description: 'The description of the AI agent.',
    jsonSchemaExamples: ['This is ASK Agent'],
  }),
  custom_instructions: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Custom instructions for the AI agent.',
      jsonSchemaExamples: ['This is a custom instruction'],
    }),
  ),
  suggested_questions: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMaxLength(4))
      .annotate({
        description:
          'Suggested questions for the AI agent. If null, suggested question will be generated. If empty, no suggested questions will be displayed.',
        jsonSchemaExamples: [
          ['What is in this file?', 'What are the main highlights of this document?'],
        ],
      }),
  ),
  long_text: Schema.optionalKey(AiStudioAgentLongTextToolSchema),
  basic_text: Schema.optionalKey(AiStudioAgentBasicTextToolSchema),
  basic_image: Schema.optionalKey(AiStudioAgentBasicTextToolSchema),
  spreadsheet: Schema.optionalKey(AiStudioAgentSpreadsheetToolSchema),
  long_text_multi: Schema.optionalKey(AiStudioAgentLongTextToolSchema),
  basic_text_multi: Schema.optionalKey(AiStudioAgentBasicTextToolSchema),
  basic_image_multi: Schema.optionalKey(AiStudioAgentBasicTextToolSchema),
})
  .annotate({ description: 'The AI agent to be used to handle queries.' })
  .annotate({ identifier: 'AiStudioAgentAsk' })

export type AiStudioAgentAsk = Schema.Schema.Type<typeof AiStudioAgentAskSchema>

export const AiStudioAgentExtractSchema = Schema.Struct({
  type: Schema.Literal('ai_agent_extract').annotate({
    description: 'The type of AI agent to be used for metadata extraction.',
    jsonSchemaExamples: ['ai_agent_extract'],
  }),
  access_state: Schema.String.annotate({
    description:
      'The state of the AI Agent capability. Possible values are: `enabled` and `disabled`.',
    jsonSchemaExamples: ['enabled'],
  }),
  description: Schema.String.annotate({
    description: 'The description of the AI agent.',
    jsonSchemaExamples: ['This is ASK Agent'],
  }),
  custom_instructions: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Custom instructions for the AI agent.',
      jsonSchemaExamples: ['This is a custom instruction'],
    }),
  ),
  long_text: Schema.optionalKey(AiStudioAgentLongTextToolSchema),
  basic_text: Schema.optionalKey(AiStudioAgentBasicTextToolSchema),
  basic_image: Schema.optionalKey(AiStudioAgentBasicTextToolSchema),
})
  .annotate({ description: 'The AI agent to be used for metadata extraction.' })
  .annotate({ identifier: 'AiStudioAgentExtract' })

export type AiStudioAgentExtract = Schema.Schema.Type<typeof AiStudioAgentExtractSchema>

export const AiStudioAgentTextGenSchema = Schema.Struct({
  type: Schema.Literal('ai_agent_text_gen').annotate({
    description: 'The type of AI agent used for generating text.',
    jsonSchemaExamples: ['ai_agent_text_gen'],
  }),
  access_state: Schema.String.annotate({
    description:
      'The state of the AI Agent capability. Possible values are: `enabled` and `disabled`.',
    jsonSchemaExamples: ['enabled'],
  }),
  description: Schema.String.annotate({
    description: 'The description of the AI agent.',
    jsonSchemaExamples: ['This is ASK Agent'],
  }),
  custom_instructions: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Custom instructions for the AI agent.',
      jsonSchemaExamples: ['This is a custom instruction'],
    }),
  ),
  suggested_questions: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMaxLength(4))
      .annotate({
        description:
          'Suggested questions for the AI agent. If null, suggested question will be generated. If empty, no suggested questions will be displayed.',
        jsonSchemaExamples: [
          ['What is in this file?', 'What are the main highlights of this document?'],
        ],
      }),
  ),
  basic_gen: Schema.optionalKey(AiStudioAgentBasicGenToolSchema),
})
  .annotate({ description: 'The AI agent to be used to generate text.' })
  .annotate({ identifier: 'AiStudioAgentTextGen' })

export type AiStudioAgentTextGen = Schema.Schema.Type<typeof AiStudioAgentTextGenSchema>

export const AiTextGenAgentSchema = Schema.Union([AiAgentReferenceSchema, AiAgentTextGenSchema])
  .annotate({ description: 'The AI agent to be used to handle the AI text generation request.' })
  .annotate({ identifier: 'AiTextGenAgent' })

export type AiTextGenAgent = Schema.Schema.Type<typeof AiTextGenAgentSchema>

export const AiTextGenSchema = Schema.Struct({
  prompt: Schema.String.annotate({
    description:
      "The prompt provided by the client to be answered by the LLM. The prompt's length is limited to 10000 characters.",
    jsonSchemaExamples: ['Write an email to a client about the importance of public APIs.'],
  }),
  items: Schema.Array(
    Schema.Struct({
      id: Schema.String.annotate({
        description: 'The ID of the item.',
        jsonSchemaExamples: ['123'],
      }),
      type: Schema.Literal('file').annotate({
        description: 'The type of the item.',
        jsonSchemaExamples: ['file'],
      }),
      content: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The content to use as context for generating new text or editing existing text.',
          jsonSchemaExamples: ['This is file content that is relevant to the text gen request.'],
        }),
      ),
    }).annotate({ description: 'The item to be processed by the LLM.' }),
  )
    .check(Schema.isBetweenLength(1, 1), Schema.isUnique())
    .annotate({
      description:
        'The items to be processed by the LLM, often files.\nThe array can include **exactly one** element.\n\n**Note**: Box AI handles documents with text representations up to 2MB in size.\nIf the file size exceeds 2MB, the first 2MB of text representation will be processed.',
    }),
  dialogue_history: Schema.optionalKey(
    Schema.Array(AiDialogueHistorySchema).annotate({
      description:
        'The history of prompts and answers previously passed to the LLM. This parameter provides the additional context to the LLM when generating the response.',
    }),
  ),
  ai_agent: Schema.optionalKey(
    (() => {
      const M0 = AiTextGenAgentSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The AI agent to be used for generating text.',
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
})
  .annotate({ description: 'AI text gen request object.' })
  .annotate({ identifier: 'AiTextGen' })

export type AiTextGen = Schema.Schema.Type<typeof AiTextGenSchema>

export const AppItemSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for this app item.',
    jsonSchemaExamples: ['12345678'],
  }),
  type: Schema.Literal('app_item').annotate({
    description: 'The value will always be `app_item`.',
    jsonSchemaExamples: ['app_item'],
  }),
  application_type: Schema.String.annotate({
    description: 'The type of the app that owns this app item.',
    jsonSchemaExamples: ['hubs'],
  }),
})
  .annotate({
    description:
      'An app item represents an content object owned by an application. It can\ngroup files and folders together from different paths. That set can be shared\nvia a collaboration.',
  })
  .annotate({ identifier: 'AppItem' })

export type AppItem = Schema.Schema.Type<typeof AppItemSchema>

export const WebLinkBaseSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for this web link.',
    jsonSchemaExamples: ['11446498'],
  }),
  type: Schema.Literal('web_link').annotate({
    description: 'The value will always be `web_link`.',
    jsonSchemaExamples: ['web_link'],
  }),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The entity tag of this web link. Used with `If-Match`\nheaders.',
      jsonSchemaExamples: ['1'],
    }),
  ),
})
  .annotate({
    description:
      'Web links are objects that point to URLs. These objects\nare also known as bookmarks within the Box web application.\n\nWeb link objects are treated similarly to file objects,\nthey will also support most actions that apply to regular files.',
  })
  .annotate({ identifier: 'WebLink--Base' })

export type WebLinkBase = Schema.Schema.Type<typeof WebLinkBaseSchema>

export const AppItemAssociatedItemSchema = Schema.Union([
  FileBaseSchema,
  FolderBaseSchema,
  WebLinkBaseSchema,
])
  .annotate({ description: 'The file, folder or web link which is associated with the app item.' })
  .annotate({ identifier: 'AppItemAssociatedItem' })

export type AppItemAssociatedItem = Schema.Schema.Type<typeof AppItemAssociatedItemSchema>

export const AppItemAssociationSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for this app item association.',
    jsonSchemaExamples: ['12345678'],
  }),
  type: Schema.Literal('app_item_association').annotate({
    description: 'The value will always be `app_item_association`.',
    jsonSchemaExamples: ['app_item_association'],
  }),
  app_item: (() => {
    const M0 = AppItemSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The app item which is associated with the file or folder.',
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
  item: AppItemAssociatedItemSchema,
})
  .annotate({
    description:
      'An app item association represents an association between a file or\nfolder and an app item. Associations between a folder and an app item\ncascade down to all descendants of the folder.',
  })
  .annotate({ identifier: 'AppItemAssociation' })

export type AppItemAssociation = Schema.Schema.Type<typeof AppItemAssociationSchema>

export const AppItemAssociationsSchema = Schema.Struct({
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
  ...Schema.Struct({ entries: Schema.optionalKey(Schema.Array(AppItemAssociationSchema)) }).fields,
})
  .annotate({ description: 'A list of app item associations.' })
  .annotate({ identifier: 'AppItemAssociations' })

export type AppItemAssociations = Schema.Schema.Type<typeof AppItemAssociationsSchema>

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
})()
  .annotate({
    description:
      'A mini representation of a user, as can be returned when nested within other\nresources.',
  })
  .annotate({ identifier: 'User--Mini' })

export type UserMini = Schema.Schema.Type<typeof UserMiniSchema>

export const GroupMiniSchema = (() => {
  const M0 = GroupBaseSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the group.',
        jsonSchemaExamples: ['Support'],
      }),
    ),
    group_type: Schema.optionalKey(
      Schema.Literals(['managed_group', 'all_users_group']).annotate({
        description: 'The type of the group.',
        jsonSchemaExamples: ['managed_group'],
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
})()
  .annotate({ description: 'Mini representation of a group, including id and name of\ngroup.' })
  .annotate({ identifier: 'Group--Mini' })

export type GroupMini = Schema.Schema.Type<typeof GroupMiniSchema>

export const AppItemEventSourceSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The id of the `AppItem`.',
    jsonSchemaExamples: ['6374669741'],
  }),
  type: Schema.Literal('app_item').annotate({
    description: 'The type of the source that this event represents. Can only be `app_item`.',
    jsonSchemaExamples: ['app_item'],
  }),
  app_item_type: Schema.String.annotate({
    description: 'The type of the `AppItem`.',
    jsonSchemaExamples: ['hubs'],
  }),
  user: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({ description: 'The user that triggered the event.' })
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
  group: Schema.optionalKey(
    (() => {
      const M0 = GroupMiniSchema
      const M1 = Schema.Unknown.annotate({ description: 'The group that triggered the event.' })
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
})
  .annotate({ description: 'The AppItem that triggered an event in the event stream.' })
  .annotate({ identifier: 'AppItemEventSource' })

export type AppItemEventSource = Schema.Schema.Type<typeof AppItemEventSourceSchema>

export const ClassificationSchema = Schema.Struct({
  Box__Security__Classification__Key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the classification applied to the item.',
      jsonSchemaExamples: ['Sensitive'],
    }),
  ),
  $parent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The identifier of the item that this metadata instance\nhas been attached to. This combines the `type` and the `id`\nof the parent in the form `{type}_{id}`.',
      jsonSchemaExamples: ['folder_59449484661,'],
    }),
  ),
  $template: Schema.optionalKey(
    Schema.Literal('securityClassification-6VMVochwUWo').annotate({
      description: 'The value will always be `securityClassification-6VMVochwUWo`.',
      jsonSchemaExamples: ['securityClassification-6VMVochwUWo'],
    }),
  ),
  $scope: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The scope of the enterprise that this classification has been\napplied for.\n\nThis will be in the format `enterprise_{enterprise_id}`.',
      jsonSchemaExamples: ['enterprise_27335'],
    }),
  ),
  $version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The version of the metadata instance. This version starts at 0 and\nincreases every time a classification is updated.',
      jsonSchemaExamples: [1],
    }),
  ),
  $type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique ID of this classification instance. This will be include\nthe name of the classification template and a unique ID.',
      jsonSchemaExamples: [
        'securityClassification-6VMVochwUWo-fd31537a-0f95-4d86-9f2b-5974a29978f8',
      ],
    }),
  ),
  $typeVersion: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The version of the metadata template. This version starts at 0 and\nincreases every time the template is updated. This is mostly for internal\nuse.',
      jsonSchemaExamples: [5],
    }),
  ),
  $canEdit: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether an end user can change the classification.',
      jsonSchemaExamples: [true],
    }),
  ),
})
  .annotate({
    description:
      'An instance of the classification metadata template, containing\nthe classification applied to the file or folder.\n\nTo get more details about the classification applied to an item,\nrequest the classification metadata template.',
  })
  .annotate({ identifier: 'Classification' })

export type Classification = Schema.Schema.Type<typeof ClassificationSchema>

export const ClassificationTemplateSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The ID of the classification template.',
    jsonSchemaExamples: ['58063d82-4128-7b43-bba9-92f706befcdf'],
  }),
  type: Schema.Literal('metadata_template').annotate({
    description: 'The value will always be `metadata_template`.',
    jsonSchemaExamples: ['metadata_template'],
  }),
  scope: Schema.String.annotate({
    description:
      'The scope of the classification template. This is in the format\n`enterprise_{id}` where the `id` is the enterprise ID.',
    jsonSchemaExamples: ['enterprise_123456'],
  }),
  templateKey: Schema.Literal('securityClassification-6VMVochwUWo').annotate({
    description: 'The value will always be `securityClassification-6VMVochwUWo`.',
    jsonSchemaExamples: ['securityClassification-6VMVochwUWo'],
  }),
  displayName: Schema.Literal('Classification').annotate({
    description: 'The name of this template as shown in web and mobile interfaces.',
    jsonSchemaExamples: ['Classification'],
  }),
  hidden: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if the\ntemplate is always available in web and mobile interfaces.',
      jsonSchemaExamples: [false],
    }),
  ),
  copyInstanceOnItemCopy: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines if \nclassifications are\ncopied along when the file or folder is\ncopied.',
      jsonSchemaExamples: [true],
    }),
  ),
  fields: Schema.Array(
    Schema.Struct({
      id: Schema.String.annotate({
        description: 'The unique ID of the field.',
        jsonSchemaExamples: ['822227e0-47a5-921b-88a8-494760b2e6d2'],
      }),
      type: Schema.Literal('enum').annotate({
        description: 'The array item type.',
        jsonSchemaExamples: ['enum'],
      }),
      key: Schema.Literal('Box__Security__Classification__Key').annotate({
        description: 'Defines classifications \navailable in the enterprise.',
        jsonSchemaExamples: ['Box__Security__Classification__Key'],
      }),
      displayName: Schema.Literal('Classification').annotate({
        description: 'The value will always be `Classification`.',
        jsonSchemaExamples: ['Classification'],
      }),
      hidden: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Classifications are always visible to web and mobile users.',
          jsonSchemaExamples: [false],
        }),
      ),
      options: Schema.Array(
        Schema.Struct({
          id: Schema.String.annotate({
            description: 'The unique ID of this classification.',
            jsonSchemaExamples: ['46aea176-3483-4431-856c-6b5b13d1cc50'],
          }),
          key: Schema.String.annotate({
            description: 'The display name and key for this classification.',
            jsonSchemaExamples: ['Sensitive'],
          }),
          staticConfig: Schema.optionalKey(
            Schema.Struct({
              classification: Schema.optionalKey(
                Schema.Struct({
                  classificationDefinition: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'A longer description of the classification.',
                      jsonSchemaExamples: ['Sensitive information'],
                    }),
                  ),
                  colorID: Schema.optionalKey(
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
                          'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow.\n* `1`: Orange.\n* `2`: Watermelon red.\n* `3`: Purple rain.\n* `4`: Light blue.\n* `5`: Dark blue.\n* `6`: Light green.\n* `7`: Gray.',
                        jsonSchemaExamples: [4],
                      }),
                  ),
                }).annotate({
                  description:
                    'Additional information about the classification.\n\nThis is not an exclusive list of properties, and\nmore object fields might be returned. These fields\nare used for internal Box Shield and Box Governance\npurposes and no additional value must be derived from\nthese fields.',
                }),
              ),
            }).annotate({ description: 'Additional information about the classification.' }),
          ),
        }).annotate({ description: 'A single classification available in this enterprise.' }),
      )
        .check(Schema.isMinLength(1))
        .annotate({ description: 'A list of classifications available in this enterprise.' }),
    }).annotate({
      description: 'The metadata template field that represents the available\nclassifications.',
    }),
  )
    .check(Schema.isBetweenLength(1, 1))
    .annotate({
      description:
        'A list of fields for this classification template. This includes\nonly one field, the `Box__Security__Classification__Key`, which defines\nthe different classifications available in this enterprise.',
    }),
})
  .annotate({
    description:
      'A metadata template that holds the security classifications\ndefined by an enterprise.',
  })
  .annotate({ identifier: 'ClassificationTemplate' })

export type ClassificationTemplate = Schema.Schema.Type<typeof ClassificationTemplateSchema>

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
      'unprocessable_entity',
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
})
  .annotate({ description: 'A generic error.' })
  .annotate({ identifier: 'ClientError' })

export type ClientError = Schema.Schema.Type<typeof ClientErrorSchema>

export const WebLinkMiniSchema = (() => {
  const M0 = WebLinkBaseSchema
  const M1 = Schema.Struct({
    url: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The URL this web link points to.',
        jsonSchemaExamples: ['https://www.example.com/example/1234'],
      }),
    ),
    sequence_id: Schema.optionalKey(
      Schema.NullOr(Schema.String)
        .annotate({
          description:
            'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
          jsonSchemaExamples: ['3'],
        })
        .check(Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input))),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the web link.',
        jsonSchemaExamples: ['My Bookmark'],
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
})()
  .annotate({
    description:
      'Web links are objects that point to URLs. These objects\nare also known as bookmarks within the Box web application.\n\nWeb link objects are treated similarly to file objects,\nthey will also support most actions that apply to regular files.',
  })
  .annotate({ identifier: 'WebLink--Mini' })

export type WebLinkMini = Schema.Schema.Type<typeof WebLinkMiniSchema>

export const CollaborationItemSchema = Schema.Union([
  FileMiniSchema,
  FolderMiniSchema,
  WebLinkMiniSchema,
])
  .annotate({
    description:
      'A mini representation of the file, folder, or web link that a\ncollaboration is granted on.',
  })
  .annotate({ identifier: 'CollaborationItem' })

export type CollaborationItem = Schema.Schema.Type<typeof CollaborationItemSchema>

export const UserCollaborationsSchema = (() => {
  const M0 = UserBaseSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({
        description:
          'The display name of this user. If the collaboration status is `pending`, an empty string is returned.',
        jsonSchemaExamples: ['Aaron Levie'],
      }),
    ),
    login: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ).annotate({
        description:
          'The primary email address of this user. If the collaboration status is `pending`, a login value is returned.',
        jsonSchemaExamples: ['ceo@example.com'],
      }),
    ),
    is_active: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'If set to `false`, the user is either deactivated or deleted.',
        jsonSchemaExamples: [true],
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
})()
  .annotate({
    description:
      'A mini representation of a user, can be returned only when\nthe status is `pending`.',
  })
  .annotate({ identifier: 'User--Collaborations' })

export type UserCollaborations = Schema.Schema.Type<typeof UserCollaborationsSchema>

export const CollaborationAccessGranteeSchema = Schema.Union([
  UserCollaborationsSchema,
  GroupMiniSchema,
])
  .annotate({ description: 'The user or group that is granted access.' })
  .annotate({ identifier: 'CollaborationAccessGrantee' })

export type CollaborationAccessGrantee = Schema.Schema.Type<typeof CollaborationAccessGranteeSchema>

export const TermsOfServiceBaseSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for this terms of service.',
    jsonSchemaExamples: ['11446498'],
  }),
  type: Schema.Literal('terms_of_service').annotate({
    description: 'The value will always be `terms_of_service`.',
    jsonSchemaExamples: ['terms_of_service'],
  }),
})
  .annotate({
    description: 'The root-level record that is supposed to represent a\nsingle Terms of Service.',
  })
  .annotate({ identifier: 'TermsOfService--Base' })

export type TermsOfServiceBase = Schema.Schema.Type<typeof TermsOfServiceBaseSchema>

export const CollaborationSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for this collaboration.',
    jsonSchemaExamples: ['12345678'],
  }),
  type: Schema.Literal('collaboration').annotate({
    description: 'The value will always be `collaboration`.',
    jsonSchemaExamples: ['collaboration'],
  }),
  item: Schema.optionalKey(
    Schema.NullOr(
      (() => {
        const M0 = CollaborationItemSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'The file or folder to which access is granted. The field is\n`null` when the collaboration `status` is `pending` or the\ncollaboration is created on an app item (see `app_item` field).',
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
  ),
  app_item: Schema.optionalKey(
    Schema.NullOr(
      (() => {
        const M0 = AppItemSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'An `app_item` to which access is granted. The field is `null`\nwhen the collaboration is created on an item (see `item`\nfield), or the `app_item` is inaccessible. The role cascades\nto all items associated with the `app_item`.',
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
  ),
  accessible_by: Schema.optionalKey(CollaborationAccessGranteeSchema),
  invite_email: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The email address used to invite an unregistered collaborator, if\nthey are not a registered user.',
      jsonSchemaExamples: ['john@example.com'],
    }),
  ),
  role: Schema.optionalKey(
    Schema.Literals([
      'editor',
      'viewer',
      'previewer',
      'uploader',
      'previewer uploader',
      'viewer uploader',
      'co-owner',
      'owner',
    ]).annotate({ description: 'The level of access granted.', jsonSchemaExamples: ['editor'] }),
  ),
  expires_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'When the collaboration will expire, or `null` if no expiration\ndate is set.',
      jsonSchemaExamples: ['2012-12-26T10:53:43-08:00'],
    }),
  ),
  is_access_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If set to `true`, collaborators have access to\nshared items, but such items won't be visible in the\nAll Files list. Additionally, collaborators won't\nsee the path to the root folder for the\nshared item.",
      jsonSchemaExamples: [true],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['accepted', 'pending', 'rejected']).annotate({
      description:
        'The status of the collaboration invitation. If the status\nis `pending`, `name` returns an empty string.',
      jsonSchemaExamples: ['accepted'],
    }),
  ),
  acknowledged_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'When the `status` of the collaboration object changed to\n`accepted` or `rejected`.',
      jsonSchemaExamples: ['2012-12-12T10:55:20-08:00'],
    }),
  ),
  created_by: Schema.optionalKey(
    (() => {
      const M0 = UserCollaborationsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The user who created the collaboration object.',
      })
      const M2 = Schema.Unknown.annotate({
        jsonSchemaExamples: [
          [
            { id: 33224412 },
            { type: 'user' },
            { login: 'dylan@example.com' },
            { name: 'Dylan Smith' },
          ],
        ],
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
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
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the collaboration object was created.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  modified_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the collaboration object was last modified.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  acceptance_requirements_status: Schema.optionalKey(
    Schema.Struct({
      terms_of_service_requirement: Schema.optionalKey(
        Schema.Struct({
          is_accepted: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether or not the terms of service have been accepted.  The\nfield is `null` when there is no terms of service required.',
              jsonSchemaExamples: [true],
            }),
          ),
          terms_of_service: Schema.optionalKey(
            (() => {
              const M0 = TermsOfServiceBaseSchema
              const M1 = Schema.Unknown.annotate({
                description:
                  'The terms of service that must be accepted before the\ncollaboration can be accepted. The field is `null` when\nthere is no terms of service required.',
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
                            typeof value === 'object' && value !== null && !Array.isArray(value),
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
        }),
      ),
      strong_password_requirement: Schema.optionalKey(
        Schema.Struct({
          enterprise_has_strong_password_required_for_external_users: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether or not the enterprise that owns the content requires\na strong password to collaborate on the content, or enforces\nan exposed password detection for the external collaborators.',
              jsonSchemaExamples: [true],
            }),
          ),
          user_has_strong_password: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether or not the user has a strong and not exposed password set\nfor their account. The field is `null` when a strong password is\nnot required.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
      two_factor_authentication_requirement: Schema.optionalKey(
        Schema.Struct({
          enterprise_has_two_factor_auth_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether or not the enterprise that owns the content requires\ntwo-factor authentication to be enabled in order to\ncollaborate on the content.',
              jsonSchemaExamples: [true],
            }),
          ),
          user_has_two_factor_authentication_enabled: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether or not the user has two-factor authentication\nenabled. The field is `null` when two-factor\nauthentication is not required.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    }),
  ),
})
  .annotate({
    description:
      'Collaborations define access permissions for users and groups to files and\nfolders, similar to access control lists. A collaboration object grants a\nuser or group access to a file or folder with permissions defined by a\nspecific role.',
  })
  .annotate({ identifier: 'Collaboration' })

export type Collaboration = Schema.Schema.Type<typeof CollaborationSchema>

export const CollaborationAllowlistEntrySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this entry.',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('collaboration_whitelist_entry').annotate({
      description: 'The value will always be `collaboration_whitelist_entry`.',
      jsonSchemaExamples: ['collaboration_whitelist_entry'],
    }),
  ),
  domain: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The whitelisted domain.',
      jsonSchemaExamples: ['example.com'],
    }),
  ),
  direction: Schema.optionalKey(
    Schema.Literals(['inbound', 'outbound', 'both']).annotate({
      description: 'The direction of the collaborations to allow.',
      jsonSchemaExamples: ['both'],
    }),
  ),
  enterprise: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The unique identifier for this enterprise.',
          jsonSchemaExamples: ['11446498'],
        }),
      ),
      type: Schema.optionalKey(
        Schema.Literal('enterprise').annotate({
          description: 'The value will always be `enterprise`.',
          jsonSchemaExamples: ['enterprise'],
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The name of the enterprise.',
          jsonSchemaExamples: ['Acme Inc.'],
        }),
      ),
    })
      .annotate({ description: 'A representation of a Box enterprise.' })
      .check(
        Schema.makeFilter((input) =>
          Schema.is(
            Schema.Unknown.annotate({ description: 'The enterprise this list is applied to.' }),
          )(input),
        ),
      ),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time the entry was created at.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
})
  .annotate({
    description:
      'An entry that describes an approved domain for which users can collaborate\nwith files and folders in your enterprise or vice versa.',
  })
  .annotate({ identifier: 'CollaborationAllowlistEntry' })

export type CollaborationAllowlistEntry = Schema.Schema.Type<
  typeof CollaborationAllowlistEntrySchema
>

export const CollaborationAllowlistEntriesSchema = Schema.Struct({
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
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(CollaborationAllowlistEntrySchema).annotate({
        description: 'A list of allowed collaboration domains.',
      }),
    ),
  }).fields,
})
  .annotate({ description: 'A list of allowed domains for collaboration.' })
  .annotate({ identifier: 'CollaborationAllowlistEntries' })

export type CollaborationAllowlistEntries = Schema.Schema.Type<
  typeof CollaborationAllowlistEntriesSchema
>

export const CollaborationAllowlistExemptTargetSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this exemption.',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('collaboration_whitelist_exempt_target').annotate({
      description: 'The value will always be `collaboration_whitelist_exempt_target`.',
      jsonSchemaExamples: ['collaboration_whitelist_exempt_target'],
    }),
  ),
  enterprise: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The unique identifier for this enterprise.',
          jsonSchemaExamples: ['11446498'],
        }),
      ),
      type: Schema.optionalKey(
        Schema.Literal('enterprise').annotate({
          description: 'The value will always be `enterprise`.',
          jsonSchemaExamples: ['enterprise'],
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The name of the enterprise.',
          jsonSchemaExamples: ['Acme Inc.'],
        }),
      ),
    })
      .annotate({ description: 'A representation of a Box enterprise.' })
      .check(
        Schema.makeFilter((input) =>
          Schema.is(
            Schema.Unknown.annotate({ description: 'The enterprise this entry belongs to.' }),
          )(input),
        ),
      ),
  ),
  user: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({ description: 'The user that has been exempt.' })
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
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time the entry was created.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  modified_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time the entry was modified.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
})
  .annotate({
    description:
      'The user that is exempt from any of the restrictions\nimposed by the list of allowed collaboration domains for this enterprise.',
  })
  .annotate({ identifier: 'CollaborationAllowlistExemptTarget' })

export type CollaborationAllowlistExemptTarget = Schema.Schema.Type<
  typeof CollaborationAllowlistExemptTargetSchema
>

export const CollaborationAllowlistExemptTargetsSchema = Schema.Struct({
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
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(CollaborationAllowlistExemptTargetSchema).annotate({
        description:
          'A list of users exempt from any of the restrictions\nimposed by the list of allowed collaboration domains\nfor this enterprise.',
      }),
    ),
  }).fields,
})
  .annotate({
    description:
      'A list of users exempt from any of the restrictions\nimposed by the list of allowed collaboration domains for this enterprise.',
  })
  .annotate({ identifier: 'CollaborationAllowlistExemptTargets' })

export type CollaborationAllowlistExemptTargets = Schema.Schema.Type<
  typeof CollaborationAllowlistExemptTargetsSchema
>

export const CollaborationsSchema = Schema.Struct({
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
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(CollaborationSchema).annotate({ description: 'A list of collaborations.' }),
    ),
  }).fields,
})
  .annotate({ description: 'A list of collaborations.' })
  .annotate({ identifier: 'Collaborations' })

export type Collaborations = Schema.Schema.Type<typeof CollaborationsSchema>

export const CollaborationsOffsetPaginatedSchema = Schema.Struct({
  ...Schema.Struct({
    total_count: Schema.optionalKey(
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
            'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          jsonSchemaExamples: [5000],
        }),
    ),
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
    offset: Schema.optionalKey(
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
            'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          jsonSchemaExamples: [2000],
        }),
    ),
  }).annotate({ description: 'The part of an API response that describes pagination.' }).fields,
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(CollaborationSchema).annotate({ description: 'A list of collaborations.' }),
    ),
  }).fields,
})
  .annotate({ description: 'A list of collaborations.' })
  .annotate({ identifier: 'CollaborationsOffsetPaginated' })

export type CollaborationsOffsetPaginated = Schema.Schema.Type<
  typeof CollaborationsOffsetPaginatedSchema
>

export const CollaboratorVariableSchema = Schema.Struct({
  type: Schema.Literal('variable').annotate({
    description: 'Collaborator\nobject type.',
    jsonSchemaExamples: ['variable'],
  }),
  variable_type: Schema.Literal('user_list').annotate({
    description: 'Variable type \nfor the Collaborator\nobject.',
    jsonSchemaExamples: ['user_list'],
  }),
  variable_value: Schema.Array(
    Schema.Struct({
      type: Schema.Literal('user').annotate({
        description: 'The object type.',
        jsonSchemaExamples: ['user'],
      }),
      id: Schema.String.annotate({ description: "User's ID.", jsonSchemaExamples: ['636281'] }),
    }).annotate({ description: 'User variable used\nin workflow outcomes.' }),
  ).annotate({ description: 'A list of user IDs.' }),
})
  .annotate({
    description:
      "A collaborator\nobject. Allows to\nspecify a list of user\nID's that are affected\nby the workflow result.",
  })
  .annotate({ identifier: 'CollaboratorVariable' })

export type CollaboratorVariable = Schema.Schema.Type<typeof CollaboratorVariableSchema>

export const CollectionSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this collection.',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('collection').annotate({
      description: 'The value will always be `collection`.',
      jsonSchemaExamples: ['collection'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.Literal('Favorites').annotate({
      description: 'The name of the collection.',
      jsonSchemaExamples: ['Favorites'],
    }),
  ),
  collection_type: Schema.optionalKey(
    Schema.Literal('favorites').annotate({
      description:
        'The type of the collection. This is used to\ndetermine the proper visual treatment for\ncollections.',
      jsonSchemaExamples: ['favorites'],
    }),
  ),
})
  .annotate({
    description:
      'A collection of items, including files and folders.\n\nCurrently, the only collection available\nis the `favorites` collection.\n\nThe contents of a collection can be explored in a\nsimilar way to which the contents of a folder is\nexplored.',
  })
  .annotate({ identifier: 'Collection' })

export type Collection = Schema.Schema.Type<typeof CollectionSchema>

export const CollectionsSchema = Schema.Struct({
  ...Schema.Struct({
    total_count: Schema.optionalKey(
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
            'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          jsonSchemaExamples: [5000],
        }),
    ),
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
    offset: Schema.optionalKey(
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
            'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          jsonSchemaExamples: [2000],
        }),
    ),
    order: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          by: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The field to order by.',
              jsonSchemaExamples: ['type'],
            }),
          ),
          direction: Schema.optionalKey(
            Schema.Literals(['ASC', 'DESC']).annotate({
              description: 'The direction to order by, either ascending or descending.',
              jsonSchemaExamples: ['ASC'],
            }),
          ),
        }).annotate({ description: 'The order in which a pagination is ordered.' }),
      ).annotate({
        description:
          'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      }),
    ),
  }).annotate({ description: 'The part of an API response that describes pagination.' }).fields,
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(CollectionSchema).annotate({ description: 'A list of collections.' }),
    ),
  }).fields,
})
  .annotate({ description: 'A list of collections.' })
  .annotate({ identifier: 'Collections' })

export type Collections = Schema.Schema.Type<typeof CollectionsSchema>

export const CommentBaseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this comment.',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('comment').annotate({
      description: 'The value will always be `comment`.',
      jsonSchemaExamples: ['comment'],
    }),
  ),
})
  .annotate({ description: 'Base representation of a comment.' })
  .annotate({ identifier: 'Comment--Base' })

export type CommentBase = Schema.Schema.Type<typeof CommentBaseSchema>

export const CommentSchema = (() => {
  const M0 = CommentBaseSchema
  const M1 = Schema.Struct({
    is_reply_comment: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether or not this comment is a reply to another\ncomment.',
        jsonSchemaExamples: [true],
      }),
    ),
    message: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The text of the comment, as provided by the user.',
        jsonSchemaExamples: ['@Aaron Levie these tigers are cool!'],
      }),
    ),
    created_by: Schema.optionalKey(
      (() => {
        const M0 = UserMiniSchema
        const M1 = Schema.Unknown.annotate({
          description: 'A mini user object representing the author of the\ncomment.',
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
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time this comment was created.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    modified_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time this comment was last modified.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    item: Schema.optionalKey(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The unique identifier for this object.',
            jsonSchemaExamples: ['11446498'],
          }),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The type for this object.',
            jsonSchemaExamples: ['file'],
          }),
        ),
      })
        .annotate({ description: 'The bare basic reference for an object.' })
        .check(
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Unknown.annotate({ description: 'The file this comment was placed on.' }),
            )(input),
          ),
        ),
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
})()
  .annotate({ description: 'Standard representation of a comment.' })
  .annotate({ identifier: 'Comment' })

export type Comment = Schema.Schema.Type<typeof CommentSchema>

export const CommentFullSchema = (() => {
  const M0 = CommentSchema
  const M1 = Schema.Struct({
    tagged_message: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The string representing the comment text with\n@mentions included. @mention format is @[id:username]\nwhere `id` is user's Box ID and `username` is\ntheir display name.",
        jsonSchemaExamples: ['@[1234567:Aaron Levie] these tigers are cool!'],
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
})()
  .annotate({
    description:
      'Comments are messages created on files. Comments\ncan be made independently or created as responses to other\ncomments.',
  })
  .annotate({ identifier: 'Comment--Full' })

export type CommentFull = Schema.Schema.Type<typeof CommentFullSchema>

export const CommentsSchema = Schema.Struct({
  ...Schema.Struct({
    total_count: Schema.optionalKey(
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
            'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          jsonSchemaExamples: [5000],
        }),
    ),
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
    offset: Schema.optionalKey(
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
            'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          jsonSchemaExamples: [2000],
        }),
    ),
    order: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          by: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The field to order by.',
              jsonSchemaExamples: ['type'],
            }),
          ),
          direction: Schema.optionalKey(
            Schema.Literals(['ASC', 'DESC']).annotate({
              description: 'The direction to order by, either ascending or descending.',
              jsonSchemaExamples: ['ASC'],
            }),
          ),
        }).annotate({ description: 'The order in which a pagination is ordered.' }),
      ).annotate({
        description:
          'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      }),
    ),
  }).annotate({ description: 'The part of an API response that describes pagination.' }).fields,
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(CommentFullSchema).annotate({ description: 'A list of comments.' }),
    ),
  }).fields,
})
  .annotate({ description: 'A list of comments.' })
  .annotate({ identifier: 'Comments' })

export type Comments = Schema.Schema.Type<typeof CommentsSchema>

export const CompletionRuleVariableSchema = Schema.Struct({
  type: Schema.Literal('variable').annotate({
    description: 'Completion\nRule object type.',
    jsonSchemaExamples: ['variable'],
  }),
  variable_type: Schema.Literal('task_completion_rule').annotate({
    description: 'Variable type\nfor the Completion\nRule object.',
    jsonSchemaExamples: ['task_completion_rule'],
  }),
  variable_value: Schema.Literals(['all_assignees', 'any_assignees']).annotate({
    description: 'Variable\nvalues for a completion\nrule.',
    jsonSchemaExamples: ['all_assignees'],
  }),
})
  .annotate({
    description:
      'A completion\nrule object. Determines\nif an action should be completed\nby all or any assignees.',
  })
  .annotate({ identifier: 'CompletionRuleVariable' })

export type CompletionRuleVariable = Schema.Schema.Type<typeof CompletionRuleVariableSchema>

export const FileConflictSchema = (() => {
  const M0 = FileMiniSchema
  const M1 = Schema.Struct({
    sha1: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The SHA1 hash of the file.',
        jsonSchemaExamples: ['85136C79CBF9FE36BB9D05D0639C70C265C18D37'],
      }),
    ),
    file_version: Schema.optionalKey(FileVersionMiniSchema),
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
})()
  .annotate({ description: 'A representation of a file that is used to show.' })
  .annotate({ identifier: 'FileConflict' })

export type FileConflict = Schema.Schema.Type<typeof FileConflictSchema>

export const ConflictErrorSchema = (() => {
  const M0 = ClientErrorSchema
  const M1 = Schema.Struct({
    context_info: Schema.optionalKey(
      Schema.Struct({
        conflicts: Schema.optionalKey(
          Schema.Array(FileConflictSchema).annotate({
            description: 'A list of the file conflicts that caused this error.',
          }),
        ),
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
})()
  .annotate({
    description: 'The error that occurs when a file can not be created due\nto a conflict.',
  })
  .annotate({ identifier: 'ConflictError' })

export type ConflictError = Schema.Schema.Type<typeof ConflictErrorSchema>

export const CreateAiAgentSchema = Schema.Struct({
  type: Schema.Literal('ai_agent').annotate({
    description: 'The type of agent used to handle queries.',
    jsonSchemaExamples: ['ai_agent'],
  }),
  name: Schema.String.annotate({
    description: 'The name of the AI Agent.',
    jsonSchemaExamples: ['My AI Agent'],
  }),
  access_state: Schema.String.annotate({
    description:
      'The state of the AI Agent. Possible values are: `enabled`, `disabled`, and `enabled_for_selected_users`.',
    jsonSchemaExamples: ['enabled'],
  }),
  icon_reference: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description:
        'The icon reference of the AI Agent. It should have format of the URL `https://cdn01.boxcdn.net/app-assets/aistudio/avatars/<file_name>`\nwhere possible values of `file_name` are: `logo_boxAi.png`,`logo_stamp.png`,`logo_legal.png`,`logo_finance.png`,`logo_config.png`,`logo_handshake.png`,`logo_analytics.png`,`logo_classification.png`.',
      jsonSchemaExamples: [
        'https://cdn01.boxcdn.net/app-assets/aistudio/avatars/logo_analytics.svg',
      ],
    }),
  ),
  allowed_entities: Schema.optionalKey(
    Schema.Array(AiAgentAllowedEntitySchema).annotate({
      description: 'List of allowed users or groups.',
    }),
  ),
  ask: Schema.optionalKey(AiStudioAgentAskSchema),
  text_gen: Schema.optionalKey(AiStudioAgentTextGenSchema),
  extract: Schema.optionalKey(AiStudioAgentExtractSchema),
})
  .annotate({ description: 'The schema for AI agent create request.' })
  .annotate({ identifier: 'CreateAiAgent' })

export type CreateAiAgent = Schema.Schema.Type<typeof CreateAiAgentSchema>

export const DevicePinnerSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this device pin.',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('device_pinner').annotate({
      description: 'The value will always be `device_pinner`.',
      jsonSchemaExamples: ['device_pinner'],
    }),
  ),
  owned_by: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The user that the device pin belongs to.',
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
  product_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of device being pinned.',
      jsonSchemaExamples: ['iPad'],
    }),
  ),
})
  .annotate({
    description:
      'Device pins allow enterprises to control what devices can\nuse native Box applications.',
  })
  .annotate({ identifier: 'DevicePinner' })

export type DevicePinner = Schema.Schema.Type<typeof DevicePinnerSchema>

export const DevicePinnersSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(DevicePinnerSchema).annotate({ description: 'A list of device pins.' }),
  ),
  limit: Schema.Union([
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
    .pipe(Schema.withDecodingDefault(Effect.succeed(100n)))
    .annotate({
      description:
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
      jsonSchemaExamples: [200],
    }),
  next_marker: Schema.optionalKey(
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
        description: 'The marker for the start of the next page of results.',
        jsonSchemaExamples: [3000],
      }),
  ),
  order: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        by: Schema.optionalKey(
          Schema.Literal('id').annotate({
            description: 'The field that is ordered by.',
            jsonSchemaExamples: ['id'],
          }),
        ),
        direction: Schema.optionalKey(
          Schema.Literals(['asc', 'desc']).annotate({
            description: 'The direction to order by, either ascending or descending.',
            jsonSchemaExamples: ['asc'],
          }),
        ),
      }).annotate({ description: 'The order in which a pagination is ordered.' }),
    ).annotate({ description: 'The order by which items are returned.' }),
  ),
})
  .annotate({ description: 'A list of device pins.' })
  .annotate({ identifier: 'DevicePinners' })

export type DevicePinners = Schema.Schema.Type<typeof DevicePinnersSchema>

export const EmailAliasSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this object.',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('email_alias').annotate({
      description: 'The value will always be `email_alias`.',
      jsonSchemaExamples: ['email_alias'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email address.',
      jsonSchemaExamples: ['alias@example.com'],
    }),
  ),
  is_confirmed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the email address has been confirmed.',
      jsonSchemaExamples: [true],
    }),
  ),
})
  .annotate({ description: 'An email alias for a user.' })
  .annotate({ identifier: 'EmailAlias' })

export type EmailAlias = Schema.Schema.Type<typeof EmailAliasSchema>

export const EmailAliasesSchema = Schema.Struct({
  total_count: Schema.optionalKey(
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
      .annotate({ description: 'The number of email aliases.', jsonSchemaExamples: [5000] }),
  ),
  entries: Schema.optionalKey(
    Schema.Array(EmailAliasSchema).annotate({ description: 'A list of email aliases.' }),
  ),
})
  .annotate({ description: 'A list of email aliases.' })
  .annotate({ identifier: 'EmailAliases' })

export type EmailAliases = Schema.Schema.Type<typeof EmailAliasesSchema>

export const EnterpriseBaseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this enterprise.',
      jsonSchemaExamples: ['1910967'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('enterprise').annotate({
      description: 'The value will always be `enterprise`.',
      jsonSchemaExamples: ['enterprise'],
    }),
  ),
})
  .annotate({
    description: 'A representation of a enterprise, used when\nnested within another resource.',
  })
  .annotate({ identifier: 'Enterprise--Base' })

export type EnterpriseBase = Schema.Schema.Type<typeof EnterpriseBaseSchema>

export const UserSchema = (() => {
  const M0 = UserMiniSchema
  const M1 = Schema.Struct({
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When the user object was created.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    modified_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When the user object was last modified.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    language: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The language of the user, formatted in modified version of the\n[ISO 639-1](https://developer.box.com/guides/api-calls/language-codes) format.',
        jsonSchemaExamples: ['en'],
      }),
    ),
    timezone: Schema.optionalKey(
      Schema.String.annotate({
        description: "The user's timezone.",
        jsonSchemaExamples: ['Africa/Bujumbura'],
      }),
    ),
    space_amount: Schema.optionalKey(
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
          description: 'The user’s total available space amount in bytes.',
          jsonSchemaExamples: [11345156112],
        }),
    ),
    space_used: Schema.optionalKey(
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
          description: 'The amount of space in use by the user.',
          jsonSchemaExamples: [1237009912],
        }),
    ),
    max_upload_size: Schema.optionalKey(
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
          description: 'The maximum individual file size in bytes the user can have.',
          jsonSchemaExamples: [2147483648],
        }),
    ),
    status: Schema.optionalKey(
      Schema.Literals([
        'active',
        'inactive',
        'cannot_delete_edit',
        'cannot_delete_edit_upload',
      ]).annotate({ description: "The user's account status.", jsonSchemaExamples: ['active'] }),
    ),
    job_title: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({ description: 'The user’s job title.', jsonSchemaExamples: ['CEO'] }),
    ),
    phone: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({ description: 'The user’s phone number.', jsonSchemaExamples: ['6509241374'] }),
    ),
    address: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({
        description: 'The user’s address.',
        jsonSchemaExamples: ['900 Jefferson Ave, Redwood City, CA 94063'],
      }),
    ),
    avatar_url: Schema.optionalKey(
      Schema.String.annotate({
        description: 'URL of the user’s avatar image.',
        jsonSchemaExamples: ['https://www.box.com/api/avatar/large/181216415'],
      }),
    ),
    notification_email: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The email address to send the notifications to.',
              jsonSchemaExamples: ['notifications@example.com'],
            }),
          ),
          is_confirmed: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Specifies if this email address has been confirmed.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ).annotate({
        description:
          "An alternate notification email address to which email\nnotifications are sent. When it's confirmed, this will be\nthe email address to which notifications are sent instead of\nto the primary email address.",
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
})()
  .annotate({
    description:
      'A standard representation of a user, as returned from any\nuser API endpoints by default.',
  })
  .annotate({ identifier: 'User' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const EventSourceSchema = Schema.Struct({
  item_type: Schema.Literals(['file', 'folder']).annotate({
    description: 'The type of the item that the event\nrepresents. Can be `file` or `folder`.',
    jsonSchemaExamples: ['file'],
  }),
  item_id: Schema.String.annotate({
    description: 'The unique identifier that represents the\nitem.',
    jsonSchemaExamples: ['560284318361'],
  }),
  item_name: Schema.String.annotate({
    description: 'The name of the item.',
    jsonSchemaExamples: ['report.pdf'],
  }),
  classification: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: "The classification's name.",
          jsonSchemaExamples: ['Top Secret'],
        }),
      ),
    }).annotate({
      description:
        'The object containing classification information for the item that\ntriggered the event. This field will not appear if the item does not\nhave a classification set.',
    }),
  ),
  parent: Schema.optionalKey(
    Schema.NullOr(
      (() => {
        const M0 = FolderMiniSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'The optional folder that this folder is located within.\n\nThis value may be `null` for some folders such as the\nroot folder or the trash folder.',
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
  ),
  owned_by: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({ description: 'The user who owns this item.' })
      const M2 = Schema.Unknown
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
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
})
  .annotate({
    description: 'The source file or folder that triggered an event in\nthe event stream.',
  })
  .annotate({ identifier: 'EventSource' })

export type EventSource = Schema.Schema.Type<typeof EventSourceSchema>

export const SharedLinkOtpAllowlistEntrySchema = Schema.Struct({
  type: Schema.Literals(['email', 'domain']).annotate({
    description:
      'The kind of allowlist entry.\n\n* `email` - The entry matches a single email address.\n* `domain` - The entry matches every email address under the\n  given domain.',
    jsonSchemaExamples: ['email'],
  }),
  value: Schema.String.annotate({
    description:
      'The value of the allowlist entry.\n\n* For `email` entries, the full email address (must contain `@`).\n* For `domain` entries, the bare domain (e.g. `example.com`).',
    jsonSchemaExamples: ['alice@example.com'],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the allowlist entry was added.',
    jsonSchemaExamples: ['2026-05-19T12:00:00Z'],
  }),
  created_by: (() => {
    const M0 = UserBaseSchema
    const M1 = Schema.Unknown.annotate({ description: 'User who added this entry.' })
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
})
  .annotate({
    description:
      'An entry on the OTP allowlist for a shared link. The entry can match\neither a specific email address or every email address that belongs to\na domain.',
  })
  .annotate({ identifier: 'SharedLinkOtpAllowlistEntry' })

export type SharedLinkOtpAllowlistEntry = Schema.Schema.Type<
  typeof SharedLinkOtpAllowlistEntrySchema
>

export const FileSchema = (() => {
  const M0 = FileMiniSchema
  const M1 = Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({
        description:
          'The optional description of this file.\nIf the description exceeds 255 characters, the first 255 characters\nare set as a file description and the rest of it is ignored.',
        jsonSchemaExamples: ['Contract for Q1 renewal'],
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The file size in bytes. Be careful parsing this integer as it can\nget very large and cause an integer overflow.',
        jsonSchemaExamples: [629644],
      }),
    ),
    path_collection: Schema.optionalKey(
      Schema.Struct({
        total_count: Schema.Union([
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
            description: 'The number of folders in this list.',
            jsonSchemaExamples: [1],
          }),
        entries: Schema.Array(FolderMiniSchema).annotate({
          description: 'The parent folders for this item.',
        }),
      })
        .annotate({ description: 'A list of parent folders for an item.' })
        .check(
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Unknown.annotate({
                description:
                  'The tree of folders that this file is contained in,\nstarting at the root.',
              }),
            )(input),
          ),
          Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input)),
        ),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The date and time when the file was created on Box.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    modified_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The date and time when the file was last updated on Box.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    trashed_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'The time at which this file was put in the trash.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    purged_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'The time at which this file is expected to be purged\nfrom the trash.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    content_created_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'The date and time at which this file was originally\ncreated, which might be before it was uploaded to Box.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    content_modified_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'The date and time at which this file was last updated,\nwhich might be before it was uploaded to Box.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    created_by: Schema.optionalKey(
      (() => {
        const M0 = UserMiniSchema
        const M1 = Schema.Unknown.annotate({ description: 'The user who created this file.' })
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
    modified_by: Schema.optionalKey(
      (() => {
        const M0 = UserMiniSchema
        const M1 = Schema.Unknown.annotate({ description: 'The user who last modified this file.' })
        const M2 = Schema.Unknown
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
                Schema.decodeUnknownEffect(M2)(input),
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
    owned_by: Schema.optionalKey(
      (() => {
        const M0 = UserMiniSchema
        const M1 = Schema.Unknown.annotate({ description: 'The user who owns this file.' })
        const M2 = Schema.Unknown
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
                Schema.decodeUnknownEffect(M2)(input),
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
    shared_link: Schema.optionalKey(
      Schema.NullOr(
        Schema.StructWithRest(
          Schema.Struct({
            url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                "The URL that can be used to access the item on Box.\n\nThis URL will display the item in Box's preview UI where the file\ncan be downloaded if allowed.\n\nThis URL will continue to work even when a custom `vanity_url`\nhas been set for this shared link.",
              jsonSchemaExamples: ['https://www.box.com/s/vspke7y05sb214wjokpk'],
            }),
            download_url: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              ).annotate({
                description:
                  'A URL that can be used to download the file. This URL can be used in\na browser to download the file. This URL includes the file\nextension so that the file will be saved with the right file type.\n\nThis property will be `null` for folders.',
                jsonSchemaExamples: ['https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg'],
              }),
            ),
            vanity_url: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              ).annotate({
                description:
                  'The "Custom URL" that can also be used to preview the item on Box.  Custom\nURLs can only be created or modified in the Box Web application.',
                jsonSchemaExamples: ['https://acme.app.box.com/v/my_url/'],
              }),
            ),
            vanity_name: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The custom name of a shared link, as used in the `vanity_url` field.',
                jsonSchemaExamples: ['my_url'],
              }),
            ),
            access: Schema.optionalKey(
              Schema.Literals(['open', 'company', 'collaborators']).annotate({
                description:
                  'The access level for this shared link.\n\n* `open` - provides access to this item to anyone with this link\n* `company` - only provides access to this item to people the same company\n* `collaborators` - only provides access to this item to people who are\n   collaborators on this item\n\nIf this field is omitted when creating the shared link, the access level\nwill be set to the default access level specified by the enterprise admin.',
                jsonSchemaExamples: ['open'],
              }),
            ),
            effective_access: Schema.Literals(['open', 'company', 'collaborators']).annotate({
              description:
                'The effective access level for the shared link. This can be a more\nrestrictive access level than the value in the `access` field when the\nenterprise settings restrict the allowed access levels.',
              jsonSchemaExamples: ['company'],
            }),
            effective_permission: Schema.Literals([
              'can_edit',
              'can_download',
              'can_preview',
              'no_access',
            ]).annotate({
              description:
                'The effective permissions for this shared link.\nThese result in the more restrictive combination of\nthe share link permissions and the item permissions set\nby the administrator, the owner, and any ancestor item\nsuch as a folder.',
              jsonSchemaExamples: ['can_download'],
            }),
            unshared_at: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ).annotate({
                description:
                  'The date and time when this link will be unshared. This field can only be\nset by users with paid accounts.',
                jsonSchemaExamples: ['2018-04-13T13:53:23-07:00'],
              }),
            ),
            is_password_enabled: Schema.Boolean.annotate({
              description: 'Defines if the shared link requires a password to access the item.',
              jsonSchemaExamples: [true],
            }),
            permissions: Schema.optionalKey(
              Schema.Struct({
                can_download: Schema.Boolean.annotate({
                  description:
                    'Defines if the shared link allows for the item to be downloaded. For\nshared links on folders, this also applies to any items in the folder.\n\nThis value can be set to `true` when the effective access level is\nset to `open` or `company`, not `collaborators`.',
                  jsonSchemaExamples: [true],
                }),
                can_preview: Schema.Boolean.annotate({
                  description:
                    'Defines if the shared link allows for the item to be previewed.\n\nThis value is always `true`. For shared links on folders this also\napplies to any items in the folder.',
                  jsonSchemaExamples: [true],
                }),
                can_edit: Schema.Boolean.annotate({
                  description:
                    'Defines if the shared link allows for the item to be edited.\n\nThis value can only be `true` if `can_download` is also `true` and if\nthe item has a type of `file`.',
                  jsonSchemaExamples: [false],
                }),
              }).annotate({
                description:
                  'Defines if this link allows a user to preview, edit, and download an item.\nThese permissions refer to the shared link only and\ndo not supersede permissions applied to the item itself.',
              }),
            ),
            download_count: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of times this item has been downloaded.',
              jsonSchemaExamples: [3],
            }),
            preview_count: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of times this item has been previewed.',
              jsonSchemaExamples: [3],
            }),
            one_time_passcode: Schema.Struct({
              mode: Schema.String.annotate({
                description:
                  'The current OTP enforcement mode for the shared link.\n\n* `none` - OTP enforcement is turned off. The shared link is accessible\n  without any one-time-passcode verification.\n* `open` - Any anonymous recipient can request a one-time-passcode to\n  any email address and access the shared link after verifying it.\n  Collaborators and registered Box users access the link without\n  being prompted.\n* `allowlist` - Anonymous recipients can request a one-time-passcode\n  only when they enter an email that matches an entry on the\n  `allowlist`.',
                jsonSchemaExamples: ['allowlist'],
              }),
              allowlist: Schema.optionalKey(
                Schema.Array(SharedLinkOtpAllowlistEntrySchema)
                  .check(Schema.isMaxLength(1000))
                  .annotate({
                    description:
                      'The list of email and domain entries that are permitted to access the\nshared link when `mode` is `allowlist`. Anonymous users whose\nemail matches an entry can request and verify a one-time-passcode.\n\nBecause the entries carry recipient email addresses and the identity\nof the user who added them, this field is only returned to users\nwith owner, co-owner, or editor access on the item. For viewer\ncollaborators and below the field is omitted.\n\nAn allowlist contains at most 1000 entries, matching the limit\nenforced when setting the allowlist on a shared link.',
                    jsonSchemaExamples: [
                      [
                        {
                          type: 'email',
                          value: 'alice@example.com',
                          created_at: '2026-05-19T12:00:00Z',
                          created_by: { id: '11446498', type: 'user' },
                        },
                        {
                          type: 'domain',
                          value: 'example.com',
                          created_at: '2026-05-19T12:00:00Z',
                          created_by: { id: '11446498', type: 'user' },
                        },
                      ],
                    ],
                  }),
              ),
            })
              .annotate({
                description:
                  'One-time-passcode (OTP) settings for a shared link. When OTP enforcement\nis enabled, anonymous users must verify their identity via a\none-time-passcode emailed to them before the shared link will grant\naccess.\n\nOTP can only be used with shared links that have an `access` level of\n`open`. Password protection and OTP cannot be enabled at the same time.',
              })
              .check(
                Schema.makeFilter((input) =>
                  Schema.is(
                    Schema.Unknown.annotate({
                      description:
                        'The one-time-passcode (OTP) settings for this shared link.\n\nThis field is always present. For links where OTP does not\napply (for example, shared links whose `access` is not `open`),\nthe object is returned with `mode` set to `none`.',
                    }),
                  )(input),
                ),
              ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(Schema.makeFilter((input) => ['accessed'].every((key) => key in input)))
          .annotate({
            description:
              'Shared links provide direct, read-only access to files or folder on Box.\n\nShared links with open access level allow anyone with the URL\nto access the item, while shared links with company or collaborators access\nlevels can only be accessed by appropriately authenticated Box users.',
          })
          .check(
            Schema.makeFilter((input) =>
              Schema.is(
                Schema.Unknown.annotate({
                  description:
                    'The shared link for this file. This value will be\n`null` if no shared link has been created for this\nfile.',
                }),
              )(input),
            ),
          ),
      ),
    ),
    parent: Schema.optionalKey(
      Schema.NullOr(
        (() => {
          const M0 = FolderMiniSchema
          const M1 = Schema.Unknown.annotate({
            description:
              'The folder that this file is located within.\nThis value may be `null` for some folders such as\nthe root folder or the trash folder.',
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
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
    item_status: Schema.optionalKey(
      Schema.Literals(['active', 'trashed', 'deleted']).annotate({
        description:
          'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
        jsonSchemaExamples: ['active'],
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
})()
  .annotate({
    description:
      'A standard representation of a file, as returned from any\nfile API endpoints by default.',
  })
  .annotate({ identifier: 'File' })

export type File = Schema.Schema.Type<typeof FileSchema>

export const MetadataBaseSchema = Schema.Struct({
  $parent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The identifier of the item that this metadata instance\nhas been attached to. This combines the `type` and the `id`\nof the parent in the form `{type}_{id}`.',
      jsonSchemaExamples: ['folder_59449484661,'],
    }),
  ),
  $template: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the template.',
      jsonSchemaExamples: ['marketingCollateral'],
    }),
  ),
  $scope: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An ID for the scope in which this template\nhas been applied. This will be `enterprise_{enterprise_id}` for templates\ndefined for use in this enterprise, and `global` for general templates\nthat are available to all enterprises using Box.',
      jsonSchemaExamples: ['enterprise_27335'],
    }),
  ),
  $version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The version of the metadata instance. This version starts at 0 and\nincreases every time a user-defined property is modified.',
      jsonSchemaExamples: [1],
    }),
  ),
})
  .annotate({ description: 'The base representation of a metadata instance.' })
  .annotate({ identifier: 'Metadata--Base' })

export type MetadataBase = Schema.Schema.Type<typeof MetadataBaseSchema>

export const MetadataSchema = MetadataBaseSchema.annotate({
  description: 'An instance of a metadata template, which has been applied to a file or\nfolder.',
}).annotate({ identifier: 'Metadata' })

export type Metadata = Schema.Schema.Type<typeof MetadataSchema>

export const MetadataFullSchema = (() => {
  const M0 = MetadataSchema
  const M1 = Schema.Struct({
    $canEdit: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the user can edit this metadata instance.',
        jsonSchemaExamples: [true],
      }),
    ),
    $id: Schema.optionalKey(
      Schema.String.check(
        Schema.isUUID(),
        Schema.makeFilter((input) => [...input].length <= 36, {
          expected: 'a string of at most 36 characters',
        }),
      ).annotate({
        description: 'A UUID to identify the metadata instance.',
        jsonSchemaExamples: ['01234500-12f1-1234-aa12-b1d234cb567e'],
      }),
    ),
    $type: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A unique identifier for the "type" of this instance. This is an\ninternal system property and should not be used by a client\napplication.',
        jsonSchemaExamples: ['properties-6bcba49f-ca6d-4d2a-a758-57fe6edf44d0'],
      }),
    ),
    $typeVersion: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The last-known version of the template of the object. This is an\ninternal system property and should not be used by a client\napplication.',
        jsonSchemaExamples: [2],
      }),
    ),
  })
  const M2 = Schema.Record(
    Schema.String,
    Schema.Unknown.check(
      Schema.makeFilter((input) =>
        Schema.is(Schema.Unknown.annotate({ jsonSchemaExamples: ['Aaron Levie'] }))(input),
      ),
      Schema.makeFilter((input) =>
        Schema.is(
          Schema.Unknown.annotate({
            description:
              'A value for each of the fields that are present\non the metadata template.\nFor the `global.properties` template this can be\na list of zero or more fields,\nas this template allows for any generic key-value pairs\nto be stored stored in the template.',
          }),
        )(input),
      ),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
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
})()
  .annotate({
    description: 'An instance of a metadata template, which has been applied to a file or\nfolder.',
  })
  .annotate({ identifier: 'Metadata--Full' })

export type MetadataFull = Schema.Schema.Type<typeof MetadataFullSchema>

export const FileFullSchema = (() => {
  const M0 = FileSchema
  const M1 = Schema.Struct({
    version_number: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The version number of this file.',
        jsonSchemaExamples: ['1'],
      }),
    ),
    comment_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of comments on this file.',
        jsonSchemaExamples: [10],
      }),
    ),
    permissions: Schema.optionalKey(
      Schema.Struct({
        ...Schema.Struct({
          can_delete: Schema.Boolean.annotate({
            description: 'Specifies if the current user can delete this item.',
            jsonSchemaExamples: [true],
          }),
          can_download: Schema.Boolean.annotate({
            description: 'Specifies if the current user can download this item.',
            jsonSchemaExamples: [true],
          }),
          can_invite_collaborator: Schema.Boolean.annotate({
            description:
              'Specifies if the current user can invite new\nusers to collaborate on this item, and if the user can\nupdate the role of a user already collaborated on this\nitem.',
            jsonSchemaExamples: [true],
          }),
          can_rename: Schema.Boolean.annotate({
            description: 'Specifies if the user can rename this item.',
            jsonSchemaExamples: [true],
          }),
          can_set_share_access: Schema.Boolean.annotate({
            description:
              'Specifies if the user can change the access level of an\nexisting shared link on this item.',
            jsonSchemaExamples: [true],
          }),
          can_share: Schema.Boolean.annotate({
            description: 'Specifies if the user can create a shared link for this item.',
            jsonSchemaExamples: [true],
          }),
        }).annotate({ description: 'The permissions that the authenticated user has for an item.' })
          .fields,
        ...Schema.Struct({
          can_annotate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Specifies if the user can place annotations on this file.',
              jsonSchemaExamples: [true],
            }),
          ),
          can_comment: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Specifies if the user can place comments on this file.',
              jsonSchemaExamples: [true],
            }),
          ),
          can_preview: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Specifies if the user can preview this file.',
              jsonSchemaExamples: [true],
            }),
          ),
          can_upload: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Specifies if the user can upload a new version of this file.',
              jsonSchemaExamples: [true],
            }),
          ),
          can_view_annotations_all: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Specifies if the user view all annotations placed on this file.',
              jsonSchemaExamples: [true],
            }),
          ),
          can_view_annotations_self: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Specifies if the user view annotations placed by themselves\non this file.',
              jsonSchemaExamples: [true],
            }),
          ),
          can_apply_watermark: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Specifies if the user can apply a watermark to this file.',
              jsonSchemaExamples: [true],
            }),
          ),
        }).fields,
      })
        .annotate({ description: 'The permissions that the authenticated user has for a file.' })
        .check(
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Unknown.annotate({
                description: 'Describes the permissions that the current user has\nfor this file.',
              }),
            )(input),
          ),
          Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input)),
        ),
    ),
    tags: Schema.optionalKey(
      Schema.Array(Schema.String)
        .check(Schema.isMinLength(1), Schema.isMaxLength(100))
        .annotate({
          description:
            "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
          jsonSchemaExamples: [['approved']],
        })
        .check(Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input))),
    ),
    lock: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The unique identifier for this lock.',
              jsonSchemaExamples: ['11446498'],
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literal('lock').annotate({
              description: 'The value will always be `lock`.',
              jsonSchemaExamples: ['lock'],
            }),
          ),
          created_by: Schema.optionalKey(
            (() => {
              const M0 = UserMiniSchema
              const M1 = Schema.Unknown.annotate({ description: 'The user who created the lock.' })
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
                            typeof value === 'object' && value !== null && !Array.isArray(value),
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
          created_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The time this lock was created at.',
              jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
            }),
          ),
          expired_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The time this lock is to expire at, which might be in the past.',
              jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
            }),
          ),
          is_download_prevented: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether or not the file can be downloaded while locked.',
              jsonSchemaExamples: [true],
            }),
          ),
          app_type: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals(['gsuite', 'office_wopi', 'office_wopiplus', 'other']),
            ).annotate({
              description:
                'If the lock is managed by an application rather than a user, this\nfield identifies the type of the application that holds the lock.\nThis is an open enum and may be extended with additional values in\nthe future.',
              jsonSchemaExamples: ['office_wopiplus'],
            }),
          ),
        })
          .annotate({
            description:
              'The lock held on a file. A lock prevents a file from being moved,\nrenamed, or otherwise changed by anyone else than the user who created the\nlock.',
          })
          .check(
            Schema.makeFilter((input) =>
              Schema.is(
                Schema.Unknown.annotate({
                  description:
                    'The lock held on this file. If there is no lock, this can either\nbe `null` or have a timestamp in the past.',
                }),
              )(input),
            ),
          ),
      ),
    ),
    extension: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Indicates the (optional) file extension for this file. By default,\nthis is set to an empty string.',
        jsonSchemaExamples: ['pdf'],
      }),
    ),
    is_package: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if the file is a package. Packages are commonly used\nby Mac Applications and can include iWork files.',
        jsonSchemaExamples: [true],
      }),
    ),
    expiring_embed_link: Schema.optionalKey(
      Schema.Struct({
        ...Schema.Struct({
          access_token: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The requested access token.',
              jsonSchemaExamples: [
                'c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ',
              ],
            }),
          ),
          expires_in: Schema.optionalKey(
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
                description: 'The time in seconds by which this token will expire.',
                jsonSchemaExamples: [3600],
              }),
          ),
          token_type: Schema.optionalKey(
            Schema.Literal('bearer').annotate({
              description: 'The type of access token returned.',
              jsonSchemaExamples: ['bearer'],
            }),
          ),
          restricted_to: Schema.optionalKey(
            Schema.Array(ResourceScopeSchema).annotate({
              description:
                'The permissions that this access token permits,\nproviding a list of resources (files, folders, etc)\nand the scopes permitted for each of those resources.',
            }),
          ),
        }).annotate({ description: 'The basics of an access token.' }).fields,
        ...Schema.Struct({
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                'The actual expiring embed URL for this file, constructed\nfrom the file ID and access tokens specified in this object.',
              jsonSchemaExamples: ['https://cloud.app.box.com/preview/expiring_embed/...'],
            }),
          ),
        }).fields,
      })
        .annotate({ description: 'An expiring Box Embed Link.' })
        .check(
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Unknown.annotate({
                description:
                  'Requesting this field creates an expiring Box Embed URL for an\nembedded preview session in an `iframe`.\n\nThis URL will expire after 60 seconds and the session will\nexpire after 60 minutes.\n\nNot all file types are supported for these embed URLs. Box Embed\nis not optimized for mobile browsers and should not be used in web\nexperiences designed for mobile devices. Many UI elements, like\nthe **download** and **print** options might not show in mobile\nbrowsers.',
              }),
            )(input),
          ),
        ),
    ),
    watermark_info: Schema.optionalKey(
      Schema.Struct({
        is_watermarked: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Specifies if this item has a watermark applied.',
            jsonSchemaExamples: [true],
          }),
        ),
        is_watermark_inherited: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Specifies if the watermark is inherited from any parent folder in the hierarchy.',
            jsonSchemaExamples: [false],
          }),
        ),
        is_watermarked_by_access_policy: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Specifies if the watermark is enforced by an access policy.',
            jsonSchemaExamples: [false],
          }),
        ),
      })
        .annotate({ description: 'Details about the watermark applied to this item.' })
        .check(
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Unknown.annotate({
                description: 'Details about the watermark applied to this file.',
              }),
            )(input),
          ),
        ),
    ),
    is_accessible_via_shared_link: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Specifies if the file can be accessed\nvia the direct shared link or a shared link\nto a parent folder.',
        jsonSchemaExamples: [true],
      }),
    ),
    allowed_invitee_roles: Schema.optionalKey(
      Schema.Array(
        Schema.Literals([
          'editor',
          'viewer',
          'previewer',
          'uploader',
          'previewer uploader',
          'viewer uploader',
          'co-owner',
        ]),
      ).annotate({
        description:
          'A list of the types of roles that user can be invited at\nwhen sharing this file.',
        jsonSchemaExamples: [['editor']],
      }),
    ),
    is_externally_owned: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Specifies if this file is owned by a user outside of the\nauthenticated enterprise.',
        jsonSchemaExamples: [true],
      }),
    ),
    has_collaborations: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Specifies if this file has any other collaborators.',
        jsonSchemaExamples: [true],
      }),
    ),
    metadata: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Record(Schema.String, MetadataFullSchema).annotate({
          description:
            'A list of metadata instances, nested within key-value pairs of their `scope`\nand `templateKey`.',
          jsonSchemaExamples: [
            {
              marketingCollateral: {
                $canEdit: true,
                $id: '01234500-12f1-1234-aa12-b1d234cb567e',
                $parent: 'folder_59449484661',
                $scope: 'enterprise_27335',
                $template: 'marketingCollateral',
                $type: 'properties-6bcba49f-ca6d-4d2a-a758-57fe6edf44d0',
                $typeVersion: 2,
                $version: 1,
              },
            },
          ],
        }),
      )
        .annotate({
          description:
            'A list of metadata instances, nested within key-value pairs of their `scope`\nand `templateKey`.\n\nTo access the metadata for a file or folder, first use the\nmetadata endpoints to determine the metadata templates available to your\nenterprise.\n\nThen use the `GET /files/:id` or `GET /folder/:id`\nendpoint with the `fields` query parameter to get\nthe metadata by ID.\n\nTo request a metadata instance for a particular `scope` and `templateKey`\nuse the following format for the `fields` parameter:\n`metadata.<scope>.<templateKey>`\n\nFor example, `?fields=metadata.enterprise_27335.marketingCollateral`.',
          jsonSchemaExamples: [
            {
              enterprise_27335: {
                marketingCollateral: {
                  $canEdit: true,
                  $id: '01234500-12f1-1234-aa12-b1d234cb567e',
                  $parent: 'folder_59449484661',
                  $scope: 'enterprise_27335',
                  $template: 'marketingCollateral',
                  $type: 'properties-6bcba49f-ca6d-4d2a-a758-57fe6edf44d0',
                  $typeVersion: 2,
                  $version: 1,
                },
              },
            },
          ],
        })
        .check(
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Unknown.annotate({
                description:
                  'An object containing the metadata instances that have been\nattached to this file.\n\nEach metadata instance is uniquely identified by its `scope` and\n`templateKey`. There can only be one instance of any metadata\ntemplate attached to each file. Each metadata instance is nested\nwithin an object with the `templateKey` as the key, which again\nitself is nested in an object with the `scope` as the key.',
              }),
            )(input),
          ),
        ),
    ),
    expires_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'When the file will automatically be deleted.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    representations: Schema.optionalKey(
      Schema.Struct({
        entries: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              content: Schema.optionalKey(
                Schema.Struct({
                  url_template: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The download URL that can be used to fetch the representation.\nMake sure to make an authenticated API call to this endpoint.\n\nThis URL is a template and will require the `{+asset_path}` to\nbe replaced by a path. In general, for unpaged representations\nit can be replaced by an empty string.\n\nFor paged representations, replace the `{+asset_path}` with the\npage to request plus the extension for the file, for example\n`1.pdf`.\n\nWhen requesting the download URL the following additional\nquery params can be passed along.\n\n* `set_content_disposition_type` - Sets the\n`Content-Disposition` header in the API response with the\nspecified disposition type of either `inline` or `attachment`.\nIf not supplied, the `Content-Disposition` header is not\nincluded in the response.\n\n* `set_content_disposition_filename` - Allows the application to\n  define the representation's file name used in the\n  `Content-Disposition` header.  If not defined, the filename\n  is derived from the source file name in Box combined with the\n  extension of the representation.",
                      jsonSchemaExamples: [
                        'https://dl.boxcloud.com/api/2.0/internal_files/123/versions/345/representations/png_paged_2048x2048/content/{+asset_path}?watermark_content=4567',
                      ],
                    }),
                  ),
                }).annotate({
                  description:
                    'An object containing the URL that can be used to actually fetch\nthe representation.',
                }),
              ),
              info: Schema.optionalKey(
                Schema.Struct({
                  url: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The API URL that can be used to get more info on this file\nrepresentation. Make sure to make an authenticated API call\nto this endpoint.',
                      jsonSchemaExamples: [
                        'https://api.box.com/2.0/internal_files/123/versions/345/representations/png_paged_2048x2048',
                      ],
                    }),
                  ),
                }).annotate({
                  description:
                    'An object containing the URL that can be used to fetch more info\non this representation.',
                }),
              ),
              properties: Schema.optionalKey(
                Schema.Struct({
                  dimensions: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The width by height size of this representation in pixels.',
                      jsonSchemaExamples: ['2048x2048'],
                    }),
                  ),
                  paged: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Indicates if the representation is build up out of multiple\npages.',
                      jsonSchemaExamples: ['true'],
                    }),
                  ),
                  thumb: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Indicates if the representation can be used as a thumbnail of\nthe file.',
                      jsonSchemaExamples: ['true'],
                    }),
                  ),
                }).annotate({
                  description: 'An object containing the size and type of this presentation.',
                }),
              ),
              representation: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Indicates the file type of the returned representation.',
                  jsonSchemaExamples: ['png'],
                }),
              ),
              status: Schema.optionalKey(
                Schema.Struct({
                  state: Schema.optionalKey(
                    Schema.Literals(['success', 'viewable', 'pending', 'none']).annotate({
                      description:
                        'The status of the representation.\n\n* `success` defines the representation as ready to be viewed.\n* `viewable` defines a video to be ready for viewing.\n* `pending` defines the representation as to be generated. Retry\n  this endpoint to re-check the status.\n* `none` defines that the representation will be created when\n  requested. Request the URL defined in the `info` object to\n  trigger this generation.',
                      jsonSchemaExamples: ['success'],
                    }),
                  ),
                }).annotate({
                  description: 'An object containing the status of this representation.',
                }),
              ),
            }).annotate({ description: 'A file representation.' }),
          ).annotate({ description: 'A list of files.' }),
        ),
      })
        .annotate({ description: 'A list of file representations.' })
        .check(
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Unknown.annotate({
                description:
                  'A list of representations for a file that can be used to\ndisplay a placeholder of the file in your application. By default\nthis returns all representations and we recommend using the\n`x-rep-hints` header to further customize the desired\nrepresentations.',
              }),
            )(input),
          ),
        ),
    ),
    classification: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the classification.',
              jsonSchemaExamples: ['Top Secret'],
            }),
          ),
          definition: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An explanation of the meaning of this classification.',
              jsonSchemaExamples: ['Content that should not be shared outside the company.'],
            }),
          ),
          color: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The color that is used to display the\nclassification label in a user-interface. Colors are defined by the admin\nor co-admin who created the classification in the Box web app.',
              jsonSchemaExamples: ['#FF0000'],
            }),
          ),
        })
          .annotate({ description: 'The classification applied to an item.' })
          .check(
            Schema.makeFilter((input) =>
              Schema.is(
                Schema.Unknown.annotate({
                  description: 'Details about the classification applied to this file.',
                }),
              )(input),
            ),
          ),
      ),
    ),
    uploader_display_name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The display name of the user that uploaded the file. In most cases this is the\nname of the user logged in at the time of the upload.\n\nIf the file was uploaded using a File Request form that requires the user to\nprovide an email address, this field is populated with that email address. If\nan email address was not required in the File Request form, this field is set\nto return a value of `File Request`.\n\nIn all other anonymous cases where no email was provided this field\nwill default to a value of `Someone`.',
        jsonSchemaExamples: ['Ellis Wiggins'],
      }),
    ),
    disposition_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'The retention expiration timestamp for the given file.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    shared_link_permission_options: Schema.optionalKey(
      Schema.NullOr(
        Schema.Array(Schema.Literals(['can_preview', 'can_download', 'can_edit'])),
      ).annotate({
        description:
          'A list of the types of roles that user can be invited at\nwhen sharing this file.',
        jsonSchemaExamples: [['can_preview']],
      }),
    ),
    is_associated_with_app_item: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'This field will return true if the file or any ancestor of the file\nis associated with at least one app item. Note that this will return\ntrue even if the context user does not have access to the app item(s)\nassociated with the file.',
        jsonSchemaExamples: [true],
      }),
    ),
    collections: Schema.optionalKey(
      Schema.Array(CollectionSchema).annotate({
        description:
          'The collections that this file belongs to.\n\nFor more information, see the\n[collections guide](https://developer.box.com/guides/collections).',
      }),
    ),
    is_download_available: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether the file's binary content is eligible to be downloaded.\n\nThis is a content-level flag and does not reflect whether the\ncurrent user is authorized to download the file. Use\n`permissions.can_download`, when available, for that.",
        jsonSchemaExamples: [true],
      }),
    ),
    download_url: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          "A pre-authorized, expiring URL for directly downloading the file's\ncontent. Requires authentication and is valid only for the current\nsession.\n\nThis field is only returned for files, not folders or web links.",
        jsonSchemaExamples: ['https://dl.boxcloud.com/d/1/example_token/download'],
      }),
    ),
    authenticated_download_url: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'A stable API URL for the file content endpoint,\n`/2.0/files/{id}/content`. Unlike `download_url`, authorization is\nevaluated when the URL is requested with a valid access token.\n\nThis field is only returned for files, not folders or web links.',
        jsonSchemaExamples: ['https://api.box.com/2.0/files/12345/content'],
      }),
    ),
    allowed_shared_link_access_levels: Schema.optionalKey(
      Schema.Array(
        Schema.Literals(['open', 'company', 'collaborators']).annotate({
          description: 'The access level for a shared link.',
          jsonSchemaExamples: ['open'],
        }),
      ).annotate({
        description:
          'The shared link access levels the authenticated user is allowed to\nuse when creating or updating a shared link for this file.\n\nThe list depends on item policy and user authorization, so it may be\nnarrower than the levels available to the owner. An empty array means\nno access level is available to this user.',
        jsonSchemaExamples: [['open']],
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
})()
  .annotate({
    description:
      'A full representation of a file, as can be returned from any\nfile API endpoints by default.',
  })
  .annotate({ identifier: 'File--Full' })

export type FileFull = Schema.Schema.Type<typeof FileFullSchema>

export const WebLinkSchema = (() => {
  const M0 = WebLinkMiniSchema
  const M1 = Schema.Struct({
    parent: Schema.optionalKey(
      (() => {
        const M0 = FolderMiniSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The parent object the web link belongs to.',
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
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The description accompanying the web link. This is\nvisible within the Box web application.',
        jsonSchemaExamples: ['Example page'],
      }),
    ),
    path_collection: Schema.optionalKey(
      Schema.Struct({
        total_count: Schema.Union([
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
            description: 'The number of folders in this list.',
            jsonSchemaExamples: [1],
          }),
        entries: Schema.Array(FolderMiniSchema).annotate({
          description: 'The parent folders for this item.',
        }),
      })
        .annotate({ description: 'A list of parent folders for an item.' })
        .check(
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Unknown.annotate({
                description:
                  'The tree of folders that this web link is contained in,\nstarting at the root.',
              }),
            )(input),
          ),
          Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input)),
        ),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When this file was created on Box’s servers.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    modified_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When this file was last updated on the Box\nservers.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    trashed_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'When this file was moved to the trash.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    purged_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'When this file will be permanently deleted.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    created_by: Schema.optionalKey(
      (() => {
        const M0 = UserMiniSchema
        const M1 = Schema.Unknown.annotate({ description: 'The user who created this web link.' })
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
    modified_by: Schema.optionalKey(
      (() => {
        const M0 = UserMiniSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The user who last modified this web link.',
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
    owned_by: Schema.optionalKey(
      (() => {
        const M0 = UserMiniSchema
        const M1 = Schema.Unknown.annotate({ description: 'The user who owns this web link.' })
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
    shared_link: Schema.optionalKey(
      Schema.NullOr(
        Schema.StructWithRest(
          Schema.Struct({
            url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                "The URL that can be used to access the item on Box.\n\nThis URL will display the item in Box's preview UI where the file\ncan be downloaded if allowed.\n\nThis URL will continue to work even when a custom `vanity_url`\nhas been set for this shared link.",
              jsonSchemaExamples: ['https://www.box.com/s/vspke7y05sb214wjokpk'],
            }),
            download_url: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              ).annotate({
                description:
                  'A URL that can be used to download the file. This URL can be used in\na browser to download the file. This URL includes the file\nextension so that the file will be saved with the right file type.\n\nThis property will be `null` for folders.',
                jsonSchemaExamples: ['https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg'],
              }),
            ),
            vanity_url: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              ).annotate({
                description:
                  'The "Custom URL" that can also be used to preview the item on Box.  Custom\nURLs can only be created or modified in the Box Web application.',
                jsonSchemaExamples: ['https://acme.app.box.com/v/my_url/'],
              }),
            ),
            vanity_name: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The custom name of a shared link, as used in the `vanity_url` field.',
                jsonSchemaExamples: ['my_url'],
              }),
            ),
            access: Schema.optionalKey(
              Schema.Literals(['open', 'company', 'collaborators']).annotate({
                description:
                  'The access level for this shared link.\n\n* `open` - provides access to this item to anyone with this link\n* `company` - only provides access to this item to people the same company\n* `collaborators` - only provides access to this item to people who are\n   collaborators on this item\n\nIf this field is omitted when creating the shared link, the access level\nwill be set to the default access level specified by the enterprise admin.',
                jsonSchemaExamples: ['open'],
              }),
            ),
            effective_access: Schema.Literals(['open', 'company', 'collaborators']).annotate({
              description:
                'The effective access level for the shared link. This can be a more\nrestrictive access level than the value in the `access` field when the\nenterprise settings restrict the allowed access levels.',
              jsonSchemaExamples: ['company'],
            }),
            effective_permission: Schema.Literals([
              'can_edit',
              'can_download',
              'can_preview',
              'no_access',
            ]).annotate({
              description:
                'The effective permissions for this shared link.\nThese result in the more restrictive combination of\nthe share link permissions and the item permissions set\nby the administrator, the owner, and any ancestor item\nsuch as a folder.',
              jsonSchemaExamples: ['can_download'],
            }),
            unshared_at: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ).annotate({
                description:
                  'The date and time when this link will be unshared. This field can only be\nset by users with paid accounts.',
                jsonSchemaExamples: ['2018-04-13T13:53:23-07:00'],
              }),
            ),
            is_password_enabled: Schema.Boolean.annotate({
              description: 'Defines if the shared link requires a password to access the item.',
              jsonSchemaExamples: [true],
            }),
            permissions: Schema.optionalKey(
              Schema.Struct({
                can_download: Schema.Boolean.annotate({
                  description:
                    'Defines if the shared link allows for the item to be downloaded. For\nshared links on folders, this also applies to any items in the folder.\n\nThis value can be set to `true` when the effective access level is\nset to `open` or `company`, not `collaborators`.',
                  jsonSchemaExamples: [true],
                }),
                can_preview: Schema.Boolean.annotate({
                  description:
                    'Defines if the shared link allows for the item to be previewed.\n\nThis value is always `true`. For shared links on folders this also\napplies to any items in the folder.',
                  jsonSchemaExamples: [true],
                }),
                can_edit: Schema.Boolean.annotate({
                  description:
                    'Defines if the shared link allows for the item to be edited.\n\nThis value can only be `true` if `can_download` is also `true` and if\nthe item has a type of `file`.',
                  jsonSchemaExamples: [false],
                }),
              }).annotate({
                description:
                  'Defines if this link allows a user to preview, edit, and download an item.\nThese permissions refer to the shared link only and\ndo not supersede permissions applied to the item itself.',
              }),
            ),
            download_count: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of times this item has been downloaded.',
              jsonSchemaExamples: [3],
            }),
            preview_count: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of times this item has been previewed.',
              jsonSchemaExamples: [3],
            }),
            one_time_passcode: Schema.Struct({
              mode: Schema.String.annotate({
                description:
                  'The current OTP enforcement mode for the shared link.\n\n* `none` - OTP enforcement is turned off. The shared link is accessible\n  without any one-time-passcode verification.\n* `open` - Any anonymous recipient can request a one-time-passcode to\n  any email address and access the shared link after verifying it.\n  Collaborators and registered Box users access the link without\n  being prompted.\n* `allowlist` - Anonymous recipients can request a one-time-passcode\n  only when they enter an email that matches an entry on the\n  `allowlist`.',
                jsonSchemaExamples: ['allowlist'],
              }),
              allowlist: Schema.optionalKey(
                Schema.Array(SharedLinkOtpAllowlistEntrySchema)
                  .check(Schema.isMaxLength(1000))
                  .annotate({
                    description:
                      'The list of email and domain entries that are permitted to access the\nshared link when `mode` is `allowlist`. Anonymous users whose\nemail matches an entry can request and verify a one-time-passcode.\n\nBecause the entries carry recipient email addresses and the identity\nof the user who added them, this field is only returned to users\nwith owner, co-owner, or editor access on the item. For viewer\ncollaborators and below the field is omitted.\n\nAn allowlist contains at most 1000 entries, matching the limit\nenforced when setting the allowlist on a shared link.',
                    jsonSchemaExamples: [
                      [
                        {
                          type: 'email',
                          value: 'alice@example.com',
                          created_at: '2026-05-19T12:00:00Z',
                          created_by: { id: '11446498', type: 'user' },
                        },
                        {
                          type: 'domain',
                          value: 'example.com',
                          created_at: '2026-05-19T12:00:00Z',
                          created_by: { id: '11446498', type: 'user' },
                        },
                      ],
                    ],
                  }),
              ),
            })
              .annotate({
                description:
                  'One-time-passcode (OTP) settings for a shared link. When OTP enforcement\nis enabled, anonymous users must verify their identity via a\none-time-passcode emailed to them before the shared link will grant\naccess.\n\nOTP can only be used with shared links that have an `access` level of\n`open`. Password protection and OTP cannot be enabled at the same time.',
              })
              .check(
                Schema.makeFilter((input) =>
                  Schema.is(
                    Schema.Unknown.annotate({
                      description:
                        'The one-time-passcode (OTP) settings for this shared link.\n\nThis field is always present. For links where OTP does not\napply (for example, shared links whose `access` is not `open`),\nthe object is returned with `mode` set to `none`.',
                    }),
                  )(input),
                ),
              ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(Schema.makeFilter((input) => ['accessed'].every((key) => key in input)))
          .annotate({
            description:
              'Shared links provide direct, read-only access to files or folder on Box.\n\nShared links with open access level allow anyone with the URL\nto access the item, while shared links with company or collaborators access\nlevels can only be accessed by appropriately authenticated Box users.',
          })
          .check(
            Schema.makeFilter((input) =>
              Schema.is(
                Schema.Unknown.annotate({
                  description:
                    'The shared link object for this item. Will be\n`null` if no shared link has been created.',
                }),
              )(input),
            ),
          ),
      ),
    ),
    item_status: Schema.optionalKey(
      Schema.Literals(['active', 'trashed', 'deleted']).annotate({
        description:
          'Whether this item is deleted or not. Values include `active`,\n`trashed` if the file has been moved to the trash, and `deleted` if\nthe file has been permanently deleted.',
        jsonSchemaExamples: ['active'],
      }),
    ),
    collections: Schema.optionalKey(
      Schema.Array(CollectionSchema).annotate({
        description:
          'The collections that this web link belongs to.\n\nFor more information, see the\n[collections guide](https://developer.box.com/guides/collections).',
      }),
    ),
    allowed_shared_link_access_levels: Schema.optionalKey(
      Schema.Array(
        Schema.Literals(['open', 'company', 'collaborators']).annotate({
          description: 'The access level for a shared link.',
          jsonSchemaExamples: ['open'],
        }),
      ).annotate({
        description:
          'The shared link access levels the authenticated user is allowed to\nuse when creating or updating a shared link for this web link.\n\nThe list depends on item policy and user authorization, so it may be\nnarrower than the levels available to the owner. An empty array means\nno access level is available to this user.',
        jsonSchemaExamples: [['open']],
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
})()
  .annotate({
    description:
      'Web links are objects that point to URLs. These objects\nare also known as bookmarks within the Box web application.\n\nWeb link objects are treated similarly to file objects,\nthey will also support most actions that apply to regular files.',
  })
  .annotate({ identifier: 'WebLink' })

export type WebLink = Schema.Schema.Type<typeof WebLinkSchema>

export const ItemSchema = Schema.Union([FileFullSchema, FolderMiniSchema, WebLinkSchema])
  .annotate({ description: 'An item represents a file, folder, or web link.' })
  .annotate({ identifier: 'Item' })

export type Item = Schema.Schema.Type<typeof ItemSchema>

export const ItemsSchema = Schema.Struct({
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
  ...Schema.Struct({
    total_count: Schema.optionalKey(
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
            'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          jsonSchemaExamples: [5000],
        }),
    ),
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
    offset: Schema.optionalKey(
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
            'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          jsonSchemaExamples: [2000],
        }),
    ),
    order: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          by: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The field to order by.',
              jsonSchemaExamples: ['type'],
            }),
          ),
          direction: Schema.optionalKey(
            Schema.Literals(['ASC', 'DESC']).annotate({
              description: 'The direction to order by, either ascending or descending.',
              jsonSchemaExamples: ['ASC'],
            }),
          ),
        }).annotate({ description: 'The order in which a pagination is ordered.' }),
      ).annotate({
        description:
          'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      }),
    ),
  }).annotate({ description: 'The part of an API response that describes pagination.' }).fields,
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(ItemSchema).annotate({ description: 'The items in this collection.' }),
    ),
  }).fields,
})
  .annotate({
    description: 'A list of files, folders, and web links in\ntheir mini representation.',
  })
  .annotate({ identifier: 'Items' })

export type Items = Schema.Schema.Type<typeof ItemsSchema>

export const FolderSchema = (() => {
  const M0 = FolderMiniSchema
  const M1 = Schema.Struct({
    created_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'The date and time when the folder was created. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    modified_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'The date and time when the folder was last updated. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      )
        .annotate({
          description: 'The optional description of this folder.',
          jsonSchemaExamples: ['Legal contracts for the new ACME deal'],
        })
        .check(Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input))),
    ),
    size: Schema.optionalKey(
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
            'The folder size in bytes.\n\nThis includes the files in the folder and its subfolders, along with\ntheir previous versions. Files in Trash are not included. After a file\nwith many versions is moved to Trash, the value can take several days\nto reflect the change.\n\nBe careful parsing this integer as its\nvalue can get very large.',
          jsonSchemaExamples: [629644],
        }),
    ),
    path_collection: Schema.optionalKey(
      Schema.Struct({
        total_count: Schema.Union([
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
            description: 'The number of folders in this list.',
            jsonSchemaExamples: [1],
          }),
        entries: Schema.Array(FolderMiniSchema).annotate({
          description: 'The parent folders for this item.',
        }),
      })
        .annotate({ description: 'A list of parent folders for an item.' })
        .check(
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Unknown.annotate({
                description:
                  'The tree of folders that this folder is contained in,\nstarting at the root.',
              }),
            )(input),
          ),
          Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input)),
        ),
    ),
    created_by: Schema.optionalKey(
      (() => {
        const M0 = UserMiniSchema
        const M1 = Schema.Unknown.annotate({ description: 'The user who created this folder.' })
        const M2 = Schema.Unknown
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
                Schema.decodeUnknownEffect(M2)(input),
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
    modified_by: Schema.optionalKey(
      (() => {
        const M0 = UserMiniSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The user who last modified this folder.',
        })
        const M2 = Schema.Unknown
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
                Schema.decodeUnknownEffect(M2)(input),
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
    trashed_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'The time at which this folder was put in the trash.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    purged_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'The time at which this folder is expected to be purged\nfrom the trash.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    content_created_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'The date and time at which this folder was originally\ncreated.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    content_modified_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'The date and time at which this folder was last updated.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    owned_by: Schema.optionalKey(
      (() => {
        const M0 = UserMiniSchema
        const M1 = Schema.Unknown.annotate({ description: 'The user who owns this folder.' })
        const M2 = Schema.Unknown
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
                Schema.decodeUnknownEffect(M2)(input),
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
    shared_link: Schema.optionalKey(
      Schema.NullOr(
        Schema.StructWithRest(
          Schema.Struct({
            url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                "The URL that can be used to access the item on Box.\n\nThis URL will display the item in Box's preview UI where the file\ncan be downloaded if allowed.\n\nThis URL will continue to work even when a custom `vanity_url`\nhas been set for this shared link.",
              jsonSchemaExamples: ['https://www.box.com/s/vspke7y05sb214wjokpk'],
            }),
            download_url: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              ).annotate({
                description:
                  'A URL that can be used to download the file. This URL can be used in\na browser to download the file. This URL includes the file\nextension so that the file will be saved with the right file type.\n\nThis property will be `null` for folders.',
                jsonSchemaExamples: ['https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg'],
              }),
            ),
            vanity_url: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              ).annotate({
                description:
                  'The "Custom URL" that can also be used to preview the item on Box.  Custom\nURLs can only be created or modified in the Box Web application.',
                jsonSchemaExamples: ['https://acme.app.box.com/v/my_url/'],
              }),
            ),
            vanity_name: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The custom name of a shared link, as used in the `vanity_url` field.',
                jsonSchemaExamples: ['my_url'],
              }),
            ),
            access: Schema.optionalKey(
              Schema.Literals(['open', 'company', 'collaborators']).annotate({
                description:
                  'The access level for this shared link.\n\n* `open` - provides access to this item to anyone with this link\n* `company` - only provides access to this item to people the same company\n* `collaborators` - only provides access to this item to people who are\n   collaborators on this item\n\nIf this field is omitted when creating the shared link, the access level\nwill be set to the default access level specified by the enterprise admin.',
                jsonSchemaExamples: ['open'],
              }),
            ),
            effective_access: Schema.Literals(['open', 'company', 'collaborators']).annotate({
              description:
                'The effective access level for the shared link. This can be a more\nrestrictive access level than the value in the `access` field when the\nenterprise settings restrict the allowed access levels.',
              jsonSchemaExamples: ['company'],
            }),
            effective_permission: Schema.Literals([
              'can_edit',
              'can_download',
              'can_preview',
              'no_access',
            ]).annotate({
              description:
                'The effective permissions for this shared link.\nThese result in the more restrictive combination of\nthe share link permissions and the item permissions set\nby the administrator, the owner, and any ancestor item\nsuch as a folder.',
              jsonSchemaExamples: ['can_download'],
            }),
            unshared_at: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ).annotate({
                description:
                  'The date and time when this link will be unshared. This field can only be\nset by users with paid accounts.',
                jsonSchemaExamples: ['2018-04-13T13:53:23-07:00'],
              }),
            ),
            is_password_enabled: Schema.Boolean.annotate({
              description: 'Defines if the shared link requires a password to access the item.',
              jsonSchemaExamples: [true],
            }),
            permissions: Schema.optionalKey(
              Schema.Struct({
                can_download: Schema.Boolean.annotate({
                  description:
                    'Defines if the shared link allows for the item to be downloaded. For\nshared links on folders, this also applies to any items in the folder.\n\nThis value can be set to `true` when the effective access level is\nset to `open` or `company`, not `collaborators`.',
                  jsonSchemaExamples: [true],
                }),
                can_preview: Schema.Boolean.annotate({
                  description:
                    'Defines if the shared link allows for the item to be previewed.\n\nThis value is always `true`. For shared links on folders this also\napplies to any items in the folder.',
                  jsonSchemaExamples: [true],
                }),
                can_edit: Schema.Boolean.annotate({
                  description:
                    'Defines if the shared link allows for the item to be edited.\n\nThis value can only be `true` if `can_download` is also `true` and if\nthe item has a type of `file`.',
                  jsonSchemaExamples: [false],
                }),
              }).annotate({
                description:
                  'Defines if this link allows a user to preview, edit, and download an item.\nThese permissions refer to the shared link only and\ndo not supersede permissions applied to the item itself.',
              }),
            ),
            download_count: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of times this item has been downloaded.',
              jsonSchemaExamples: [3],
            }),
            preview_count: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of times this item has been previewed.',
              jsonSchemaExamples: [3],
            }),
            one_time_passcode: Schema.Struct({
              mode: Schema.String.annotate({
                description:
                  'The current OTP enforcement mode for the shared link.\n\n* `none` - OTP enforcement is turned off. The shared link is accessible\n  without any one-time-passcode verification.\n* `open` - Any anonymous recipient can request a one-time-passcode to\n  any email address and access the shared link after verifying it.\n  Collaborators and registered Box users access the link without\n  being prompted.\n* `allowlist` - Anonymous recipients can request a one-time-passcode\n  only when they enter an email that matches an entry on the\n  `allowlist`.',
                jsonSchemaExamples: ['allowlist'],
              }),
              allowlist: Schema.optionalKey(
                Schema.Array(SharedLinkOtpAllowlistEntrySchema)
                  .check(Schema.isMaxLength(1000))
                  .annotate({
                    description:
                      'The list of email and domain entries that are permitted to access the\nshared link when `mode` is `allowlist`. Anonymous users whose\nemail matches an entry can request and verify a one-time-passcode.\n\nBecause the entries carry recipient email addresses and the identity\nof the user who added them, this field is only returned to users\nwith owner, co-owner, or editor access on the item. For viewer\ncollaborators and below the field is omitted.\n\nAn allowlist contains at most 1000 entries, matching the limit\nenforced when setting the allowlist on a shared link.',
                    jsonSchemaExamples: [
                      [
                        {
                          type: 'email',
                          value: 'alice@example.com',
                          created_at: '2026-05-19T12:00:00Z',
                          created_by: { id: '11446498', type: 'user' },
                        },
                        {
                          type: 'domain',
                          value: 'example.com',
                          created_at: '2026-05-19T12:00:00Z',
                          created_by: { id: '11446498', type: 'user' },
                        },
                      ],
                    ],
                  }),
              ),
            })
              .annotate({
                description:
                  'One-time-passcode (OTP) settings for a shared link. When OTP enforcement\nis enabled, anonymous users must verify their identity via a\none-time-passcode emailed to them before the shared link will grant\naccess.\n\nOTP can only be used with shared links that have an `access` level of\n`open`. Password protection and OTP cannot be enabled at the same time.',
              })
              .check(
                Schema.makeFilter((input) =>
                  Schema.is(
                    Schema.Unknown.annotate({
                      description:
                        'The one-time-passcode (OTP) settings for this shared link.\n\nThis field is always present. For links where OTP does not\napply (for example, shared links whose `access` is not `open`),\nthe object is returned with `mode` set to `none`.',
                    }),
                  )(input),
                ),
              ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(Schema.makeFilter((input) => ['accessed'].every((key) => key in input)))
          .annotate({
            description:
              'Shared links provide direct, read-only access to files or folder on Box.\n\nShared links with open access level allow anyone with the URL\nto access the item, while shared links with company or collaborators access\nlevels can only be accessed by appropriately authenticated Box users.',
          })
          .check(
            Schema.makeFilter((input) =>
              Schema.is(
                Schema.Unknown.annotate({
                  description:
                    'The shared link for this folder. This will be\n`null` if no shared link has been created for this\nfolder.',
                }),
              )(input),
            ),
          ),
      ),
    ),
    folder_upload_email: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          access: Schema.optionalKey(
            Schema.Literals(['open', 'collaborators']).annotate({
              description:
                'When this parameter has been set, users can email files\nto the email address that has been automatically\ncreated for this folder.\n\nTo create an email address, set this property either when\ncreating or updating the folder.\n\nWhen set to `collaborators`, only emails from registered email\naddresses for collaborators will be accepted. This includes\nany email aliases a user might have registered.\n\nWhen set to `open` it will accept emails from any email\naddress.',
              jsonSchemaExamples: ['open'],
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description: 'The optional upload email address for this folder.',
              jsonSchemaExamples: ['upload.Contracts.asd7asd@u.box.com'],
            }),
          ),
        }),
      ).annotate({
        description:
          'The `folder_upload_email` parameter is not `null` if one of the following options is **true**:\n\n  * The **Allow uploads to this folder via email** and the **Only allow email uploads from collaborators in this folder** are [enabled for a folder in the Admin Console](https://support.box.com/hc/en-us/articles/360043697534-Upload-to-Box-Through-Email), and the user has at least **Upload** permissions granted.\n\n  * The **Allow uploads to this folder via email** setting is enabled for a folder in the Admin Console, and the **Only allow email uploads from collaborators in this folder** setting is deactivated (unchecked).\n\nIf the conditions are not met, the parameter will have the following value: `folder_upload_email: null`.',
      }),
    ),
    parent: Schema.optionalKey(
      Schema.NullOr(
        (() => {
          const M0 = FolderMiniSchema
          const M1 = Schema.Unknown.annotate({
            description:
              'The optional folder that this folder is located within.\n\nThis value may be `null` for some folders such as the\nroot folder or the trash folder.',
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
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
    item_status: Schema.optionalKey(
      Schema.Literals(['active', 'trashed', 'deleted']).annotate({
        description:
          'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
        jsonSchemaExamples: ['active'],
      }),
    ),
    item_collection: Schema.optionalKey(
      (() => {
        const M0 = ItemsSchema
        const M1 = Schema.Unknown.annotate({
          description:
            "A page of the items that are in the folder.\n\nThis field can only be requested when querying a folder's\ninformation, not when querying a folder's items.",
        })
        const M2 = Schema.Unknown
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
                Schema.decodeUnknownEffect(M2)(input),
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
})()
  .annotate({
    description:
      'A standard representation of a folder, as returned from any\nfolder API endpoints by default.',
  })
  .annotate({ identifier: 'Folder' })

export type Folder = Schema.Schema.Type<typeof FolderSchema>

export const GenericSourceSchema = Schema.Record(
  Schema.String,
  Schema.Unknown.check(
    Schema.makeFilter((input) =>
      Schema.is(
        Schema.Unknown.annotate({
          description:
            'A definition of a generic\nevent source object. The set of\nparameters depends on the\nobject type. For example, a Box Shield\nevent source would have the following\nset of parameters:\n```yaml\n{\n"barrier_id": 123456,\n"barrier_status": "ENABLED",\n"barrier_segments": [\n  {\n      "name": "8",\n      "member_count": 1\n    },\n  {\n      "name": "9",\n      "member_count": 1\n           }\n       ]\n}   \n```.',
        }),
      )(input),
    ),
  ),
)
  .annotate({ description: 'A generic event source type.' })
  .annotate({ identifier: 'GenericSource' })

export type GenericSource = Schema.Schema.Type<typeof GenericSourceSchema>

export const EventSourceResourceSchema = Schema.Union([
  UserSchema,
  EventSourceSchema,
  FileSchema,
  FolderSchema,
  GenericSourceSchema,
  AppItemEventSourceSchema,
])
  .annotate({ description: 'The resource that triggered an event.' })
  .annotate({ identifier: 'EventSourceResource' })

export type EventSourceResource = Schema.Schema.Type<typeof EventSourceResourceSchema>

export const EventSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The value will always be `event`.',
      jsonSchemaExamples: ['event'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the event object was created.',
      jsonSchemaExamples: ['2022-12-12T10:53:43-08:00'],
    }),
  ),
  recorded_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the event object was recorded in database.',
      jsonSchemaExamples: ['2022-12-12T10:54:43-08:00'],
    }),
  ),
  event_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the event object. You can use this to detect duplicate events.',
      jsonSchemaExamples: ['f82c3ba03e41f7e8a7608363cc6c0390183c3f83'],
    }),
  ),
  created_by: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The user that performed the action represented by the event.\nSome events may be performed by users not logged into Box.\nIn that case, not all attributes of the object are populated and the\nevent is attributed to a unknown user (`user_id = 2`).',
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
  event_type: Schema.optionalKey(
    Schema.Literals([
      'ACCESS_GRANTED',
      'ACCESS_REVOKED',
      'ADD_DEVICE_ASSOCIATION',
      'ADD_LOGIN_ACTIVITY_DEVICE',
      'ADMIN_LOGIN',
      'ADVANCED_FOLDER_SETTINGS_UPDATE',
      'AI_SECURITY_DETECTION',
      'ANNOTATIONV2_CREATE',
      'ANNOTATIONV2_DELETE',
      'ANNOTATIONV2_EDIT',
      'APPLICATION_CREATED',
      'APPLICATION_PUBLIC_KEY_ADDED',
      'APPLICATION_PUBLIC_KEY_DELETED',
      'BOX_AI_USER_FAILED_REQUEST',
      'BOX_AI_USER_REQUEST',
      'CHANGE_ADMIN_ROLE',
      'CHANGE_FOLDER_PERMISSION',
      'COLLABORATION_ACCEPT',
      'COLLABORATION_EXPIRATION',
      'COLLABORATION_INVITE',
      'COLLABORATION_REMOVE',
      'COLLABORATION_ROLE_CHANGE',
      'COLLAB_ADD_COLLABORATOR',
      'COLLAB_INVITE_COLLABORATOR',
      'COLLAB_REMOVE_COLLABORATOR',
      'COLLAB_ROLE_CHANGE',
      'COLLECTION_CREATE',
      'COLLECTION_DELETE',
      'COLLECTION_ITEM_CREATE',
      'COLLECTION_ITEM_DELETE',
      'COLLECTION_ITEM_UPDATE',
      'COLLECTION_UPDATE',
      'COMMENT_CREATE',
      'COMMENT_DELETE',
      'COMMENT_EDIT',
      'CONTENT_ACCESS',
      'CONTENT_RECOVERY_REPORT_CREATE',
      'CONTENT_RECOVERY_REPORT_DELETE',
      'CONTENT_RECOVERY_REPORT_INITIATE',
      'CONTENT_WORKFLOW_ABNORMAL_DOWNLOAD_ACTIVITY',
      'CONTENT_WORKFLOW_AUTOMATION_ADD',
      'CONTENT_WORKFLOW_AUTOMATION_DELETE',
      'CONTENT_WORKFLOW_POLICY_ADD',
      'CONTENT_WORKFLOW_SHARING_POLICY_VIOLATION',
      'CONTENT_WORKFLOW_UPLOAD_POLICY_VIOLATION',
      'COPY',
      'DATA_RETENTION_CREATE_RETENTION',
      'DATA_RETENTION_REMOVE_RETENTION',
      'DELETE',
      'DELETE_USER',
      'DEVICE_TRUST_CHECK_FAILED',
      'DISABLE_MULTI_FACTOR_AUTH',
      'DOWNLOAD',
      'EDIT',
      'EDIT_USER',
      'EDR_CROWDSTRIKE_ACCESS_ALLOWED_NO_CROWDSTRIKE_DEVICE',
      'EDR_CROWDSTRIKE_ACCESS_REVOKED',
      'EDR_CROWDSTRIKE_BOX_TOOLS_OUTDATED',
      'EDR_CROWDSTRIKE_DEVICE_DETECTED',
      'EDR_CROWDSTRIKE_DRIVE_OUTDATED',
      'EDR_CROWDSTRIKE_NO_BOX_TOOLS',
      'EMAIL_ALIAS_CONFIRM',
      'EMAIL_ALIAS_PRIMARY',
      'EMAIL_ALIAS_REMOVE',
      'EMAIL_UPLOAD_DISABLED',
      'EMAIL_UPLOAD_ENABLED',
      'ENABLE_MULTI_FACTOR_AUTH',
      'ENABLE_TWO_FACTOR_AUTH',
      'ENTERPRISE_APP_AUTHORIZATION_UPDATE',
      'EXTERNAL_COLLAB_SECURITY_SETTINGS',
      'FAILED_LOGIN',
      'FAVORITE',
      'FILE_MARKED_MALICIOUS',
      'FILE_REQUEST_CREATE',
      'FILE_REQUEST_DELETE',
      'FILE_REQUEST_UPDATE',
      'FILE_VERSION_RESTORE',
      'FILE_WATERMARKED_DOWNLOAD',
      'GROUP_ADD_ITEM',
      'GROUP_ADD_USER',
      'GROUP_ADMIN_CREATED',
      'GROUP_ADMIN_DELETED',
      'GROUP_ADMIN_PERMISSIONS_UPDATED',
      'GROUP_CREATION',
      'GROUP_DELETION',
      'GROUP_EDITED',
      'GROUP_REMOVE_ITEM',
      'GROUP_REMOVE_USER',
      'ILLEGAL_ITEM_OWNERSHIP_TRANSFER_BY_USER',
      'ITEM_ASSOCIATION_CREATED',
      'ITEM_ASSOCIATION_DELETED',
      'ITEM_ASSOCIATION_UPDATED',
      'ITEM_COPY',
      'ITEM_CREATE',
      'ITEM_DOWNLOAD',
      'ITEM_EMAIL_SEND',
      'ITEM_MAKE_CURRENT_VERSION',
      'ITEM_MODIFY',
      'ITEM_MOVE',
      'ITEM_OPEN',
      'ITEM_PREVIEW',
      'ITEM_RENAME',
      'ITEM_SHARED',
      'ITEM_SHARED_CREATE',
      'ITEM_SHARED_UNSHARE',
      'ITEM_SHARED_UPDATE',
      'ITEM_SYNC',
      'ITEM_TRASH',
      'ITEM_UNDELETE_VIA_TRASH',
      'ITEM_UNSYNC',
      'ITEM_UPLOAD',
      'LEGAL_HOLD_ASSIGNMENT_CREATE',
      'LEGAL_HOLD_ASSIGNMENT_DELETE',
      'LEGAL_HOLD_POLICY_CREATE',
      'LEGAL_HOLD_POLICY_DELETE',
      'LEGAL_HOLD_POLICY_UPDATE',
      'LOCK',
      'LOCK_CREATE',
      'LOCK_DESTROY',
      'LOGIN',
      'MASTER_INVITE_ACCEPT',
      'MASTER_INVITE_REJECT',
      'METADATA_CASCADE_POLICY_APPLY',
      'METADATA_CASCADE_POLICY_CREATE',
      'METADATA_INSTANCE_COPY',
      'METADATA_INSTANCE_CREATE',
      'METADATA_INSTANCE_DELETE',
      'METADATA_INSTANCE_UPDATE',
      'METADATA_TEMPLATE_CREATE',
      'METADATA_TEMPLATE_DELETE',
      'METADATA_TEMPLATE_UPDATE',
      'MOVE',
      'NEW_USER',
      'OAUTH2_ACCESS_TOKEN_REVOKE',
      'OAUTH2_REFRESH_TOKEN_REVOKE',
      'PREVIEW',
      'REMOVE_DEVICE_ASSOCIATION',
      'REMOVE_LOGIN_ACTIVITY_DEVICE',
      'RENAME',
      'RETENTION_POLICY_ASSIGNMENT_ADD',
      'SHARE',
      'SHARED_LINK_ONE_TIME_PASSCODE_ACCESS',
      'SHARED_LINK_ONE_TIME_PASSCODE_CHALLENGE',
      'SHARED_LINK_REDIRECT_OUT_OF_SHARED_CONTEXT',
      'SHARED_LINK_SEND',
      'SHARE_EXPIRATION',
      'SHIELD_ACCESS_POLICY_CREATED',
      'SHIELD_ACCESS_POLICY_DELETED',
      'SHIELD_ACCESS_POLICY_UPDATED',
      'SHIELD_ALERT',
      'SHIELD_DOWNLOAD_BLOCKED',
      'SHIELD_EXTERNAL_COLLAB_ACCESS_BLOCKED',
      'SHIELD_EXTERNAL_COLLAB_ACCESS_BLOCKED_MISSING_JUSTIFICATION',
      'SHIELD_EXTERNAL_COLLAB_ACCESS_JUSTIFIED',
      'SHIELD_EXTERNAL_COLLAB_INVITE_BLOCKED',
      'SHIELD_EXTERNAL_COLLAB_INVITE_BLOCKED_MISSING_JUSTIFICATION',
      'SHIELD_EXTERNAL_COLLAB_INVITE_JUSTIFIED',
      'SHIELD_INFORMATION_BARRIER_COLLAB_BLOCKED',
      'SHIELD_INFORMATION_BARRIER_DISABLED',
      'SHIELD_INFORMATION_BARRIER_ENABLED',
      'SHIELD_INFORMATION_BARRIER_GROUP_ADD_USER_BLOCKED',
      'SHIELD_INFORMATION_BARRIER_ITEM_COPY_BLOCKED',
      'SHIELD_INFORMATION_BARRIER_ITEM_MOVE_BLOCKED',
      'SHIELD_INFORMATION_BARRIER_ITEM_OWNER_TRANSFER_BLOCKED',
      'SHIELD_INFORMATION_BARRIER_PENDING',
      'SHIELD_INFORMATION_BARRIER_SHARED_ITEM_ACCESS_BLOCKED',
      'SHIELD_JUSTIFICATION_APPROVAL',
      'SHIELD_PREVIEW_BLOCKED',
      'SHIELD_SHARED_LINK_ACCESS_BLOCKED',
      'SHIELD_SHARED_LINK_STATUS_RESTRICTED_ON_CREATE',
      'SHIELD_SHARED_LINK_STATUS_RESTRICTED_ON_UPDATE',
      'SIGN_DOCUMENT_ASSIGNED',
      'SIGN_DOCUMENT_CANCELLED',
      'SIGN_DOCUMENT_COMPLETED',
      'SIGN_DOCUMENT_CONVERTED',
      'SIGN_DOCUMENT_CREATED',
      'SIGN_DOCUMENT_DECLINED',
      'SIGN_DOCUMENT_EXPIRED',
      'SIGN_DOCUMENT_SIGNED',
      'SIGN_DOCUMENT_VIEWED_BY_SIGNED',
      'SIGN_DOCUMENT_VIEWED_BY_SIGNER',
      'SIGNER_DOWNLOADED',
      'SIGNER_FORWARDED',
      'STORAGE_EXPIRATION',
      'TAG_ITEM_CREATE',
      'TASK_ASSIGNMENT_CREATE',
      'TASK_ASSIGNMENT_DELETE',
      'TASK_ASSIGNMENT_UPDATE',
      'TASK_CREATE',
      'TASK_UPDATE',
      'TERMS_OF_SERVICE_ACCEPT',
      'TERMS_OF_SERVICE_REJECT',
      'UNDELETE',
      'UNFAVORITE',
      'UNLOCK',
      'UNSHARE',
      'UPDATE_COLLABORATION_EXPIRATION',
      'UPDATE_SHARE_EXPIRATION',
      'UPLOAD',
      'USER_AUTHENTICATE_OAUTH2_ACCESS_TOKEN_CREATE',
      'WATERMARK_LABEL_CREATE',
      'WATERMARK_LABEL_DELETE',
      'WORKFLOW_AUTOMATION_CREATE',
      'WORKFLOW_AUTOMATION_DELETE',
      'WORKFLOW_AUTOMATION_UPDATE',
    ])
      .annotate({
        description: 'An event type that can trigger an event.',
        jsonSchemaExamples: ['FILE_MARKED_MALICIOUS'],
      })
      .check(
        Schema.makeFilter((input) =>
          Schema.is(
            Schema.Unknown.annotate({ description: 'The event type that triggered this event.' }),
          )(input),
        ),
      ),
  ),
  session_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The session of the user that performed the action. Not all events will\npopulate this attribute.',
      jsonSchemaExamples: ['70090280850c8d2a1933c1'],
    }),
  ),
  source: Schema.optionalKey(
    (() => {
      const M0 = EventSourceResourceSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The resource that triggered this event. For more information,\ncheck out the guide on event triggers.',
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
  additional_details: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description:
        'This object provides additional information about the event if available.\n\nThis can include how a user performed an event as well as additional\ninformation to correlate an event to external KeySafe logs. Not all events\nhave an `additional_details` object.  This object is only available in the\nEnterprise Events.',
      jsonSchemaExamples: [{ key: 'value' }],
    }),
  ),
})
  .annotate({ description: 'The description of an event that happened within Box.' })
  .annotate({ identifier: 'Event' })

export type Event = Schema.Schema.Type<typeof EventSchema>

export const EventsSchema = Schema.Struct({
  chunk_size: Schema.optionalKey(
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
        description: 'The number of events returned in this response.',
        jsonSchemaExamples: [2],
      }),
  ),
  next_stream_position: Schema.optionalKey(
    Schema.Union([
      Schema.String,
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
    ]).annotate({
      description: 'The stream position of the start of the next page (chunk)\nof events.',
      jsonSchemaExamples: ['1152922976252290886'],
    }),
  ),
  entries: Schema.optionalKey(
    Schema.Array(EventSchema).annotate({ description: 'A list of events.' }),
  ),
})
  .annotate({ description: 'A list of event objects.' })
  .annotate({ identifier: 'Events' })

export type Events = Schema.Schema.Type<typeof EventsSchema>

export const FileRequestSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for this file request.',
    jsonSchemaExamples: ['42037322'],
    readOnly: true,
  }),
  type: Schema.Literal('file_request').annotate({
    description: 'The value will always be `file_request`.',
    jsonSchemaExamples: ['file_request'],
    readOnly: true,
  }),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The title of file request. This is shown\nin the Box UI to users uploading files.\n\nThis defaults to title of the file request that was\ncopied to create this file request.',
      jsonSchemaExamples: ['Please upload documents'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The optional description of this file request. This is\nshown in the Box UI to users uploading files.\n\nThis defaults to description of the file request that was\ncopied to create this file request.',
      jsonSchemaExamples: ['Following documents are requested for your process'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['active', 'inactive']).annotate({
      description:
        'The status of the file request. This defaults\nto `active`.\n\nWhen the status is set to `inactive`, the file request\nwill no longer accept new submissions, and any visitor\nto the file request URL will receive a `HTTP 404` status\ncode.\n\nThis defaults to status of file request that was\ncopied to create this file request.',
      jsonSchemaExamples: ['active'],
    }),
  ),
  is_email_required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether a file request submitter is required to provide\ntheir email address.\n\nWhen this setting is set to true, the Box UI will show\nan email field on the file request form.\n\nThis defaults to setting of file request that was\ncopied to create this file request.',
      jsonSchemaExamples: [true],
    }),
  ),
  is_description_required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether a file request submitter is required to provide\na description of the files they are submitting.\n\nWhen this setting is set to true, the Box UI will show\na description field on the file request form.\n\nThis defaults to setting of file request that was\ncopied to create this file request.',
      jsonSchemaExamples: [true],
    }),
  ),
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date after which a file request will no longer accept new\nsubmissions.\n\nAfter this date, the `status` will automatically be set to\n`inactive`.',
      jsonSchemaExamples: ['2020-09-28T10:53:43-08:00'],
    }),
  ),
  folder: (() => {
    const M0 = FolderMiniSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The folder that this file request is associated with.\n\nFiles submitted through the file request form will be\nuploaded to this folder.',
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
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The generated URL for this file request. This URL can be shared\nwith users to let them upload files to the associated folder.',
      jsonSchemaExamples: ['/f/19e57f40ace247278a8e3d336678c64a'],
      readOnly: true,
    }),
  ),
  etag: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The HTTP `etag` of this file. This can be used in combination with\nthe `If-Match` header when updating a file request. By providing that\nheader, a change will only be performed on the  file request if the `etag`\non the file request still matches the `etag` provided in the `If-Match`\nheader.',
      jsonSchemaExamples: ['1'],
    }),
  ),
  created_by: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({ description: 'The user who created this file request.' })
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
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the file request was created.',
    jsonSchemaExamples: ['2020-09-28T10:53:43-08:00'],
  }),
  updated_by: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The user who last modified this file request.',
      })
      const M2 = Schema.Unknown
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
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
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the file request was last updated.',
    jsonSchemaExamples: ['2020-09-28T10:53:43-08:00'],
  }),
})
  .annotate({
    description:
      'A standard representation of a file request, as returned\nfrom any file request API endpoints by default.',
  })
  .annotate({ identifier: 'FileRequest' })

export type FileRequest = Schema.Schema.Type<typeof FileRequestSchema>

export const FileRequestUpdateRequestSchema = Schema.Struct({
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An optional new title for the file request. This can be\nused to change the title of the file request.\n\nThis will default to the value on the existing file request.',
      jsonSchemaExamples: ['Please upload required documents'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An optional new description for the file request. This can be\nused to change the description of the file request.\n\nThis will default to the value on the existing file request.',
      jsonSchemaExamples: ['Please upload required documents'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['active', 'inactive']).annotate({
      description:
        'An optional new status of the file request.\n\nWhen the status is set to `inactive`, the file request\nwill no longer accept new submissions, and any visitor\nto the file request URL will receive a `HTTP 404` status\ncode.\n\nThis will default to the value on the existing file request.',
      jsonSchemaExamples: ['active'],
    }),
  ),
  is_email_required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether a file request submitter is required to provide\ntheir email address.\n\nWhen this setting is set to true, the Box UI will show\nan email field on the file request form.\n\nThis will default to the value on the existing file request.',
      jsonSchemaExamples: [true],
    }),
  ),
  is_description_required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether a file request submitter is required to provide\na description of the files they are submitting.\n\nWhen this setting is set to true, the Box UI will show\na description field on the file request form.\n\nThis will default to the value on the existing file request.',
      jsonSchemaExamples: [true],
    }),
  ),
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date after which a file request will no longer accept new\nsubmissions.\n\nAfter this date, the `status` will automatically be set to\n`inactive`.\n\nThis will default to the value on the existing file request.',
      jsonSchemaExamples: ['2020-09-28T10:53:43-08:00'],
    }),
  ),
})
  .annotate({ description: 'The request body to update a file request.' })
  .annotate({ identifier: 'FileRequestUpdateRequest' })

export type FileRequestUpdateRequest = Schema.Schema.Type<typeof FileRequestUpdateRequestSchema>

export const FileRequestCopyRequestSchema = (() => {
  const M0 = FileRequestUpdateRequestSchema
  const M1 = Schema.Struct({
    folder: Schema.optionalKey(
      Schema.Struct({
        type: Schema.optionalKey(
          Schema.Literal('folder').annotate({
            description: 'The value will always be `folder`.',
            jsonSchemaExamples: ['folder'],
          }),
        ),
        id: Schema.String.annotate({
          description: 'The ID of the folder to associate the new\nfile request to.',
          jsonSchemaExamples: ['42037322'],
        }),
      }).annotate({ description: 'The folder to associate the new file request to.' }),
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
})()
  .annotate({ description: 'The request body to copy a file request.' })
  .annotate({ identifier: 'FileRequestCopyRequest' })

export type FileRequestCopyRequest = Schema.Schema.Type<typeof FileRequestCopyRequestSchema>

export const FilesSchema = Schema.Struct({
  total_count: Schema.optionalKey(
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
      .annotate({ description: 'The number of files.', jsonSchemaExamples: [1] }),
  ),
  entries: Schema.optionalKey(
    Schema.Array(FileFullSchema).annotate({ description: 'A list of files.' }),
  ),
})
  .annotate({ description: 'A list of files.' })
  .annotate({ identifier: 'Files' })

export type Files = Schema.Schema.Type<typeof FilesSchema>

export const FilesOnHoldSchema = Schema.Struct({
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
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(FileMiniSchema).annotate({ description: 'A list of files.' }),
    ),
  }).fields,
})
  .annotate({ description: 'A list of files on hold for legal policy assignment.' })
  .annotate({ identifier: 'FilesOnHold' })

export type FilesOnHold = Schema.Schema.Type<typeof FilesOnHoldSchema>

export const FilesUnderRetentionSchema = Schema.Struct({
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
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(FileMiniSchema).annotate({ description: 'A list of files.' }),
    ),
  }).fields,
})
  .annotate({ description: 'A list of files under retention.' })
  .annotate({ identifier: 'FilesUnderRetention' })

export type FilesUnderRetention = Schema.Schema.Type<typeof FilesUnderRetentionSchema>

export const FileVersionSchema = (() => {
  const M0 = FileVersionMiniSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the file version.',
        jsonSchemaExamples: ['tigers.jpeg'],
      }),
    ),
    size: Schema.optionalKey(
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
          description: 'Size of the file version in bytes.',
          jsonSchemaExamples: [629644],
        }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When the file version object was created.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    modified_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When the file version object was last updated.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    modified_by: Schema.optionalKey(
      (() => {
        const M0 = UserMiniSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The user who last updated the file version.',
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
    trashed_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'When the file version object was trashed.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    trashed_by: Schema.optionalKey(
      (() => {
        const M0 = UserMiniSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The user who trashed the file version.',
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
    restored_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'When the file version was restored from the trash.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    restored_by: Schema.optionalKey(
      (() => {
        const M0 = UserMiniSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The user who restored the file version from the trash.',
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
    purged_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'When the file version object will be permanently deleted.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    uploader_display_name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The display name of the user that uploaded the file. In most cases this is the\nname of the user logged in at the time of the upload.\n\nIf the file was uploaded using a File Request form that requires the user to\nprovide an email address, this field is populated with that email address. If\nan email address was not required in the File Request form, this field is set\nto return a value of `File Request`.\n\nIn all other anonymous cases where no email was provided this field\nwill default to a value of `Someone`.',
        jsonSchemaExamples: ['Ellis Wiggins'],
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
})()
  .annotate({ description: 'A standard representation of a file version.' })
  .annotate({ identifier: 'FileVersion' })

export type FileVersion = Schema.Schema.Type<typeof FileVersionSchema>

export const FileVersionFullSchema = (() => {
  const M0 = FileVersionSchema
  const M1 = Schema.Struct({
    version_number: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The version number of this file version.',
        jsonSchemaExamples: ['1'],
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
})()
  .annotate({
    description:
      'A full representation of a file version, as can be returned from any\nfile version API endpoints by default.',
  })
  .annotate({ identifier: 'FileVersion--Full' })

export type FileVersionFull = Schema.Schema.Type<typeof FileVersionFullSchema>

export const LegalHoldPolicyAssignmentBaseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this legal hold assignment.',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('legal_hold_policy_assignment').annotate({
      description: 'The value will always be `legal_hold_policy_assignment`.',
      jsonSchemaExamples: ['legal_hold_policy_assignment'],
    }),
  ),
})
  .annotate({
    description:
      "Legal Hold Assignments are used to assign Legal Hold\nPolicies to Users, Folders, Files, or File Versions.\n\nCreating a Legal Hold Assignment puts a hold\non the File-Versions that belong to the Assignment's\n'apply-to' entity.",
  })
  .annotate({ identifier: 'LegalHoldPolicyAssignment--Base' })

export type LegalHoldPolicyAssignmentBase = Schema.Schema.Type<
  typeof LegalHoldPolicyAssignmentBaseSchema
>

export const LegalHoldPolicyMiniSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for this legal hold policy.',
    jsonSchemaExamples: ['11446498'],
  }),
  type: Schema.Literal('legal_hold_policy').annotate({
    description: 'The value will always be `legal_hold_policy`.',
    jsonSchemaExamples: ['legal_hold_policy'],
  }),
})
  .annotate({ description: 'A mini legal hold policy.' })
  .annotate({ identifier: 'LegalHoldPolicy--Mini' })

export type LegalHoldPolicyMini = Schema.Schema.Type<typeof LegalHoldPolicyMiniSchema>

export const LegalHoldPolicyAssignedItemSchema = Schema.Struct({
  type: Schema.Literals([
    'file',
    'file_version',
    'folder',
    'user',
    'ownership',
    'interactions',
    'metadata_template',
  ]).annotate({
    description: 'The type of item the policy is assigned to.',
    jsonSchemaExamples: ['folder'],
  }),
  id: Schema.String.annotate({
    description: 'The ID of the item the policy is assigned to.',
    jsonSchemaExamples: ['6564564'],
  }),
})
  .annotate({
    description: 'The item that the legal hold policy is assigned to. Includes type and ID.',
  })
  .annotate({ identifier: 'LegalHoldPolicyAssignedItem' })

export type LegalHoldPolicyAssignedItem = Schema.Schema.Type<
  typeof LegalHoldPolicyAssignedItemSchema
>

export const LegalHoldPolicyAssignmentFilterFieldSchema = Schema.Struct({
  field: Schema.String.annotate({
    description: 'The ID of the metadata template field to filter on.',
    jsonSchemaExamples: ['a0f4ee4e-1dc1-4h90-a8a9-aef55fc681d4'],
  }),
  value: Schema.String.annotate({
    description: 'The value of the metadata template field to filter on.',
    jsonSchemaExamples: ['0c27b756-0p87-4fe0-a43a-59fb661ccc4e'],
  }),
})
  .annotate({ description: 'A metadata template field filter for a legal hold policy assignment.' })
  .annotate({ identifier: 'LegalHoldPolicyAssignmentFilterField' })

export type LegalHoldPolicyAssignmentFilterField = Schema.Schema.Type<
  typeof LegalHoldPolicyAssignmentFilterFieldSchema
>

export const LegalHoldPolicyAssignmentSchema = (() => {
  const M0 = LegalHoldPolicyAssignmentBaseSchema
  const M1 = Schema.Struct({
    legal_hold_policy: Schema.optionalKey(
      (() => {
        const M0 = LegalHoldPolicyMiniSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The policy that the legal hold policy assignment\nis part of.',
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
    assigned_to: Schema.optionalKey(
      (() => {
        const M0 = LegalHoldPolicyAssignedItemSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The item that the legal hold policy\nis assigned to. Includes type and ID.',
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
    assigned_by: Schema.optionalKey(
      (() => {
        const M0 = UserMiniSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The user who created the legal hold policy\nassignment.',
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
    assigned_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When the legal hold policy assignment object was\ncreated.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    deleted_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          "When the assignment release request was sent.\n(Because it can take time for an assignment to fully\ndelete, this isn't quite the same time that the\nassignment is fully deleted). If null, Assignment\nwas not deleted.",
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    filter_fields: Schema.optionalKey(
      Schema.Array(LegalHoldPolicyAssignmentFilterFieldSchema).annotate({
        description:
          'List of metadata template field filters. Only present when `assigned_to.type` is `metadata_template`.',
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
})()
  .annotate({
    description:
      "Legal Hold Assignments are used to assign Legal Hold\nPolicies to an item type of: Users, Folders, Files, File Versions, Ownership, Interactions, or Metadata Templates.\n\nCreating a Legal Hold Assignment puts a hold\non the File-Versions that belong to the Assignment's\n'apply-to' entity.",
  })
  .annotate({ identifier: 'LegalHoldPolicyAssignment' })

export type LegalHoldPolicyAssignment = Schema.Schema.Type<typeof LegalHoldPolicyAssignmentSchema>

export const FileVersionLegalHoldSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this file version legal hold.',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('file_version_legal_hold').annotate({
      description: 'The value will always be `file_version_legal_hold`.',
      jsonSchemaExamples: ['file_version_legal_hold'],
    }),
  ),
  file_version: Schema.optionalKey(
    (() => {
      const M0 = FileVersionMiniSchema
      const M1 = Schema.Unknown.annotate({ description: 'The file version that is held.' })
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
  file: Schema.optionalKey(
    (() => {
      const M0 = FileMiniSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The file for the file version held.\nNote that there is no guarantee that the current\nversion of this file is held.',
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
  legal_hold_policy_assignments: Schema.optionalKey(
    Schema.Array(LegalHoldPolicyAssignmentSchema).annotate({
      description: 'List of assignments contributing to this Hold.',
    }),
  ),
  deleted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Time that this File-Version-Legal-Hold was\ndeleted.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
})
  .annotate({
    description: 'File version legal hold is an entity representing all\nholds on a File Version.',
  })
  .annotate({ identifier: 'FileVersionLegalHold' })

export type FileVersionLegalHold = Schema.Schema.Type<typeof FileVersionLegalHoldSchema>

export const FileVersionLegalHoldsSchema = Schema.Struct({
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
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(FileVersionLegalHoldSchema).annotate({
        description: 'A list of file version legal holds.',
      }),
    ),
  }).fields,
})
  .annotate({ description: 'A list of file versions with legal holds.' })
  .annotate({ identifier: 'FileVersionLegalHolds' })

export type FileVersionLegalHolds = Schema.Schema.Type<typeof FileVersionLegalHoldsSchema>

export const RetentionPolicyBaseSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier that represents a retention policy.',
    jsonSchemaExamples: ['12345'],
  }),
  type: Schema.Literal('retention_policy').annotate({
    description: 'The value will always be `retention_policy`.',
    jsonSchemaExamples: ['retention_policy'],
  }),
})
  .annotate({ description: 'A base representation of a retention policy.' })
  .annotate({ identifier: 'RetentionPolicy--Base' })

export type RetentionPolicyBase = Schema.Schema.Type<typeof RetentionPolicyBaseSchema>

export const RetentionPolicyMaxExtensionLengthResponseSchema = Schema.Union([
  Schema.Literal('none'),
  Schema.String.check(Schema.isPattern(/^[1-9]\d*$/)),
])
  .annotate({
    description:
      "The maximum extension length of the retention date.\nThis value specifies the duration in days for which\nthe retention date of the file under policy can be extended.\nIf the policy type is other than 'finite' or\nthe disposition action is other than 'permanently delete',\nor the maximum extension length is undefined,\nthis field will be set to 'none'.",
    jsonSchemaExamples: ['365'],
  })
  .annotate({ identifier: 'RetentionPolicyMaxExtensionLengthResponse' })

export type RetentionPolicyMaxExtensionLengthResponse = Schema.Schema.Type<
  typeof RetentionPolicyMaxExtensionLengthResponseSchema
>

export const RetentionPolicyMiniSchema = (() => {
  const M0 = RetentionPolicyBaseSchema
  const M1 = Schema.Struct({
    policy_name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name given to the retention policy.',
        jsonSchemaExamples: ['Some Policy Name'],
      }),
    ),
    retention_length: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The length of the retention policy. This value\nspecifies the duration in days that the retention\npolicy will be active for after being assigned to\ncontent.  If the policy has a `policy_type` of\n`indefinite`, the `retention_length` will also be\n`indefinite`.',
        jsonSchemaExamples: ['365'],
      }),
    ),
    disposition_action: Schema.optionalKey(
      Schema.Literals(['permanently_delete', 'remove_retention']).annotate({
        description:
          'The disposition action of the retention policy.\nThis action can be `permanently_delete`, which\nwill cause the content retained by the policy\nto be permanently deleted, or `remove_retention`,\nwhich will lift the retention policy from the content,\nallowing it to be deleted by users,\nonce the retention policy has expired.',
        jsonSchemaExamples: ['permanently_delete'],
      }),
    ),
    max_extension_length: Schema.optionalKey(RetentionPolicyMaxExtensionLengthResponseSchema),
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
})()
  .annotate({
    description:
      'A mini representation of a retention policy, used when\nnested within another resource.',
  })
  .annotate({ identifier: 'RetentionPolicy--Mini' })

export type RetentionPolicyMini = Schema.Schema.Type<typeof RetentionPolicyMiniSchema>

export const FileVersionRetentionSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this file version retention.',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('file_version_retention').annotate({
      description: 'The value will always be `file_version_retention`.',
      jsonSchemaExamples: ['file_version_retention'],
    }),
  ),
  file_version: Schema.optionalKey(
    (() => {
      const M0 = FileVersionMiniSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The file version this file version retention was\napplied to.',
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
  file: Schema.optionalKey(
    (() => {
      const M0 = FileMiniSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The file this file version retention was applied to.',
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
  applied_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When this file version retention object was\ncreated.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  disposition_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the retention expires on this file\nversion retention.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  winning_retention_policy: Schema.optionalKey(
    (() => {
      const M0 = RetentionPolicyMiniSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The winning retention policy applied to this file\nversion retention. A file version can have multiple\nretention policies applied.',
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
})
  .annotate({
    description:
      'A retention policy blocks permanent deletion of content\nfor a specified amount of time. Admins can apply policies to\nspecified folders, or an entire enterprise. A file version retention\nis a  record for a retained file version. To use this feature,\nyou must  have the manage retention policies scope enabled for your\nAPI key in your application management console.\n\n**Note**:\nFile retention API is now **deprecated**.\nTo get information about files and file versions under retention,\nsee [files under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-files-under-retention) or [file versions under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-file-versions-under-retention) endpoints.',
  })
  .annotate({ identifier: 'FileVersionRetention' })

export type FileVersionRetention = Schema.Schema.Type<typeof FileVersionRetentionSchema>

export const FileVersionRetentionsSchema = Schema.Struct({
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
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(FileVersionRetentionSchema).annotate({
        description: 'A list of file version retentions.',
      }),
    ),
  }).fields,
})
  .annotate({
    description:
      'A list of file version retentions.\n\n**Note**:\nFile retention API is now **deprecated**.\nTo get information about files and file versions under retention,\nsee [files under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-files-under-retention) or [file versions under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-file-versions-under-retention) endpoints.',
  })
  .annotate({ identifier: 'FileVersionRetentions' })

export type FileVersionRetentions = Schema.Schema.Type<typeof FileVersionRetentionsSchema>

export const FileVersionsSchema = Schema.Struct({
  ...Schema.Struct({
    total_count: Schema.optionalKey(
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
            'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          jsonSchemaExamples: [5000],
        }),
    ),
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
    offset: Schema.optionalKey(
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
            'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          jsonSchemaExamples: [2000],
        }),
    ),
    order: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          by: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The field to order by.',
              jsonSchemaExamples: ['type'],
            }),
          ),
          direction: Schema.optionalKey(
            Schema.Literals(['ASC', 'DESC']).annotate({
              description: 'The direction to order by, either ascending or descending.',
              jsonSchemaExamples: ['ASC'],
            }),
          ),
        }).annotate({ description: 'The order in which a pagination is ordered.' }),
      ).annotate({
        description:
          'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      }),
    ),
  }).annotate({ description: 'The part of an API response that describes pagination.' }).fields,
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(FileVersionFullSchema).annotate({ description: 'A list of file versions.' }),
    ),
  }).fields,
})
  .annotate({ description: 'A list of file versions.' })
  .annotate({ identifier: 'FileVersions' })

export type FileVersions = Schema.Schema.Type<typeof FileVersionsSchema>

export const FileVersionsOnHoldSchema = Schema.Struct({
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
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(FileVersionSchema).annotate({ description: 'A list of file versions on hold.' }),
    ),
  }).fields,
})
  .annotate({ description: 'A list of files on hold for legal policy assignment.' })
  .annotate({ identifier: 'FileVersionsOnHold' })

export type FileVersionsOnHold = Schema.Schema.Type<typeof FileVersionsOnHoldSchema>

export const FolderFullSchema = (() => {
  const M0 = FolderSchema
  const M1 = Schema.Struct({
    sync_state: Schema.optionalKey(
      Schema.Literals(['synced', 'not_synced', 'partially_synced']).annotate({
        description:
          "Specifies whether a folder should be synced to a\nuser's device or not. This is used by Box Sync\n(discontinued) and is not used by Box Drive.",
        jsonSchemaExamples: ['synced'],
      }),
    ),
    has_collaborations: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Specifies if this folder has any other collaborators.',
        jsonSchemaExamples: [true],
      }),
    ),
    permissions: Schema.optionalKey(
      Schema.Struct({
        ...Schema.Struct({
          can_delete: Schema.Boolean.annotate({
            description: 'Specifies if the current user can delete this item.',
            jsonSchemaExamples: [true],
          }),
          can_download: Schema.Boolean.annotate({
            description: 'Specifies if the current user can download this item.',
            jsonSchemaExamples: [true],
          }),
          can_invite_collaborator: Schema.Boolean.annotate({
            description:
              'Specifies if the current user can invite new\nusers to collaborate on this item, and if the user can\nupdate the role of a user already collaborated on this\nitem.',
            jsonSchemaExamples: [true],
          }),
          can_rename: Schema.Boolean.annotate({
            description: 'Specifies if the user can rename this item.',
            jsonSchemaExamples: [true],
          }),
          can_set_share_access: Schema.Boolean.annotate({
            description:
              'Specifies if the user can change the access level of an\nexisting shared link on this item.',
            jsonSchemaExamples: [true],
          }),
          can_share: Schema.Boolean.annotate({
            description: 'Specifies if the user can create a shared link for this item.',
            jsonSchemaExamples: [true],
          }),
        }).annotate({ description: 'The permissions that the authenticated user has for an item.' })
          .fields,
        ...Schema.Struct({
          can_upload: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Specifies if the user can upload into this folder.',
              jsonSchemaExamples: [true],
            }),
          ),
          can_apply_watermark: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Specifies if the user can apply a watermark to this folder and its contents.',
              jsonSchemaExamples: [true],
            }),
          ),
        }).fields,
      })
        .annotate({ description: 'The permissions that the authenticated user has for a folder.' })
        .check(
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Unknown.annotate({
                description:
                  'Describes the permissions that the current user has\nfor this folder.',
              }),
            )(input),
          ),
          Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input)),
        ),
    ),
    tags: Schema.optionalKey(
      Schema.Array(Schema.String)
        .check(Schema.isMinLength(1), Schema.isMaxLength(100))
        .annotate({
          description:
            "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
          jsonSchemaExamples: [['approved']],
        })
        .check(Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input))),
    ),
    can_non_owners_invite: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Specifies if users who are not the owner\nof the folder can invite new collaborators to the folder.',
        jsonSchemaExamples: [true],
      }).check(Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input))),
    ),
    is_externally_owned: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Specifies if this folder is owned by a user outside of the\nauthenticated enterprise.',
        jsonSchemaExamples: [true],
      }),
    ),
    metadata: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Record(Schema.String, MetadataFullSchema).annotate({
          description:
            'A list of metadata instances, nested within key-value pairs of their `scope`\nand `templateKey`.',
          jsonSchemaExamples: [
            {
              marketingCollateral: {
                $canEdit: true,
                $id: '01234500-12f1-1234-aa12-b1d234cb567e',
                $parent: 'folder_59449484661',
                $scope: 'enterprise_27335',
                $template: 'marketingCollateral',
                $type: 'properties-6bcba49f-ca6d-4d2a-a758-57fe6edf44d0',
                $typeVersion: 2,
                $version: 1,
              },
            },
          ],
        }),
      )
        .annotate({
          description:
            'A list of metadata instances, nested within key-value pairs of their `scope`\nand `templateKey`.\n\nTo access the metadata for a file or folder, first use the\nmetadata endpoints to determine the metadata templates available to your\nenterprise.\n\nThen use the `GET /files/:id` or `GET /folder/:id`\nendpoint with the `fields` query parameter to get\nthe metadata by ID.\n\nTo request a metadata instance for a particular `scope` and `templateKey`\nuse the following format for the `fields` parameter:\n`metadata.<scope>.<templateKey>`\n\nFor example, `?fields=metadata.enterprise_27335.marketingCollateral`.',
          jsonSchemaExamples: [
            {
              enterprise_27335: {
                marketingCollateral: {
                  $canEdit: true,
                  $id: '01234500-12f1-1234-aa12-b1d234cb567e',
                  $parent: 'folder_59449484661',
                  $scope: 'enterprise_27335',
                  $template: 'marketingCollateral',
                  $type: 'properties-6bcba49f-ca6d-4d2a-a758-57fe6edf44d0',
                  $typeVersion: 2,
                  $version: 1,
                },
              },
            },
          ],
        })
        .check(
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Unknown.annotate({
                description:
                  'An object containing the metadata instances that have been\nattached to this folder.\n\nEach metadata instance is uniquely identified by its `scope` and\n`templateKey`. There can only be one instance of any metadata\ntemplate attached to each folder. Each metadata instance is nested\nwithin an object with the `templateKey` as the key, which again\nitself is nested in an object with the `scope` as the key.',
              }),
            )(input),
          ),
        ),
    ),
    is_collaboration_restricted_to_enterprise: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Specifies if new invites to this folder are restricted to users\nwithin the enterprise. This does not affect existing\ncollaborations.',
        jsonSchemaExamples: [true],
      }).check(Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input))),
    ),
    allowed_shared_link_access_levels: Schema.optionalKey(
      Schema.Array(
        Schema.Literals(['open', 'company', 'collaborators']).annotate({
          description: 'The access level for a shared link.',
          jsonSchemaExamples: ['open'],
        }),
      ).annotate({
        description:
          'The shared link access levels the authenticated user is allowed to\nuse when creating or updating a shared link for this folder.\n\nThe list depends on item policy and user authorization. For some\nfolders, like the root folder, this is always empty as sharing is\nnot allowed at that level.',
        jsonSchemaExamples: [['open']],
      }),
    ),
    allowed_invitee_roles: Schema.optionalKey(
      Schema.Array(
        Schema.Literals([
          'editor',
          'viewer',
          'previewer',
          'uploader',
          'previewer uploader',
          'viewer uploader',
          'co-owner',
        ]),
      ).annotate({
        description:
          'A list of the types of roles that user can be invited at\nwhen sharing this folder.',
        jsonSchemaExamples: [['editor']],
      }),
    ),
    watermark_info: Schema.optionalKey(
      Schema.Struct({
        is_watermarked: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Specifies if this item has a watermark applied.',
            jsonSchemaExamples: [true],
          }),
        ),
        is_watermark_inherited: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Specifies if the watermark is inherited from any parent folder in the hierarchy.',
            jsonSchemaExamples: [false],
          }),
        ),
        is_watermarked_by_access_policy: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Specifies if the watermark is enforced by an access policy.',
            jsonSchemaExamples: [false],
          }),
        ),
      })
        .annotate({ description: 'Details about the watermark applied to this item.' })
        .check(
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Unknown.annotate({
                description: 'Details about the watermark applied to this folder.',
              }),
            )(input),
          ),
          Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input)),
        ),
    ),
    is_accessible_via_shared_link: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Specifies if the folder can be accessed\nwith the direct shared link or a shared link\nto a parent folder.',
        jsonSchemaExamples: [true],
      }),
    ),
    can_non_owners_view_collaborators: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Specifies if collaborators who are not owners\nof this folder are restricted from viewing other\ncollaborations on this folder.\n\nIt also restricts non-owners from inviting new\ncollaborators.',
        jsonSchemaExamples: [true],
      }),
    ),
    classification: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the classification.',
              jsonSchemaExamples: ['Top Secret'],
            }),
          ),
          definition: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An explanation of the meaning of this classification.',
              jsonSchemaExamples: ['Content that should not be shared outside the company.'],
            }),
          ),
          color: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The color that is used to display the\nclassification label in a user-interface. Colors are defined by the admin\nor co-admin who created the classification in the Box web app.',
              jsonSchemaExamples: ['#FF0000'],
            }),
          ),
        })
          .annotate({ description: 'The classification applied to an item.' })
          .check(
            Schema.makeFilter((input) =>
              Schema.is(
                Schema.Unknown.annotate({
                  description: 'Details about the classification applied to this folder.',
                }),
              )(input),
            ),
          ),
      ),
    ),
    is_associated_with_app_item: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'This field will return true if the folder or any ancestor of the\nfolder is associated with at least one app item. Note that this will\nreturn true even if the context user does not have access to the\napp item(s) associated with the folder.',
        jsonSchemaExamples: [true],
      }),
    ),
    collections: Schema.optionalKey(
      Schema.Array(CollectionSchema).annotate({
        description:
          'The collections that this folder belongs to.\n\nFor more information, see the\n[collections guide](https://developer.box.com/guides/collections).',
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
})()
  .annotate({
    description:
      'A full representation of a folder, as can be returned from any\nfolder API endpoints by default.',
  })
  .annotate({ identifier: 'Folder--Full' })

export type FolderFull = Schema.Schema.Type<typeof FolderFullSchema>

export const FolderLockSchema = Schema.Struct({
  folder: Schema.optionalKey(
    (() => {
      const M0 = FolderMiniSchema
      const M1 = Schema.Unknown.annotate({ description: 'The folder that the lock applies to.' })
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
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this folder lock.',
      jsonSchemaExamples: ['12345678'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The object type, always `folder_lock`.',
      jsonSchemaExamples: ['folder_lock'],
    }),
  ),
  created_by: Schema.optionalKey(
    (() => {
      const M0 = UserBaseSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The user or group that created the lock.',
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
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the folder lock object was created.',
      jsonSchemaExamples: ['2020-09-14T23:12:53Z'],
    }),
  ),
  locked_operations: Schema.optionalKey(
    Schema.Struct({
      move: Schema.Boolean.annotate({
        description: 'Whether moving the folder is restricted.',
        jsonSchemaExamples: [true],
      }),
      delete: Schema.Boolean.annotate({
        description: 'Whether deleting the folder is restricted.',
        jsonSchemaExamples: [true],
      }),
    }).annotate({
      description:
        'The operations that have been locked. Currently the `move`\nand `delete` operations cannot be locked separately, and both need to be\nset to `true`.',
    }),
  ),
  lock_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The lock type, always `freeze`.',
      jsonSchemaExamples: ['freeze'],
    }),
  ),
})
  .annotate({
    description:
      'Folder locks define access restrictions placed by folder owners\nto prevent specific folders from being moved or deleted.',
  })
  .annotate({ identifier: 'FolderLock' })

export type FolderLock = Schema.Schema.Type<typeof FolderLockSchema>

export const FolderLocksSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(FolderLockSchema).annotate({ description: 'A list of folder locks.' }),
  ),
  limit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      jsonSchemaExamples: ['1000'],
    }),
  ),
  next_marker: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The marker for the start of the next page of results.',
      jsonSchemaExamples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
    }),
  ),
})
  .annotate({ description: 'A list of folder locks.' })
  .annotate({ identifier: 'FolderLocks' })

export type FolderLocks = Schema.Schema.Type<typeof FolderLocksSchema>

export const FolderReferenceSchema = Schema.Struct({
  type: Schema.Literal('folder').annotate({
    description: 'The value will always be `folder`.',
    jsonSchemaExamples: ['folder'],
  }),
  id: Schema.String.annotate({
    description: 'ID of the folder.',
    jsonSchemaExamples: ['42037322'],
  }),
})
  .annotate({ description: 'Folder reference.' })
  .annotate({ identifier: 'FolderReference' })

export type FolderReference = Schema.Schema.Type<typeof FolderReferenceSchema>

export const GroupSchema = (() => {
  const M0 = GroupMiniSchema
  const M1 = Schema.Struct({
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When the group object was created.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    modified_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When the group object was last modified.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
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
})()
  .annotate({
    description:
      'A standard representation of a group, as returned from any\ngroup API endpoints by default.',
  })
  .annotate({ identifier: 'Group' })

export type Group = Schema.Schema.Type<typeof GroupSchema>

export const GroupFullSchema = (() => {
  const M0 = GroupSchema
  const M1 = Schema.Struct({
    provenance: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({
        description:
          'Keeps track of which external source this group is\ncoming from (e.g. "Active Directory", "Google Groups",\n"Facebook Groups").  Setting this will\nalso prevent Box users from editing the group name\nand its members directly via the Box web application.\nThis is desirable for one-way syncing of groups.',
        jsonSchemaExamples: ['Active Directory'],
      }),
    ),
    external_sync_identifier: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'An arbitrary identifier that can be used by\nexternal group sync tools to link this Box Group to\nan external group. Example values of this field\ncould be an Active Directory Object ID or a Google\nGroup ID.  We recommend you use of this field in\norder to avoid issues when group names are updated in\neither Box or external systems.',
        jsonSchemaExamples: ['AD:123456'],
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({
        description: 'Human readable description of the group.',
        jsonSchemaExamples: ['Support Group - as imported from Active Directory'],
      }),
    ),
    invitability_level: Schema.optionalKey(
      Schema.Literals(['admins_only', 'admins_and_members', 'all_managed_users']).annotate({
        description:
          "Specifies who can invite the group to collaborate\non items.\n\nWhen set to `admins_only` the enterprise admin, co-admins,\nand the group's admin can invite the group.\n\nWhen set to `admins_and_members` all the admins listed\nabove and group members can invite the group.\n\nWhen set to `all_managed_users` all managed users in the\nenterprise can invite the group.",
        jsonSchemaExamples: ['admins_only'],
      }),
    ),
    member_viewability_level: Schema.optionalKey(
      Schema.Literals(['admins_only', 'admins_and_members', 'all_managed_users']).annotate({
        description:
          "Specifies who can view the members of the group\n(Get Memberships for Group).\n\n* `admins_only` - the enterprise admin, co-admins, group's\n  group admin.\n* `admins_and_members` - all admins and group members.\n* `all_managed_users` - all managed users in the\n  enterprise.",
        jsonSchemaExamples: ['admins_only'],
      }),
    ),
    permissions: Schema.optionalKey(
      Schema.Struct({
        can_invite_as_collaborator: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Specifies if the user can invite the group to collaborate on any items.',
            jsonSchemaExamples: [true],
          }),
        ),
      })
        .annotate({ description: 'The permissions that the authenticated user has for a group.' })
        .check(
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Unknown.annotate({
                description: 'Describes the permissions that the current user has\nfor this group.',
              }),
            )(input),
          ),
        ),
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
})()
  .annotate({
    description:
      'Groups contain a set of users, and can be used in place of\nusers in some operations, such as collaborations.',
  })
  .annotate({ identifier: 'Group--Full' })

export type GroupFull = Schema.Schema.Type<typeof GroupFullSchema>

export const GroupMembershipSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this group membership.',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('group_membership').annotate({
      description: 'The value will always be `group_membership`.',
      jsonSchemaExamples: ['group_membership'],
    }),
  ),
  user: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The user that the membership applies to.',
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
  group: Schema.optionalKey(
    (() => {
      const M0 = GroupMiniSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The group that the membership applies to.',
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
  role: Schema.optionalKey(
    Schema.Literals(['member', 'admin']).annotate({
      description: 'The role of the user in the group.',
      jsonSchemaExamples: ['member'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time this membership was created.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  modified_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time this membership was last modified.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
})
  .annotate({ description: 'Membership is used to signify that a user is part of a\ngroup.' })
  .annotate({ identifier: 'GroupMembership' })

export type GroupMembership = Schema.Schema.Type<typeof GroupMembershipSchema>

export const GroupMembershipsSchema = Schema.Struct({
  ...Schema.Struct({
    total_count: Schema.optionalKey(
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
            'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          jsonSchemaExamples: [5000],
        }),
    ),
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
    offset: Schema.optionalKey(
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
            'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          jsonSchemaExamples: [2000],
        }),
    ),
    order: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          by: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The field to order by.',
              jsonSchemaExamples: ['type'],
            }),
          ),
          direction: Schema.optionalKey(
            Schema.Literals(['ASC', 'DESC']).annotate({
              description: 'The direction to order by, either ascending or descending.',
              jsonSchemaExamples: ['ASC'],
            }),
          ),
        }).annotate({ description: 'The order in which a pagination is ordered.' }),
      ).annotate({
        description:
          'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      }),
    ),
  }).annotate({ description: 'The part of an API response that describes pagination.' }).fields,
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(GroupMembershipSchema).annotate({ description: 'A list of group memberships.' }),
    ),
  }).fields,
})
  .annotate({ description: 'A list of group memberships.' })
  .annotate({ identifier: 'GroupMemberships' })

export type GroupMemberships = Schema.Schema.Type<typeof GroupMembershipsSchema>

export const GroupsSchema = Schema.Struct({
  ...Schema.Struct({
    total_count: Schema.optionalKey(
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
            'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          jsonSchemaExamples: [5000],
        }),
    ),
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
    offset: Schema.optionalKey(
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
            'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          jsonSchemaExamples: [2000],
        }),
    ),
    order: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          by: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The field to order by.',
              jsonSchemaExamples: ['type'],
            }),
          ),
          direction: Schema.optionalKey(
            Schema.Literals(['ASC', 'DESC']).annotate({
              description: 'The direction to order by, either ascending or descending.',
              jsonSchemaExamples: ['ASC'],
            }),
          ),
        }).annotate({ description: 'The order in which a pagination is ordered.' }),
      ).annotate({
        description:
          'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      }),
    ),
  }).annotate({ description: 'The part of an API response that describes pagination.' }).fields,
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(GroupFullSchema).annotate({ description: 'A list of groups.' }),
    ),
  }).fields,
})
  .annotate({ description: 'A list of groups.' })
  .annotate({ identifier: 'Groups' })

export type Groups = Schema.Schema.Type<typeof GroupsSchema>

export const IntegrationMappingBaseSchema = Schema.Struct({
  id: Schema.String.annotate({
    description:
      'A unique identifier of a folder mapping\n(part of a composite key together\nwith `integration_type`).',
    jsonSchemaExamples: ['12345'],
  }),
  type: Schema.Literal('integration_mapping').annotate({
    description: 'Mapping type.',
    jsonSchemaExamples: ['integration_mapping'],
  }),
})
  .annotate({ description: 'A base representation of an\nintegration mapping object.' })
  .annotate({ identifier: 'IntegrationMappingBase' })

export type IntegrationMappingBase = Schema.Schema.Type<typeof IntegrationMappingBaseSchema>

export const IntegrationMappingSlackOptionsSchema = Schema.Struct({
  is_access_management_disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether or not channel member\naccess to the underlying box item\nshould be automatically managed.\nDepending on type of channel, access is managed\nthrough creating collaborations or shared links.',
      jsonSchemaExamples: [true],
    }),
  ),
})
  .annotate({ description: 'The schema for an integration mapping options object for Slack type.' })
  .annotate({ identifier: 'IntegrationMappingSlackOptions' })

export type IntegrationMappingSlackOptions = Schema.Schema.Type<
  typeof IntegrationMappingSlackOptionsSchema
>

export const UserIntegrationMappingsSchema = (() => {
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
})()
  .annotate({
    description:
      'A user representation for integration mappings\nAPI purposes. Fields name and login are not required.',
  })
  .annotate({ identifier: 'UserIntegrationMappings' })

export type UserIntegrationMappings = Schema.Schema.Type<typeof UserIntegrationMappingsSchema>

export const IntegrationMappingPartnerItemSlackSchema = Schema.Struct({
  type: Schema.Literal('channel').annotate({
    description: 'Type of the mapped item referenced in `id`.',
    jsonSchemaExamples: ['channel'],
  }),
  id: Schema.String.annotate({
    description: 'ID of the mapped item (of type referenced in `type`).',
    jsonSchemaExamples: ['C12378991223'],
  }),
  slack_workspace_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'ID of the Slack workspace with which the item is associated. Use this parameter if Box for Slack is installed at a workspace level. Do not use `slack_org_id` at the same time.',
      jsonSchemaExamples: ['T12352314'],
    }),
  ),
  slack_org_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'ID of the Slack org with which the item is associated. Use this parameter if Box for Slack is installed at the org level. Do not use `slack_workspace_id` at the same time.',
      jsonSchemaExamples: ['E1234567'],
    }),
  ),
})
  .annotate({
    description:
      'The schema for an integration mapping mapped item object for type Slack.\n\nDepending if Box for Slack is installed at the org or workspace level,\nprovide **either** `slack_org_id` **or** `slack_workspace_id`.\nDo not use both parameters at the same time.',
  })
  .annotate({ identifier: 'IntegrationMappingPartnerItemSlack' })

export type IntegrationMappingPartnerItemSlack = Schema.Schema.Type<
  typeof IntegrationMappingPartnerItemSlackSchema
>

export const IntegrationMappingSchema = (() => {
  const M0 = IntegrationMappingBaseSchema
  const M1 = Schema.Struct({
    integration_type: Schema.optionalKey(
      Schema.Literal('slack').annotate({
        description:
          'Identifies the Box partner app,\nwith which the mapping is associated.\nCurrently only supports Slack.\n(part of the composite key together with `id`).',
        jsonSchemaExamples: ['slack'],
      }),
    ),
    is_manually_created: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Identifies whether the mapping has\nbeen manually set\n(as opposed to being automatically created).',
        jsonSchemaExamples: [true],
      }),
    ),
    options: Schema.optionalKey(IntegrationMappingSlackOptionsSchema),
    created_by: Schema.optionalKey(
      UserIntegrationMappingsSchema.annotate({
        description: 'An object representing the user who\ncreated the integration mapping.',
      }),
    ),
    modified_by: Schema.optionalKey(
      UserIntegrationMappingsSchema.annotate({
        description: 'The user who\nlast modified the integration mapping.',
      }),
    ),
    partner_item: Schema.optionalKey(
      IntegrationMappingPartnerItemSlackSchema.annotate({
        description: 'Mapped item object for Slack.',
        jsonSchemaExamples: [{ id: 'C12378991223', type: 'channel', slack_org_id: 'E1234567' }],
      }),
    ),
    box_item: Schema.optionalKey(
      FolderMiniSchema.annotate({
        description:
          'The Box folder, to which the object from the\npartner app domain (referenced in `partner_item_id`) is mapped.',
      }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When the integration mapping object was created.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    modified_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When the integration mapping object was last modified.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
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
})()
  .annotate({ description: 'A Slack specific representation of an integration\nmapping object.' })
  .annotate({ identifier: 'IntegrationMapping' })

export type IntegrationMapping = Schema.Schema.Type<typeof IntegrationMappingSchema>

export const IntegrationMappingBoxItemSlackSchema = Schema.Struct({
  type: Schema.Literal('folder').annotate({
    description: 'Type of the mapped item referenced in `id`.',
    jsonSchemaExamples: ['folder'],
  }),
  id: Schema.String.annotate({
    description: 'ID of the mapped item (of type referenced in `type`).',
    jsonSchemaExamples: ['1234567891'],
  }),
})
  .annotate({
    description: 'The schema for an integration mapping Box item object for type Slack.',
  })
  .annotate({ identifier: 'IntegrationMappingBoxItemSlack' })

export type IntegrationMappingBoxItemSlack = Schema.Schema.Type<
  typeof IntegrationMappingBoxItemSlackSchema
>

export const IntegrationMappingPartnerItemTeamsSchema = Schema.Struct({
  type: Schema.Literals(['channel', 'team']).annotate({
    description: 'Type of the mapped item referenced in `id`.',
    jsonSchemaExamples: ['channel'],
  }),
  id: Schema.String.annotate({
    description: 'ID of the mapped item (of type referenced in `type`).',
    jsonSchemaExamples: ['19%ABCD-Avgfggkggyftdtfgghjhkhkhh%40thread:tacv2'],
  }),
  tenant_id: Schema.String.annotate({
    description: 'ID of the tenant that is registered with Microsoft Teams.',
    jsonSchemaExamples: ['abcd-defg-1235-7890'],
  }),
})
  .annotate({
    description: 'The schema for an integration mapping mapped item object for type Teams.',
  })
  .annotate({ identifier: 'IntegrationMappingPartnerItemTeams' })

export type IntegrationMappingPartnerItemTeams = Schema.Schema.Type<
  typeof IntegrationMappingPartnerItemTeamsSchema
>

export const IntegrationMappingPartnerItemTeamsCreateRequestSchema = Schema.Struct({
  type: Schema.Literals(['channel', 'team']).annotate({
    description: 'Type of the mapped item referenced in `id`.',
    jsonSchemaExamples: ['channel'],
  }),
  id: Schema.String.annotate({
    description: 'ID of the mapped item (of type referenced in `type`).',
    jsonSchemaExamples: ['19%ABCD-Avgfggkggyftdtfgghjhkhkhh%40thread:tacv2'],
  }),
  tenant_id: Schema.String.annotate({
    description: 'ID of the tenant that is registered with Microsoft Teams.',
    jsonSchemaExamples: ['abcd-defg-1235-7890'],
  }),
  team_id: Schema.String.annotate({
    description: 'ID of the team that is registered with Microsoft Teams.',
    jsonSchemaExamples: ['hjgjgjg-bhhj-564a-b643-hghgj685u'],
  }),
})
  .annotate({
    description: 'The schema for an integration mapping mapped item object for type Teams.',
  })
  .annotate({ identifier: 'IntegrationMappingPartnerItemTeamsCreateRequest' })

export type IntegrationMappingPartnerItemTeamsCreateRequest = Schema.Schema.Type<
  typeof IntegrationMappingPartnerItemTeamsCreateRequestSchema
>

export const IntegrationMappingsSchema = Schema.Struct({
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
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(IntegrationMappingSchema).annotate({
        description: 'A list of integration mappings.',
      }),
    ),
  }).fields,
})
  .annotate({ description: 'A list of integration mapping\nobjects.' })
  .annotate({ identifier: 'IntegrationMappings' })

export type IntegrationMappings = Schema.Schema.Type<typeof IntegrationMappingsSchema>

export const IntegrationMappingSlackCreateRequestSchema = Schema.Struct({
  partner_item: IntegrationMappingPartnerItemSlackSchema,
  box_item: IntegrationMappingBoxItemSlackSchema,
  options: Schema.optionalKey(IntegrationMappingSlackOptionsSchema),
})
  .annotate({ description: 'A request to create a Slack Integration Mapping object.' })
  .annotate({ identifier: 'IntegrationMappingSlackCreateRequest' })

export type IntegrationMappingSlackCreateRequest = Schema.Schema.Type<
  typeof IntegrationMappingSlackCreateRequestSchema
>

export const IntegrationMappingTeamsSchema = (() => {
  const M0 = IntegrationMappingBaseSchema
  const M1 = Schema.Struct({
    integration_type: Schema.optionalKey(
      Schema.Literal('teams').annotate({
        description:
          'Identifies the Box partner app,\nwith which the mapping is associated.\nSupports Slack and Teams.\n(part of the composite key together with `id`).',
        jsonSchemaExamples: ['teams'],
      }),
    ),
    is_overridden_by_manual_mapping: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Identifies whether the mapping has\nbeen manually set by the team owner from UI for channels\n(as opposed to being automatically created).',
        jsonSchemaExamples: [true],
      }),
    ),
    partner_item: Schema.optionalKey(
      IntegrationMappingPartnerItemTeamsSchema.annotate({
        description: 'Mapped item object for Teams.',
        jsonSchemaExamples: [
          {
            id: '19%3ABCD-Avgfggkggyftdtfgghjhkhkhh%40thread:tacv2',
            type: 'channel',
            tenant_id: 'E1234567',
            team_id: 'hjgjgjg-bhhj-564a-b643-hghgj685u',
          },
        ],
      }),
    ),
    box_item: Schema.optionalKey(
      (() => {
        const M0 = FolderReferenceSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'The Box folder, to which the object from the\npartner app domain (referenced in `partner_item_id`) is mapped.',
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
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When the integration mapping object was created.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    modified_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When the integration mapping object was last modified.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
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
})()
  .annotate({
    description: 'A Microsoft Teams specific representation of an integration\nmapping object.',
  })
  .annotate({ identifier: 'IntegrationMappingTeams' })

export type IntegrationMappingTeams = Schema.Schema.Type<typeof IntegrationMappingTeamsSchema>

export const IntegrationMappingsTeamsSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(IntegrationMappingTeamsSchema).annotate({
      description: 'A list of integration mappings.',
    }),
  ),
})
  .annotate({ description: 'A list of integration mapping\nobjects.' })
  .annotate({ identifier: 'IntegrationMappingsTeams' })

export type IntegrationMappingsTeams = Schema.Schema.Type<typeof IntegrationMappingsTeamsSchema>

export const IntegrationMappingTeamsCreateRequestSchema = Schema.Struct({
  partner_item: IntegrationMappingPartnerItemTeamsCreateRequestSchema,
  box_item: (() => {
    const M0 = FolderReferenceSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The Box folder, to which the object from the\npartner app domain (referenced in `partner_item_id`) is mapped.',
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
})
  .annotate({ description: 'A request to create a Teams Integration Mapping object.' })
  .annotate({ identifier: 'IntegrationMappingTeamsCreateRequest' })

export type IntegrationMappingTeamsCreateRequest = Schema.Schema.Type<
  typeof IntegrationMappingTeamsCreateRequestSchema
>

export const InviteSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for this invite.',
    jsonSchemaExamples: ['11446498'],
  }),
  type: Schema.Literal('invite').annotate({
    description: 'The value will always be `invite`.',
    jsonSchemaExamples: ['invite'],
  }),
  invited_to: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The unique identifier for this enterprise.',
          jsonSchemaExamples: ['11446498'],
        }),
      ),
      type: Schema.optionalKey(
        Schema.Literal('enterprise').annotate({
          description: 'The value will always be `enterprise`.',
          jsonSchemaExamples: ['enterprise'],
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The name of the enterprise.',
          jsonSchemaExamples: ['Acme Inc.'],
        }),
      ),
    }).annotate({ description: 'A representation of a Box enterprise.' }),
  ),
  actionable_by: Schema.optionalKey(UserMiniSchema),
  invited_by: Schema.optionalKey(UserMiniSchema),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the invite.',
      jsonSchemaExamples: ['pending'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the invite was created.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  modified_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the invite was modified.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  auto_roll_in_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The date and time when the user is added to the enterprise\nautomatically, or `null` if the user has to accept the invite.',
      jsonSchemaExamples: ['2012-12-26T00:00:00-08:00'],
    }),
  ),
  is_auto_roll_in: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the user is added to the enterprise automatically, without\nhaving to accept the invite. When `true`, `auto_roll_in_at` contains\nthe date and time of the roll-in.',
      jsonSchemaExamples: [true],
    }),
  ),
})
  .annotate({ description: 'An invite for a user to an enterprise.' })
  .annotate({ identifier: 'Invite' })

export type Invite = Schema.Schema.Type<typeof InviteSchema>

export const ItemsOffsetPaginatedSchema = Schema.Struct({
  ...Schema.Struct({
    total_count: Schema.optionalKey(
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
            'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          jsonSchemaExamples: [5000],
        }),
    ),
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
    offset: Schema.optionalKey(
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
            'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          jsonSchemaExamples: [2000],
        }),
    ),
    order: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          by: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The field to order by.',
              jsonSchemaExamples: ['type'],
            }),
          ),
          direction: Schema.optionalKey(
            Schema.Literals(['ASC', 'DESC']).annotate({
              description: 'The direction to order by, either ascending or descending.',
              jsonSchemaExamples: ['ASC'],
            }),
          ),
        }).annotate({ description: 'The order in which a pagination is ordered.' }),
      ).annotate({
        description:
          'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      }),
    ),
  }).annotate({ description: 'The part of an API response that describes pagination.' }).fields,
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(ItemSchema).annotate({ description: 'The items in this collection.' }),
    ),
  }).fields,
})
  .annotate({
    description: 'A list of files, folders, and web links in\ntheir mini representation.',
  })
  .annotate({ identifier: 'ItemsOffsetPaginated' })

export type ItemsOffsetPaginated = Schema.Schema.Type<typeof ItemsOffsetPaginatedSchema>

export const KeywordSkillCardSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The optional date and time this card was created at.',
      jsonSchemaExamples: ['2018-04-13T13:53:23-07:00'],
    }),
  ),
  type: Schema.Literal('skill_card').annotate({
    description: 'The value will always be `skill_card`.',
    jsonSchemaExamples: ['skill_card'],
  }),
  skill_card_type: Schema.Literal('keyword').annotate({
    description: 'The value will always be `keyword`.',
    jsonSchemaExamples: ['keyword'],
  }),
  skill_card_title: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.String.annotate({
          description: 'An optional identifier for the title.',
          jsonSchemaExamples: ['labels'],
        }),
      ),
      message: Schema.String.annotate({
        description: 'The actual title to show in the UI.',
        jsonSchemaExamples: ['Labels'],
      }),
    }).annotate({ description: 'The title of the card.' }),
  ),
  skill: Schema.Struct({
    type: Schema.Literal('service').annotate({
      description: 'The value will always be `service`.',
      jsonSchemaExamples: ['service'],
    }),
    id: Schema.String.annotate({
      description: 'A custom identifier that represent the service that\napplied this metadata.',
      jsonSchemaExamples: ['image-recognition-service'],
    }),
  }).annotate({ description: 'The service that applied this metadata.' }),
  invocation: Schema.Struct({
    type: Schema.Literal('skill_invocation').annotate({
      description: 'The value will always be `skill_invocation`.',
      jsonSchemaExamples: ['skill_invocation'],
    }),
    id: Schema.String.annotate({
      description:
        'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
      jsonSchemaExamples: ['image-recognition-service-123'],
    }),
  }).annotate({
    description:
      'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
  }),
  entries: Schema.Array(
    Schema.Struct({
      text: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The text of the keyword.',
          jsonSchemaExamples: ['keyword1'],
        }),
      ),
    }).annotate({ description: 'An entry in the `entries` attribute of a metadata card.' }),
  ).annotate({ description: 'A list of entries in the metadata card.' }),
})
  .annotate({ description: 'A skill card that contains a set of keywords.' })
  .annotate({ identifier: 'KeywordSkillCard' })

export type KeywordSkillCard = Schema.Schema.Type<typeof KeywordSkillCardSchema>

export const LegalHoldPolicySchema = (() => {
  const M0 = LegalHoldPolicyMiniSchema
  const M1 = Schema.Struct({
    policy_name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 254, {
          expected: 'a string of at most 254 characters',
        }),
      ).annotate({
        description: 'Name of the legal hold policy.',
        jsonSchemaExamples: ['Policy 4'],
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 500, {
          expected: 'a string of at most 500 characters',
        }),
      ).annotate({
        description:
          'Description of the legal hold policy. Optional\nproperty with a 500 character limit.',
        jsonSchemaExamples: ['Postman created policy'],
      }),
    ),
    status: Schema.optionalKey(
      Schema.Literals(['active', 'applying', 'releasing', 'released']).annotate({
        description:
          "Possible values:\n* 'active' - the policy is not in a transition state.\n* 'applying' - that the policy is in the process of\n  being applied.\n* 'releasing' - that the process is in the process\n  of being released.\n* 'released' - the policy is no longer active.",
        jsonSchemaExamples: ['active'],
      }),
    ),
    assignment_counts: Schema.optionalKey(
      Schema.Struct({
        user: Schema.optionalKey(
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
                'The number of users this policy is applied to with the `access` type assignment.',
              jsonSchemaExamples: [1],
            }),
        ),
        folder: Schema.optionalKey(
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
              description: 'The number of folders this policy is applied to.',
              jsonSchemaExamples: [2],
            }),
        ),
        file: Schema.optionalKey(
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
              description: 'The number of files this policy is applied to.',
              jsonSchemaExamples: [3],
            }),
        ),
        file_version: Schema.optionalKey(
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
              description: 'The number of file versions this policy is applied to.',
              jsonSchemaExamples: [4],
            }),
        ),
        ownership: Schema.optionalKey(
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
                'The number of users this policy is applied to with the `ownership` type assignment.',
              jsonSchemaExamples: [5],
            }),
        ),
        interactions: Schema.optionalKey(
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
                'The number of users this policy is applied to with the `interactions` type assignment.',
              jsonSchemaExamples: [6],
            }),
        ),
        metadata_template: Schema.optionalKey(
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
              description: 'The number of metadata templates this policy is applied to.',
              jsonSchemaExamples: [1],
            }),
        ),
      }).annotate({
        description: 'Counts of assignments within a legal hold policy by item type.',
      }),
    ),
    created_by: Schema.optionalKey(
      (() => {
        const M0 = UserMiniSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The user who created the legal hold policy object.',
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
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When the legal hold policy object was created.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    modified_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'When the legal hold policy object was modified.\nDoes not update when assignments are added or removed.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    deleted_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          "When the policy release request was sent. (Because\nit can take time for a policy to fully delete, this\nisn't quite the same time that the policy is fully deleted).\n\nIf `null`, the policy was not deleted.",
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    filter_started_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'User-specified, optional date filter applies to\nCustodian assignments only.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    filter_ended_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'User-specified, optional date filter applies to\nCustodian assignments only.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    release_notes: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 500, {
          expected: 'a string of at most 500 characters',
        }),
      ).annotate({
        description: 'Optional notes about why the policy was created.',
        jsonSchemaExamples: ['Example'],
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
})()
  .annotate({
    description:
      'Legal Hold Policy information describes the basic\ncharacteristics of the Policy, such as name, description,\nand filter dates.',
  })
  .annotate({ identifier: 'LegalHoldPolicy' })

export type LegalHoldPolicy = Schema.Schema.Type<typeof LegalHoldPolicySchema>

export const LegalHoldPoliciesSchema = Schema.Struct({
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
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(LegalHoldPolicySchema).annotate({
        description: 'A list of legal hold policies.',
      }),
    ),
  }).fields,
})
  .annotate({ description: 'A list of legal hold policies.' })
  .annotate({ identifier: 'LegalHoldPolicies' })

export type LegalHoldPolicies = Schema.Schema.Type<typeof LegalHoldPoliciesSchema>

export const LegalHoldPolicyAssignmentsSchema = Schema.Struct({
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
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(LegalHoldPolicyAssignmentSchema).annotate({
        description: 'A list of legal hold\npolicy assignments.',
      }),
    ),
  }).fields,
})
  .annotate({ description: 'A list of legal hold policies assignments.' })
  .annotate({ identifier: 'LegalHoldPolicyAssignments' })

export type LegalHoldPolicyAssignments = Schema.Schema.Type<typeof LegalHoldPolicyAssignmentsSchema>

export const MetadataCascadePolicySchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The ID of the metadata cascade policy object.',
    jsonSchemaExamples: ['6fd4ff89-8fc1-42cf-8b29-1890dedd26d7'],
  }),
  type: Schema.Literal('metadata_cascade_policy').annotate({
    description: 'The value will always be `metadata_cascade_policy`.',
    jsonSchemaExamples: ['metadata_cascade_policy'],
  }),
  owner_enterprise: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(
        Schema.Literal('enterprise').annotate({
          description: 'The value will always be `enterprise`.',
          jsonSchemaExamples: ['enterprise'],
        }),
      ),
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The ID of the enterprise that owns the policy.',
          jsonSchemaExamples: ['690678'],
        }),
      ),
    }).annotate({ description: 'The enterprise that owns this policy.' }),
  ),
  parent: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(
        Schema.Literal('folder').annotate({
          description: 'The value will always be `folder`.',
          jsonSchemaExamples: ['folder'],
        }),
      ),
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The ID of the folder the policy is applied to.',
          jsonSchemaExamples: ['1234567'],
        }),
      ),
    }).annotate({ description: 'Represent the folder the policy is applied to.' }),
  ),
  scope: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The scope of the metadata cascade policy can either be `global` or\n`enterprise_*`. The `global` scope is used for policies that are\navailable to any Box enterprise. The `enterprise_*` scope represents\npolicies that have been created within a specific enterprise, where `*`\nwill be the ID of that enterprise.',
      jsonSchemaExamples: ['enterprise_123456'],
    }),
  ),
  templateKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The key of the template that is cascaded down to the folder's\nchildren.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: https://developer.box.com/reference/get-metadata-templates-enterprise\n[file]: https://developer.box.com/reference/get-files-id-metadata\n[folder]: https://developer.box.com/reference/get-folders-id-metadata",
      jsonSchemaExamples: ['productInfo'],
    }),
  ),
})
  .annotate({
    description:
      'A metadata cascade policy automatically applies a metadata template instance\nto all the files and folders within the targeted folder.',
  })
  .annotate({ identifier: 'MetadataCascadePolicy' })

export type MetadataCascadePolicy = Schema.Schema.Type<typeof MetadataCascadePolicySchema>

export const MetadataCascadePoliciesSchema = Schema.Struct({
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
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(MetadataCascadePolicySchema).annotate({
        description: 'A list of metadata cascade policies.',
      }),
    ),
  }).fields,
})
  .annotate({ description: 'A list of metadata cascade policies.' })
  .annotate({ identifier: 'MetadataCascadePolicies' })

export type MetadataCascadePolicies = Schema.Schema.Type<typeof MetadataCascadePoliciesSchema>

export const MetadataErrorSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A Box-specific error code.',
      jsonSchemaExamples: ['bad_request'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A short message describing the error.',
      jsonSchemaExamples: [
        'Encountered invalid value for template field key=someKey field type=properties',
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
})
  .annotate({ description: 'A generic metadata operation error.' })
  .annotate({ identifier: 'MetadataError' })

export type MetadataError = Schema.Schema.Type<typeof MetadataErrorSchema>

export const MetadataFieldFilterDateRangeSchema = Schema.Struct({
  lt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Specifies the (inclusive) upper bound for the metadata field\nvalue. The value of a field must be lower than (`lt`) or\nequal to this value for the search query to match this\ntemplate.',
      jsonSchemaExamples: ['2017-08-01T00:00:00Z'],
    }),
  ),
  gt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Specifies the (inclusive) lower bound for the metadata field\nvalue. The value of a field must be greater than (`gt`) or\nequal to this value for the search query to match this\ntemplate.',
      jsonSchemaExamples: ['2016-08-01T00:00:00Z'],
    }),
  ),
})
  .annotate({
    description:
      'Specifies which `date` field on the template to filter the search\nresults by, specifying a range of dates that can match.',
  })
  .annotate({ identifier: 'MetadataFieldFilterDateRange' })

export type MetadataFieldFilterDateRange = Schema.Schema.Type<
  typeof MetadataFieldFilterDateRangeSchema
>

export const MetadataFieldFilterFloatRangeSchema = Schema.Struct({
  lt: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Specifies the (inclusive) upper bound for the metadata field\nvalue. The value of a field must be lower than (`lt`) or\nequal to this value for the search query to match this\ntemplate.',
      jsonSchemaExamples: [200000],
    }),
  ),
  gt: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Specifies the (inclusive) lower bound for the metadata field\nvalue. The value of a field must be greater than (`gt`) or\nequal to this value for the search query to match this\ntemplate.',
      jsonSchemaExamples: [100000],
    }),
  ),
})
  .annotate({
    description:
      'Specifies which `float` field on the template to filter the search\nresults by, specifying a range of values that can match.',
  })
  .annotate({ identifier: 'MetadataFieldFilterFloatRange' })

export type MetadataFieldFilterFloatRange = Schema.Schema.Type<
  typeof MetadataFieldFilterFloatRangeSchema
>

export const MetadataFilterValueSchema = Schema.Union([
  Schema.String,
  Schema.Number,
  Schema.Array(Schema.String).annotate({
    description:
      'Specifies the values to match for a `multiSelect` metadata\nfield. When performing a search, the query will essentially\nperform an `OR` operation to match any template where any of\nthe provided values match this field.',
    jsonSchemaExamples: [['online', 'enterprise']],
  }),
  MetadataFieldFilterFloatRangeSchema,
  MetadataFieldFilterDateRangeSchema,
])
  .annotate({ description: 'A value of metadata filter.' })
  .annotate({ identifier: 'MetadataFilterValue' })

export type MetadataFilterValue = Schema.Schema.Type<typeof MetadataFilterValueSchema>

export const MetadataFilterSchema = Schema.Struct({
  scope: Schema.optionalKey(
    Schema.Literals(['global', 'enterprise', 'enterprise_{enterprise_id}']).annotate({
      description:
        'Specifies the scope of the template to filter search results by.\n\nThis will be `enterprise_{enterprise_id}` for templates defined\nfor use in this enterprise, and `global` for general templates\nthat are available to all enterprises using Box.',
      jsonSchemaExamples: ['enterprise'],
    }),
  ),
  templateKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The key of the template used to filter search results.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: https://developer.box.com/reference/get-metadata-templates-enterprise\n[file]: https://developer.box.com/reference/get-files-id-metadata\n[folder]: https://developer.box.com/reference/get-folders-id-metadata",
      jsonSchemaExamples: ['contract'],
    }),
  ),
  filters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      (() => {
        const M0 = MetadataFilterValueSchema
        const M1 = Schema.Unknown.annotate({ jsonSchemaExamples: ['online'] })
        const M2 = Schema.Unknown
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
                Schema.decodeUnknownEffect(M2)(input),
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
    ).annotate({
      description:
        'Specifies which fields on the template to filter the search\nresults by. When more than one field is specified, the query\nperforms a logical `AND` to ensure that the instance of the\ntemplate matches each of the fields specified.',
      jsonSchemaExamples: [{ category: 'online' }],
    }),
  ),
})
  .annotate({ description: 'A metadata template used to filter the search results.' })
  .annotate({ identifier: 'MetadataFilter' })

export type MetadataFilter = Schema.Schema.Type<typeof MetadataFilterSchema>

export const MetadataInstanceValueSchema = Schema.Union([
  Schema.String,
  Schema.Number.check(Schema.isInt()),
  Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ),
  Schema.Array(Schema.String),
])
  .annotate({
    description:
      'The value to be set or tested.\n\nRequired for `add`, `replace`, and `test` operations. For `add`,\nif the value exists already the previous value will be overwritten\nby the new value. For `replace`, the value must exist before\nreplacing.\n\nFor `test`, the existing value at the `path` location must match\nthe specified value.',
    jsonSchemaExamples: ['reviewed'],
  })
  .annotate({ identifier: 'MetadataInstanceValue' })

export type MetadataInstanceValue = Schema.Schema.Type<typeof MetadataInstanceValueSchema>

export const MetadataQuerySchema = Schema.Struct({
  from: Schema.String.annotate({
    description:
      'Specifies the template used in the query. Must be in the form\n`scope.templateKey`. Not all templates can be used in this field,\nmost notably the built-in, Box-provided classification templates\ncan not be used in a query.',
    jsonSchemaExamples: ['enterprise_123456.someTemplate'],
  }),
  query: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The query to perform. A query is a logical expression that is very similar\nto a SQL `SELECT` statement. Values in the search query can be turned into\nparameters specified in the `query_param` arguments list to prevent having\nto manually insert search values into the query string.\n\nFor example, a value of `:amount` would represent the `amount` value in\n`query_params` object.',
      jsonSchemaExamples: ['value >= :amount'],
    }),
  ),
  query_params: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.check(
        Schema.makeFilter((input) =>
          Schema.is(
            Schema.Unknown.annotate({
              description:
                'The value for the argument being used in the metadata search.\n\nThe type of this parameter must match the type of the corresponding\nmetadata template field.',
            }),
          )(input),
        ),
        Schema.makeFilter((input) =>
          Schema.is(Schema.Unknown.annotate({ jsonSchemaExamples: ['100'] }))(input),
        ),
      ),
    ).annotate({
      description:
        'Set of arguments corresponding to the parameters specified in the\n`query`. The type of each parameter used in the `query_params` must match\nthe type of the corresponding metadata template field.',
      jsonSchemaExamples: [{ amount: '100' }],
    }),
  ),
  ancestor_folder_id: Schema.String.annotate({
    description:
      'The ID of the folder that you are restricting the query to. A\nvalue of zero will return results from all folders you have access\nto. A non-zero value will only return results found in the folder\ncorresponding to the ID or in any of its subfolders.',
    jsonSchemaExamples: ['0'],
  }),
  order_by: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        field_key: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The metadata template field to order by.\n\nThe `field_key` represents the `key` value of a field from the\nmetadata template being searched for.',
            jsonSchemaExamples: ['amount'],
          }),
        ),
        direction: Schema.optionalKey(
          Schema.Literals(['ASC', 'DESC', 'asc', 'desc']).annotate({
            description:
              'The direction to order by, either ascending or descending.\n\nThe `ordering` direction must be the same for each item in the\narray.',
            jsonSchemaExamples: ['asc'],
          }),
        ),
      }).annotate({
        description:
          'An object representing one of the metadata template fields to sort the\nmetadata query results by.',
      }),
    ).annotate({
      description:
        'A list of template fields and directions to sort the metadata query\nresults by.\n\nThe ordering `direction` must be the same for each item in the array.',
    }),
  ),
  limit: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(100),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
    .annotate({
      description:
        'A value between 0 and 100 that indicates the maximum number of results\nto return for a single request. This only specifies a maximum\nboundary and will not guarantee the minimum number of results\nreturned.',
      jsonSchemaExamples: [50],
    }),
  marker: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Marker to use for requesting the next page.',
      jsonSchemaExamples: [
        'AAAAAmVYB1FWec8GH6yWu2nwmanfMh07IyYInaa7DZDYjgO1H4KoLW29vPlLY173OKsci6h6xGh61gG73gnaxoS+o0BbI1/h6le6cikjlupVhASwJ2Cj0tOD9wlnrUMHHw3/ISf+uuACzrOMhN6d5fYrbidPzS6MdhJOejuYlvsg4tcBYzjauP3+VU51p77HFAIuObnJT0ff',
      ],
    }),
  ),
  fields: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'By default, this endpoint returns only the most basic info about the items for\nwhich the query matches. This attribute can be used to specify a list of\nadditional attributes to return for any item, including its metadata.\n\nThis attribute takes a list of item fields, metadata template identifiers,\nor metadata template field identifiers.\n\nFor example:\n\n* `created_by` will add the details of the user who created the item to\nthe response.\n* `metadata.<scope>.<templateKey>` will return the mini-representation\nof the metadata instance identified by the `scope` and `templateKey`.\n* `metadata.<scope>.<templateKey>.<field>` will return all the mini-representation\nof the metadata instance identified by the `scope` and `templateKey` plus\nthe field specified by the `field` name. Multiple fields for the same\n`scope` and `templateKey` can be defined.',
      jsonSchemaExamples: [
        [
          'extension',
          'created_at',
          'item_status',
          'metadata.enterprise_1234.contracts',
          'metadata.enterprise_1234.regions.location',
        ],
      ],
    }),
  ),
})
  .annotate({
    description:
      'Create a search using SQL-like syntax to return items that match specific\nmetadata.',
  })
  .annotate({ identifier: 'MetadataQuery' })

export type MetadataQuery = Schema.Schema.Type<typeof MetadataQuerySchema>

export const MetadataQueryResultItemSchema = Schema.Union([FileFullSchema, FolderFullSchema])
  .annotate({ description: 'The mini representation of a file or folder.' })
  .annotate({ identifier: 'MetadataQueryResultItem' })

export type MetadataQueryResultItem = Schema.Schema.Type<typeof MetadataQueryResultItemSchema>

export const MetadataQueryResultsSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(MetadataQueryResultItemSchema).annotate({
      description:
        'The mini representation of the files and folders that match the search\nterms.\n\nBy default, this endpoint returns only the most basic info about the\nitems. To get additional fields for each item, including any of the\nmetadata, use the `fields` attribute in the query.',
    }),
  ),
  limit: Schema.Union([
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
    .pipe(Schema.withDecodingDefault(Effect.succeed(100n)))
    .annotate({
      description:
        'The limit that was used for this search. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
      jsonSchemaExamples: [100],
    }),
  next_marker: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The marker for the start of the next page of results.',
      jsonSchemaExamples: [
        '0!-M7487OpVfBTNBV-XsQjU50gQFlbFFu5nArMWD7Ck61GH_Qo40M1S2xN5zWZPBzEjaQS1SOjJiQoo5BsXEl1bCVLRZ2pTqo4SKp9tyqzWQK2L51KR_nC1EgF5I_TJSFw7uO2Bx4HweGETOjh5_2oPSWw5iMkM-OvGApeR0lGFO48FDKoyzJyLgz5aogxoKd8VE09CesOOnTnmZvrW0puylDc-hFjY5YLmWFBKox3SOWiSDwKFkmZGNHyjEzza1nSwbZg6CYsAdGsDwGJhuCeTNsFzP5Mo5qx9wMloS0lSPuf2CcBInbIJzl2CKlXF3FvqhANttpm2nzdBTQRSoJyJnjVBpf4Q_HjV2eb4KIZBBlLy067UCVdv2AAWQFd5E2i6s1YiGRTtgMEZntOSUYD4IYLMWWm5Ra7ke_SP32SL3GSjbBQYIyCVQ..',
      ],
    }),
  ),
})
  .annotate({ description: 'A page of files and folders that matched the metadata query.' })
  .annotate({ identifier: 'MetadataQueryResults' })

export type MetadataQueryResults = Schema.Schema.Type<typeof MetadataQueryResultsSchema>

export const MetadatasSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(MetadataSchema).annotate({
      description: 'A list of metadata instances, as applied to this file or folder.',
    }),
  ),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The limit that was used for this page of results.',
      jsonSchemaExamples: [100],
    }),
  ),
})
  .annotate({
    description: 'A list of metadata instances that have been applied to a file or folder.',
  })
  .annotate({ identifier: 'Metadatas' })

export type Metadatas = Schema.Schema.Type<typeof MetadatasSchema>

export const MetadataTaxonomyLevelSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The display name of the level as it is shown to the user.',
      jsonSchemaExamples: ['Continent'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of the level.',
      jsonSchemaExamples: ['Continent'],
    }),
  ),
  level: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An index of the level within the taxonomy. Levels are indexed starting from 1.',
      jsonSchemaExamples: [1],
    }),
  ),
})
  .annotate({
    description:
      'A level in the metadata taxonomy represents a hierarchical category \nwithin the taxonomy structure.',
  })
  .annotate({ identifier: 'MetadataTaxonomyLevel' })

export type MetadataTaxonomyLevel = Schema.Schema.Type<typeof MetadataTaxonomyLevelSchema>

export const MetadataTaxonomySchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'A unique identifier of the metadata taxonomy.',
    jsonSchemaExamples: ['822227e0-47a5-921b-88a8-494760b2e6d2'],
  }),
  key: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z_][-a-zA-Z0-9_]*$/),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({
      description:
        'A unique identifier of the metadata taxonomy. The identifier must be unique within \nthe namespace to which it belongs.',
      jsonSchemaExamples: ['geography'],
    }),
  ),
  displayName: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 4096, {
      expected: 'a string of at most 4096 characters',
    }),
  ).annotate({
    description: 'The display name of the metadata taxonomy. This can be seen in the Box web app.',
    jsonSchemaExamples: ['Geography'],
  }),
  namespace: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 4096, {
      expected: 'a string of at most 4096 characters',
    }),
  ).annotate({
    description: 'A namespace that the metadata taxonomy is associated with.',
    jsonSchemaExamples: ['enterprise_123456'],
  }),
  levels: Schema.optionalKey(
    Schema.Array(MetadataTaxonomyLevelSchema).annotate({
      description: 'Levels of the metadata taxonomy.',
    }),
  ),
})
  .annotate({
    description: 'A taxonomy object for metadata that can be used in metadata templates.',
  })
  .annotate({ identifier: 'MetadataTaxonomy' })

export type MetadataTaxonomy = Schema.Schema.Type<typeof MetadataTaxonomySchema>

export const MetadataTaxonomiesSchema = Schema.Struct({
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
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(MetadataTaxonomySchema).annotate({
        description: 'A list of metadata taxonomies.',
      }),
    ),
  }).fields,
})
  .annotate({ description: 'A list of metadata taxonomies.' })
  .annotate({ identifier: 'MetadataTaxonomies' })

export type MetadataTaxonomies = Schema.Schema.Type<typeof MetadataTaxonomiesSchema>

export const MetadataTaxonomyAncestorSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique identifier of the metadata taxonomy node.',
      jsonSchemaExamples: ['14d3d433-c77f-49c5-b146-9dea370f6e32'],
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The display name of the metadata taxonomy node.',
      jsonSchemaExamples: ['France'],
    }),
  ),
  level: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'An index of the level to which the node belongs.',
      jsonSchemaExamples: [2],
    }),
  ),
})
  .annotate({ description: 'A node object in the metadata taxonomy that represents an ancestor.' })
  .annotate({ identifier: 'MetadataTaxonomyAncestor' })

export type MetadataTaxonomyAncestor = Schema.Schema.Type<typeof MetadataTaxonomyAncestorSchema>

export const MetadataTaxonomyLevelsSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(MetadataTaxonomyLevelSchema).annotate({
      description: 'An array of all taxonomy levels.',
    }),
  ),
})
  .annotate({
    description:
      'Levels in the metadata taxonomy represent hierarchical \ncategories within the taxonomy structure.',
  })
  .annotate({ identifier: 'MetadataTaxonomyLevels' })

export type MetadataTaxonomyLevels = Schema.Schema.Type<typeof MetadataTaxonomyLevelsSchema>

export const MetadataTaxonomyNodeSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'A unique identifier of the metadata taxonomy node.',
    jsonSchemaExamples: ['14d3d433-c77f-49c5-b146-9dea370f6e32'],
  }),
  displayName: Schema.String.annotate({
    description: 'The display name of the metadata taxonomy node.',
    jsonSchemaExamples: ['France'],
  }),
  level: Schema.Number.check(Schema.isInt()).annotate({
    description: 'An index of the level to which the node belongs.',
    jsonSchemaExamples: [2],
  }),
  parentId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier of the parent node.',
      jsonSchemaExamples: ['99df4513-7102-4896-8228-94635ee9d330'],
    }),
  ),
  nodePath: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'An array of identifiers for all ancestor nodes.  \nNot returned for root-level nodes.',
      jsonSchemaExamples: [['99df4513-7102-4896-8228-94635ee9d330']],
    }),
  ),
  ancestors: Schema.optionalKey(
    Schema.Array(MetadataTaxonomyAncestorSchema).annotate({
      description:
        'An array of objects for all ancestor nodes.  \nNot returned for root-level nodes.',
    }),
  ),
})
  .annotate({
    description: 'A node object for metadata taxonomy that can be used in metadata templates.',
  })
  .annotate({ identifier: 'MetadataTaxonomyNode' })

export type MetadataTaxonomyNode = Schema.Schema.Type<typeof MetadataTaxonomyNodeSchema>

export const MetadataTaxonomyNodesSchema = Schema.Struct({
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
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(MetadataTaxonomyNodeSchema).annotate({
        description: 'A list of metadata taxonomy nodes.',
      }),
    ),
  }).fields,
})
  .annotate({ description: 'A list of metadata taxonomy nodes.' })
  .annotate({ identifier: 'MetadataTaxonomyNodes' })

export type MetadataTaxonomyNodes = Schema.Schema.Type<typeof MetadataTaxonomyNodesSchema>

export const MetadataTemplateSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The ID of the metadata template.',
    jsonSchemaExamples: ['58063d82-4128-7b43-bba9-92f706befcdf'],
  }),
  type: Schema.Literal('metadata_template').annotate({
    description: 'The value will always be `metadata_template`.',
    jsonSchemaExamples: ['metadata_template'],
  }),
  scope: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The scope of the metadata template can either be `global` or\n`enterprise_*`. The `global` scope is used for templates that are\navailable to any Box enterprise. The `enterprise_*` scope represents\ntemplates that have been created within a specific enterprise, where `*`\nwill be the ID of that enterprise.',
      jsonSchemaExamples: ['enterprise_123456'],
    }),
  ),
  templateKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z_][-a-zA-Z0-9_]*$/),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description:
        'A unique identifier for the template. This identifier is unique across\nthe `scope` of the enterprise to which the metadata template is being\napplied, yet is not necessarily unique across different enterprises.',
      jsonSchemaExamples: ['productInfo'],
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 4096, {
        expected: 'a string of at most 4096 characters',
      }),
    ).annotate({
      description:
        'The display name of the template. This can be seen in the Box web app\nand mobile apps.',
      jsonSchemaExamples: ['Product Info'],
    }),
  ),
  hidden: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Defines if this template is visible in the Box web app UI, or if\nit is purely intended for usage through the API.',
      jsonSchemaExamples: [true],
    }),
  ),
  fields: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        ...Schema.Struct({
          type: Schema.Literals([
            'string',
            'float',
            'date',
            'enum',
            'multiSelect',
            'taxonomy',
            'integer',
          ]).annotate({
            description:
              'The type of field. The basic fields are a `string` field for text, a\n`float` field for numbers, and a `date` fields to present the user with a\ndate-time picker.\n\nAdditionally, metadata templates support an `enum` field for a basic list\nof items, and `multiSelect` field for a similar list of items where the\nuser can select more than one value.\n\nMetadata taxonomies are also supported as a `taxonomy` field type \nwith a specific set of additional properties, which describe its structure.\n\n**Note**: The `integer` value is deprecated.\nIt is still present in the response,\nbut cannot be used in the POST request.',
            jsonSchemaExamples: ['string'],
          }),
          key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description:
              'A unique identifier for the field. The identifier must\nbe unique within the template to which it belongs.',
            jsonSchemaExamples: ['category'],
          }),
          displayName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 4096, {
              expected: 'a string of at most 4096 characters',
            }),
          ).annotate({
            description:
              'The display name of the field as it is shown to the user in the web and\nmobile apps.',
            jsonSchemaExamples: ['Category'],
          }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ).annotate({
              description: 'A description of the field. This is not shown to the user.',
              jsonSchemaExamples: ['The category'],
            }),
          ),
          hidden: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this field is hidden in the UI for the user and can only be set\nthrough the API instead.',
              jsonSchemaExamples: [true],
            }),
          ),
          options: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                key: Schema.String.annotate({
                  description:
                    'The text value of the option. This represents both the display name of the\noption and the internal key used when updating templates.',
                  jsonSchemaExamples: ['Category 1'],
                }),
              }).annotate({
                description:
                  'An option for a Metadata Template Field.\n\nOptions only need to be provided for fields of type `enum` and `multiSelect`.\nOptions represent the value(s) a user can select for the field either through\nthe UI or through the API.',
              }),
            ).annotate({
              description:
                'A list of options for this field. This is used in combination with the\n`enum` and `multiSelect` field types.',
            }),
          ),
          taxonomyKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique key of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
              jsonSchemaExamples: ['locationTaxonomy'],
            }),
          ),
          taxonomyId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique ID of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
              jsonSchemaExamples: ['05ece6d7-fec4-4d3f-bfd2-36fd4dddea97'],
            }),
          ),
          namespace: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The namespace of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
              jsonSchemaExamples: ['enterprise_123456'],
            }),
          ),
          optionsRules: Schema.optionalKey(
            Schema.Struct({
              multiSelect: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether to allow users to select multiple values.',
                  jsonSchemaExamples: [true],
                }),
              ),
              selectableLevels: Schema.optionalKey(
                Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                  description:
                    'An array of integers defining which levels of the taxonomy are\nselectable by users.',
                  jsonSchemaExamples: [[1, 2]],
                }),
              ),
            }).annotate({
              description:
                'An object defining additional rules for the options of the taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
            }),
          ),
        }).annotate({
          description:
            'A field within a metadata template. Fields can be a basic text, date, or\nnumber field, a list of options, or a taxonomy.',
        }).fields,
        ...Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The unique ID of the metadata template field.',
              jsonSchemaExamples: ['822227e0-47a5-921b-88a8-494760b2e6d2'],
            }),
          ),
          options: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ...Schema.Struct({
                  key: Schema.String.annotate({
                    description:
                      'The text value of the option. This represents both the display name of the\noption and the internal key used when updating templates.',
                    jsonSchemaExamples: ['Category 1'],
                  }),
                }).annotate({
                  description:
                    'An option for a Metadata Template Field.\n\nOptions only need to be provided for fields of type `enum` and `multiSelect`.\nOptions represent the value(s) a user can select for the field either through\nthe UI or through the API.',
                }).fields,
                ...Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The internal unique identifier of the option.',
                      jsonSchemaExamples: ['45dc2849-a4a7-40a9-a751-4a699a589190'],
                    }),
                  ),
                }).fields,
              }).annotate({
                description:
                  'An option for a Metadata Template Field.\n\nOptions are only present for fields of type `enum` and\n`multiSelect`. Options represent the value(s) a user can\nselect for the field either through the UI or through the API.',
              }),
            ).annotate({
              description:
                'A list of options for this field. This is used in combination\nwith the `enum` and `multiSelect` field types.',
            }),
          ),
        }).fields,
      }).annotate({
        description:
          'A field within a metadata template. Fields can be a basic text, date, or\nnumber field, or a list of options.',
      }),
    ).annotate({
      description:
        'An ordered list of template fields which are part of the template. Each\nfield can be a regular text field, date field, number field, as well as a\nsingle or multi-select list.',
    }),
  ),
  copyInstanceOnItemCopy: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not to include the metadata when a file or folder is copied.',
      jsonSchemaExamples: [true],
    }),
  ),
})
  .annotate({ description: 'A template for metadata that can be applied to files and folders.' })
  .annotate({ identifier: 'MetadataTemplate' })

export type MetadataTemplate = Schema.Schema.Type<typeof MetadataTemplateSchema>

export const MetadataTemplatesSchema = Schema.Struct({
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
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(MetadataTemplateSchema).annotate({
        description: 'A list of metadata templates.',
      }),
    ),
  }).fields,
})
  .annotate({ description: 'A list of metadata templates.' })
  .annotate({ identifier: 'MetadataTemplates' })

export type MetadataTemplates = Schema.Schema.Type<typeof MetadataTemplatesSchema>

export const OAuth2ErrorSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the error returned.',
      jsonSchemaExamples: ['invalid_client'],
    }),
  ),
  error_description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the error returned.',
      jsonSchemaExamples: ['The client credentials are not valid'],
    }),
  ),
})
  .annotate({ description: 'An OAuth 2.0 error.' })
  .annotate({ identifier: 'OAuth2Error' })

export type OAuth2Error = Schema.Schema.Type<typeof OAuth2ErrorSchema>

export const RoleVariableSchema = Schema.Struct({
  type: Schema.Literal('variable').annotate({
    description: 'Role object type.',
    jsonSchemaExamples: ['variable'],
  }),
  variable_type: Schema.Literal('collaborator_role').annotate({
    description: 'The variable type used\nby the object.',
    jsonSchemaExamples: ['collaborator_role'],
  }),
  variable_value: Schema.Literals([
    'editor',
    'viewer',
    'previewer',
    'uploader',
    'previewer uploader',
    'viewer uploader',
    'co-owner',
  ])
    .annotate({ description: 'The level of access granted.', jsonSchemaExamples: ['editor'] })
    .check(
      Schema.makeFilter((input) =>
        Schema.is(
          Schema.Unknown.annotate({
            description: 'Variable values you can use\nfor the role parameter.',
          }),
        )(input),
      ),
    ),
})
  .annotate({
    description: 'Determines if the\nworkflow outcome\naffects a specific\ncollaborator role.',
  })
  .annotate({ identifier: 'RoleVariable' })

export type RoleVariable = Schema.Schema.Type<typeof RoleVariableSchema>

export const OutcomeSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'ID of a specific outcome.',
    jsonSchemaExamples: ['17363629'],
  }),
  collaborators: Schema.optionalKey(
    (() => {
      const M0 = CollaboratorVariableSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Lists collaborators\naffected by the workflow\nresult.',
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
  completion_rule: Schema.optionalKey(
    (() => {
      const M0 = CompletionRuleVariableSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Determines\nif an action should be completed\nby all or any assignees.',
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
  file_collaborator_role: Schema.optionalKey(
    (() => {
      const M0 = RoleVariableSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Determines if the\nworkflow outcome for\na file\naffects a specific\ncollaborator role.',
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
  task_collaborators: Schema.optionalKey(
    (() => {
      const M0 = CollaboratorVariableSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Lists collaborators\naffected by the task workflow\nresult.',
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
  role: Schema.optionalKey(
    (() => {
      const M0 = RoleVariableSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Determines if the\nworkflow outcome\naffects a specific\ncollaborator role.',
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
})
  .annotate({ description: 'An instance of an outcome.' })
  .annotate({ identifier: 'Outcome' })

export type Outcome = Schema.Schema.Type<typeof OutcomeSchema>

export const PostOAuth2RevokeSchema = Schema.StructWithRest(
  Schema.Struct({
    client_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The Client ID of the application requesting to revoke the\naccess token.',
        jsonSchemaExamples: ['ly1nj6n11vionaie65emwzk575hnnmrk'],
      }),
    ),
    client_secret: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The client secret of the application requesting to revoke\nan access token.',
        jsonSchemaExamples: ['hOzsTeFlT6ko0dme22uGbQal04SBPYc1'],
      }),
    ),
    token: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The access token to revoke.',
        jsonSchemaExamples: ['n22JPxrh18m4Y0wIZPIqYZK7VRrsMTWW'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['grant_type'].every((key) => key in input)))
  .annotate({ description: 'A request to revoke an OAuth 2.0 token.' })
  .annotate({ identifier: 'PostOAuth2Revoke' })

export type PostOAuth2Revoke = Schema.Schema.Type<typeof PostOAuth2RevokeSchema>

export const PostOAuth2TokenSchema = Schema.Struct({
  grant_type: Schema.Literals([
    'authorization_code',
    'refresh_token',
    'client_credentials',
    'urn:ietf:params:oauth:grant-type:jwt-bearer',
    'urn:ietf:params:oauth:grant-type:token-exchange',
  ]).annotate({
    description:
      'The type of request being made, either using a client-side obtained\nauthorization code, a refresh token, a JWT assertion, client credentials\ngrant or another access token for the purpose of downscoping a token.',
    jsonSchemaExamples: ['authorization_code'],
  }),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Client ID of the application requesting an access token.\n\nUsed in combination with `authorization_code`, `client_credentials`, or\n`urn:ietf:params:oauth:grant-type:jwt-bearer` as the `grant_type`.',
      jsonSchemaExamples: ['ly1nj6n11vionaie65emwzk575hnnmrk'],
    }),
  ),
  client_secret: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The client secret of the application requesting an access token.\n\nUsed in combination with `authorization_code`, `client_credentials`, or\n`urn:ietf:params:oauth:grant-type:jwt-bearer` as the `grant_type`.',
      jsonSchemaExamples: ['hOzsTeFlT6ko0dme22uGbQal04SBPYc1'],
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The client-side authorization code passed to your application by\nBox in the browser redirect after the user has successfully\ngranted your application permission to make API calls on their\nbehalf.\n\nUsed in combination with `authorization_code` as the `grant_type`.',
      jsonSchemaExamples: ['n22JPxrh18m4Y0wIZPIqYZK7VRrsMTWW'],
    }),
  ),
  refresh_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A refresh token used to get a new access token with.\n\nUsed in combination with `refresh_token` as the `grant_type`.',
      jsonSchemaExamples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
    }),
  ),
  assertion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A JWT assertion for which to request a new access token.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:jwt-bearer`\nas the `grant_type`.',
      jsonSchemaExamples: ['xxxxx.yyyyy.zzzzz'],
    }),
  ),
  subject_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token to exchange for a downscoped token. This can be a regular\naccess token, a JWT assertion, or an app token.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
      jsonSchemaExamples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
    }),
  ),
  subject_token_type: Schema.optionalKey(
    Schema.Literal('urn:ietf:params:oauth:token-type:access_token').annotate({
      description:
        'The type of `subject_token` passed in.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
      jsonSchemaExamples: ['urn:ietf:params:oauth:token-type:access_token'],
    }),
  ),
  actor_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token used to create an annotator token.\nThis is a JWT assertion.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
      jsonSchemaExamples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
    }),
  ),
  actor_token_type: Schema.optionalKey(
    Schema.Literal('urn:ietf:params:oauth:token-type:id_token').annotate({
      description:
        'The type of `actor_token` passed in.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
      jsonSchemaExamples: ['urn:ietf:params:oauth:token-type:id_token'],
    }),
  ),
  scope: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The space-delimited list of scopes that you want apply to the\nnew access token.\n\nThe `subject_token` will need to have all of these scopes or\nthe call will error with **401 Unauthorized**..',
      jsonSchemaExamples: ['item_upload item_preview base_explorer'],
    }),
  ),
  resource: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Full URL for the file that the token should be generated for.',
      jsonSchemaExamples: ['https://api.box.com/2.0/files/123456'],
    }),
  ),
  box_subject_type: Schema.optionalKey(
    Schema.Literals(['enterprise', 'user']).annotate({
      description: 'Used in combination with `client_credentials` as the `grant_type`.',
      jsonSchemaExamples: ['enterprise'],
    }),
  ),
  box_subject_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Used in combination with `client_credentials` as the `grant_type`.\nValue is determined by `box_subject_type`. If `user` use user ID and if\n`enterprise` use enterprise ID.',
      jsonSchemaExamples: ['123456789'],
    }),
  ),
  box_shared_link: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Full URL of the shared link on the file or folder\nthat the token should be generated for.',
      jsonSchemaExamples: ['https://cloud.box.com/s/123456'],
    }),
  ),
})
  .annotate({ description: 'A request for a new OAuth 2.0 token.' })
  .annotate({ identifier: 'PostOAuth2Token' })

export type PostOAuth2Token = Schema.Schema.Type<typeof PostOAuth2TokenSchema>

export const PostOAuth2TokenRefreshAccessTokenSchema = Schema.Struct({
  grant_type: Schema.Literal('refresh_token').annotate({
    description: 'The type of request being made, in this case a refresh request.',
    jsonSchemaExamples: ['refresh_token'],
  }),
  client_id: Schema.String.annotate({
    description: 'The client ID of the application requesting to refresh the token.',
    jsonSchemaExamples: ['ly1nj6n11vionaie65emwzk575hnnmrk'],
  }),
  client_secret: Schema.String.annotate({
    description: 'The client secret of the application requesting to refresh the token.',
    jsonSchemaExamples: ['hOzsTeFlT6ko0dme22uGbQal04SBPYc1'],
  }),
  refresh_token: Schema.String.annotate({
    description: 'The refresh token to refresh.',
    jsonSchemaExamples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
  }),
})
  .annotate({
    description:
      'A request to refresh an Access Token. Use this API to refresh an expired\nAccess Token using a valid Refresh Token.',
  })
  .annotate({ identifier: 'PostOAuth2Token--RefreshAccessToken' })

export type PostOAuth2TokenRefreshAccessToken = Schema.Schema.Type<
  typeof PostOAuth2TokenRefreshAccessTokenSchema
>

export const RealtimeServerSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The value will always be `realtime_server`.',
      jsonSchemaExamples: ['realtime_server'],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL for the server.',
      jsonSchemaExamples: [
        'http://2.realtime.services.box.net/subscribe?channel=cc807c9c4869ffb1c81a&stream_type=all',
      ],
    }),
  ),
  ttl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time in minutes for which this server is available.',
      jsonSchemaExamples: ['10'],
    }),
  ),
  max_retries: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The maximum number of retries this server will\nallow before a new long poll should be started by\ngetting a [new list of server](https://developer.box.com/reference/options-events).',
      jsonSchemaExamples: ['10'],
    }),
  ),
  retry_timeout: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The maximum number of seconds without a response\nafter which you should retry the long poll connection.\n\nThis helps to overcome network issues where the long\npoll looks to be working but no packages are coming\nthrough.',
      jsonSchemaExamples: [610],
    }),
  ),
})
  .annotate({ description: 'A real-time server that can be used for\nlong polling user events.' })
  .annotate({ identifier: 'RealtimeServer' })

export type RealtimeServer = Schema.Schema.Type<typeof RealtimeServerSchema>

export const RealtimeServersSchema = Schema.Struct({
  chunk_size: Schema.optionalKey(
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
      .annotate({ description: 'The number of items in this response.', jsonSchemaExamples: [1] }),
  ),
  entries: Schema.optionalKey(
    Schema.Array(RealtimeServerSchema).annotate({ description: 'A list of real-time servers.' }),
  ),
})
  .annotate({ description: 'A list of real-time servers that can\nbe used for long-polling.' })
  .annotate({ identifier: 'RealtimeServers' })

export type RealtimeServers = Schema.Schema.Type<typeof RealtimeServersSchema>

export const RecentItemResourceSchema = Schema.Union([
  FileFullSchema,
  FolderFullSchema,
  WebLinkSchema,
])
  .annotate({
    description: 'A recently accessed item resource. This can be a file, folder, or web link.',
  })
  .annotate({ identifier: 'RecentItemResource' })

export type RecentItemResource = Schema.Schema.Type<typeof RecentItemResourceSchema>

export const RecentItemSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The value will always be `recent_item`.',
      jsonSchemaExamples: ['recent_item'],
    }),
  ),
  item: Schema.optionalKey(
    (() => {
      const M0 = RecentItemResourceSchema
      const M1 = Schema.Unknown.annotate({ description: 'The item that was recently accessed.' })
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
  interaction_type: Schema.optionalKey(
    Schema.Literals([
      'item_preview',
      'item_upload',
      'item_comment',
      'item_open',
      'item_modify',
    ]).annotate({
      description: 'The most recent type of access the user performed on\nthe item.',
      jsonSchemaExamples: ['item_preview'],
    }),
  ),
  interacted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time of the most recent interaction.',
      jsonSchemaExamples: ['2018-04-13T13:53:23-07:00'],
    }),
  ),
  interaction_shared_link: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the item was accessed through a shared link it will appear here,\notherwise this will be null.',
      jsonSchemaExamples: ['https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg'],
    }),
  ),
})
  .annotate({ description: 'A recent item accessed by a user.' })
  .annotate({ identifier: 'RecentItem' })

export type RecentItem = Schema.Schema.Type<typeof RecentItemSchema>

export const RecentItemsSchema = Schema.Struct({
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
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(RecentItemSchema).annotate({ description: 'A list of recent items.' }),
    ),
  }).fields,
})
  .annotate({ description: 'A list of recent items.' })
  .annotate({ identifier: 'RecentItems' })

export type RecentItems = Schema.Schema.Type<typeof RecentItemsSchema>

export const RetentionPolicySchema = (() => {
  const M0 = RetentionPolicyMiniSchema
  const M1 = Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The additional text description of the retention policy.',
        jsonSchemaExamples: ['Policy to retain all reports for at least one month'],
      }),
    ),
    policy_type: Schema.optionalKey(
      Schema.Literals(['finite', 'indefinite']).annotate({
        description:
          'The type of the retention policy. A retention\npolicy type can either be `finite`, where a\nspecific amount of time to retain the content is known\nupfront, or `indefinite`, where the amount of time\nto retain the content is still unknown.',
        jsonSchemaExamples: ['finite'],
      }),
    ),
    retention_type: Schema.optionalKey(
      Schema.Literals(['modifiable', 'non_modifiable']).annotate({
        description:
          'Specifies the retention type:\n\n* `modifiable`: You can modify the retention policy. For example,\n you can add or remove folders, shorten or lengthen\n the policy duration, or delete the assignment.\n Use this type if your retention policy\n is not related to any regulatory purposes.\n\n* `non-modifiable`: You can modify the retention policy\n only in a limited way: add a folder, lengthen the duration,\n retire the policy, change the disposition action\n or notification settings. You cannot perform other actions,\n such as deleting the assignment or shortening the\n policy duration. Use this type to ensure\n compliance with regulatory retention policies.',
        jsonSchemaExamples: ['non_modifiable'],
      }),
    ),
    status: Schema.optionalKey(
      Schema.Literals(['active', 'retired']).annotate({
        description:
          'The status of the retention policy. The status of\na policy will be `active`, unless explicitly retired by an\nadministrator, in which case the status will be `retired`.\nOnce a policy has been retired, it cannot become\nactive again.',
        jsonSchemaExamples: ['active'],
      }),
    ),
    created_by: Schema.optionalKey(
      (() => {
        const M0 = UserMiniSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'A mini user object representing the user that\ncreated the retention policy.',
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
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When the retention policy object was created.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    modified_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When the retention policy object was last modified.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    can_owner_extend_retention: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Determines if the owner of items under the policy\ncan extend the retention when the original\nretention duration is about to end.',
        jsonSchemaExamples: [false],
      }),
    ),
    are_owners_notified: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Determines if owners and co-owners of items\nunder the policy are notified when\nthe retention duration is about to end.',
        jsonSchemaExamples: [false],
      }),
    ),
    custom_notification_recipients: Schema.optionalKey(
      Schema.Array(UserMiniSchema).annotate({
        description: 'A list of users notified when the retention policy duration is about to end.',
      }),
    ),
    assignment_counts: Schema.optionalKey(
      Schema.Struct({
        enterprise: Schema.optionalKey(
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
                'The number of enterprise assignments this policy has. The maximum value is 1.',
              jsonSchemaExamples: [1],
            }),
        ),
        folder: Schema.optionalKey(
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
              description: 'The number of folder assignments this policy has.',
              jsonSchemaExamples: [1],
            }),
        ),
        metadata_template: Schema.optionalKey(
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
              description: 'The number of metadata template assignments this policy has.',
              jsonSchemaExamples: [1],
            }),
        ),
      }).annotate({ description: 'Counts the retention policy assignments for each item type.' }),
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
})()
  .annotate({
    description:
      'A retention policy blocks permanent deletion of content\nfor a specified amount of time. Admins can create retention\npolicies and then later assign them to specific folders, metadata\ntemplates, or their entire enterprise.  To use this feature, you must\nhave the manage retention policies scope enabled\nfor your API key via your application management console.',
  })
  .annotate({ identifier: 'RetentionPolicy' })

export type RetentionPolicy = Schema.Schema.Type<typeof RetentionPolicySchema>

export const RetentionPoliciesSchema = Schema.Struct({
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(RetentionPolicySchema).annotate({
        description: 'A list in which each entry represents a retention policy object.',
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
})
  .annotate({ description: 'A list of retention policies.' })
  .annotate({ identifier: 'RetentionPolicies' })

export type RetentionPolicies = Schema.Schema.Type<typeof RetentionPoliciesSchema>

export const RetentionPolicyAssignmentSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for a retention policy assignment.',
    jsonSchemaExamples: ['11446498'],
  }),
  type: Schema.Literal('retention_policy_assignment').annotate({
    description: 'The value will always be `retention_policy_assignment`.',
    jsonSchemaExamples: ['retention_policy_assignment'],
  }),
  retention_policy: Schema.optionalKey(
    (() => {
      const M0 = RetentionPolicyMiniSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'A mini representation of a retention policy object\nthat has been assigned to the content.',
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
  assigned_to: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'The ID of the folder, enterprise, or metadata template\nthe policy is assigned to.\nSet to null or omit when type is set to enterprise.',
          jsonSchemaExamples: ['a983f69f-e85f-4ph4-9f46-4afdf9c1af65'],
        }),
      ),
      type: Schema.optionalKey(
        Schema.Literals(['folder', 'enterprise', 'metadata_template']).annotate({
          description: 'The type of resource the policy is assigned to.',
          jsonSchemaExamples: ['metadata_template'],
        }),
      ),
    }).annotate({
      description:
        'The `type` and `id` of the content that is under\nretention. The `type` can either be `folder`\n`enterprise`, or `metadata_template`.',
    }),
  ),
  filter_fields: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.NullOr(
          Schema.Struct({
            field: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The metadata attribute key id.',
                jsonSchemaExamples: ['a0f4ee4e-1dc1-4h90-a8a9-aef55fc681d4'],
              }),
            ),
            value: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'The metadata attribute field id. For value, only\nenum and multiselect types are supported.',
                jsonSchemaExamples: ['0c27b756-0p87-4fe0-a43a-59fb661ccc4e'],
              }),
            ),
          }),
        ),
      ),
    ).annotate({
      description:
        'An array of field objects. Values are only returned if the `assigned_to`\ntype is `metadata_template`. Otherwise, the array is blank.',
    }),
  ),
  assigned_by: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'A mini user object representing the user that\ncreated the retention policy assignment.',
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
  assigned_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the retention policy assignment object was\ncreated.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  start_date_field: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The date the retention policy assignment begins.\nIf the `assigned_to` type is `metadata_template`,\nthis field can be a date field's metadata attribute key id.",
      jsonSchemaExamples: ['upload_date'],
    }),
  ),
})
  .annotate({
    description:
      'A retention assignment represents a rule specifying\nthe files a retention policy retains.\nAssignments can retain files based on their folder or metadata,\nor hold all files in the enterprise.',
  })
  .annotate({ identifier: 'RetentionPolicyAssignment' })

export type RetentionPolicyAssignment = Schema.Schema.Type<typeof RetentionPolicyAssignmentSchema>

export const RetentionPolicyAssignmentsSchema = Schema.Struct({
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(RetentionPolicyAssignmentSchema).annotate({
        description: 'A list of retention policy assignments.',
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
})
  .annotate({ description: 'A list of retention policy assignments.' })
  .annotate({ identifier: 'RetentionPolicyAssignments' })

export type RetentionPolicyAssignments = Schema.Schema.Type<typeof RetentionPolicyAssignmentsSchema>

export const RetentionPolicyMaxExtensionLengthRequestSchema = Schema.Union([
  Schema.Literal('none'),
  Schema.String.check(Schema.isPattern(/^[1-9]\d*$/)),
  Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isMultipleOf(1)),
])
  .annotate({
    description:
      "The maximum extension length of the retention date.\nThis value specifies the duration in days for which\nthe retention date of the file under policy can be extended.\nIt can be specified only for the 'finite' policy type\nwhere the disposition action is 'permanently delete',\notherwise the server will return status 400.\nIf this value is 'none', it won't be possible to extend\nthe retention.",
    jsonSchemaExamples: ['365'],
  })
  .annotate({ identifier: 'RetentionPolicyMaxExtensionLengthRequest' })

export type RetentionPolicyMaxExtensionLengthRequest = Schema.Schema.Type<
  typeof RetentionPolicyMaxExtensionLengthRequestSchema
>

export const SearchResultItemSchema = Schema.Union([
  FileFullSchema,
  FolderFullSchema,
  WebLinkSchema,
])
  .annotate({ description: 'An item in search results. This can be a file, folder, or web link.' })
  .annotate({ identifier: 'SearchResultItem' })

export type SearchResultItem = Schema.Schema.Type<typeof SearchResultItemSchema>

export const SearchResultsSchema = Schema.Struct({
  ...Schema.Struct({
    total_count: Schema.optionalKey(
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
            'One greater than the offset of the last entry in the search results.\nThe total number of entries in the collection may be less than\n`total_count`.',
          jsonSchemaExamples: [5000],
        }),
    ),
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
            'The limit that was used for this search. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
          jsonSchemaExamples: [1000],
        }),
    ),
    offset: Schema.optionalKey(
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
            'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter used.',
          jsonSchemaExamples: [2000],
        }),
    ),
  }).fields,
  ...Schema.Struct({
    type: Schema.optionalKey(
      Schema.Literal('search_results_items').annotate({
        description: 'Specifies the response as search result items without shared links.',
        jsonSchemaExamples: ['search_results_items'],
      }),
    ),
    entries: Schema.optionalKey(
      Schema.Array(SearchResultItemSchema).annotate({
        description: 'The search results for the query provided.',
      }),
    ),
  }).fields,
})
  .annotate({
    description: 'A list of files, folders and web links that matched the search query.',
  })
  .annotate({ identifier: 'SearchResults' })

export type SearchResults = Schema.Schema.Type<typeof SearchResultsSchema>

export const SearchResultWithSharedLinkItemSchema = Schema.Union([
  FileFullSchema,
  FolderFullSchema,
  WebLinkSchema,
])
  .annotate({
    description:
      'An item in search results with a shared link. This can be a file, folder, or web link.',
  })
  .annotate({ identifier: 'SearchResultWithSharedLinkItem' })

export type SearchResultWithSharedLinkItem = Schema.Schema.Type<
  typeof SearchResultWithSharedLinkItemSchema
>

export const SearchResultWithSharedLinkSchema = Schema.Struct({
  accessible_via_shared_link: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'The optional shared link through which the user has access to this\nitem. This value is only returned for items for which the user has\nrecently accessed the file through a shared link. For all other\nitems this value will return `null`.',
      jsonSchemaExamples: ['https://www.box.com/s/vspke7y05sb214wjokpk'],
    }),
  ),
  item: Schema.optionalKey(
    (() => {
      const M0 = SearchResultWithSharedLinkItemSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The file, folder or web link that matched the\nsearch query.',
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
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The result type. The value is always `search_result`.',
      jsonSchemaExamples: ['search_result'],
    }),
  ),
})
  .annotate({
    description:
      'A single of files, folder or web link that matched the search query,\nincluding the additional information about the shared link through\nwhich the item has been shared with the user.\n\nThis response format is only returned when the\n`include_recent_shared_links` query parameter has been set to `true`.',
  })
  .annotate({ identifier: 'SearchResultWithSharedLink' })

export type SearchResultWithSharedLink = Schema.Schema.Type<typeof SearchResultWithSharedLinkSchema>

export const SearchResultsWithSharedLinksSchema = Schema.Struct({
  ...Schema.Struct({
    total_count: Schema.optionalKey(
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
            'One greater than the offset of the last entry in the search results.\nThe total number of entries in the collection may be less than\n`total_count`.',
          jsonSchemaExamples: [5000],
        }),
    ),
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
            'The limit that was used for this search. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
          jsonSchemaExamples: [1000],
        }),
    ),
    offset: Schema.optionalKey(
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
            'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter used.',
          jsonSchemaExamples: [2000],
        }),
    ),
  }).fields,
  ...Schema.Struct({
    type: Schema.optionalKey(
      Schema.Literal('search_results_with_shared_links').annotate({
        description: 'Specifies the response as search result items with shared links.',
        jsonSchemaExamples: ['search_results_with_shared_links'],
      }),
    ),
    entries: Schema.optionalKey(
      Schema.Array(SearchResultWithSharedLinkSchema).annotate({
        description:
          'The search results for the query provided, including the\nadditional information about any shared links through\nwhich the item has been shared with the user.',
      }),
    ),
  }).fields,
})
  .annotate({
    description:
      'A list of files, folders and web links that matched the search query,\nincluding the additional information about any shared links through\nwhich the item has been shared with the user.\n\nThis response format is only returned when the `include_recent_shared_links`\nquery parameter has been set to `true`.',
  })
  .annotate({ identifier: 'SearchResultsWithSharedLinks' })

export type SearchResultsWithSharedLinks = Schema.Schema.Type<
  typeof SearchResultsWithSharedLinksSchema
>

export const SearchResultsResponseSchema = Schema.Union([
  SearchResultsSchema,
  SearchResultsWithSharedLinksSchema,
])
  .annotate({ description: 'Search result from the content search endpoint.' })
  .annotate({ identifier: 'SearchResultsResponse' })

export type SearchResultsResponse = Schema.Schema.Type<typeof SearchResultsResponseSchema>

export const SessionTerminationMessageSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the termination job status.',
      jsonSchemaExamples: [
        'Request is successful, please check the admin\nevents for the status of the job',
      ],
    }),
  ),
})
  .annotate({ description: 'A message informing about the\ntermination job status.' })
  .annotate({ identifier: 'SessionTerminationMessage' })

export type SessionTerminationMessage = Schema.Schema.Type<typeof SessionTerminationMessageSchema>

export const SharedLinkOtpAllowlistEntryWritableSchema = Schema.Struct({
  type: Schema.Literals(['email', 'domain']).annotate({
    description:
      'The kind of allowlist entry.\n\n* `email` - The entry matches a single email address.\n* `domain` - The entry matches every email address under the\n  given domain.',
    jsonSchemaExamples: ['email'],
  }),
  value: Schema.String.annotate({
    description:
      'The value of the allowlist entry.\n\n* For `email` entries, the full email address (must contain `@`).\n* For `domain` entries, the bare domain (e.g. `example.com`).',
    jsonSchemaExamples: ['alice@example.com'],
  }),
})
  .annotate({
    description:
      'An entry used to write the OTP allowlist for a shared link. The entry can\nmatch either a specific email address or every email address that\nbelongs to a domain.',
  })
  .annotate({ identifier: 'SharedLinkOtpAllowlistEntryWritable' })

export type SharedLinkOtpAllowlistEntryWritable = Schema.Schema.Type<
  typeof SharedLinkOtpAllowlistEntryWritableSchema
>

export const SharedLinkOtpWritableNoneSchema = Schema.Struct({
  mode: Schema.Literal('none').annotate({
    description: 'Set to `none` to disable OTP enforcement for the shared link.',
    jsonSchemaExamples: ['none'],
  }),
})
  .annotate({
    description:
      'One-time-passcode (OTP) enforcement is turned off. The shared link is\naccessible without any one-time-passcode verification.',
  })
  .annotate({ identifier: 'SharedLinkOtpWritableNone' })

export type SharedLinkOtpWritableNone = Schema.Schema.Type<typeof SharedLinkOtpWritableNoneSchema>

export const SharedLinkOtpWritableOpenSchema = Schema.Struct({
  mode: Schema.Literal('open').annotate({
    description:
      'Set to `open` to allow any anonymous recipient to request a\none-time-passcode to any email address.',
    jsonSchemaExamples: ['open'],
  }),
})
  .annotate({
    description:
      'Any anonymous recipient can request a one-time-passcode to any email\naddress and access the shared link after verifying it. Collaborators\nand registered Box users access the link without being prompted.',
  })
  .annotate({ identifier: 'SharedLinkOtpWritableOpen' })

export type SharedLinkOtpWritableOpen = Schema.Schema.Type<typeof SharedLinkOtpWritableOpenSchema>

export const SharedLinkOtpWritableAllowlistSchema = Schema.Struct({
  mode: Schema.Literal('allowlist').annotate({
    description:
      'Set to `allowlist` to restrict OTP requests to emails matching an\nentry on the `allowlist`.',
    jsonSchemaExamples: ['allowlist'],
  }),
  allowlist: Schema.Array(SharedLinkOtpAllowlistEntryWritableSchema)
    .check(Schema.isMaxLength(1000))
    .annotate({
      description:
        'The list of email and domain entries that are permitted to access the\nshared link when `mode` is `allowlist`. Anonymous users whose\nemail matches an entry can request and verify a one-time-passcode.\n\nProviding this field replaces the entire existing allowlist; passing\nan empty array clears all entries. Required when `mode` is `allowlist`.',
      jsonSchemaExamples: [
        [
          { type: 'email', value: 'user@example.com' },
          { type: 'domain', value: 'example.com' },
        ],
      ],
    }),
})
  .annotate({
    description:
      'Anonymous recipients can request a one-time-passcode only when they\nenter an email that matches an entry on the `allowlist`.',
  })
  .annotate({ identifier: 'SharedLinkOtpWritableAllowlist' })

export type SharedLinkOtpWritableAllowlist = Schema.Schema.Type<
  typeof SharedLinkOtpWritableAllowlistSchema
>

export const SharedLinkOtpWritableSchema = Schema.Union([
  SharedLinkOtpWritableNoneSchema,
  SharedLinkOtpWritableOpenSchema,
  SharedLinkOtpWritableAllowlistSchema,
])
  .annotate({
    description:
      'One-time-passcode (OTP) settings for a shared link. When OTP enforcement\nis enabled, anonymous users must verify their identity via a\none-time-passcode emailed to them before the shared link will grant\naccess.\n\nOTP can only be used with shared links that have an `access` level of\n`open`. Password protection and OTP cannot be enabled at the same time.',
  })
  .annotate({ identifier: 'SharedLinkOtpWritable' })

export type SharedLinkOtpWritable = Schema.Schema.Type<typeof SharedLinkOtpWritableSchema>

export const ShieldInformationBarrierSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the shield information barrier.',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('shield_information_barrier').annotate({
      description: 'The type of the shield information barrier.',
      jsonSchemaExamples: ['shield_information_barrier'],
    }),
  ),
  enterprise: Schema.optionalKey(
    EnterpriseBaseSchema.annotate({
      description: 'The `type` and `id` of enterprise this barrier is under.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['draft', 'pending', 'disabled', 'enabled', 'invalid']).annotate({
      description: 'Status of the shield information barrier.',
      jsonSchemaExamples: ['draft'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'ISO date time string when this\nshield information barrier object was created.',
      jsonSchemaExamples: ['2020-06-26T18:44:45.869Z'],
    }),
  ),
  created_by: Schema.optionalKey(
    UserBaseSchema.annotate({
      description: 'The user who created this shield information barrier.',
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'ISO date time string when this shield information barrier was updated.',
      jsonSchemaExamples: ['2020-07-26T18:44:45.869Z'],
    }),
  ),
  updated_by: Schema.optionalKey(
    UserBaseSchema.annotate({
      description: 'The user that updated this shield information barrier.',
    }),
  ),
  enabled_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'ISO date time string when this shield information barrier was enabled.',
      jsonSchemaExamples: ['2020-07-26T18:44:45.869Z'],
    }),
  ),
  enabled_by: Schema.optionalKey(
    (() => {
      const M0 = UserBaseSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The user that enabled this shield information barrier.',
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
})
  .annotate({ description: 'A standard representation of a\nshield information barrier object.' })
  .annotate({ identifier: 'ShieldInformationBarrier' })

export type ShieldInformationBarrier = Schema.Schema.Type<typeof ShieldInformationBarrierSchema>

export const ShieldInformationBarrierBaseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the shield information barrier.',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('shield_information_barrier').annotate({
      description: 'The type of the shield information barrier.',
      jsonSchemaExamples: ['shield_information_barrier'],
    }),
  ),
})
  .annotate({ description: 'A base representation of a\nshield information barrier object.' })
  .annotate({ identifier: 'ShieldInformationBarrier--Base' })

export type ShieldInformationBarrierBase = Schema.Schema.Type<
  typeof ShieldInformationBarrierBaseSchema
>

export const ShieldInformationBarrierReferenceSchema = Schema.Struct({
  shield_information_barrier: Schema.optionalKey(ShieldInformationBarrierBaseSchema),
})
  .annotate({ description: 'A shield information barrier reference for requests and responses.' })
  .annotate({ identifier: 'ShieldInformationBarrierReference' })

export type ShieldInformationBarrierReference = Schema.Schema.Type<
  typeof ShieldInformationBarrierReferenceSchema
>

export const ShieldInformationBarrierReportBaseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the shield information barrier report.',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('shield_information_barrier_report').annotate({
      description: 'The type of the shield information barrier report.',
      jsonSchemaExamples: ['shield_information_barrier_report'],
    }),
  ),
})
  .annotate({
    description: 'A base representation of a\nshield information barrier report object.',
  })
  .annotate({ identifier: 'ShieldInformationBarrierReport--Base' })

export type ShieldInformationBarrierReportBase = Schema.Schema.Type<
  typeof ShieldInformationBarrierReportBaseSchema
>

export const ShieldInformationBarrierReportDetailsSchema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Struct({
      folder_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Folder ID for locating this report.',
          jsonSchemaExamples: ['124235'],
        }),
      ),
    }),
  ),
})
  .annotate({
    description:
      'Indicates which folder the report\nfile is located and any errors when generating the report.',
  })
  .annotate({ identifier: 'ShieldInformationBarrierReportDetails' })

export type ShieldInformationBarrierReportDetails = Schema.Schema.Type<
  typeof ShieldInformationBarrierReportDetailsSchema
>

export const ShieldInformationBarrierReportSchema = (() => {
  const M0 = ShieldInformationBarrierReportBaseSchema
  const M1 = Schema.Struct({
    shield_information_barrier: Schema.optionalKey(ShieldInformationBarrierReferenceSchema),
    status: Schema.optionalKey(
      Schema.Literals(['pending', 'error', 'done', 'cancelled']).annotate({
        description: 'Status of the shield information report.',
        jsonSchemaExamples: ['pending'],
      }),
    ),
    details: Schema.optionalKey(ShieldInformationBarrierReportDetailsSchema),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'ISO date time string when this\nshield information barrier report object was created.',
        jsonSchemaExamples: ['2020-06-26T18:44:45.869Z'],
      }),
    ),
    created_by: Schema.optionalKey(
      (() => {
        const M0 = UserBaseSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The user who created this shield information barrier report.',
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
    updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'ISO date time string when this\nshield information barrier report was updated.',
        jsonSchemaExamples: ['2020-07-26T18:44:45.869Z'],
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
})()
  .annotate({
    description: 'A standard representation\nof a shield information barrier report object.',
  })
  .annotate({ identifier: 'ShieldInformationBarrierReport' })

export type ShieldInformationBarrierReport = Schema.Schema.Type<
  typeof ShieldInformationBarrierReportSchema
>

export const ShieldInformationBarrierReportsSchema = Schema.Struct({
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
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(ShieldInformationBarrierReportSchema).annotate({
        description: 'A list of shield information\nbarrier reports.',
      }),
    ),
  }).fields,
})
  .annotate({ description: 'A list of shield barrier reports.' })
  .annotate({ identifier: 'ShieldInformationBarrierReports' })

export type ShieldInformationBarrierReports = Schema.Schema.Type<
  typeof ShieldInformationBarrierReportsSchema
>

export const ShieldInformationBarriersSchema = Schema.Struct({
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
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(ShieldInformationBarrierSchema).annotate({
        description: 'A list of shield information barrier objects.',
      }),
    ),
  }).fields,
})
  .annotate({ description: 'List of Shield Information Barrier objects.' })
  .annotate({ identifier: 'ShieldInformationBarriers' })

export type ShieldInformationBarriers = Schema.Schema.Type<typeof ShieldInformationBarriersSchema>

export const ShieldInformationBarrierSegmentSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the shield information barrier segment.',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('shield_information_barrier_segment').annotate({
      description: 'The type of the shield information barrier segment.',
      jsonSchemaExamples: ['shield_information_barrier_segment'],
    }),
  ),
  shield_information_barrier: Schema.optionalKey(ShieldInformationBarrierBaseSchema),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the shield information barrier segment.',
      jsonSchemaExamples: ['Investment Banking'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of the shield information barrier segment.',
      jsonSchemaExamples: [
        "'Corporate division that engages in advisory_based financial\n transactions on behalf of individuals, corporations, and governments.'",
      ],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'ISO date time string when this shield information\nbarrier object was created.',
      jsonSchemaExamples: ['2020-06-26T18:44:45.869Z'],
    }),
  ),
  created_by: Schema.optionalKey(
    (() => {
      const M0 = UserBaseSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The user who created this shield information barrier segment.',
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
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'ISO date time string when this\nshield information barrier segment was updated.',
      jsonSchemaExamples: ['2020-07-26T18:44:45.869Z'],
    }),
  ),
  updated_by: Schema.optionalKey(
    (() => {
      const M0 = UserBaseSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The user that updated this shield information barrier segment.',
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
})
  .annotate({ description: 'A shield information barrier segment object.' })
  .annotate({ identifier: 'ShieldInformationBarrierSegment' })

export type ShieldInformationBarrierSegment = Schema.Schema.Type<
  typeof ShieldInformationBarrierSegmentSchema
>

export const ShieldInformationBarrierSegmentMemberBaseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the\nshield information barrier segment member.',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('shield_information_barrier_segment_member').annotate({
      description: 'The type of the shield information barrier segment member.',
      jsonSchemaExamples: ['shield_information_barrier_segment_member'],
    }),
  ),
})
  .annotate({
    description: 'A base representation of a\nshield information barrier segment member object.',
  })
  .annotate({ identifier: 'ShieldInformationBarrierSegmentMember--Base' })

export type ShieldInformationBarrierSegmentMemberBase = Schema.Schema.Type<
  typeof ShieldInformationBarrierSegmentMemberBaseSchema
>

export const ShieldInformationBarrierSegmentMemberMiniSchema = (() => {
  const M0 = ShieldInformationBarrierSegmentMemberBaseSchema
  const M1 = Schema.Struct({
    user: Schema.optionalKey(
      (() => {
        const M0 = UserBaseSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'The `type` and `id` of the requested shield information barrier segment member.',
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
})()
  .annotate({
    description: 'A mini representation of a\nshield information barrier segment member object.',
  })
  .annotate({ identifier: 'ShieldInformationBarrierSegmentMember--Mini' })

export type ShieldInformationBarrierSegmentMemberMini = Schema.Schema.Type<
  typeof ShieldInformationBarrierSegmentMemberMiniSchema
>

export const ShieldInformationBarrierSegmentMemberSchema = (() => {
  const M0 = ShieldInformationBarrierSegmentMemberMiniSchema
  const M1 = Schema.Struct({
    shield_information_barrier: Schema.optionalKey(ShieldInformationBarrierBaseSchema),
    shield_information_barrier_segment: Schema.optionalKey(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The ID reference of the requesting\nshield information barrier segment.',
            jsonSchemaExamples: ['432554'],
          }),
        ),
        type: Schema.optionalKey(
          Schema.Literal('shield_information_barrier_segment').annotate({
            description: 'The type of the shield information barrier segment.',
            jsonSchemaExamples: ['shield_information_barrier_segment'],
          }),
        ),
      }).annotate({
        description: 'The `type` and `id` of the requested\nshield information barrier segment.',
      }),
    ),
    user: Schema.optionalKey(
      (() => {
        const M0 = UserBaseSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'The `type` and `id` of the requested shield information barrier segment member.',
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
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'ISO date time string when this shield\ninformation barrier object was created.',
        jsonSchemaExamples: ['2020-06-26T18:44:45.869Z'],
      }),
    ),
    created_by: Schema.optionalKey(
      (() => {
        const M0 = UserBaseSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The user who created this shield information barrier segment member.',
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
    updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'ISO date time string when this\nshield information barrier segment Member was updated.',
        jsonSchemaExamples: ['2020-07-26T18:44:45.869Z'],
      }),
    ),
    updated_by: Schema.optionalKey(
      (() => {
        const M0 = UserBaseSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The user that updated this shield information barrier segment Member.',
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
})()
  .annotate({
    description:
      'A standard representation of a\nshield information barrier segment member object.',
  })
  .annotate({ identifier: 'ShieldInformationBarrierSegmentMember' })

export type ShieldInformationBarrierSegmentMember = Schema.Schema.Type<
  typeof ShieldInformationBarrierSegmentMemberSchema
>

export const ShieldInformationBarrierSegmentMembersSchema = Schema.Struct({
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
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(ShieldInformationBarrierSegmentMemberSchema).annotate({
        description: 'A list of shield information\nbarrier segment members.',
      }),
    ),
  }).fields,
})
  .annotate({ description: 'List of Shield Information Barrier Member objects.' })
  .annotate({ identifier: 'ShieldInformationBarrierSegmentMembers' })

export type ShieldInformationBarrierSegmentMembers = Schema.Schema.Type<
  typeof ShieldInformationBarrierSegmentMembersSchema
>

export const ShieldInformationBarrierSegmentRestrictionBaseSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.optionalKey(
      Schema.Literal('shield_information_barrier_segment_restriction').annotate({
        description: 'Shield information barrier segment restriction.',
        jsonSchemaExamples: ['shield_information_barrier_segment_restriction'],
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier for the\nshield information barrier segment restriction.',
        jsonSchemaExamples: ['11446498'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      ['shield_information_barrier_segment', 'restricted_segment'].every((key) => key in input),
    ),
  )
  .annotate({
    description:
      'A base representation of\na segment restriction object for\nthe shield information barrier.',
  })
  .annotate({ identifier: 'ShieldInformationBarrierSegmentRestriction--Base' })

export type ShieldInformationBarrierSegmentRestrictionBase = Schema.Schema.Type<
  typeof ShieldInformationBarrierSegmentRestrictionBaseSchema
>

export const ShieldInformationBarrierSegmentRestrictionMiniSchema = (() => {
  const M0 = ShieldInformationBarrierSegmentRestrictionBaseSchema
  const M1 = Schema.Struct({
    shield_information_barrier_segment: Schema.optionalKey(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The ID reference of the\nrequesting shield information barrier segment.',
            jsonSchemaExamples: ['1910967'],
          }),
        ),
        type: Schema.optionalKey(
          Schema.Literal('shield_information_barrier_segment').annotate({
            description: 'The type of the shield information barrier segment.',
            jsonSchemaExamples: ['shield_information_barrier_segment'],
          }),
        ),
      }).annotate({
        description: 'The `type` and `id` of the\nrequested shield information barrier segment.',
      }),
    ),
    restricted_segment: Schema.optionalKey(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The ID reference of the\nrestricted shield information barrier segment.',
            jsonSchemaExamples: ['1910967'],
          }),
        ),
        type: Schema.optionalKey(
          Schema.Literal('shield_information_barrier_segment').annotate({
            description: 'The type of the shield information segment.',
            jsonSchemaExamples: ['shield_information_barrier_segment'],
          }),
        ),
      }).annotate({
        description: 'The `type` and `id` of the\nrestricted shield information barrier segment.',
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
})()
  .annotate({
    description:
      'A mini representation of\na segment restriction object for\nthe shield information barrier.',
  })
  .annotate({ identifier: 'ShieldInformationBarrierSegmentRestriction--Mini' })

export type ShieldInformationBarrierSegmentRestrictionMini = Schema.Schema.Type<
  typeof ShieldInformationBarrierSegmentRestrictionMiniSchema
>

export const ShieldInformationBarrierSegmentRestrictionSchema = (() => {
  const M0 = ShieldInformationBarrierSegmentRestrictionMiniSchema
  const M1 = Schema.Struct({
    shield_information_barrier: Schema.optionalKey(ShieldInformationBarrierBaseSchema),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'ISO date time string when this\nshield information barrier\nSegment Restriction object was created.',
        jsonSchemaExamples: ['2020-06-26T18:44:45.869Z'],
      }),
    ),
    created_by: Schema.optionalKey(
      (() => {
        const M0 = UserBaseSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The user who created this shield information barrier segment Restriction.',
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
    updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'ISO date time string when this\nshield information barrier segment\nRestriction was updated.',
        jsonSchemaExamples: ['2020-07-26T18:44:45.869Z'],
      }),
    ),
    updated_by: Schema.optionalKey(
      (() => {
        const M0 = UserBaseSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The user that updated this shield information barrier segment Restriction.',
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
})()
  .annotate({
    description:
      'A standard representation of a\nsegment restriction of a shield information barrier\nobject.',
  })
  .annotate({ identifier: 'ShieldInformationBarrierSegmentRestriction' })

export type ShieldInformationBarrierSegmentRestriction = Schema.Schema.Type<
  typeof ShieldInformationBarrierSegmentRestrictionSchema
>

export const ShieldInformationBarrierSegmentRestrictionsSchema = Schema.Struct({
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
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(ShieldInformationBarrierSegmentRestrictionSchema).annotate({
        description: 'A list of shield information barrier\nsegment restriction objects.',
      }),
    ),
  }).fields,
})
  .annotate({ description: 'List of shield information barrier segment restriction objects.' })
  .annotate({ identifier: 'ShieldInformationBarrierSegmentRestrictions' })

export type ShieldInformationBarrierSegmentRestrictions = Schema.Schema.Type<
  typeof ShieldInformationBarrierSegmentRestrictionsSchema
>

export const ShieldInformationBarrierSegmentsSchema = Schema.Struct({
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
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(ShieldInformationBarrierSegmentSchema).annotate({
        description: 'A list of shield information barrier\nsegments.',
      }),
    ),
  }).fields,
})
  .annotate({ description: 'List of Shield Information Barrier Segment objects.' })
  .annotate({ identifier: 'ShieldInformationBarrierSegments' })

export type ShieldInformationBarrierSegments = Schema.Schema.Type<
  typeof ShieldInformationBarrierSegmentsSchema
>

export const SignRequestPrefillTagSchema = Schema.Struct({
  document_tag_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'This references the ID of a specific tag contained in a file of the signature request.',
      jsonSchemaExamples: ['1234'],
    }),
  ),
  text_value: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Text prefill value.',
      jsonSchemaExamples: ['text'],
    }),
  ),
  checkbox_value: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Checkbox prefill value.',
      jsonSchemaExamples: [true],
    }),
  ),
  date_value: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: 'Date prefill value.', jsonSchemaExamples: ['2021-04-26'] }),
  ),
})
  .annotate({
    description:
      'Prefill tags are used to prefill placeholders with signer input data. Only\none value field can be included.',
  })
  .annotate({ identifier: 'SignRequestPrefillTag' })

export type SignRequestPrefillTag = Schema.Schema.Type<typeof SignRequestPrefillTagSchema>

export const SignRequestBaseSchema = Schema.Struct({
  is_document_preparation_needed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the sender should receive a `prepare_url` in the response to complete document preparation using the UI.',
      jsonSchemaExamples: [true],
    }),
  ),
  redirect_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'When specified, the signature request will be redirected to this url when a document is signed.',
      jsonSchemaExamples: ['https://www.example.com'],
    }),
  ),
  declined_redirect_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The uri that a signer will be redirected to after declining to sign a document.',
      jsonSchemaExamples: ['https://declined-redirect.com'],
    }),
  ),
  are_text_signatures_enabled: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description: 'Disables the usage of signatures generated by typing (text).',
    jsonSchemaExamples: [true],
  }),
  email_subject: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Subject of sign request email. This is cleaned by sign request. If this field is not passed, a default subject will be used.',
      jsonSchemaExamples: ['Sign Request from Acme'],
    }),
  ),
  email_message: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Message to include in sign request email. The field is cleaned through sanitization of specific characters. However, some html tags are allowed. Links included in the message are also converted to hyperlinks in the email. The message may contain the following html tags including `a`, `abbr`, `b`, `blockquote`, `code`, `em`, `i`, `ul`, `li`, `ol`, and `strong`. Be aware that when the text to html ratio is too high, the email may end up in spam filters. Custom styles on these tags are not allowed. If this field is not passed, a default message will be used.',
      jsonSchemaExamples: ['Hello! Please sign the document below'],
    }),
  ),
  are_reminders_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Reminds signers to sign a document on day 3, 8, 13 and 18. Reminders are only sent to outstanding signers.',
      jsonSchemaExamples: [true],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the signature request.',
      jsonSchemaExamples: ['name'],
    }),
  ),
  prefill_tags: Schema.optionalKey(
    Schema.Array(SignRequestPrefillTagSchema).annotate({
      description:
        "When a document contains sign-related tags in the content, you can prefill them using this `prefill_tags` by referencing the 'id' of the tag as the `external_id` field of the prefill tag.",
    }),
  ),
  days_valid: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(730),
      ),
    ).annotate({
      description:
        'Set the number of days after which the created signature request will automatically expire if not completed. By default, we do not apply any expiration date on signature requests, and the signature request does not expire.',
      jsonSchemaExamples: [2],
    }),
  ),
  external_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'This can be used to reference an ID in an external system that the sign request is related to.',
      jsonSchemaExamples: ['123'],
    }),
  ),
  template_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'When a signature request is created from a template this field will indicate the id of that template.',
      jsonSchemaExamples: ['123075213-af2c8822-3ef2-4952-8557-52d69c2fe9cb'],
    }),
  ),
  external_system_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Used as an optional system name to appear in the signature log next to the signers who have been assigned the `embed_url_external_id`.',
      jsonSchemaExamples: ['Box'],
    }),
  ),
  request_flow: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The flow type of the sign request. Values can include `standard` or `cfr11`.\nWhen not specified during creation, a default is chosen based on admin settings.',
      jsonSchemaExamples: ['standard'],
    }),
  ),
})
  .annotate({ description: 'A standard representation of a signature request object.' })
  .annotate({ identifier: 'SignRequest--Base' })

export type SignRequestBase = Schema.Schema.Type<typeof SignRequestBaseSchema>

export const SignRequestSignerVerificationMethodLoginSchema = Schema.Struct({
  type: Schema.Literal('login').annotate({
    description: 'The type of verification method.',
    jsonSchemaExamples: ['login'],
  }),
})
  .annotate({
    description:
      'When used as a verification method the signer will need to \nlog in to a Box account before signing the request. If the \nsigner does not have an existing account, they will have the \noption to create a free Box account.',
  })
  .annotate({ identifier: 'SignRequestSignerVerificationMethodLogin' })

export type SignRequestSignerVerificationMethodLogin = Schema.Schema.Type<
  typeof SignRequestSignerVerificationMethodLoginSchema
>

export const SignRequestSignerVerificationMethodPhoneSMSSchema = Schema.Struct({
  type: Schema.Literal('phone').annotate({
    description: 'The type of verification method.',
    jsonSchemaExamples: ['phone'],
  }),
  phone_number: Schema.String.annotate({
    description: 'The phone number to where the message will be sent.',
    jsonSchemaExamples: ['+316314578901'],
  }),
})
  .annotate({
    description:
      'When used as a verification method, prior to signing the document, \nthe signer will have to verify themselves using two-factor \nauthentication by receiving an SMS message on their phone.',
  })
  .annotate({ identifier: 'SignRequestSignerVerificationMethodPhoneSMS' })

export type SignRequestSignerVerificationMethodPhoneSMS = Schema.Schema.Type<
  typeof SignRequestSignerVerificationMethodPhoneSMSSchema
>

export const SignRequestSignerVerificationMethodCacPivSchema = Schema.Struct({
  type: Schema.Literal('cac_piv').annotate({
    description: 'The type of verification method.',
    jsonSchemaExamples: ['cac_piv'],
  }),
})
  .annotate({
    description:
      'The verification method to be used when user has to verify themselves using a CAC/PIV smart-card.',
  })
  .annotate({ identifier: 'SignRequestSignerVerificationMethodCacPiv' })

export type SignRequestSignerVerificationMethodCacPiv = Schema.Schema.Type<
  typeof SignRequestSignerVerificationMethodCacPivSchema
>

export const SignRequestSignerVerificationMethodSchema = Schema.Union([
  SignRequestSignerVerificationMethodLoginSchema,
  SignRequestSignerVerificationMethodPhoneSMSSchema,
  SignRequestSignerVerificationMethodCacPivSchema,
])
  .annotate({
    description:
      'A verification method for a signer in a Sign Request. \nThis property can be used instead of the `login_required` and `verification_phone_number` properties.\nIf this property is used, the `login_required` and `verification_phone_number` properties will be ignored.',
  })
  .annotate({ identifier: 'SignRequestSignerVerificationMethod' })

export type SignRequestSignerVerificationMethod = Schema.Schema.Type<
  typeof SignRequestSignerVerificationMethodSchema
>

export const SignRequestCreateSignerSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Email address of the signer.\nThe email address of the signer is required when making signature requests, except when using templates that are configured to include emails.',
      jsonSchemaExamples: ['example@gmail.com'],
    }),
  ),
  role: Schema.Literals(['signer', 'approver', 'final_copy_reader'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('signer')))
    .annotate({
      description:
        'Defines the role of the signer in the signature request. A `signer`\nmust sign the document and an `approver` must approve the document. A\n`final_copy_reader` only receives the final signed document and signing\nlog.',
      jsonSchemaExamples: ['signer'],
    }),
  is_in_person: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Used in combination with an embed URL for a sender. After the\nsender signs, they are redirected to the next `in_person` signer.',
      jsonSchemaExamples: [true],
    }),
  ),
  order: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Order of the signer.',
      jsonSchemaExamples: [2],
    }),
  ),
  embed_url_external_user_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'User ID for the signer in an external application responsible\nfor authentication when accessing the embed URL.',
      jsonSchemaExamples: ['1234'],
    }),
  ),
  redirect_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The URL that a signer will be redirected\nto after signing a document. Defining this URL\noverrides default or global redirect URL\nsettings for a specific signer.\nIf no declined redirect URL is specified,\nthis URL will be used for decline actions as well.',
      jsonSchemaExamples: ['https://example.com'],
    }),
  ),
  declined_redirect_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The URL that a signer will be redirect\nto after declining to sign a document.\nDefining this URL overrides default or global\ndeclined redirect URL settings for a specific signer.',
      jsonSchemaExamples: ['https://declined-example.com'],
    }),
  ),
  login_required: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'If set to true, the signer will need to log in to a Box account\nbefore signing the request. If the signer does not have\nan existing account, they will have the option to create\na free Box account.',
      jsonSchemaExamples: [true],
    }),
  ),
  verification_phone_number: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'If set, this phone number will be used to verify the signer\nvia two-factor authentication before they are able to sign the document.\nCannot be selected in combination with `login_required`.',
      jsonSchemaExamples: ['6314578901'],
    }),
  ),
  password: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'If set, the signer is required to enter the password before they are able\nto sign a document. This field is write only.',
      jsonSchemaExamples: ['SecretPassword123'],
      writeOnly: true,
    }),
  ),
  signer_group_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'If set, signers who have the same value will be assigned to the same input and to the same signer group.\nA signer group is not a Box Group. It is an entity that belongs to a Sign Request and can only be\nused/accessed within this Sign Request. A signer group is expected to have more than one signer.\nIf the provided value is only used for one signer, this value will be ignored and request will be handled\nas it was intended for an individual signer. The value provided can be any string and only used to\ndetermine which signers belongs to same group. A successful response will provide a generated UUID value\ninstead for signers in the same signer group.',
      jsonSchemaExamples: ['cd4ff89-8fc1-42cf-8b29-1890dedd26d7'],
    }),
  ),
  suppress_notifications: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'If true, no emails about the sign request are sent.\nThe `embed_url_external_user_id` parameter is required when using\n`suppress_notifications` for a signer.',
      jsonSchemaExamples: [false],
    }),
  ),
  language: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The language of the user, formatted in modified version of the\n[ISO 639-1](https://developer.box.com/guides/api-calls/language-codes) format.',
      jsonSchemaExamples: ['en'],
    }),
  ),
  verification_method: Schema.optionalKey(
    Schema.Union([
      SignRequestSignerVerificationMethodSchema,
      Schema.NullOr(
        Schema.StructWithRest(Schema.Struct({}), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
      ).annotate({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
    ]).annotate({
      description: 'The verification method for the signer.',
      jsonSchemaExamples: [{ type: 'login' }],
    }),
  ),
})
  .annotate({
    description: 'The schema for a Signer object used in\nfor creating a Box Sign request object.',
  })
  .annotate({ identifier: 'SignRequestCreateSigner' })

export type SignRequestCreateSigner = Schema.Schema.Type<typeof SignRequestCreateSignerSchema>

export const SignRequestSignerInputEmailValidationSchema = Schema.Struct({
  validation_type: Schema.Literal('email').annotate({
    description: 'Validates that the text input is an email address.',
    jsonSchemaExamples: ['email'],
  }),
})
  .annotate({
    description:
      'Specifies the formatting rules that signers must follow for text field inputs.\nIf set, this validation is mandatory.',
  })
  .annotate({ identifier: 'SignRequestSignerInputEmailValidation' })

export type SignRequestSignerInputEmailValidation = Schema.Schema.Type<
  typeof SignRequestSignerInputEmailValidationSchema
>

export const SignRequestSignerInputCustomValidationSchema = Schema.Struct({
  validation_type: Schema.Literal('custom').annotate({
    description:
      'Defines the validation format for the text input as custom.\nA custom regular expression is used for validation.',
    jsonSchemaExamples: ['custom'],
  }),
  custom_regex: Schema.NullOr(Schema.String).annotate({
    description: 'Regular expression used for validation.',
    jsonSchemaExamples: ['(^[a-zA-Z0-9._%+-]+)'],
  }),
  custom_error_message: Schema.NullOr(Schema.String).annotate({
    description: 'Error message shown if input fails custom regular expression validation.',
    jsonSchemaExamples: ['Please enter a valid value.'],
  }),
})
  .annotate({
    description:
      'Specifies the custom validation rules for a text field input by the signer.\nIf set, this validation is mandatory.',
  })
  .annotate({ identifier: 'SignRequestSignerInputCustomValidation' })

export type SignRequestSignerInputCustomValidation = Schema.Schema.Type<
  typeof SignRequestSignerInputCustomValidationSchema
>

export const SignRequestSignerInputZIPValidationSchema = Schema.Struct({
  validation_type: Schema.Literal('zip').annotate({
    description: 'Validates that the text input is a ZIP code.',
    jsonSchemaExamples: ['zip'],
  }),
})
  .annotate({
    description:
      'Specifies the validation rules for a text field input by the signer.\nIf set, this validation is mandatory.',
  })
  .annotate({ identifier: 'SignRequestSignerInputZIPValidation' })

export type SignRequestSignerInputZIPValidation = Schema.Schema.Type<
  typeof SignRequestSignerInputZIPValidationSchema
>

export const SignRequestSignerInputZIP4ValidationSchema = Schema.Struct({
  validation_type: Schema.Literal('zip_4').annotate({
    description: 'Validates that the text input is a ZIP+4 code.',
    jsonSchemaExamples: ['zip_4'],
  }),
})
  .annotate({
    description:
      'Specifies the validation rules for a text field input by the signer.\nIf set, this validation is mandatory.',
  })
  .annotate({ identifier: 'SignRequestSignerInputZIP4Validation' })

export type SignRequestSignerInputZIP4Validation = Schema.Schema.Type<
  typeof SignRequestSignerInputZIP4ValidationSchema
>

export const SignRequestSignerInputZIPJPValidationSchema = Schema.Struct({
  validation_type: Schema.Literal('zip_jp').annotate({
    description: 'Validates that the text input is a Japanese ZIP code.',
    jsonSchemaExamples: ['zip_jp'],
  }),
})
  .annotate({
    description:
      'Specifies the validation rules for a text field input by the signer.\nIf set, this validation is mandatory.',
  })
  .annotate({ identifier: 'SignRequestSignerInputZIPJPValidation' })

export type SignRequestSignerInputZIPJPValidation = Schema.Schema.Type<
  typeof SignRequestSignerInputZIPJPValidationSchema
>

export const SignRequestSignerInputSSNValidationSchema = Schema.Struct({
  validation_type: Schema.Literal('ssn').annotate({
    description: 'Validates that the text input is a Social Security Number (SSN).',
    jsonSchemaExamples: ['ssn'],
  }),
})
  .annotate({
    description:
      'Specifies the validation rules for a text field input by the signer.\nIf set, this validation is mandatory.',
  })
  .annotate({ identifier: 'SignRequestSignerInputSSNValidation' })

export type SignRequestSignerInputSSNValidation = Schema.Schema.Type<
  typeof SignRequestSignerInputSSNValidationSchema
>

export const SignRequestSignerInputNumberWithPeriodValidationSchema = Schema.Struct({
  validation_type: Schema.optionalKey(
    Schema.Literal('number_with_period').annotate({
      description:
        'Validates that the text input uses a number format with a period as the decimal separator (for example, 1.23).',
      jsonSchemaExamples: ['number_with_period'],
    }),
  ),
})
  .annotate({
    description:
      'Specifies the number with period formatting rules for a text field input by the signer.\nIf set, this validation is mandatory.',
  })
  .annotate({ identifier: 'SignRequestSignerInputNumberWithPeriodValidation' })

export type SignRequestSignerInputNumberWithPeriodValidation = Schema.Schema.Type<
  typeof SignRequestSignerInputNumberWithPeriodValidationSchema
>

export const SignRequestSignerInputNumberWithCommaValidationSchema = Schema.Struct({
  validation_type: Schema.optionalKey(
    Schema.Literal('number_with_comma').annotate({
      description:
        'Validates that the text input uses a number format with a comma as the decimal separator (for example, 1,23).',
      jsonSchemaExamples: ['number_with_comma'],
    }),
  ),
})
  .annotate({
    description:
      'Specifies the number with comma formatting rules for a text field input by the signer.\nIf set, this validation is mandatory.',
  })
  .annotate({ identifier: 'SignRequestSignerInputNumberWithCommaValidation' })

export type SignRequestSignerInputNumberWithCommaValidation = Schema.Schema.Type<
  typeof SignRequestSignerInputNumberWithCommaValidationSchema
>

export const SignRequestSignerInputDateISOValidationSchema = Schema.Struct({
  validation_type: Schema.optionalKey(
    Schema.Literal('date_iso').annotate({
      description: 'Validates that the text input uses the ISO date format `YYYY-MM-DD`.',
      jsonSchemaExamples: ['date_iso'],
    }),
  ),
})
  .annotate({
    description:
      'Specifies the ISO date formatting rules for a text field input by the signer. \nIf set, this validation is mandatory. \nThe date format follows `YYYY-MM-DD` pattern.',
  })
  .annotate({ identifier: 'SignRequestSignerInputDateISOValidation' })

export type SignRequestSignerInputDateISOValidation = Schema.Schema.Type<
  typeof SignRequestSignerInputDateISOValidationSchema
>

export const SignRequestSignerInputDateUSValidationSchema = Schema.Struct({
  validation_type: Schema.optionalKey(
    Schema.Literal('date_us').annotate({
      description: 'Validates that the text input uses the US date format `MM/DD/YYYY`.',
      jsonSchemaExamples: ['date_us'],
    }),
  ),
})
  .annotate({
    description:
      'Specifies the US date formatting rules for a text field input by the signer. \nIf set, this validation is mandatory. \nThe date format follows `MM/DD/YYYY` pattern.',
  })
  .annotate({ identifier: 'SignRequestSignerInputDateUSValidation' })

export type SignRequestSignerInputDateUSValidation = Schema.Schema.Type<
  typeof SignRequestSignerInputDateUSValidationSchema
>

export const SignRequestSignerInputDateEUValidationSchema = Schema.Struct({
  validation_type: Schema.optionalKey(
    Schema.Literal('date_eu').annotate({
      description: 'Validates that the text input uses the European date format `DD/MM/YYYY`.',
      jsonSchemaExamples: ['date_eu'],
    }),
  ),
})
  .annotate({
    description:
      'Specifies the date formatting rules used in Europe for a text field input by the signer. \nIf set, this validation is mandatory. \nThe date format follows `DD/MM/YYYY` pattern.',
  })
  .annotate({ identifier: 'SignRequestSignerInputDateEUValidation' })

export type SignRequestSignerInputDateEUValidation = Schema.Schema.Type<
  typeof SignRequestSignerInputDateEUValidationSchema
>

export const SignRequestSignerInputDateAsiaValidationSchema = Schema.Struct({
  validation_type: Schema.optionalKey(
    Schema.Literal('date_asia').annotate({
      description: 'Validates that the text input uses the Asian date format `YYYY/MM/DD`.',
      jsonSchemaExamples: ['date_asia'],
    }),
  ),
})
  .annotate({
    description:
      'Specifies the date formatting rules used in Asia for a text field input by the signer. \nIf set, this validation is mandatory. \nThe date format follows `YYYY/MM/DD` pattern.',
  })
  .annotate({ identifier: 'SignRequestSignerInputDateAsiaValidation' })

export type SignRequestSignerInputDateAsiaValidation = Schema.Schema.Type<
  typeof SignRequestSignerInputDateAsiaValidationSchema
>

export const SignRequestSignerInputValidationSchema = Schema.Union([
  SignRequestSignerInputEmailValidationSchema,
  SignRequestSignerInputCustomValidationSchema,
  SignRequestSignerInputZIPValidationSchema,
  SignRequestSignerInputZIP4ValidationSchema,
  SignRequestSignerInputZIPJPValidationSchema,
  SignRequestSignerInputSSNValidationSchema,
  SignRequestSignerInputNumberWithPeriodValidationSchema,
  SignRequestSignerInputNumberWithCommaValidationSchema,
  SignRequestSignerInputDateISOValidationSchema,
  SignRequestSignerInputDateUSValidationSchema,
  SignRequestSignerInputDateEUValidationSchema,
  SignRequestSignerInputDateAsiaValidationSchema,
])
  .annotate({
    description:
      'Specifies the formatting rules that signers must follow for text field inputs.\nIf set, this validation is mandatory. \nThe format can be selected from a predefined list of options (e.g., email, phone number, date) or\ndefined using a custom regular expression.',
  })
  .annotate({ identifier: 'SignRequestSignerInputValidation' })

export type SignRequestSignerInputValidation = Schema.Schema.Type<
  typeof SignRequestSignerInputValidationSchema
>

export const SignRequestSignerInputSchema = (() => {
  const M0 = SignRequestPrefillTagSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(
      Schema.Literals(['signature', 'date', 'text', 'checkbox', 'radio', 'dropdown']).annotate({
        description: 'Type of input.',
        jsonSchemaExamples: ['text'],
      }),
    ),
    content_type: Schema.optionalKey(
      Schema.Literals([
        'signature',
        'initial',
        'stamp',
        'date',
        'checkbox',
        'text',
        'full_name',
        'first_name',
        'last_name',
        'company',
        'title',
        'email',
        'attachment',
        'radio',
        'dropdown',
      ]).annotate({ description: 'Content type of input.', jsonSchemaExamples: ['signature'] }),
    ),
    page_index: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Index of page that the input is on.',
        jsonSchemaExamples: [4],
      }),
    ),
    read_only: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates whether this input is read-only (cannot be modified by signers).',
        jsonSchemaExamples: [true],
      }),
    ),
    validation: Schema.optionalKey(
      Schema.Union([
        SignRequestSignerInputValidationSchema,
        Schema.NullOr(
          Schema.StructWithRest(Schema.Struct({}), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
        ).annotate({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
      ]).annotate({
        description:
          'Specifies the formatting rules that signers must follow for text field inputs.\nIf set, this validation is mandatory.',
        jsonSchemaExamples: [{ validation_type: 'email' }],
      }),
    ),
    reason: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          "The reason for the signer's input, applicable to signature or initial content types\nin a `cfr11` request flow. The value is `null` when not applicable.",
        jsonSchemaExamples: ['I read and approve this document'],
      }),
    ),
    is_validated: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          "Indicates whether the signer's input has been validated through re-authentication.\nApplicable only for signature or initial content types in a `cfr11` request flow.\nThe value is `null` for standard request flows or non-applicable input types.",
        jsonSchemaExamples: [true],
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
})()
  .annotate({ description: 'Input created by a Signer on a Sign Request.' })
  .annotate({ identifier: 'SignRequestSignerInput' })

export type SignRequestSignerInput = Schema.Schema.Type<typeof SignRequestSignerInputSchema>

export const SignRequestSignerAttachmentSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Identifier of the attachment file.',
      jsonSchemaExamples: ['12345'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Display name of the attachment file.',
      jsonSchemaExamples: ['proof_of_identity.pdf'],
    }),
  ),
})
  .annotate({ description: 'Metadata describing a file uploaded by a signer as an attachment.' })
  .annotate({ identifier: 'SignRequestSignerAttachment' })

export type SignRequestSignerAttachment = Schema.Schema.Type<
  typeof SignRequestSignerAttachmentSchema
>

export const SignRequestSignerSchema = (() => {
  const M0 = SignRequestCreateSignerSchema
  const M1 = Schema.Struct({
    has_viewed_document: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Set to `true` if the signer views the document.',
        jsonSchemaExamples: [true],
        readOnly: true,
      }),
    ),
    signer_decision: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          type: Schema.optionalKey(
            Schema.Literals(['signed', 'declined']).annotate({
              description: 'Type of decision made by the signer.',
              jsonSchemaExamples: ['signed'],
            }),
          ),
          finalized_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Date and Time that the decision was made.',
              jsonSchemaExamples: ['2021-04-26T08:12:13.982Z'],
            }),
          ),
          additional_info: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Additional info about the decision, such as the decline reason from the signer.',
              jsonSchemaExamples: ['Requesting changes before signing.'],
            }),
          ),
        }),
      ).annotate({ description: 'Final decision made by the signer.' }),
    ),
    inputs: Schema.optionalKey(
      Schema.Array(SignRequestSignerInputSchema).annotate({ readOnly: true }),
    ),
    embed_url: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'URL to direct a signer to for signing.',
        jsonSchemaExamples: ['https://example.com'],
        readOnly: true,
      }),
    ),
    iframeable_embed_url: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'This URL is specifically designed for\nsigning documents within an HTML `iframe` tag.\nIt will be returned in the response\nonly if the `embed_url_external_user_id`\nparameter was passed in the\n`create Box Sign request` call.',
        jsonSchemaExamples: [
          'https://app.box.com/embed/sign/document/gfhr4222-a331-494b-808b-79bc7f3992a3/f14d7098-a331-494b-808b-79bc7f3992a4',
        ],
      }),
    ),
    attachments: Schema.optionalKey(
      Schema.NullOr(Schema.Array(SignRequestSignerAttachmentSchema)).annotate({
        description: 'Attachments that the signer uploaded.',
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
})()
  .annotate({
    description: 'The schema for a Signer object used\non the body of a Box Sign request object.',
  })
  .annotate({ identifier: 'SignRequestSigner' })

export type SignRequestSigner = Schema.Schema.Type<typeof SignRequestSignerSchema>

export const SignRequestSchema = (() => {
  const M0 = SignRequestBaseSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(
      Schema.Literal('sign-request').annotate({
        description: 'The value will always be `sign-request`.',
        jsonSchemaExamples: ['sign-request'],
      }),
    ),
    source_files: Schema.optionalKey(
      Schema.Array(FileBaseSchema).annotate({
        description:
          'List of files to create a signing document from. This is currently limited to ten files. Only the ID and type fields are required for each file.',
      }),
    ),
    signers: Schema.optionalKey(
      Schema.Array(SignRequestSignerSchema).annotate({
        description: 'Array of signers for the signature request.',
      }),
    ),
    signature_color: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Force a specific color for the signature (blue, black, or red).',
        jsonSchemaExamples: ['blue'],
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Box Sign request ID.',
        jsonSchemaExamples: ['12345'],
      }),
    ),
    prepare_url: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'This URL is returned if `is_document_preparation_needed` is\nset to `true` in the request. The parameter is used to prepare\nthe signature request\nusing the UI. The signature request is not\nsent until the preparation\nphase is complete.',
        jsonSchemaExamples: ['https://prepareurl.com'],
      }),
    ),
    signing_log: Schema.optionalKey(
      (() => {
        const M0 = FileMiniSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'Reference to a file that holds a log of all signer activity for\nthe request.',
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
    status: Schema.optionalKey(
      Schema.Literals([
        'converting',
        'created',
        'sent',
        'viewed',
        'signed',
        'cancelled',
        'declined',
        'error',
        'error_converting',
        'error_sending',
        'expired',
        'finalizing',
        'error_finalizing',
      ]).annotate({
        description: 'Describes the status of the signature request.',
        jsonSchemaExamples: ['converting'],
      }),
    ),
    sign_files: Schema.optionalKey(
      Schema.Struct({
        files: Schema.optionalKey(Schema.Array(FileMiniSchema)),
        is_ready_for_download: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Indicates whether the `sign_files` documents are processing\nand the PDFs may be out of date. A change to any document\nrequires processing on all `sign_files`. We\nrecommended waiting until processing is finished\n(and this value is true) before downloading the PDFs.',
            jsonSchemaExamples: [true],
          }),
        ),
      }).annotate({
        description:
          'List of files that will be signed, which are copies of the original\nsource files. A new version of these files are created as signers sign\nand can be downloaded at any point in the signing process.',
      }),
    ),
    auto_expire_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'Uses `days_valid` to calculate the date and time, in GMT, the sign request will expire if unsigned.',
        jsonSchemaExamples: ['2021-04-26T08:12:13.982Z'],
      }),
    ),
    parent_folder: Schema.optionalKey(
      (() => {
        const M0 = FolderMiniSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'The destination folder to place final, signed document and signing\nlog.\n\nWhen this value was not passed in when the signature request was\ncreated, then we will use a default folder which is either the parent\nfolder of the first source file in the payload if we have the permission\nto upload to that folder or a folder called "My Sign Requests".',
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
    collaborator_level: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The collaborator level of the user to the sign request. Values can include "owner", "editor", and "viewer".',
        jsonSchemaExamples: ['owner'],
      }),
    ),
    short_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Short identifier for the sign request.',
        jsonSchemaExamples: ['SR-12345'],
      }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'Timestamp marking when the sign request was created.',
        jsonSchemaExamples: ['2025-02-01T12:00:00Z'],
      }),
    ),
    finished_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'Timestamp indicating when all signing actions completed.',
        jsonSchemaExamples: ['2025-02-02T12:00:00Z'],
      }),
    ),
    error_code: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'When the sign request is in an error state, identifies the specific\nreason. Null when no error code applies.',
        jsonSchemaExamples: ['cfr11_validation_failed'],
        readOnly: true,
      }),
    ),
    sender_email: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The email address of the sender of the sign request.',
        jsonSchemaExamples: ['sender@box.com'],
      }),
    ),
    sender_id: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description: 'The user ID of the sender of the sign request.',
        jsonSchemaExamples: [12345],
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
})()
  .annotate({ description: 'A Box Sign request object.' })
  .annotate({ identifier: 'SignRequest' })

export type SignRequest = Schema.Schema.Type<typeof SignRequestSchema>

export const SignRequestCancelRequestSchema = Schema.Struct({
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An optional reason for cancelling the sign request.',
      jsonSchemaExamples: ['Project cancelled'],
    }),
  ),
})
  .annotate({ description: 'Request body for cancelling a sign request.' })
  .annotate({ identifier: 'SignRequestCancelRequest' })

export type SignRequestCancelRequest = Schema.Schema.Type<typeof SignRequestCancelRequestSchema>

export const SignRequestCreateRequestSchema = (() => {
  const M0 = SignRequestBaseSchema
  const M1 = Schema.Struct({
    source_files: Schema.optionalKey(
      Schema.NullOr(Schema.Array(FileBaseSchema).check(Schema.isMaxLength(10))).annotate({
        description:
          'List of files to create a signing document from. This is currently limited to ten files. Only the ID and type fields are required for each file.',
      }),
    ),
    signature_color: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['blue', 'black', 'red'])).annotate({
        description: 'Force a specific color for the signature (blue, black, or red).',
        jsonSchemaExamples: ['blue'],
      }),
    ),
    signers: Schema.optionalKey(
      Schema.Array(SignRequestCreateSignerSchema).annotate({
        description:
          'Array of signers for the signature request. 35 is the\nmax number of signers permitted.\n\n**Note**: It may happen that some signers belong to conflicting [segments](https://developer.box.com/reference/resources/shield-information-barrier-segment-member) (user groups).\nThis means that due to the security policies, users are assigned to segments to prevent exchanges or communication that could lead to ethical conflicts.\nIn such a case, an attempt to send the sign request will result in an error.\n\nRead more about [segments and ethical walls](https://support.box.com/hc/en-us/articles/9920431507603-Understanding-Information-Barriers#h_01GFVJEHQA06N7XEZ4GCZ9GFAQ).',
      }),
    ),
    parent_folder: Schema.optionalKey(
      (() => {
        const M0 = FolderMiniSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'The destination folder to place final, signed document and signing\nlog. Only `ID` and `type` fields are required. The root folder,\nfolder ID `0`, cannot be used and can also not be null.\n\nWhen this value is not passed in when the signature request, then\nwe will use a default folder which is either the parent folder of\nthe first source file in the payload if we have the permission to\nupload to that folder or a folder called "My Sign Requests".',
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
})()
  .annotate({ description: 'Creates a Box Sign request object.' })
  .annotate({ identifier: 'SignRequestCreateRequest' })

export type SignRequestCreateRequest = Schema.Schema.Type<typeof SignRequestCreateRequestSchema>

export const SignRequestsSchema = Schema.Struct({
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
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(SignRequestSchema).annotate({ description: 'A list of Box Sign requests.' }),
    ),
  }).fields,
})
  .annotate({
    description:
      'A standard representation of a signature request, as returned from any Box Sign\nAPI endpoints by default.',
  })
  .annotate({ identifier: 'SignRequests' })

export type SignRequests = Schema.Schema.Type<typeof SignRequestsSchema>

export const TemplateSignerInputSchema = (() => {
  const M0 = SignRequestPrefillTagSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(
      Schema.Literals([
        'signature',
        'date',
        'text',
        'checkbox',
        'attachment',
        'radio',
        'dropdown',
      ]).annotate({ description: 'Type of input.', jsonSchemaExamples: ['text'] }),
    ),
    content_type: Schema.optionalKey(
      Schema.Literals([
        'signature',
        'initial',
        'stamp',
        'date',
        'checkbox',
        'text',
        'full_name',
        'first_name',
        'last_name',
        'company',
        'title',
        'email',
        'attachment',
        'radio',
        'dropdown',
      ]).annotate({ description: 'Content type of input.', jsonSchemaExamples: ['text'] }),
    ),
    is_required: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether or not the input is required.',
        jsonSchemaExamples: [true],
      }),
    ),
    page_index: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Index of page that the input is on.',
        jsonSchemaExamples: [4],
      }),
    ),
    document_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Document identifier.',
        jsonSchemaExamples: ['123075213-eb54b537-8b25-445e-87c1-5a1c67d8cbd7'],
      }),
    ),
    dropdown_choices: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description:
          'When the input is of the type `dropdown` this\nvalues will be filled with all the\ndropdown options.',
        jsonSchemaExamples: [['Yes', 'No', 'Maybe']],
      }),
    ),
    group_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'When the input is of type `radio` they can be\ngrouped to gather with this identifier.',
        jsonSchemaExamples: ['da317330-225a-4c72-89ad-0d6dcaaf4df6'],
      }),
    ),
    coordinates: Schema.optionalKey(
      Schema.Struct({
        x: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'Relative x coordinate to the page the input is on, ranging from 0 to 1.',
            jsonSchemaExamples: [0.672258592471358],
          }),
        ),
        y: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'Relative y coordinate to the page the input is on, ranging from 0 to 1.',
            jsonSchemaExamples: [0.18654283173599448],
          }),
        ),
      }).annotate({ description: 'Where the input is located on a page.' }),
    ),
    dimensions: Schema.optionalKey(
      Schema.Struct({
        width: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'Relative width to the page the input is on, ranging from 0 to 1.',
            jsonSchemaExamples: [0.2618657937806874],
          }),
        ),
        height: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'Relative height to the page the input is on, ranging from 0 to 1.',
            jsonSchemaExamples: [0.05311728090109673],
          }),
        ),
      }).annotate({ description: 'The size of the input.' }),
    ),
    label: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The label field is used especially for text, attachment, radio, and checkbox type inputs.',
        jsonSchemaExamples: ['Legal name'],
      }),
    ),
    read_only: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates whether this input is read-only (cannot be modified by signers).',
        jsonSchemaExamples: [true],
      }),
    ),
    validation: Schema.optionalKey(
      Schema.Union([
        SignRequestSignerInputValidationSchema,
        Schema.NullOr(
          Schema.StructWithRest(Schema.Struct({}), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
        ).annotate({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
      ]).annotate({
        description:
          'Specifies the formatting rules that signers must follow for text field inputs.\nIf set, this validation is mandatory.',
        jsonSchemaExamples: [{ validation_type: 'email' }],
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
})()
  .annotate({ description: 'Input created by a Signer on a Template.' })
  .annotate({ identifier: 'TemplateSignerInput' })

export type TemplateSignerInput = Schema.Schema.Type<typeof TemplateSignerInputSchema>

export const TemplateSignerVerificationMethodLoginSchema = Schema.Struct({
  type: Schema.Literal('login').annotate({
    description: 'The type of verification method.',
    jsonSchemaExamples: ['login'],
  }),
})
  .annotate({
    description:
      'When used as a verification method the signer will need to \nlog in to a Box account before signing the request. If the \nsigner does not have an existing account, they will have the \noption to create a free Box account.',
  })
  .annotate({ identifier: 'TemplateSignerVerificationMethodLogin' })

export type TemplateSignerVerificationMethodLogin = Schema.Schema.Type<
  typeof TemplateSignerVerificationMethodLoginSchema
>

export const TemplateSignerVerificationMethodPhoneSMSSchema = Schema.Struct({
  type: Schema.Literal('phone').annotate({
    description: 'The type of verification method.',
    jsonSchemaExamples: ['phone'],
  }),
})
  .annotate({
    description:
      'When used as a verification method, prior to signing the document, \nthe signer will have to verify themselves using two-factor \nauthentication by receiving an SMS message on their phone.',
  })
  .annotate({ identifier: 'TemplateSignerVerificationMethodPhoneSMS' })

export type TemplateSignerVerificationMethodPhoneSMS = Schema.Schema.Type<
  typeof TemplateSignerVerificationMethodPhoneSMSSchema
>

export const TemplateSignerVerificationMethodCacPivSchema = Schema.Struct({
  type: Schema.Literal('cac_piv').annotate({
    description: 'The type of verification method.',
    jsonSchemaExamples: ['cac_piv'],
  }),
})
  .annotate({
    description:
      'The verification method to be used when user has to verify themselves using a CAC/PIV smart-card.',
  })
  .annotate({ identifier: 'TemplateSignerVerificationMethodCacPiv' })

export type TemplateSignerVerificationMethodCacPiv = Schema.Schema.Type<
  typeof TemplateSignerVerificationMethodCacPivSchema
>

export const TemplateSignerVerificationMethodSchema = Schema.Union([
  TemplateSignerVerificationMethodLoginSchema,
  TemplateSignerVerificationMethodPhoneSMSSchema,
  TemplateSignerVerificationMethodCacPivSchema,
])
  .annotate({
    description:
      'A verification method for a signer in a Sign Request Template.\nThis property can be used instead of the `login_required`, `is_phone_number_required` properties.\nIf this property is used, the `login_required` and `is_phone_number_required` properties will be ignored.',
  })
  .annotate({ identifier: 'TemplateSignerVerificationMethod' })

export type TemplateSignerVerificationMethod = Schema.Schema.Type<
  typeof TemplateSignerVerificationMethodSchema
>

export const TemplateSignerSchema = Schema.Struct({
  inputs: Schema.optionalKey(Schema.Array(TemplateSignerInputSchema).annotate({ readOnly: true })),
  email: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Email address of the signer.',
      jsonSchemaExamples: ['example@mail.com'],
    }),
  ),
  role: Schema.Literals(['signer', 'approver', 'final_copy_reader'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('signer')))
    .annotate({
      description:
        'Defines the role of the signer in the signature request. A role of\n`signer` needs to sign the document, a role `approver`\napproves the document and\na `final_copy_reader` role only\nreceives the final signed document and signing log.',
      jsonSchemaExamples: ['signer'],
    }),
  is_in_person: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Used in combination with an embed URL for a sender.\nAfter the sender signs, they will be\nredirected to the next `in_person` signer.',
      jsonSchemaExamples: [true],
    }),
  ),
  order: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Order of the signer.',
      jsonSchemaExamples: [2],
    }),
  ),
  signer_group_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'If provided, this value points signers that are assigned the same inputs and belongs to same signer group.\nA signer group is not a Box Group. It is an entity that belongs to the template itself and can only be used\nwithin Box Sign requests created from it.',
      jsonSchemaExamples: ['cd4ff89-8fc1-42cf-8b29-1890dedd26d7'],
    }),
  ),
  label: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A placeholder label for the signer set by the template creator to differentiate between signers.',
      jsonSchemaExamples: ['Jane Doe'],
    }),
  ),
  public_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An identifier for the signer. This can be used to identify a signer within the template.',
      jsonSchemaExamples: ['RJZYYVPR'],
    }),
  ),
  is_password_required: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'If true for signers with a defined email, the password provided when the template was created is used by default. \nIf true for signers without a specified / defined email, the creator needs to provide a password when using the template.',
      jsonSchemaExamples: [true],
    }),
  ),
  is_phone_number_required: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'If true for signers with a defined email, the phone number provided when the template was created is used by default. \nIf true for signers without a specified / defined email, the template creator needs to provide a phone number when creating a request.',
      jsonSchemaExamples: [true],
    }),
  ),
  login_required: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'If true, the signer is required to login to access the document.',
      jsonSchemaExamples: [true],
    }),
  ),
  verification_method: Schema.optionalKey(
    Schema.Union([
      TemplateSignerVerificationMethodSchema,
      Schema.NullOr(
        Schema.StructWithRest(Schema.Struct({}), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
      ).annotate({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
    ]).annotate({
      description: 'The verification method for the signer.',
      jsonSchemaExamples: [{ type: 'login' }],
    }),
  ),
})
  .annotate({ description: 'The schema for a Signer for Templates.' })
  .annotate({ identifier: 'TemplateSigner' })

export type TemplateSigner = Schema.Schema.Type<typeof TemplateSignerSchema>

export const SignTemplateSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('sign-template').annotate({
      description: 'The value will always be `sign-template`.',
      jsonSchemaExamples: ['sign-template'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Template identifier.',
      jsonSchemaExamples: ['4206996024-14944f75-c34b-478a-95a1-264b1ff80d35'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The name of the template.',
      jsonSchemaExamples: ['Official contract'],
    }),
  ),
  email_subject: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Subject of signature request email. This is cleaned by sign\nrequest. If this field is not passed, a default subject will be used.',
      jsonSchemaExamples: ['Sign Request from Acme'],
    }),
  ),
  email_message: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Message to include in signature request email. The field\nis cleaned through sanitization of specific characters. However,\nsome html tags are allowed. Links included in the\nmessage are also converted to hyperlinks in the email. The\nmessage may contain the following html tags including `a`, `abbr`,\n`acronym`, `b`, `blockquote`, `code`, `em`, `i`, `ul`, `li`, `ol`, and\n`strong`. Be aware that when the text\nto html ratio is too high, the email\nmay end up in spam filters. Custom styles on\nthese tags are not allowed.\nIf this field is not passed, a default message will be used.',
      jsonSchemaExamples: ['Hello! Please sign the document below'],
    }),
  ),
  days_valid: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(730),
      ),
    ).annotate({
      description:
        'Set the number of days after which the\ncreated signature request will automatically\nexpire if not completed. By default, we do\nnot apply any expiration date on signature\nrequests, and the signature request does not expire.',
      jsonSchemaExamples: [2],
    }),
  ),
  parent_folder: Schema.optionalKey(
    (() => {
      const M0 = FolderMiniSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The destination folder to place final, signed document and signing\nlog. Only `ID` and `type` fields are required. The root folder,\nfolder ID `0`, cannot be used.',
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
  source_files: Schema.optionalKey(
    Schema.Array(FileMiniSchema).annotate({
      description:
        'List of files to create a signing document from.\nOnly the ID and type fields are required\nfor each file.',
    }),
  ),
  are_fields_locked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the template input\nfields are editable or not.',
      jsonSchemaExamples: [false],
    }),
  ),
  are_options_locked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the template document options\nare editable or not,\nfor example renaming the document.',
      jsonSchemaExamples: [true],
    }),
  ),
  are_recipients_locked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the template signers are editable or not.',
      jsonSchemaExamples: [false],
    }),
  ),
  are_email_settings_locked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the template email settings are editable or not.',
      jsonSchemaExamples: [true],
    }),
  ),
  are_files_locked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the template files are editable or not.\nThis includes deleting or renaming template files.',
      jsonSchemaExamples: [true],
    }),
  ),
  signers: Schema.optionalKey(
    Schema.Array(TemplateSignerSchema).annotate({
      description:
        'Array of signers for the template.\n\n**Note**: It may happen that some signers specified in the template belong to conflicting [segments](https://developer.box.com/reference/resources/shield-information-barrier-segment-member) (user groups).\nThis means that due to the security policies, users are assigned to segments to prevent exchanges or communication that could lead to ethical conflicts.\nIn such a case, an attempt to send a sign request based on a template that lists signers in conflicting segments will result in an error.\n\nRead more about [segments and ethical walls](https://support.box.com/hc/en-us/articles/9920431507603-Understanding-Information-Barriers#h_01GFVJEHQA06N7XEZ4GCZ9GFAQ).',
    }),
  ),
  additional_info: Schema.optionalKey(
    Schema.Struct({
      non_editable: Schema.optionalKey(
        Schema.Array(
          Schema.Literals([
            'email_subject',
            'email_message',
            'name',
            'days_valid',
            'signers',
            'source_files',
          ]),
        ).annotate({
          description: 'Non editable fields.',
          jsonSchemaExamples: [['email_subject', 'name']],
        }),
      ),
      required: Schema.optionalKey(
        Schema.Struct({
          signers: Schema.optionalKey(
            Schema.Array(
              Schema.Array(Schema.Literal('email')).annotate({ jsonSchemaExamples: [['email']] }),
            ).annotate({
              description: 'Required signer fields.',
              jsonSchemaExamples: [[['email'], ['email']]],
            }),
          ),
        }).annotate({ description: 'Required fields.' }),
      ),
    }).annotate({
      description:
        'Additional information on which fields are\nrequired and which fields are not editable.',
    }),
  ),
  ready_sign_link: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        url: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The URL that can be sent to signers.',
            jsonSchemaExamples: [
              '"https://app.box.com/sign/\nready-sign-link/a1cdf2c7-fa81-4a67-8163-1e5f4dbe5178"',
            ],
          }),
        ),
        name: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Request name.',
            jsonSchemaExamples: ['Official contract'],
          }),
        ),
        instructions: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Extra instructions for all signers.',
            jsonSchemaExamples: ['Hello! Please sign the document below'],
          }),
        ),
        folder_id: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The destination folder to place final,\nsigned document and signing\nlog. Only `ID` and `type` fields are required.\nThe root folder,\nfolder ID `0`, cannot be used.',
            jsonSchemaExamples: ['12345'],
          }),
        ),
        is_notification_disabled: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether to disable notifications when\na signer has signed.',
            jsonSchemaExamples: [true],
          }),
        ),
        is_active: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether the ready sign link is enabled or not.',
            jsonSchemaExamples: [false],
          }),
        ),
      }),
    ).annotate({
      description:
        "Box's ready-sign link feature enables you to create a\nlink to a signature request that\nyou've created from a template. Use this link\nwhen you want to post a signature request\non a public form — such as an email, social media post,\nor web page — without knowing who the signers will be.\nNote: The ready-sign link feature is\nlimited to Enterprise Plus customers and not\navailable to Box Verified Enterprises.",
    }),
  ),
  custom_branding: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        company_name: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Name of the company.',
            jsonSchemaExamples: ['Corporation inc.'],
          }),
        ),
        logo_uri: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Custom branding logo URI in the form of a base64 image.',
            jsonSchemaExamples: [
              'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA\nAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A\n8AAQUBAScY42YAAAAASUVORK5CYII=',
            ],
          }),
        ),
        branding_color: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Custom branding color in hex.',
            jsonSchemaExamples: ['9E5E6F'],
          }),
        ),
        email_footer_text: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Content of the email footer.',
            jsonSchemaExamples: ['Contact email email@mail.com'],
          }),
        ),
      }),
    ).annotate({
      description: 'Custom branding applied to notifications\nand signature requests.',
    }),
  ),
  request_flow: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The sign flow of sign requests created from the template. Values can include `standard` or `cfr11`.',
      jsonSchemaExamples: ['standard'],
    }),
  ),
})
  .annotate({ description: 'A Box Sign template object.' })
  .annotate({ identifier: 'SignTemplate' })

export type SignTemplate = Schema.Schema.Type<typeof SignTemplateSchema>

export const SignTemplatesSchema = Schema.Struct({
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
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(SignTemplateSchema).annotate({ description: 'A list of templates.' }),
    ),
  }).fields,
})
  .annotate({
    description: 'A list of templates, as returned from any Box Sign\nAPI endpoints by default.',
  })
  .annotate({ identifier: 'SignTemplates' })

export type SignTemplates = Schema.Schema.Type<typeof SignTemplatesSchema>

export const TimelineSkillCardSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The optional date and time this card was created at.',
      jsonSchemaExamples: ['2018-04-13T13:53:23-07:00'],
    }),
  ),
  type: Schema.Literal('skill_card').annotate({
    description: 'The value will always be `skill_card`.',
    jsonSchemaExamples: ['skill_card'],
  }),
  skill_card_type: Schema.Literal('timeline').annotate({
    description: 'The value will always be `timeline`.',
    jsonSchemaExamples: ['timeline'],
  }),
  skill_card_title: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.String.annotate({
          description: 'An optional identifier for the title.',
          jsonSchemaExamples: ['Faces'],
        }),
      ),
      message: Schema.String.annotate({
        description: 'The actual title to show in the UI.',
        jsonSchemaExamples: ['Faces'],
      }),
    }).annotate({ description: 'The title of the card.' }),
  ),
  skill: Schema.Struct({
    type: Schema.Literal('service').annotate({
      description: 'The value will always be `service`.',
      jsonSchemaExamples: ['service'],
    }),
    id: Schema.String.annotate({
      description: 'A custom identifier that represent the service that\napplied this metadata.',
      jsonSchemaExamples: ['image-recognition-service'],
    }),
  }).annotate({ description: 'The service that applied this metadata.' }),
  invocation: Schema.Struct({
    type: Schema.Literal('skill_invocation').annotate({
      description: 'The value will always be `skill_invocation`.',
      jsonSchemaExamples: ['skill_invocation'],
    }),
    id: Schema.String.annotate({
      description:
        'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
      jsonSchemaExamples: ['image-recognition-service-123'],
    }),
  }).annotate({
    description:
      'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
  }),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'An total duration in seconds of the timeline.',
      jsonSchemaExamples: [1000],
    }),
  ),
  entries: Schema.Array(
    Schema.Struct({
      text: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The text of the entry. This would be the display\nname for an item being placed on the timeline, for example the name\nof the person who was detected in a video.',
          jsonSchemaExamples: ['John'],
        }),
      ),
      appears: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            start: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'The time in seconds when an\nentry should start appearing on a timeline.',
                jsonSchemaExamples: [1],
              }),
            ),
            end: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'The time in seconds when an\nentry should stop appearing on a timeline.',
                jsonSchemaExamples: [20],
              }),
            ),
          }).annotate({ description: 'The timestamp for an entry.' }),
        ).annotate({
          description:
            'Defines a list of timestamps for when this item should appear on the\ntimeline.',
        }),
      ),
      image_url: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The image to show on a for an entry that appears\non a timeline. This image URL is required for every entry.\n\nThe image will be shown in a\nlist of items (for example faces), and clicking\nthe image will show the user where that entry\nappears during the duration of this entry.',
          jsonSchemaExamples: ['https://example.com/image1.jpg'],
        }),
      ),
    }).annotate({ description: "An single item that's placed on multiple items on the timeline." }),
  ).annotate({ description: 'A list of entries on the timeline.' }),
})
  .annotate({
    description: 'A Box Skill metadata card that places a list of images on a\ntimeline.',
  })
  .annotate({ identifier: 'TimelineSkillCard' })

export type TimelineSkillCard = Schema.Schema.Type<typeof TimelineSkillCardSchema>

export const TranscriptSkillCardSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The optional date and time this card was created at.',
      jsonSchemaExamples: ['2018-04-13T13:53:23-07:00'],
    }),
  ),
  type: Schema.Literal('skill_card').annotate({
    description: 'The value will always be `skill_card`.',
    jsonSchemaExamples: ['skill_card'],
  }),
  skill_card_type: Schema.Literal('transcript').annotate({
    description: 'The value will always be `transcript`.',
    jsonSchemaExamples: ['transcript'],
  }),
  skill_card_title: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.String.annotate({
          description: 'An optional identifier for the title.',
          jsonSchemaExamples: ['my_transcripts'],
        }),
      ),
      message: Schema.String.annotate({
        description: 'The actual title to show in the UI.',
        jsonSchemaExamples: ['My Transcripts'],
      }),
    }).annotate({ description: 'The title of the card.' }),
  ),
  skill: Schema.Struct({
    type: Schema.Literal('service').annotate({
      description: 'The value will always be `service`.',
      jsonSchemaExamples: ['service'],
    }),
    id: Schema.String.annotate({
      description: 'A custom identifier that represent the service that\napplied this metadata.',
      jsonSchemaExamples: ['transciption-service'],
    }),
  }).annotate({ description: 'The service that applied this metadata.' }),
  invocation: Schema.Struct({
    type: Schema.Literal('skill_invocation').annotate({
      description: 'The value will always be `skill_invocation`.',
      jsonSchemaExamples: ['skill_invocation'],
    }),
    id: Schema.String.annotate({
      description:
        'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
      jsonSchemaExamples: ['transciption-service-123'],
    }),
  }).annotate({
    description:
      'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
  }),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'An optional total duration in seconds.\n\nUsed with a `skill_card_type` of `transcript` or\n`timeline`.',
      jsonSchemaExamples: [1000],
    }),
  ),
  entries: Schema.Array(
    Schema.Struct({
      text: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The text of the entry. This would be the transcribed text assigned\nto the entry on the timeline.',
          jsonSchemaExamples: ['Hi, and welcome to this video...'],
        }),
      ),
      appears: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            start: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'The time in seconds when an\nentry should start appearing on a timeline.',
                jsonSchemaExamples: [1],
              }),
            ),
          }).annotate({ description: 'The timestamp for an entry.' }),
        ).annotate({
          description:
            'Defines when a transcribed bit of text appears. This only includes a\nstart time and no end time.',
        }),
      ),
    }).annotate({ description: 'An entry in the `entries` attribute of a metadata card.' }),
  ).annotate({
    description:
      'A list of entries for the card. This represents the individual entries of\nthe transcription.',
  }),
})
  .annotate({ description: 'A Box Skill metadata card that adds a transcript to a file.' })
  .annotate({ identifier: 'TranscriptSkillCard' })

export type TranscriptSkillCard = Schema.Schema.Type<typeof TranscriptSkillCardSchema>

export const StatusSkillCardSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The optional date and time this card was created at.',
      jsonSchemaExamples: ['2018-04-13T13:53:23-07:00'],
    }),
  ),
  type: Schema.Literal('skill_card').annotate({
    description: 'The value will always be `skill_card`.',
    jsonSchemaExamples: ['skill_card'],
  }),
  skill_card_type: Schema.Literal('status').annotate({
    description: 'The value will always be `status`.',
    jsonSchemaExamples: ['status'],
  }),
  skill_card_title: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.String.annotate({
          description: 'An optional identifier for the title.',
          jsonSchemaExamples: ['status'],
        }),
      ),
      message: Schema.String.annotate({
        description: 'The actual title to show in the UI.',
        jsonSchemaExamples: ['Status'],
      }),
    }).annotate({ description: 'The title of the card.' }),
  ),
  status: Schema.Struct({
    code: Schema.Literals([
      'invoked',
      'processing',
      'success',
      'transient_failure',
      'permanent_failure',
    ]).annotate({
      description:
        'A code for the status of this Skill invocation. By\ndefault each of these will have their own accompanied\nmessages. These can be adjusted by setting the `message`\nvalue on this object.',
      jsonSchemaExamples: ['success'],
    }),
    message: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A custom message that can be provided with this status.\nThis will be shown in the web app to the end user.',
        jsonSchemaExamples: ["We're preparing to process your file. Please hold on!"],
      }),
    ),
  }).annotate({
    description:
      'Sets the status of the skill. This can be used to show a message to the user while the Skill is processing the data, or if it was not able to process the file.',
  }),
  skill: Schema.Struct({
    type: Schema.Literal('service').annotate({
      description: 'The value will always be `service`.',
      jsonSchemaExamples: ['service'],
    }),
    id: Schema.String.annotate({
      description: 'A custom identifier that represent the service that\napplied this metadata.',
      jsonSchemaExamples: ['image-recognition-service'],
    }),
  }).annotate({ description: 'The service that applied this metadata.' }),
  invocation: Schema.Struct({
    type: Schema.Literal('skill_invocation').annotate({
      description: 'The value will always be `skill_invocation`.',
      jsonSchemaExamples: ['skill_invocation'],
    }),
    id: Schema.String.annotate({
      description:
        'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
      jsonSchemaExamples: ['image-recognition-service-123'],
    }),
  }).annotate({
    description:
      'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
  }),
})
  .annotate({
    description: 'A Box Skill metadata card that puts a status message in the metadata sidebar.',
  })
  .annotate({ identifier: 'StatusSkillCard' })

export type StatusSkillCard = Schema.Schema.Type<typeof StatusSkillCardSchema>

export const SkillCardSchema = Schema.Union([
  KeywordSkillCardSchema,
  TimelineSkillCardSchema,
  TranscriptSkillCardSchema,
  StatusSkillCardSchema,
])
  .annotate({ description: 'Box Skill card.' })
  .annotate({ identifier: 'SkillCard' })

export type SkillCard = Schema.Schema.Type<typeof SkillCardSchema>

export const SkillCardsMetadataSchema = Schema.Struct({
  $canEdit: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the user can edit this metadata.',
      jsonSchemaExamples: [true],
    }),
  ),
  $id: Schema.optionalKey(
    Schema.String.check(
      Schema.isUUID(),
      Schema.makeFilter((input) => [...input].length <= 36, {
        expected: 'a string of at most 36 characters',
      }),
    ).annotate({
      description: 'A UUID to identify the metadata object.',
      jsonSchemaExamples: ['01234500-12f1-1234-aa12-b1d234cb567e'],
    }),
  ),
  $parent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An ID for the parent folder.',
      jsonSchemaExamples: ['folder_59449484661,'],
    }),
  ),
  $scope: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An ID for the scope in which this template\nhas been applied.',
      jsonSchemaExamples: ['enterprise_27335'],
    }),
  ),
  $template: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the template.',
      jsonSchemaExamples: ['properties'],
    }),
  ),
  $type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique identifier for the "type" of this instance. This is an internal\nsystem property and should not be used by a client application.',
      jsonSchemaExamples: ['properties-6bcba49f-ca6d-4d2a-a758-57fe6edf44d0'],
    }),
  ),
  $typeVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The last-known version of the template of the object. This is an internal\nsystem property and should not be used by a client application.',
      jsonSchemaExamples: [2],
    }),
  ),
  $version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The version of the metadata object. Starts at 0 and increases every time\na user-defined property is modified.',
      jsonSchemaExamples: [1],
    }),
  ),
  cards: Schema.optionalKey(
    Schema.Array(SkillCardSchema).annotate({
      description: 'A list of Box Skill cards that have been applied to this file.',
    }),
  ),
})
  .annotate({ description: 'The metadata assigned to a using for Box skills.' })
  .annotate({ identifier: 'SkillCardsMetadata' })

export type SkillCardsMetadata = Schema.Schema.Type<typeof SkillCardsMetadataSchema>

export const StoragePolicyMiniSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for this storage policy.',
    jsonSchemaExamples: ['11446498'],
  }),
  type: Schema.Literal('storage_policy').annotate({
    description: 'The value will always be `storage_policy`.',
    jsonSchemaExamples: ['storage_policy'],
  }),
})
  .annotate({ description: 'A mini description of a Storage Policy object.' })
  .annotate({ identifier: 'StoragePolicy--Mini' })

export type StoragePolicyMini = Schema.Schema.Type<typeof StoragePolicyMiniSchema>

export const StoragePolicySchema = (() => {
  const M0 = StoragePolicyMiniSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A descriptive name of the region.',
        jsonSchemaExamples: ['Montreal / Dublin'],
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
})()
  .annotate({ description: 'The Storage Policy object describes the storage zone.' })
  .annotate({ identifier: 'StoragePolicy' })

export type StoragePolicy = Schema.Schema.Type<typeof StoragePolicySchema>

export const StoragePoliciesSchema = Schema.Struct({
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
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(StoragePolicySchema).annotate({ description: 'A list of storage policies.' }),
    ),
  }).fields,
})
  .annotate({ description: 'A list of storage policies.' })
  .annotate({ identifier: 'StoragePolicies' })

export type StoragePolicies = Schema.Schema.Type<typeof StoragePoliciesSchema>

export const StoragePolicyAssignmentSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for a storage policy assignment.',
    jsonSchemaExamples: ['ZW50ZXJwcmlzZV8xMjM0NTY3ODkw'],
  }),
  type: Schema.Literal('storage_policy_assignment').annotate({
    description: 'The value will always be `storage_policy_assignment`.',
    jsonSchemaExamples: ['storage_policy_assignment'],
  }),
  storage_policy: Schema.optionalKey(
    (() => {
      const M0 = StoragePolicyMiniSchema
      const M1 = Schema.Unknown.annotate({ description: 'The assigned storage policy.' })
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
  assigned_to: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The unique identifier for this object.',
          jsonSchemaExamples: ['11446498'],
        }),
      ),
      type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The type for this object.',
          jsonSchemaExamples: ['file'],
        }),
      ),
    })
      .annotate({ description: 'The bare basic reference for an object.' })
      .check(
        Schema.makeFilter((input) =>
          Schema.is(
            Schema.Unknown.annotate({
              description: 'The enterprise or use the policy is assigned to.',
            }),
          )(input),
        ),
      ),
  ),
})
  .annotate({ description: 'The assignment of a storage policy to a user or enterprise.' })
  .annotate({ identifier: 'StoragePolicyAssignment' })

export type StoragePolicyAssignment = Schema.Schema.Type<typeof StoragePolicyAssignmentSchema>

export const StoragePolicyAssignmentsSchema = Schema.Struct({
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
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(StoragePolicyAssignmentSchema).annotate({
        description: 'A list of storage policy assignments.',
      }),
    ),
  }).fields,
})
  .annotate({ description: 'A list of storage policy assignments.' })
  .annotate({ identifier: 'StoragePolicyAssignments' })

export type StoragePolicyAssignments = Schema.Schema.Type<typeof StoragePolicyAssignmentsSchema>

export const TaskAssignmentSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this task assignment.',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('task_assignment').annotate({
      description: 'The value will always be `task_assignment`.',
      jsonSchemaExamples: ['task_assignment'],
    }),
  ),
  item: Schema.optionalKey(
    (() => {
      const M0 = FileMiniSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The file that the task has been assigned to.',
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
  assigned_to: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The user that the task has been assigned to.',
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
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A message that will is included with the task\nassignment. This is visible to the assigned user in the web and mobile\nUI.',
      jsonSchemaExamples: ['Please review'],
    }),
  ),
  completed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date at which this task assignment was\ncompleted. This will be `null` if the task is not completed yet.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  assigned_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date at which this task was assigned to the user.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  reminded_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date at which the assigned user was reminded of this task\nassignment.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  resolution_state: Schema.optionalKey(
    Schema.Literals(['completed', 'incomplete', 'approved', 'rejected']).annotate({
      description:
        'The current state of the assignment. The available states depend on\nthe `action` value of the task object.',
      jsonSchemaExamples: ['incomplete'],
    }),
  ),
  assigned_by: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({ description: 'The user who assigned this task.' })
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
})
  .annotate({
    description: 'A task assignment defines which task is assigned to which user to complete.',
  })
  .annotate({ identifier: 'TaskAssignment' })

export type TaskAssignment = Schema.Schema.Type<typeof TaskAssignmentSchema>

export const TaskAssignmentsSchema = Schema.Struct({
  total_count: Schema.optionalKey(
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
        description: 'The total number of items in this collection.',
        jsonSchemaExamples: [100],
      }),
  ),
  entries: Schema.optionalKey(
    Schema.Array(TaskAssignmentSchema).annotate({ description: 'A list of task assignments.' }),
  ),
})
  .annotate({ description: 'A list of task assignments.' })
  .annotate({ identifier: 'TaskAssignments' })

export type TaskAssignments = Schema.Schema.Type<typeof TaskAssignmentsSchema>

export const TaskSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this task.',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('task').annotate({
      description: 'The value will always be `task`.',
      jsonSchemaExamples: ['task'],
    }),
  ),
  item: Schema.optionalKey(
    (() => {
      const M0 = FileMiniSchema
      const M1 = Schema.Unknown.annotate({ description: 'The file associated with the task.' })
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
  due_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the task is due.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  action: Schema.optionalKey(
    Schema.Literals(['review', 'complete']).annotate({
      description: 'The type of task the task assignee will be prompted to\nperform.',
      jsonSchemaExamples: ['review'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A message that will be included with the task.',
      jsonSchemaExamples: ['Legal review'],
    }),
  ),
  task_assignment_collection: Schema.optionalKey(
    (() => {
      const M0 = TaskAssignmentsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'A collection of task assignment objects\nassociated with the task.',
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
  is_completed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the task has been completed.',
      jsonSchemaExamples: [true],
    }),
  ),
  created_by: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({ description: 'The user who created the task.' })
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
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the task object was created.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  completion_rule: Schema.optionalKey(
    Schema.Literals(['all_assignees', 'any_assignee']).annotate({
      description:
        'Defines which assignees need to complete this task before the task\nis considered completed.\n\n* `all_assignees` requires all assignees to review or\napprove the task in order for it to be considered completed.\n* `any_assignee` accepts any one assignee to review or\napprove the task in order for it to be considered completed.',
      jsonSchemaExamples: ['all_assignees'],
    }),
  ),
})
  .annotate({
    description:
      'A task allows for file-centric workflows within Box. Users can\ncreate tasks on files and assign them to other users for them to complete the\ntasks.',
  })
  .annotate({ identifier: 'Task' })

export type Task = Schema.Schema.Type<typeof TaskSchema>

export const TasksSchema = Schema.Struct({
  total_count: Schema.optionalKey(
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
          'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.',
        jsonSchemaExamples: [5000],
      }),
  ),
  entries: Schema.optionalKey(
    Schema.Array(TaskSchema).annotate({ description: 'A list of tasks.' }),
  ),
})
  .annotate({ description: 'A list of tasks.' })
  .annotate({ identifier: 'Tasks' })

export type Tasks = Schema.Schema.Type<typeof TasksSchema>

export const TermsOfServiceSchema = (() => {
  const M0 = TermsOfServiceBaseSchema
  const M1 = Schema.Struct({
    status: Schema.optionalKey(
      Schema.Literals(['enabled', 'disabled']).annotate({
        description: 'Whether these terms are enabled or not.',
        jsonSchemaExamples: ['enabled'],
      }),
    ),
    enterprise: Schema.optionalKey(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The unique identifier for this enterprise.',
            jsonSchemaExamples: ['11446498'],
          }),
        ),
        type: Schema.optionalKey(
          Schema.Literal('enterprise').annotate({
            description: 'The value will always be `enterprise`.',
            jsonSchemaExamples: ['enterprise'],
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The name of the enterprise.',
            jsonSchemaExamples: ['Acme Inc.'],
          }),
        ),
      })
        .annotate({ description: 'A representation of a Box enterprise.' })
        .check(
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Unknown.annotate({ description: 'The enterprise these terms apply to.' }),
            )(input),
          ),
        ),
    ),
    tos_type: Schema.optionalKey(
      Schema.Literals(['managed', 'external']).annotate({
        description: 'Whether to apply these terms to managed users or external users.',
        jsonSchemaExamples: ['managed'],
      }),
    ),
    text: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The text for your terms and conditions. This text could be\nempty if the `status` is set to `disabled`.',
        jsonSchemaExamples: ['By using this service, you agree to ...'],
      }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When the legal item was created.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    modified_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When the legal item was modified.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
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
})()
  .annotate({
    description: 'The root-level record that is supposed to represent a\nsingle Terms of Service.',
  })
  .annotate({ identifier: 'TermsOfService' })

export type TermsOfService = Schema.Schema.Type<typeof TermsOfServiceSchema>

export const TermsOfServicesSchema = Schema.Struct({
  total_count: Schema.optionalKey(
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
      .annotate({ description: 'The total number of objects.', jsonSchemaExamples: [2] }),
  ),
  entries: Schema.optionalKey(
    Schema.Array(TermsOfServiceSchema).annotate({
      description: 'A list of terms of service objects.',
    }),
  ),
})
  .annotate({ description: 'A list of terms of services.' })
  .annotate({ identifier: 'TermsOfServices' })

export type TermsOfServices = Schema.Schema.Type<typeof TermsOfServicesSchema>

export const TermsOfServiceUserStatusSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for this terms of service user status.',
    jsonSchemaExamples: ['11446498'],
  }),
  type: Schema.Literal('terms_of_service_user_status').annotate({
    description: 'The value will always be `terms_of_service_user_status`.',
    jsonSchemaExamples: ['terms_of_service_user_status'],
  }),
  tos: Schema.optionalKey(
    (() => {
      const M0 = TermsOfServiceBaseSchema
      const M1 = Schema.Unknown.annotate({ description: 'The terms of service.' })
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
  user: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({ description: 'The user.' })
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
  is_accepted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If the user has accepted the terms of services.',
      jsonSchemaExamples: [true],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the legal item was created.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  modified_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the legal item was modified.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
})
  .annotate({ description: 'The association between a Terms of Service and a user.' })
  .annotate({ identifier: 'TermsOfServiceUserStatus' })

export type TermsOfServiceUserStatus = Schema.Schema.Type<typeof TermsOfServiceUserStatusSchema>

export const TermsOfServiceUserStatusesSchema = Schema.Struct({
  total_count: Schema.optionalKey(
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
      .annotate({ description: 'The total number of objects.', jsonSchemaExamples: [2] }),
  ),
  entries: Schema.optionalKey(
    Schema.Array(TermsOfServiceUserStatusSchema).annotate({
      description: 'A list of terms of service user statuses.',
    }),
  ),
})
  .annotate({ description: 'A list of terms of service user statuses.' })
  .annotate({ identifier: 'TermsOfServiceUserStatuses' })

export type TermsOfServiceUserStatuses = Schema.Schema.Type<typeof TermsOfServiceUserStatusesSchema>

export const TrackingCodeSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('tracking_code').annotate({
      description: 'The value will always be `tracking_code`.',
      jsonSchemaExamples: ['tracking_code'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the tracking code, which must be preconfigured in\nthe Admin Console.',
      jsonSchemaExamples: ['department'],
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The value of the tracking code.',
      jsonSchemaExamples: ['Sales'],
    }),
  ),
})
  .annotate({
    description:
      'Tracking codes allow an admin to generate reports from the admin console\nand assign an attribute to a specific group of users.\nThis setting must be enabled for an enterprise before it can be used.',
  })
  .annotate({ identifier: 'TrackingCode' })

export type TrackingCode = Schema.Schema.Type<typeof TrackingCodeSchema>

export const TrashFileSchema = Schema.Struct({
  id: Schema.String.annotate({
    description:
      'The unique identifier that represent a file.\n\nThe ID for any file can be determined\nby visiting a file in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/files/123`\nthe `file_id` is `123`.',
    jsonSchemaExamples: ['123456789'],
  }),
  etag: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The HTTP `etag` of this file. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the file if (no) changes have happened.',
      jsonSchemaExamples: ['1'],
    }),
  ),
  type: Schema.Literal('file').annotate({
    description: 'The value will always be `file`.',
    jsonSchemaExamples: ['file'],
  }),
  sequence_id: Schema.NullOr(Schema.String)
    .annotate({
      description:
        'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
      jsonSchemaExamples: ['3'],
    })
    .check(Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input))),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the file.',
      jsonSchemaExamples: ['Contract.pdf'],
    }),
  ),
  sha1: Schema.String.annotate({
    description:
      'The SHA1 hash of the file. This can be used to compare the contents\nof a file on Box with a local file.',
    jsonSchemaExamples: ['85136C79CBF9FE36BB9D05D0639C70C265C18D37'],
  }),
  file_version: Schema.optionalKey(
    (() => {
      const M0 = FileVersionMiniSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The information about the current version of the file.',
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
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'The optional description of this file.',
    jsonSchemaExamples: ['Contract for Q1 renewal'],
  }),
  size: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The file size in bytes. Be careful parsing this integer as it can\nget very large and cause an integer overflow.',
    jsonSchemaExamples: [629644],
  }),
  path_collection: Schema.Struct({
    total_count: Schema.Union([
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
      .annotate({ description: 'The number of folders in this list.', jsonSchemaExamples: [1] }),
    entries: Schema.Array(
      Schema.Struct({
        type: Schema.optionalKey(
          Schema.Literal('folder').annotate({
            description: 'The value will always be `folder`.',
            jsonSchemaExamples: ['folder'],
          }),
        ),
        id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The unique identifier that represent a folder.',
            jsonSchemaExamples: ['123456789'],
          }),
        ),
        sequence_id: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'This field is null for the Trash folder.',
            jsonSchemaExamples: [null],
          }),
        ),
        etag: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'This field is null for the Trash folder.',
            jsonSchemaExamples: [null],
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The name of the Trash folder.',
            jsonSchemaExamples: ['Trash'],
          }),
        ),
      }).annotate({ description: 'The parent folder for this item.' }),
    ).annotate({ description: "Array of folders for this item's path collection." }),
  })
    .annotate({ description: 'A list of parent folders for an item in the trash.' })
    .check(
      Schema.makeFilter((input) =>
        Schema.is(
          Schema.Unknown.annotate({
            description:
              'The tree of folders that this file is contained in,\nstarting at the root.',
          }),
        )(input),
      ),
      Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input)),
    ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the file was created on Box.',
    jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
  }),
  modified_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the file was last updated on Box.',
    jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
  }),
  trashed_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The time at which this file was put in the trash.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  purged_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The time at which this file is expected to be purged\nfrom the trash.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  content_created_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The date and time at which this file was originally\ncreated, which might be before it was uploaded to Box.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  content_modified_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The date and time at which this file was last updated,\nwhich might be before it was uploaded to Box.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  created_by: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({ description: 'The user who created this file.' })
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
  modified_by: (() => {
    const M0 = UserMiniSchema
    const M1 = Schema.Unknown.annotate({ description: 'The user who last modified this file.' })
    const M2 = Schema.Unknown
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
            Schema.decodeUnknownEffect(M2)(input),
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
  owned_by: (() => {
    const M0 = UserMiniSchema
    const M1 = Schema.Unknown.annotate({ description: 'The user who owns this file.' })
    const M2 = Schema.Unknown
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
            Schema.decodeUnknownEffect(M2)(input),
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
  shared_link: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The shared link for this file. This will\nbe `null` if a file has been trashed, since the link will no longer\nbe active.',
      jsonSchemaExamples: [null],
    }),
  ),
  parent: Schema.optionalKey(
    Schema.NullOr(
      (() => {
        const M0 = FolderMiniSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The folder that this file is located within.',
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
  ),
  item_status: Schema.Literals(['active', 'trashed', 'deleted']).annotate({
    description:
      'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
    jsonSchemaExamples: ['trashed'],
  }),
})
  .annotate({ description: 'Represents a trashed file.' })
  .annotate({ identifier: 'TrashFile' })

export type TrashFile = Schema.Schema.Type<typeof TrashFileSchema>

export const TrashFileRestoredSchema = Schema.Struct({
  id: Schema.String.annotate({
    description:
      'The unique identifier that represent a file.\n\nThe ID for any file can be determined\nby visiting a file in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/files/123`\nthe `file_id` is `123`.',
    jsonSchemaExamples: ['123456789'],
  }),
  etag: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The HTTP `etag` of this file. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the file if (no) changes have happened.',
      jsonSchemaExamples: ['1'],
    }),
  ),
  type: Schema.Literal('file').annotate({
    description: 'The value will always be `file`.',
    jsonSchemaExamples: ['file'],
  }),
  sequence_id: Schema.NullOr(Schema.String)
    .annotate({
      description:
        'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
      jsonSchemaExamples: ['3'],
    })
    .check(Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input))),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the file.',
      jsonSchemaExamples: ['Contract.pdf'],
    }),
  ),
  sha1: Schema.String.annotate({
    description:
      'The SHA1 hash of the file. This can be used to compare the contents\nof a file on Box with a local file.',
    jsonSchemaExamples: ['85136C79CBF9FE36BB9D05D0639C70C265C18D37'],
  }),
  file_version: Schema.optionalKey(
    (() => {
      const M0 = FileVersionMiniSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The information about the current version of the file.',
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
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'The optional description of this file.',
    jsonSchemaExamples: ['Contract for Q1 renewal'],
  }),
  size: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The file size in bytes. Be careful parsing this integer as it can\nget very large and cause an integer overflow.',
    jsonSchemaExamples: [629644],
  }),
  path_collection: Schema.Struct({
    total_count: Schema.Union([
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
      .annotate({ description: 'The number of folders in this list.', jsonSchemaExamples: [1] }),
    entries: Schema.Array(FolderMiniSchema).annotate({
      description: 'The parent folders for this item.',
    }),
  })
    .annotate({ description: 'A list of parent folders for an item.' })
    .check(
      Schema.makeFilter((input) =>
        Schema.is(
          Schema.Unknown.annotate({
            description:
              'The tree of folders that this file is contained in,\nstarting at the root.',
          }),
        )(input),
      ),
      Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input)),
    ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the file was created on Box.',
    jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
  }),
  modified_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the file was last updated on Box.',
    jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
  }),
  trashed_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The time at which this file was put in the\ntrash - becomes `null` after restore.',
      jsonSchemaExamples: [null],
    }),
  ),
  purged_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The time at which this file is expected to be purged\nfrom the trash  - becomes `null` after restore.',
      jsonSchemaExamples: [null],
    }),
  ),
  content_created_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The date and time at which this file was originally\ncreated, which might be before it was uploaded to Box.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  content_modified_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The date and time at which this file was last updated,\nwhich might be before it was uploaded to Box.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  created_by: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({ description: 'The user who created this file.' })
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
  modified_by: (() => {
    const M0 = UserMiniSchema
    const M1 = Schema.Unknown.annotate({ description: 'The user who last modified this file.' })
    const M2 = Schema.Unknown
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
            Schema.decodeUnknownEffect(M2)(input),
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
  owned_by: (() => {
    const M0 = UserMiniSchema
    const M1 = Schema.Unknown.annotate({ description: 'The user who owns this file.' })
    const M2 = Schema.Unknown
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
            Schema.decodeUnknownEffect(M2)(input),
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
  shared_link: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The shared link for this file. This will\nbe `null` if a file had been trashed, even though the original shared\nlink does become active again.',
      jsonSchemaExamples: [null],
    }),
  ),
  parent: Schema.optionalKey(
    Schema.NullOr(
      (() => {
        const M0 = FolderMiniSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The folder that this file is located within.',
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
  ),
  item_status: Schema.Literals(['active', 'trashed', 'deleted']).annotate({
    description:
      'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
    jsonSchemaExamples: ['active'],
  }),
})
  .annotate({ description: 'Represents a file restored from the trash.' })
  .annotate({ identifier: 'TrashFileRestored' })

export type TrashFileRestored = Schema.Schema.Type<typeof TrashFileRestoredSchema>

export const TrashFolderSchema = Schema.Struct({
  id: Schema.String.annotate({
    description:
      'The unique identifier that represent a folder.\n\nThe ID for any folder can be determined\nby visiting a folder in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/folders/123`\nthe `folder_id` is `123`.',
    jsonSchemaExamples: ['123456789'],
  }),
  etag: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The HTTP `etag` of this folder. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the folder if (no) changes have happened.',
      jsonSchemaExamples: ['1'],
    }),
  ),
  type: Schema.Literal('folder').annotate({
    description: 'The value will always be `folder`.',
    jsonSchemaExamples: ['folder'],
  }),
  sequence_id: Schema.optionalKey(
    Schema.NullOr(Schema.String)
      .annotate({
        description:
          'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
        jsonSchemaExamples: ['3'],
      })
      .check(Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input))),
  ),
  name: Schema.String.annotate({
    description: 'The name of the folder.',
    jsonSchemaExamples: ['Contracts'],
  }),
  created_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The date and time when the folder was created. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  modified_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The date and time when the folder was last updated. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  )
    .annotate({
      description: 'The optional description of this folder.',
      jsonSchemaExamples: ['Legal contracts for the new ACME deal'],
    })
    .check(Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input))),
  size: Schema.Union([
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
        'The folder size in bytes.\n\nBe careful parsing this integer as its\nvalue can get very large.',
      jsonSchemaExamples: [629644],
    }),
  path_collection: Schema.Struct({
    total_count: Schema.Union([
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
      .annotate({ description: 'The number of folders in this list.', jsonSchemaExamples: [1] }),
    entries: Schema.Array(
      Schema.Struct({
        type: Schema.optionalKey(
          Schema.Literal('folder').annotate({
            description: 'The value will always be `folder`.',
            jsonSchemaExamples: ['folder'],
          }),
        ),
        id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The unique identifier that represent a folder.',
            jsonSchemaExamples: ['123456789'],
          }),
        ),
        sequence_id: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'This field is null for the Trash folder.',
            jsonSchemaExamples: [null],
          }),
        ),
        etag: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'This field is null for the Trash folder.',
            jsonSchemaExamples: [null],
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The name of the Trash folder.',
            jsonSchemaExamples: ['Trash'],
          }),
        ),
      }).annotate({ description: 'The parent folder for this item.' }),
    ).annotate({ description: "Array of folders for this item's path collection." }),
  })
    .annotate({ description: 'A list of parent folders for an item in the trash.' })
    .check(
      Schema.makeFilter((input) =>
        Schema.is(
          Schema.Unknown.annotate({
            description:
              'The tree of folders that this file is contained in,\nstarting at the root.',
          }),
        )(input),
      ),
      Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input)),
    ),
  created_by: (() => {
    const M0 = UserMiniSchema
    const M1 = Schema.Unknown.annotate({ description: 'The user who created this folder.' })
    const M2 = Schema.Unknown
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
            Schema.decodeUnknownEffect(M2)(input),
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
  modified_by: (() => {
    const M0 = UserMiniSchema
    const M1 = Schema.Unknown.annotate({ description: 'The user who last modified this folder.' })
    const M2 = Schema.Unknown
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
            Schema.decodeUnknownEffect(M2)(input),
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
  trashed_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The time at which this folder was put in the trash.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  purged_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The time at which this folder is expected to be purged\nfrom the trash.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  content_created_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The date and time at which this folder was originally\ncreated.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  content_modified_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The date and time at which this folder was last updated.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  owned_by: (() => {
    const M0 = UserMiniSchema
    const M1 = Schema.Unknown.annotate({ description: 'The user who owns this folder.' })
    const M2 = Schema.Unknown
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
            Schema.decodeUnknownEffect(M2)(input),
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
  shared_link: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The shared link for this folder. This will\nbe `null` if a folder has been trashed, since the link will no longer\nbe active.',
      jsonSchemaExamples: [null],
    }),
  ),
  folder_upload_email: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The folder upload email for this folder. This will\nbe `null` if a folder has been trashed, since the upload will no longer\nwork.',
      jsonSchemaExamples: [null],
    }),
  ),
  parent: Schema.optionalKey(
    Schema.NullOr(
      (() => {
        const M0 = FolderMiniSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'The optional folder that this folder is located within.\n\nThis value may be `null` for some folders such as the\nroot folder or the trash folder.',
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
  ),
  item_status: Schema.Literals(['active', 'trashed', 'deleted']).annotate({
    description:
      'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
    jsonSchemaExamples: ['trashed'],
  }),
})
  .annotate({ description: 'Represents a trashed folder.' })
  .annotate({ identifier: 'TrashFolder' })

export type TrashFolder = Schema.Schema.Type<typeof TrashFolderSchema>

export const TrashFolderRestoredSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier that represent a folder.\n\nThe ID for any folder can be determined\nby visiting a folder in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/folders/123`\nthe `folder_id` is `123`.',
      jsonSchemaExamples: ['123456789'],
    }),
  ),
  etag: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The HTTP `etag` of this folder. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the folder if (no) changes have happened.',
      jsonSchemaExamples: ['1'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('folder').annotate({
      description: 'The value will always be `folder`.',
      jsonSchemaExamples: ['folder'],
    }),
  ),
  sequence_id: Schema.optionalKey(
    Schema.NullOr(Schema.String)
      .annotate({
        description:
          'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
        jsonSchemaExamples: ['3'],
      })
      .check(Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input))),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the folder.',
      jsonSchemaExamples: ['Contracts'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The date and time when the folder was created. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  modified_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The date and time when the folder was last updated. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    )
      .annotate({
        description: 'The optional description of this folder.',
        jsonSchemaExamples: ['Legal contracts for the new ACME deal'],
      })
      .check(Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input))),
  ),
  size: Schema.optionalKey(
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
          'The folder size in bytes.\n\nBe careful parsing this integer as its\nvalue can get very large.',
        jsonSchemaExamples: [629644],
      }),
  ),
  path_collection: Schema.optionalKey(
    Schema.Struct({
      total_count: Schema.Union([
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
        .annotate({ description: 'The number of folders in this list.', jsonSchemaExamples: [1] }),
      entries: Schema.Array(FolderMiniSchema).annotate({
        description: 'The parent folders for this item.',
      }),
    })
      .annotate({ description: 'A list of parent folders for an item.' })
      .check(
        Schema.makeFilter((input) =>
          Schema.is(
            Schema.Unknown.annotate({
              description:
                'The tree of folders that this file is contained in,\nstarting at the root.',
            }),
          )(input),
        ),
        Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input)),
      ),
  ),
  created_by: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({ description: 'The user who created this folder.' })
      const M2 = Schema.Unknown
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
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
  modified_by: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({ description: 'The user who last modified this folder.' })
      const M2 = Schema.Unknown
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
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
  trashed_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The time at which this folder was put in the\ntrash - becomes `null` after restore.',
      jsonSchemaExamples: [null],
    }),
  ),
  purged_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The time at which this folder is expected to be purged\nfrom the trash  - becomes `null` after restore.',
      jsonSchemaExamples: [null],
    }),
  ),
  content_created_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The date and time at which this folder was originally\ncreated.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  content_modified_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The date and time at which this folder was last updated.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  owned_by: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({ description: 'The user who owns this folder.' })
      const M2 = Schema.Unknown
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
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
  shared_link: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The shared link for this file. This will\nbe `null` if a folder had been trashed, even though the original shared\nlink does become active again.',
      jsonSchemaExamples: [null],
    }),
  ),
  folder_upload_email: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The folder upload email for this folder. This will\nbe `null` if a folder has been trashed, even though the original upload\nemail does become active again.',
      jsonSchemaExamples: [null],
    }),
  ),
  parent: Schema.optionalKey(
    Schema.NullOr(
      (() => {
        const M0 = FolderMiniSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'The optional folder that this folder is located within.\n\nThis value may be `null` for some folders such as the\nroot folder or the trash folder.',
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
  ),
  item_status: Schema.optionalKey(
    Schema.Literals(['active', 'trashed', 'deleted']).annotate({
      description:
        'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash,\n* `trashed` when the item has been moved to the trash but not deleted,\n* `deleted` when the item has been permanently deleted.',
      jsonSchemaExamples: ['active'],
    }),
  ),
})
  .annotate({ description: 'Represents a folder restored from the trash.' })
  .annotate({ identifier: 'TrashFolderRestored' })

export type TrashFolderRestored = Schema.Schema.Type<typeof TrashFolderRestoredSchema>

export const TrashWebLinkSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('web_link').annotate({
      description: 'The value will always be `web_link`.',
      jsonSchemaExamples: ['web_link'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this web link.',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  sequence_id: Schema.optionalKey(
    Schema.NullOr(Schema.String)
      .annotate({
        description:
          'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
        jsonSchemaExamples: ['3'],
      })
      .check(Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input))),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The entity tag of this web link. Used with `If-Match`\nheaders.',
      jsonSchemaExamples: ['1'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the web link.',
      jsonSchemaExamples: ['My Bookmark'],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL this web link points to.',
      jsonSchemaExamples: ['https://www.example.com/example/1234'],
    }),
  ),
  parent: Schema.optionalKey(
    (() => {
      const M0 = FolderMiniSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The parent object the web link belongs to.',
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
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The description accompanying the web link. This is\nvisible within the Box web application.',
      jsonSchemaExamples: ['Example page'],
    }),
  ),
  path_collection: Schema.optionalKey(
    Schema.Struct({
      total_count: Schema.Union([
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
        .annotate({ description: 'The number of folders in this list.', jsonSchemaExamples: [1] }),
      entries: Schema.Array(
        Schema.Struct({
          type: Schema.optionalKey(
            Schema.Literal('folder').annotate({
              description: 'The value will always be `folder`.',
              jsonSchemaExamples: ['folder'],
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The unique identifier that represent a folder.',
              jsonSchemaExamples: ['123456789'],
            }),
          ),
          sequence_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'This field is null for the Trash folder.',
              jsonSchemaExamples: [null],
            }),
          ),
          etag: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'This field is null for the Trash folder.',
              jsonSchemaExamples: [null],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the Trash folder.',
              jsonSchemaExamples: ['Trash'],
            }),
          ),
        }).annotate({ description: 'The parent folder for this item.' }),
      ).annotate({ description: "Array of folders for this item's path collection." }),
    })
      .annotate({ description: 'A list of parent folders for an item in the trash.' })
      .check(
        Schema.makeFilter((input) =>
          Schema.is(
            Schema.Unknown.annotate({
              description:
                'The tree of folders that this web link is contained in,\nstarting at the root.',
            }),
          )(input),
        ),
        Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input)),
      ),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When this file was created on Box’s servers.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  modified_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When this file was last updated on the Box\nservers.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  trashed_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'When this file was last moved to the trash.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  purged_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'When this file will be permanently deleted.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  created_by: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({ description: 'The user who created this web link.' })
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
  modified_by: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The user who last modified this web link.',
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
  owned_by: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({ description: 'The user who owns this web link.' })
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
  shared_link: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The shared link for this bookmark. This will\nbe `null` if a bookmark has been trashed, since the link will no longer\nbe active.',
      jsonSchemaExamples: [null],
    }),
  ),
  item_status: Schema.optionalKey(
    Schema.Literals(['active', 'trashed', 'deleted']).annotate({
      description:
        'Whether this item is deleted or not. Values include `active`,\n`trashed` if the file has been moved to the trash, and `deleted` if\nthe file has been permanently deleted.',
      jsonSchemaExamples: ['trashed'],
    }),
  ),
})
  .annotate({ description: 'Represents a trashed web link.' })
  .annotate({ identifier: 'TrashWebLink' })

export type TrashWebLink = Schema.Schema.Type<typeof TrashWebLinkSchema>

export const TrashWebLinkRestoredSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('web_link').annotate({
      description: 'The value will always be `web_link`.',
      jsonSchemaExamples: ['web_link'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this web link.',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  sequence_id: Schema.NullOr(Schema.String)
    .annotate({
      description:
        'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
      jsonSchemaExamples: ['3'],
    })
    .check(Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input))),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The entity tag of this web link. Used with `If-Match`\nheaders.',
      jsonSchemaExamples: ['1'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the web link.',
      jsonSchemaExamples: ['My Bookmark'],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL this web link points to.',
      jsonSchemaExamples: ['https://www.example.com/example/1234'],
    }),
  ),
  parent: Schema.optionalKey(
    (() => {
      const M0 = FolderMiniSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The parent object the web link belongs to.',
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
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The description accompanying the web link. This is\nvisible within the Box web application.',
      jsonSchemaExamples: ['Example page'],
    }),
  ),
  path_collection: Schema.Struct({
    total_count: Schema.Union([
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
      .annotate({ description: 'The number of folders in this list.', jsonSchemaExamples: [1] }),
    entries: Schema.Array(FolderMiniSchema).annotate({
      description: 'The parent folders for this item.',
    }),
  })
    .annotate({ description: 'A list of parent folders for an item.' })
    .check(
      Schema.makeFilter((input) =>
        Schema.is(
          Schema.Unknown.annotate({
            description:
              'The tree of folders that this web link is contained in,\nstarting at the root.',
          }),
        )(input),
      ),
      Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input)),
    ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When this file was created on Box’s servers.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  modified_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When this file was last updated on the Box\nservers.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  trashed_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The time at which this bookmark was put in the\ntrash - becomes `null` after restore.',
      jsonSchemaExamples: [null],
    }),
  ),
  purged_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The time at which this bookmark will be permanently\ndeleted - becomes `null` after restore.',
      jsonSchemaExamples: [null],
    }),
  ),
  created_by: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({ description: 'The user who created this web link.' })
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
  modified_by: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The user who last modified this web link.',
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
  owned_by: Schema.optionalKey(
    (() => {
      const M0 = UserMiniSchema
      const M1 = Schema.Unknown.annotate({ description: 'The user who owns this web link.' })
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
  shared_link: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The shared link for this bookmark. This will\nbe `null` if a bookmark had been trashed, even though the original shared\nlink does become active again.',
      jsonSchemaExamples: [null],
    }),
  ),
  item_status: Schema.optionalKey(
    Schema.Literals(['active', 'trashed', 'deleted']).annotate({
      description:
        'Whether this item is deleted or not. Values include `active`,\n`trashed` if the file has been moved to the trash, and `deleted` if\nthe file has been permanently deleted.',
      jsonSchemaExamples: ['trashed'],
    }),
  ),
})
  .annotate({ description: 'Represents a web link restored from the trash.' })
  .annotate({ identifier: 'TrashWebLinkRestored' })

export type TrashWebLinkRestored = Schema.Schema.Type<typeof TrashWebLinkRestoredSchema>

export const UploadPartMiniSchema = Schema.Struct({
  part_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique ID of the chunk.',
      jsonSchemaExamples: ['6F2D3486'],
    }),
  ),
  offset: Schema.optionalKey(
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
          'The offset of the chunk within the file\nin bytes. The lower bound of the position\nof the chunk within the file.',
        jsonSchemaExamples: [16777216],
      }),
  ),
  size: Schema.optionalKey(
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
      .annotate({ description: 'The size of the chunk in bytes.', jsonSchemaExamples: [3222784] }),
  ),
})
  .annotate({ description: 'The basic representation of an upload\nsession chunk.' })
  .annotate({ identifier: 'UploadPart--Mini' })

export type UploadPartMini = Schema.Schema.Type<typeof UploadPartMiniSchema>

export const UploadPartSchema = (() => {
  const M0 = UploadPartMiniSchema
  const M1 = Schema.Struct({
    sha1: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The SHA1 hash of the chunk.',
        jsonSchemaExamples: ['134b65991ed521fcfe4724b7d814ab8ded5185dc'],
      }),
    ),
    sha512: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The `SHA-512` hash of the chunk, as a hex string\nof 128 lower case characters.',
        jsonSchemaExamples: [
          'ae78a0ca28abffe70ac9aba830556cd6eb3fcf1501dbd9b2d7a5f45992c00812cb07b51bbd0a9174e2295671c0e86f30354afa91d281d4fbee6a323a483d6383',
        ],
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
})()
  .annotate({ description: 'The representation of an upload\nsession chunk.' })
  .annotate({ identifier: 'UploadPart' })

export type UploadPart = Schema.Schema.Type<typeof UploadPartSchema>

export const UploadedPartSchema = Schema.Struct({ part: Schema.optionalKey(UploadPartSchema) })
  .annotate({
    description:
      'A chunk of a file uploaded as part of\nan upload session, as returned by some endpoints.',
  })
  .annotate({ identifier: 'UploadedPart' })

export type UploadedPart = Schema.Schema.Type<typeof UploadedPartSchema>

export const UploadPartPlanSchema = Schema.Struct({
  offset: Schema.Union([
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
        'The offset of the chunk within the file\nin bytes. The lower bound of the position\nof the chunk within the file.',
      jsonSchemaExamples: [0],
    }),
  size: Schema.Union([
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
    .annotate({ description: 'The size of the chunk in bytes.', jsonSchemaExamples: [8388608] }),
  sha512: Schema.String.annotate({
    description: 'The `SHA-512` hash of the chunk, as a hex string\nof 128 lower case characters.',
    jsonSchemaExamples: [
      'ae78a0ca28abffe70ac9aba830556cd6eb3fcf1501dbd9b2d7a5f45992c00812cb07b51bbd0a9174e2295671c0e86f30354afa91d281d4fbee6a323a483d6383',
    ],
  }),
})
  .annotate({
    description:
      'Represents a planned upload part with `SHA-512` hash\nfor upload session planning.',
  })
  .annotate({ identifier: 'UploadPartPlan' })

export type UploadPartPlan = Schema.Schema.Type<typeof UploadPartPlanSchema>

export const UploadPartPlanHitSchema = Schema.Struct({
  offset: Schema.Union([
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
        'The offset of the chunk within the file\nin bytes. The lower bound of the position\nof the chunk within the file.',
      jsonSchemaExamples: [0],
    }),
  size: Schema.Union([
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
    .annotate({ description: 'The size of the chunk in bytes.', jsonSchemaExamples: [8388608] }),
  sha512: Schema.String.annotate({
    description: 'The `SHA-512` hash of the chunk, as a hex string\nof 128 lower case characters.',
    jsonSchemaExamples: [
      'ae78a0ca28abffe70ac9aba830556cd6eb3fcf1501dbd9b2d7a5f45992c00812cb07b51bbd0a9174e2295671c0e86f30354afa91d281d4fbee6a323a483d6383',
    ],
  }),
  part_id: Schema.String.annotate({
    description: 'The unique ID of the chunk.',
    jsonSchemaExamples: ['BFDF5379'],
  }),
})
  .annotate({
    description: 'Represents a planned upload part that already exists\non the server (cache hit).',
  })
  .annotate({ identifier: 'UploadPartPlanHit' })

export type UploadPartPlanHit = Schema.Schema.Type<typeof UploadPartPlanHitSchema>

export const UploadPartsSchema = Schema.Struct({
  ...Schema.Struct({
    total_count: Schema.optionalKey(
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
            'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          jsonSchemaExamples: [5000],
        }),
    ),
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
    offset: Schema.optionalKey(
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
            'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          jsonSchemaExamples: [2000],
        }),
    ),
    order: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          by: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The field to order by.',
              jsonSchemaExamples: ['type'],
            }),
          ),
          direction: Schema.optionalKey(
            Schema.Literals(['ASC', 'DESC']).annotate({
              description: 'The direction to order by, either ascending or descending.',
              jsonSchemaExamples: ['ASC'],
            }),
          ),
        }).annotate({ description: 'The order in which a pagination is ordered.' }),
      ).annotate({
        description:
          'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      }),
    ),
  }).annotate({ description: 'The part of an API response that describes pagination.' }).fields,
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(UploadPartSchema).annotate({
        description: 'A list of uploaded chunks for an upload\nsession.',
      }),
    ),
  }).fields,
})
  .annotate({ description: 'A list of uploaded chunks for an upload\nsession.' })
  .annotate({ identifier: 'UploadParts' })

export type UploadParts = Schema.Schema.Type<typeof UploadPartsSchema>

export const UploadSessionSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this session.',
      jsonSchemaExamples: ['F971964745A5CD0C001BBE4E58196BFD'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('upload_session').annotate({
      description: 'The value will always be `upload_session`.',
      jsonSchemaExamples: ['upload_session'],
    }),
  ),
  session_expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when this session expires.',
      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
    }),
  ),
  part_size: Schema.optionalKey(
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
          'The size in bytes that must be used for all parts of the\nupload.\n\nOnly the last part is allowed to be of a smaller size.',
        jsonSchemaExamples: [1024],
      }),
  ),
  total_parts: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total number of parts expected in this upload session,\nas determined by the file size and part size.',
      jsonSchemaExamples: [1000],
    }),
  ),
  num_parts_processed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of parts that have been uploaded and processed\nby the server. This starts at `0`.\n\nWhen committing a file, inspecting this property can\nprovide insight if all parts have been uploaded correctly.',
      jsonSchemaExamples: [455],
    }),
  ),
  session_endpoints: Schema.optionalKey(
    Schema.Struct({
      plan: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The URL used to plan the upload session by checking which parts\nalready exist on the server.',
          jsonSchemaExamples: [
            'https://{box-upload-server}/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD/plan',
          ],
        }),
      ),
      upload_part: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The URL to upload parts to.',
          jsonSchemaExamples: [
            'https://{box-upload-server}/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD',
          ],
        }),
      ),
      commit: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The URL used to commit the file.',
          jsonSchemaExamples: [
            'https://{box-upload-server}/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD/commit',
          ],
        }),
      ),
      abort: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The URL for used to abort the session.',
          jsonSchemaExamples: [
            'https://{box-upload-server}/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD',
          ],
        }),
      ),
      list_parts: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The URL users to list all parts.',
          jsonSchemaExamples: [
            'https://{box-upload-server}/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD/parts',
          ],
        }),
      ),
      status: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The URL used to get the status of the upload.',
          jsonSchemaExamples: [
            'https://{box-upload-server}/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD',
          ],
        }),
      ),
      log_event: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The URL used to get the upload log from.',
          jsonSchemaExamples: [
            'https://{box-upload-server}/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD/log',
          ],
        }),
      ),
    })
      .annotate({ description: 'A list of endpoints for a chunked upload session.' })
      .check(
        Schema.makeFilter((input) =>
          Schema.is(
            Schema.Unknown.annotate({ description: 'A list of endpoints for this session.' }),
          )(input),
        ),
      ),
  ),
})
  .annotate({ description: 'An upload session for chunk uploading a file.' })
  .annotate({ identifier: 'UploadSession' })

export type UploadSession = Schema.Schema.Type<typeof UploadSessionSchema>

export const UploadSessionPlanRequestSchema = Schema.Struct({
  parts: Schema.Array(UploadPartPlanSchema)
    .check(Schema.isMinLength(1))
    .annotate({
      description: 'The list of parts to check for existence.',
      jsonSchemaExamples: [
        [
          {
            offset: 0,
            size: 8388608,
            sha512:
              'ae78a0ca28abffe70ac9aba830556cd6eb3fcf1501dbd9b2d7a5f45992c00812cb07b51bbd0a9174e2295671c0e86f30354afa91d281d4fbee6a323a483d6383',
          },
          {
            offset: 8388608,
            size: 8388608,
            sha512:
              '588fde2156e1d8b23c9ca88ed3bed7bd1270e6ba0bb5b97b294ea1498952d7fd505e406097638514df92e9c5fecd0e73bd872499fcd7ea18eeb18567d0e09020',
          },
        ],
      ],
    }),
})
  .annotate({
    description:
      'Request body for planning an upload session.\nThis allows checking which parts already exist\non the server before uploading.',
  })
  .annotate({ identifier: 'UploadSessionPlanRequest' })

export type UploadSessionPlanRequest = Schema.Schema.Type<typeof UploadSessionPlanRequestSchema>

export const UploadSessionPlanResponseSchema = Schema.Struct({
  upload_session_id: Schema.String.annotate({
    description: 'The unique identifier for this upload session.',
    jsonSchemaExamples: ['F971964745A5CD0C001BBE4E58196BFD'],
  }),
  hits: Schema.Array(UploadPartPlanHitSchema).annotate({
    description: 'Parts that already exist on the server and\ndo not need to be uploaded again.',
    jsonSchemaExamples: [
      [
        {
          offset: 0,
          size: 8388608,
          sha512:
            'ae78a0ca28abffe70ac9aba830556cd6eb3fcf1501dbd9b2d7a5f45992c00812cb07b51bbd0a9174e2295671c0e86f30354afa91d281d4fbee6a323a483d6383',
          part_id: 'BFDF5379',
        },
      ],
    ],
  }),
  misses: Schema.Array(UploadPartPlanSchema).annotate({
    description: 'Parts that do not exist on the server and\nneed to be uploaded.',
    jsonSchemaExamples: [
      [
        {
          offset: 8388608,
          size: 8388608,
          sha512:
            '588fde2156e1d8b23c9ca88ed3bed7bd1270e6ba0bb5b97b294ea1498952d7fd505e406097638514df92e9c5fecd0e73bd872499fcd7ea18eeb18567d0e09020',
        },
      ],
    ],
  }),
})
  .annotate({
    description:
      'Response from planning an upload session.\nContains information about which parts already\nexist (hits) and which need to be uploaded (misses).',
  })
  .annotate({ identifier: 'UploadSessionPlanResponse' })

export type UploadSessionPlanResponse = Schema.Schema.Type<typeof UploadSessionPlanResponseSchema>

export const UploadUrlSchema = Schema.Struct({
  upload_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URL for an upload session that can be used to upload\nthe file.',
      jsonSchemaExamples: [
        'https://upload-las.app.box.com/api/2.0/files/content?upload_session_id=1234',
      ],
    }),
  ),
  upload_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An optional access token to use to upload the file.',
      jsonSchemaExamples: ['Pc3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQP'],
    }),
  ),
})
  .annotate({ description: 'The details for the upload session for the file.' })
  .annotate({ identifier: 'UploadUrl' })

export type UploadUrl = Schema.Schema.Type<typeof UploadUrlSchema>

export const UserFullSchema = (() => {
  const M0 = UserSchema
  const M1 = Schema.Struct({
    role: Schema.optionalKey(
      Schema.Literals(['admin', 'coadmin', 'user']).annotate({
        description: 'The user’s enterprise role.',
        jsonSchemaExamples: ['admin'],
      }),
    ),
    tracking_codes: Schema.optionalKey(
      Schema.Array(TrackingCodeSchema).annotate({
        description:
          'Tracking codes allow an admin to generate reports from the\nadmin console and assign an attribute to a specific group\nof users. This setting must be enabled for an enterprise\nbefore it can be used.',
      }),
    ),
    can_see_managed_users: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the user can see other enterprise users in their contact list.',
        jsonSchemaExamples: [true],
      }),
    ),
    is_sync_enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the user can use Box Sync.',
        jsonSchemaExamples: [true],
      }),
    ),
    is_external_collab_restricted: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether the user is allowed to collaborate with users outside their\nenterprise.',
        jsonSchemaExamples: [true],
      }),
    ),
    is_exempt_from_device_limits: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether to exempt the user from Enterprise device limits.',
        jsonSchemaExamples: [true],
      }),
    ),
    is_exempt_from_login_verification: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the user must use two-factor authentication.',
        jsonSchemaExamples: [true],
      }),
    ),
    is_collaborated_content_available_when_owner_inactive: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether collaborators can access content owned by the user when the\nuser is inactive. This setting preserves existing collaborator access\nand does not grant new permissions.',
        jsonSchemaExamples: [true],
      }),
    ),
    enterprise: Schema.optionalKey(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The unique identifier for this enterprise.',
            jsonSchemaExamples: ['11446498'],
          }),
        ),
        type: Schema.optionalKey(
          Schema.Literal('enterprise').annotate({
            description: 'The value will always be `enterprise`.',
            jsonSchemaExamples: ['enterprise'],
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The name of the enterprise.',
            jsonSchemaExamples: ['Acme Inc.'],
          }),
        ),
      })
        .annotate({ description: 'A representation of a Box enterprise.' })
        .check(
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Unknown.annotate({ description: 'Representation of the user’s enterprise.' }),
            )(input),
          ),
        ),
    ),
    my_tags: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Tags for all files and folders owned by the user. Values returned\nwill only contain tags that were set by the requester.',
        jsonSchemaExamples: [['important']],
      }),
    ),
    hostname: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The root (protocol, subdomain, domain) of any links that need to be\ngenerated for the user.',
        jsonSchemaExamples: ['https://example.app.box.com/'],
      }),
    ),
    is_platform_access_only: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the user is an App User.',
        jsonSchemaExamples: [true],
      }),
    ),
    external_app_user_id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'An external identifier for an app user, which can be used to look up\nthe user. This can be used to tie user IDs from external identity\nproviders to Box users.',
        jsonSchemaExamples: ['my-user-1234'],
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
})()
  .annotate({
    description: 'A full representation of a user, as can be returned from any\nuser API endpoint.',
  })
  .annotate({ identifier: 'User--Full' })

export type UserFull = Schema.Schema.Type<typeof UserFullSchema>

export const UserAvatarSchema = Schema.Struct({
  pic_urls: Schema.optionalKey(
    Schema.Struct({
      small: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The location of a small-sized avatar.',
          jsonSchemaExamples: [
            'https://app.box.com/index.php?rm=pic_storage_auth&pic=euks! pac3kv01!7B6R5cZLmurEV_xB-KkycPk8Oi7oENUX2O_qUtIuO4342CG IldyCto9hqiQP7uxqYU5V2w63Ft4ln4UVVLDtDZu903OqzkflY2O-Lq00 ubA29xU-RJ6b_KzJEWRYgUhX1zEl3dzWo12g8eWRE2rStf123DF7AYahNqM 1BmLmviL_nODc7SDQHedTXPAjxURUAra5BvtLe7B05AizbNXdPlCNp-LNh _S-eZ_RjDXcGO-MkRWd_3BOMHnvjf450t5BfKoJ15WhEfiMlfXH1tmouHXrsC 66cT6-pzF9E40Iir_zThqSlrFxzP_xcmXzHapr_k-0E2qr2TXp4iC396TSlEw\n',
          ],
        }),
      ),
      large: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The location of a large-sized avatar.',
          jsonSchemaExamples: [
            'https://app.box.com/index.php?rm=pic_storage_auth&pic=euks\npac3kv01!lipGQlQQOtCTCoB6zCOArUjVWLFJtLr5tn6aOZMCybhRx0NNuFQbVI36nw\njtEk5YjUUz1KVdVuvU2yDhu_ftK_bvxeKP1Ffrx9vKGVvJ-UJc1z32p6n2CmFzzpc\ngSoX4pnPhFgydAL-u9jDspXUGElr-htDG_HPMiE9DZjqDueOxXHy8xe22wbaPAheC\nao1emv8r_fmufaUgSndeMYmyZj-KqOYsLBrBNgdeiK5tZmPOQggAEUmyQPkrd8W92TQ6sSlIp0r',
          ],
        }),
      ),
      preview: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The location of the avatar preview.',
          jsonSchemaExamples: [
            'https://app.box.com/index.php?rm=pic_storage_auth&pic=euks!\npac3kv01!8UcNPweOOAWj2DtHk_dCQB4wJpzyPkl7mT5nHj5ZdjY92ejYCBBZc95--403b29CW\nk-8hSo_uBjh5h9QG42Ihu-cOZ-816sej1kof3SOm5gjn7qjMAx89cHjUaNK-6XasRqSNboenjZ\n04laZuV9vSH12BZGAYycIZvvQ5R66Go8xG5GTMARf2nBU84c4H_SL5iws-HeBS4oQJWOJh6FBl\nsSJDSTI74LGXqeZb3EY_As34VFC95F10uozoTOSubZmPYylPlaKXoKWk2f9wYQso1ZTN7sh-Gc\n9Kp43zMLhArIWhok0Im6FlRAuWOQ03KYgL-k4L5EZp4Gw6B7uqVRwcBbsTwMIorWq1g',
          ],
        }),
      ),
    }).annotate({ description: 'Represents an object with user avatar URLs.' }),
  ),
})
  .annotate({
    description: 'A resource holding URLs to the\navatar uploaded to a Box application.',
  })
  .annotate({ identifier: 'UserAvatar' })

export type UserAvatar = Schema.Schema.Type<typeof UserAvatarSchema>

export const UsersSchema = Schema.Struct({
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
  ...Schema.Struct({
    total_count: Schema.optionalKey(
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
            'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          jsonSchemaExamples: [5000],
        }),
    ),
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
    offset: Schema.optionalKey(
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
            'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          jsonSchemaExamples: [2000],
        }),
    ),
    order: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          by: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The field to order by.',
              jsonSchemaExamples: ['type'],
            }),
          ),
          direction: Schema.optionalKey(
            Schema.Literals(['ASC', 'DESC']).annotate({
              description: 'The direction to order by, either ascending or descending.',
              jsonSchemaExamples: ['ASC'],
            }),
          ),
        }).annotate({ description: 'The order in which a pagination is ordered.' }),
      ).annotate({
        description:
          'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      }),
    ),
  }).annotate({ description: 'The part of an API response that describes pagination.' }).fields,
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(UserFullSchema).annotate({ description: 'A list of users.' }),
    ),
  }).fields,
})
  .annotate({ description: 'A list of users.' })
  .annotate({ identifier: 'Users' })

export type Users = Schema.Schema.Type<typeof UsersSchema>

export const WatermarkSchema = Schema.Struct({
  watermark: Schema.optionalKey(
    Schema.Struct({
      created_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description: 'When this watermark was created.',
          jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      modified_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description: 'When this task was modified.',
          jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
    }),
  ),
})
  .annotate({
    description:
      "A watermark is a semi-transparent overlay on an embedded file\npreview that displays a viewer's email address or user ID\nand the time of access over a file's content.",
  })
  .annotate({ identifier: 'Watermark' })

export type Watermark = Schema.Schema.Type<typeof WatermarkSchema>

export const WebhookMiniSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this webhook.',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('webhook').annotate({
      description: 'The value will always be `webhook`.',
      jsonSchemaExamples: ['webhook'],
    }),
  ),
  target: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The ID of the item to trigger a webhook.',
          jsonSchemaExamples: ['1231232'],
        }),
      ),
      type: Schema.optionalKey(
        Schema.Literals(['file', 'folder']).annotate({
          description: 'The type of item to trigger a webhook.',
          jsonSchemaExamples: ['file'],
        }),
      ),
    }).annotate({ description: 'The item that will trigger the webhook.' }),
  ),
})
  .annotate({ description: 'Represents a configured webhook.' })
  .annotate({ identifier: 'Webhook--Mini' })

export type WebhookMini = Schema.Schema.Type<typeof WebhookMiniSchema>

export const WebhookSchema = (() => {
  const M0 = WebhookMiniSchema
  const M1 = Schema.Struct({
    created_by: Schema.optionalKey(
      (() => {
        const M0 = UserMiniSchema
        const M1 = Schema.Unknown.annotate({ description: 'The user who created the webhook.' })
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
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'A timestamp identifying the time that\nthe webhook was created.',
        jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    address: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The URL that is notified by this webhook.',
        jsonSchemaExamples: ['https://example.com/webhooks'],
      }),
    ),
    triggers: Schema.optionalKey(
      Schema.Array(
        Schema.Literals([
          'FILE.UPLOADED',
          'FILE.PREVIEWED',
          'FILE.DOWNLOADED',
          'FILE.TRASHED',
          'FILE.DELETED',
          'FILE.RESTORED',
          'FILE.COPIED',
          'FILE.MOVED',
          'FILE.LOCKED',
          'FILE.UNLOCKED',
          'FILE.RENAMED',
          'COMMENT.CREATED',
          'COMMENT.UPDATED',
          'COMMENT.DELETED',
          'TASK_ASSIGNMENT.CREATED',
          'TASK_ASSIGNMENT.UPDATED',
          'METADATA_INSTANCE.CREATED',
          'METADATA_INSTANCE.UPDATED',
          'METADATA_INSTANCE.DELETED',
          'FOLDER.CREATED',
          'FOLDER.RENAMED',
          'FOLDER.DOWNLOADED',
          'FOLDER.RESTORED',
          'FOLDER.DELETED',
          'FOLDER.COPIED',
          'FOLDER.MOVED',
          'FOLDER.TRASHED',
          'WEBHOOK.DELETED',
          'COLLABORATION.CREATED',
          'COLLABORATION.ACCEPTED',
          'COLLABORATION.REJECTED',
          'COLLABORATION.REMOVED',
          'COLLABORATION.UPDATED',
          'SHARED_LINK.DELETED',
          'SHARED_LINK.CREATED',
          'SHARED_LINK.UPDATED',
          'SIGN_REQUEST.COMPLETED',
          'SIGN_REQUEST.DECLINED',
          'SIGN_REQUEST.EXPIRED',
          'SIGN_REQUEST.SIGNER_EMAIL_BOUNCED',
          'SIGN_REQUEST.SIGN_SIGNER_SIGNED',
          'SIGN_REQUEST.SIGN_DOCUMENT_CREATED',
          'SIGN_REQUEST.SIGN_ERROR_FINALIZING',
        ]).annotate({
          description: 'The event name that triggered this webhook.',
          jsonSchemaExamples: ['FILE.UPLOADED'],
        }),
      ).annotate({
        description: 'An array of event names that this webhook is\nto be triggered for.',
        jsonSchemaExamples: [['FILE.UPLOADED']],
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
})()
  .annotate({ description: 'Represents a configured webhook.' })
  .annotate({ identifier: 'Webhook' })

export type Webhook = Schema.Schema.Type<typeof WebhookSchema>

export const WebhooksSchema = Schema.Struct({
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
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(WebhookMiniSchema).annotate({ description: 'A list of webhooks.' }),
    ),
  }).fields,
})
  .annotate({ description: 'A list of webhooks.' })
  .annotate({ identifier: 'Webhooks' })

export type Webhooks = Schema.Schema.Type<typeof WebhooksSchema>

export const WorkflowMiniSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the workflow.',
      jsonSchemaExamples: ['11446498'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('workflow').annotate({
      description: 'The value will always be `workflow`.',
      jsonSchemaExamples: ['workflow'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the workflow.',
      jsonSchemaExamples: ['New Hire Workflow'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description for a workflow.',
      jsonSchemaExamples: ['This workflow sets off a new hire approval flow'],
    }),
  ),
  is_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Specifies if this workflow is enabled.',
      jsonSchemaExamples: [true],
    }),
  ),
})
  .annotate({
    description:
      'Box Relay Workflows are objects that represent a named collection of flows.\n\nYou application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in order to use this resource.',
  })
  .annotate({ identifier: 'Workflow--Mini' })

export type WorkflowMini = Schema.Schema.Type<typeof WorkflowMiniSchema>

export const WorkflowSchema = (() => {
  const M0 = WorkflowMiniSchema
  const M1 = Schema.Struct({
    flows: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The identifier of the flow.',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literal('flow').annotate({
              description: "The flow's resource type.",
              jsonSchemaExamples: ['flow'],
            }),
          ),
          trigger: Schema.optionalKey(
            Schema.Struct({
              type: Schema.optionalKey(
                Schema.Literal('trigger').annotate({
                  description: "The trigger's resource type.",
                  jsonSchemaExamples: ['trigger'],
                }),
              ),
              trigger_type: Schema.optionalKey(
                Schema.Literal('WORKFLOW_MANUAL_START').annotate({
                  description: 'The type of trigger selected for this flow.',
                  jsonSchemaExamples: ['WORKFLOW_MANUAL_START'],
                }),
              ),
              scope: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    type: Schema.optionalKey(
                      Schema.Literal('trigger_scope').annotate({
                        description: "The trigger scope's resource type.",
                        jsonSchemaExamples: ['trigger_scope'],
                      }),
                    ),
                    ref: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Indicates the path of the condition value to check.',
                        jsonSchemaExamples: ['/event/source/parameters/folder'],
                      }),
                    ),
                    object: Schema.optionalKey(
                      Schema.Struct({
                        type: Schema.optionalKey(
                          Schema.Literal('folder').annotate({
                            description: 'The type of the object.',
                            jsonSchemaExamples: ['folder'],
                          }),
                        ),
                        id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The id of the object.',
                            jsonSchemaExamples: ['12345'],
                          }),
                        ),
                      }).annotate({ description: 'The object the `ref` points to.' }),
                    ),
                  }).annotate({
                    description: 'Object that describes where and how a Trigger condition is met.',
                  }),
                ).annotate({ description: 'List of trigger scopes.' }),
              ),
            }).check(
              Schema.makeFilter((input) =>
                Schema.is(Schema.Unknown.annotate({ description: 'Trigger that initiates flow.' }))(
                  input,
                ),
              ),
            ),
          ),
          outcomes: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The identifier of the outcome.',
                    jsonSchemaExamples: ['12345'],
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.Literal('outcome').annotate({
                    description: 'The outcomes resource type.',
                    jsonSchemaExamples: ['outcome'],
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The name of the outcome.',
                    jsonSchemaExamples: ['Task Approval Outcome'],
                  }),
                ),
                action_type: Schema.optionalKey(
                  Schema.Literals([
                    'add_metadata',
                    'assign_task',
                    'copy_file',
                    'copy_folder',
                    'create_folder',
                    'delete_file',
                    'delete_folder',
                    'lock_file',
                    'move_file',
                    'move_folder',
                    'remove_watermark_file',
                    'rename_folder',
                    'restore_folder',
                    'share_file',
                    'share_folder',
                    'unlock_file',
                    'upload_file',
                    'wait_for_task',
                    'watermark_file',
                    'go_back_to_step',
                    'apply_file_classification',
                    'apply_folder_classification',
                    'send_notification',
                  ])
                    .annotate({
                      description: 'The type of outcome.',
                      jsonSchemaExamples: ['assign_task'],
                    })
                    .check(
                      Schema.makeFilter((input) =>
                        Schema.is(Schema.Unknown.annotate({ description: 'The type of outcome.' }))(
                          input,
                        ),
                      ),
                    ),
                ),
                if_rejected: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The identifier of the outcome.',
                          jsonSchemaExamples: ['12345'],
                        }),
                      ),
                      type: Schema.optionalKey(
                        Schema.Literal('outcome').annotate({
                          description: 'The outcomes resource type.',
                          jsonSchemaExamples: ['outcome'],
                        }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The name of the outcome.',
                          jsonSchemaExamples: ['Approval Rejection Outcome'],
                        }),
                      ),
                      action_type: Schema.optionalKey(
                        Schema.Literals([
                          'add_metadata',
                          'assign_task',
                          'copy_file',
                          'copy_folder',
                          'create_folder',
                          'delete_file',
                          'delete_folder',
                          'lock_file',
                          'move_file',
                          'move_folder',
                          'remove_watermark_file',
                          'rename_folder',
                          'restore_folder',
                          'share_file',
                          'share_folder',
                          'unlock_file',
                          'upload_file',
                          'wait_for_task',
                          'watermark_file',
                          'go_back_to_step',
                          'apply_file_classification',
                          'apply_folder_classification',
                          'send_notification',
                        ])
                          .annotate({
                            description: 'The type of outcome.',
                            jsonSchemaExamples: ['assign_task'],
                          })
                          .check(
                            Schema.makeFilter((input) =>
                              Schema.is(
                                Schema.Unknown.annotate({ description: 'The type of outcome.' }),
                              )(input),
                            ),
                          ),
                      ),
                    }),
                  ).annotate({
                    description:
                      'If `action_type` is `assign_task` and the task is rejected, returns a\nlist of outcomes to complete.',
                  }),
                ),
              }).annotate({
                description: 'List of outcomes to perform once the conditions of trigger are met.',
              }),
            ).check(
              Schema.makeFilter((input) =>
                Schema.is(
                  Schema.Unknown.annotate({
                    description: 'Actions that are completed once the flow is triggered.',
                  }),
                )(input),
              ),
            ),
          ),
          created_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'When this flow was created.',
              jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
            }),
          ),
          created_by: Schema.optionalKey(
            (() => {
              const M0 = UserBaseSchema
              const M1 = Schema.Unknown.annotate({ description: 'The user who created this flow.' })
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
                            typeof value === 'object' && value !== null && !Array.isArray(value),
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
        }).annotate({
          description:
            'A step in a Box Relay Workflow. Each flow contains a `Trigger` and\na collection of Outcomes to perform once the conditions of a\n`Trigger` are met.',
        }),
      ).annotate({ description: 'A list of flows assigned to a workflow.' }),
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
})()
  .annotate({
    description:
      'Box Relay Workflows are objects that represent a named collection of flows.\n\nYour application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in order to use this resource.',
  })
  .annotate({ identifier: 'Workflow' })

export type Workflow = Schema.Schema.Type<typeof WorkflowSchema>

export const WorkflowsSchema = Schema.Struct({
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
  ...Schema.Struct({
    entries: Schema.optionalKey(
      Schema.Array(WorkflowSchema).annotate({ description: 'A list of workflows.' }),
    ),
  }).fields,
})
  .annotate({
    description:
      'A list of workflows.\n\nYou application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in order to use this resource.',
  })
  .annotate({ identifier: 'Workflows' })

export type Workflows = Schema.Schema.Type<typeof WorkflowsSchema>

export const ZipDownloadSchema = Schema.Struct({
  download_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The URL that can be used to download the `zip` archive. A `Get` request to\nthis URL will start streaming the items requested. By default, this URL\nis only valid for a few seconds, until the `expires_at` time, unless a\ndownload is started after which it is valid for the duration of the\ndownload.\n\nIt is important to note that the domain and path of this URL might change\nbetween API calls, and therefore it's important to use this URL as-is.",
      jsonSchemaExamples: [
        'https://dl.boxcloud.com/2.0/zip_downloads/Lu6fA9Ob-jyysp3AAvMF4AkLEwZwAYbL=tgj2zIC=eK9RvJnJbjJl9rNh2qBgHDpyOCAOhpM=vajg2mKq8Mdd/content',
      ],
    }),
  ),
  status_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The URL that can be used to get the status of the `zip` archive being\ndownloaded. A `Get` request to this URL will return the number of files\nin the archive as well as the number of items already downloaded or\nskipped. By default, this URL is only valid for a few seconds, until the\n`expires_at` time, unless a download is started after which the URL is\nvalid for 12 hours from the start of the download.\n\nIt is important to note that the domain and path of this URL might change\nbetween API calls, and therefore it's important to use this URL as-is.",
      jsonSchemaExamples: [
        'https://api.box.com/2.0/zip_downloads/Lu6fA9Ob-jyysp3AAvMF4AkLEwZwAYbL=tgj2zIC=eK9RvJnJbjJl9rNh2qBgHDpyOCAOhpM=vajg2mKq8Mdd/status',
      ],
    }),
  ),
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The time and date when this archive will expire. After this time the\n`status_url` and `download_url` will return an error.\n\nBy default, these URLs are only valid for a few seconds, unless a download\nis started after which the `download_url` is valid for the duration of the\ndownload, and the `status_url` is valid for 12 hours from the start of the\ndownload.',
      jsonSchemaExamples: ['2019-08-29T23:59:00-07:00'],
    }),
  ),
  name_conflicts: Schema.optionalKey(
    Schema.Array(
      Schema.Array(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The identifier of the item.',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['file', 'folder']).annotate({
              description: 'The type of this item.',
              jsonSchemaExamples: ['file'],
            }),
          ),
          original_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Box Developer Documentation.',
              jsonSchemaExamples: ['Report.pdf'],
            }),
          ),
          download_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The new name of this item as it will appear in the\ndownloaded `zip` archive.',
              jsonSchemaExamples: ['3aa6a7.pdf'],
            }),
          ),
        }).annotate({
          description:
            "A file or folder for which a conflict was encountered, This object provides the type and identifier of the original item, as well as a mapping between its original name and it's new name as it will appear in the archive.",
        }),
      ).annotate({
        description:
          'An individual conflict that occurred when trying to create the archive.\nThis includes an array of 2 objects, each containing the original name\nand the renamed filename of a file or folder for which the names\nconflicted.',
      }),
    ).annotate({
      description:
        "A list of conflicts that occurred when trying to create the archive. This\nwould occur when multiple items have been requested with the\nsame name.\n\nTo solve these conflicts, the API will automatically rename an item\nand return a mapping between the original item's name and its new\nname.\n\nFor every conflict, both files will be renamed and therefore this list\nwill always be a multiple of 2.",
    }),
  ),
})
  .annotate({
    description:
      'Represents a successful request to create a `zip` archive of a list of files\nand folders.',
    jsonSchemaExamples: [
      {
        download_url:
          'https://dl.boxcloud.com/2.0/zip_downloads/29l00nfxDyHOt7RphI9zT_w==nDnZEDjY2S8iEWWCHEEiptFxwoWojjlibZjJ6geuE5xnXENDTPxzgbks_yY=/content',
        status_url:
          'https://api.box.com/2.0/zip_downloads/29l00nfxDyHOt7RphI9zT_w==nDnZEDjY2S8iEWWCHEEiptFxwoWojjlibZjJ6geuE5xnXENDTPxzgbks_yY=/status',
        expires_at: '2020-07-22T11:26:08Z',
        name_conflicts: [
          [
            { id: '12345', type: 'file', original_name: 'Report.pdf', download_name: '3aa6a7.pdf' },
            { id: '34325', type: 'file', original_name: 'Report.pdf', download_name: '5d53f2.pdf' },
          ],
        ],
      },
    ],
  })
  .annotate({ identifier: 'ZipDownload' })

export type ZipDownload = Schema.Schema.Type<typeof ZipDownloadSchema>

export const ZipDownloadRequestSchema = Schema.Struct({
  items: Schema.Array(
    Schema.Struct({
      type: Schema.Literals(['file', 'folder']).annotate({
        description: 'The type of the item to add to the archive.',
        jsonSchemaExamples: ['file'],
      }),
      id: Schema.String.annotate({
        description:
          'The identifier of the item to add to the archive. When this item is\na folder then this can not be the root folder with ID `0`.',
        jsonSchemaExamples: ['12345'],
      }),
    }).annotate({
      description: 'An item to add to the `zip` archive. This can be a file or a folder.',
    }),
  ).annotate({
    description: 'A list of items to add to the `zip` archive. These can\nbe folders or files.',
  }),
  download_file_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The optional name of the `zip` archive. This name will be appended by the\n`.zip` file extension, for example `January Financials.zip`.',
      jsonSchemaExamples: ['January Financials'],
    }),
  ),
})
  .annotate({ description: 'A request to create a `zip` archive to download.' })
  .annotate({ identifier: 'ZipDownloadRequest' })

export type ZipDownloadRequest = Schema.Schema.Type<typeof ZipDownloadRequestSchema>

export const ZipDownloadStatusSchema = Schema.Struct({
  total_file_count: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(10000),
    ).annotate({
      description: 'The total number of files in the archive.',
      jsonSchemaExamples: [20],
    }),
  ),
  downloaded_file_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'The number of files that have already been downloaded.',
      jsonSchemaExamples: [10],
    }),
  ),
  skipped_file_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description:
        'The number of files that have been skipped as they could not be\ndownloaded. In many cases this is due to permission issues that have\nsurfaced between the creation of the request for the archive and the\narchive being downloaded.',
      jsonSchemaExamples: [5],
    }),
  ),
  skipped_folder_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description:
        'The number of folders that have been skipped as they could not be\ndownloaded. In many cases this is due to permission issues that have\nsurfaced between the creation of the request for the archive and the\narchive being downloaded.',
      jsonSchemaExamples: [5],
    }),
  ),
  state: Schema.Literals(['in_progress', 'failed', 'succeeded'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('in_progress')))
    .annotate({
      description: 'The state of the archive being downloaded.',
      jsonSchemaExamples: ['succeeded'],
    }),
})
  .annotate({ description: 'The status of a `zip` archive being downloaded.' })
  .annotate({ identifier: 'ZipDownloadStatus' })

export type ZipDownloadStatus = Schema.Schema.Type<typeof ZipDownloadStatusSchema>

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
