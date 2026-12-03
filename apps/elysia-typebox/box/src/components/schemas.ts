import { t } from 'elysia'

export const FolderBaseSchema = t.Object(
  {
    id: t.String({
      example: '12345',
      description:
        'The unique identifier that represent a folder.\n\nThe ID for any folder can be determined\nby visiting a folder in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/folders/123`\nthe `folder_id` is `123`.',
    }),
    etag: t.Optional(
      t.Union([
        t.String({
          example: '1',
          description:
            'The HTTP `etag` of this folder. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the folder if (no) changes have happened.',
        }),
        t.Null(),
      ]),
    ),
    type: t.Literal('folder', {
      example: 'folder',
      description: 'The value will always be `folder`.',
    }),
  },
  {
    title: 'Folder (Base)',
    description:
      'The bare basic representation of a folder, the minimal\namount of fields returned when using the `fields` query\nparameter.',
  },
)

export const FolderMiniSchema = t.Intersect(
  [
    FolderBaseSchema,
    t.Object({
      sequence_id: t.Optional(
        t.String({
          example: '3',
          description:
            'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
        }),
      ),
      name: t.Optional(t.String({ example: 'Contracts', description: 'The name of the folder.' })),
    }),
  ],
  {
    title: 'Folder (Mini)',
    description:
      'A mini representation of a file version, used when\nnested under another resource.',
  },
)

export const FileBaseSchema = t.Union([
  t.Object(
    {
      id: t.String({
        example: '12345',
        description:
          'The unique identifier that represent a file.\n\nThe ID for any file can be determined\nby visiting a file in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/files/123`\nthe `file_id` is `123`.',
      }),
      etag: t.Optional(
        t.Union([
          t.String({
            example: '1',
            description:
              'The HTTP `etag` of this file. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the file if (no) changes have happened.',
          }),
          t.Null(),
        ]),
      ),
      type: t.Literal('file', { example: 'file', description: 'The value will always be `file`.' }),
    },
    {
      title: 'File (Base)',
      description:
        'The bare basic representation of a file, the minimal\namount of fields returned when using the `fields` query\nparameter.',
    },
  ),
  t.Null(),
])

export const FileVersionBaseSchema = t.Object(
  {
    id: t.String({
      example: '12345',
      description: 'The unique identifier that represent a file version.',
    }),
    type: t.Literal('file_version', {
      example: 'file_version',
      description: 'The value will always be `file_version`.',
    }),
  },
  {
    title: 'File version (Base)',
    description:
      'The bare basic representation of a file version, the minimal\namount of fields returned when using the `fields` query\nparameter.',
  },
)

export const FileVersionMiniSchema = t.Intersect(
  [
    FileVersionBaseSchema,
    t.Object({
      sha1: t.Optional(
        t.String({
          example: '134b65991ed521fcfe4724b7d814ab8ded5185dc',
          description: 'The SHA1 hash of this version of the file.',
        }),
      ),
    }),
  ],
  {
    title: 'File version (Mini)',
    description:
      'A mini representation of a file version, used when\nnested within another resource.',
  },
)

export const FileMiniSchema = t.Union([
  t.Intersect(
    [
      FileBaseSchema,
      t.Object({
        sequence_id: t.Optional(
          t.String({
            example: '3',
            description:
              'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
          }),
        ),
        name: t.Optional(
          t.String({ example: 'Contract.pdf', description: 'The name of the file.' }),
        ),
        sha1: t.Optional(
          t.String({
            example: '85136C79CBF9FE36BB9D05D0639C70C265C18D37',
            description:
              'The SHA1 hash of the file. This can be used to compare the contents\nof a file on Box with a local file.',
          }),
        ),
        file_version: t.Optional(t.Intersect([FileVersionMiniSchema, t.Unknown()])),
      }),
    ],
    {
      title: 'File (Mini)',
      description: 'A mini representation of a file, used when\nnested under another resource.',
    },
  ),
  t.Null(),
])

export const ResourceSchema = t.Union([FolderMiniSchema, FileMiniSchema], {
  title: 'Resource',
  description: 'The file or folder resource.',
})

export const ResourceScopeSchema = t.Object(
  {
    scope: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          example: 'item_download',
          description: 'The scopes for the resource access.',
          default: undefined,
        },
      ),
    ),
    object: t.Optional(ResourceSchema),
  },
  {
    title: 'Resource scope',
    description:
      'A relation between a resource (file or folder) and the scopes for which the resource can be accessed.',
  },
)

export const AccessTokenSchema = t.Object(
  {
    access_token: t.Optional(
      t.String({
        example: 'c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ',
        description: 'The requested access token.',
      }),
    ),
    expires_in: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 3600,
        description: 'The time in seconds by which this token will expire.',
      }),
    ),
    token_type: t.Optional(
      t.Literal('bearer', { example: 'bearer', description: 'The type of access token returned.' }),
    ),
    restricted_to: t.Optional(
      t.Array(ResourceScopeSchema, {
        description:
          'The permissions that this access token permits,\nproviding a list of resources (files, folders, etc)\nand the scopes permitted for each of those resources.',
      }),
    ),
    refresh_token: t.Optional(
      t.String({
        example: 'c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ',
        description:
          'The refresh token for this access token, which can be used\nto request a new access token when the current one expires.',
      }),
    ),
    issued_token_type: t.Optional(
      t.Literal('urn:ietf:params:oauth:token-type:access_token', {
        example: 'urn:ietf:params:oauth:token-type:access_token',
        description:
          'The type of downscoped access token returned. This is only\nreturned if an access token has been downscoped.',
      }),
    ),
  },
  {
    title: 'Access token',
    description: 'A token that can be used to make authenticated API calls.',
  },
)

export const AiLlmEndpointParamsOpenAiSchema = t.Object(
  {
    type: t.Literal('openai_params', {
      example: 'openai_params',
      description:
        'The type of the AI LLM endpoint params object for OpenAI.\nThis parameter is **required**.',
    }),
    temperature: t.Optional(
      t.Union([
        t.Number({
          minimum: 0,
          maximum: 2,
          example: 0,
          description:
            'What sampling temperature to use, between 0 and 2. Higher values like 0.8 will make the output more random, \nwhile lower values like 0.2 will make it more focused and deterministic. \nWe generally recommend altering this or `top_p` but not both.',
        }),
        t.Null(),
      ]),
    ),
    top_p: t.Optional(
      t.Union([
        t.Number({
          minimum: 0.1,
          maximum: 1,
          example: 1,
          description:
            'An alternative to sampling with temperature, called nucleus sampling, where the model considers the results \nof the tokens with `top_p` probability mass. So 0.1 means only the tokens comprising the top 10% probability \nmass are considered. We generally recommend altering this or temperature but not both.',
        }),
        t.Null(),
      ]),
    ),
    frequency_penalty: t.Optional(
      t.Union([
        t.Number({
          minimum: -2,
          maximum: 2,
          example: 1.5,
          description:
            "A number between -2.0 and 2.0. Positive values penalize new tokens based on their existing frequency in the \ntext so far, decreasing the model's likelihood to repeat the same line verbatim.",
        }),
        t.Null(),
      ]),
    ),
    presence_penalty: t.Optional(
      t.Union([
        t.Number({
          minimum: -2,
          maximum: 2,
          example: 1.5,
          description:
            "A number between -2.0 and 2.0. Positive values penalize new tokens based on whether they appear in the text so far, increasing the model's likelihood to talk about new topics.",
        }),
        t.Null(),
      ]),
    ),
    stop: t.Optional(
      t.Union([
        t.String({
          example: '<|im_end|>',
          description: 'Up to 4 sequences where the API will stop generating further tokens.',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'AI LLM endpoint params OpenAI', description: 'AI LLM endpoint params OpenAI object.' },
)

export const AiLlmEndpointParamsGoogleSchema = t.Object(
  {
    type: t.Literal('google_params', {
      example: 'google_params',
      description:
        'The type of the AI LLM endpoint params object for Google.\nThis parameter is **required**.',
    }),
    temperature: t.Optional(
      t.Union([
        t.Number({
          minimum: 0,
          maximum: 2,
          example: 0,
          description:
            'The temperature is used for sampling during response generation, which occurs when `top-P` and `top-K` are applied. Temperature controls the degree of randomness in the token selection.',
        }),
        t.Null(),
      ]),
    ),
    top_p: t.Optional(
      t.Union([
        t.Number({
          minimum: 0.1,
          maximum: 2,
          example: 1,
          description:
            '`Top-P` changes how the model selects tokens for output. Tokens are selected from the most (see `top-K`) to least probable until the sum of their probabilities equals the `top-P` value.',
        }),
        t.Null(),
      ]),
    ),
    top_k: t.Optional(
      t.Union([
        t.Number({
          minimum: 0.1,
          maximum: 2,
          example: 1,
          description:
            "`Top-K` changes how the model selects tokens for output. A low `top-K` means the next selected token is\nthe most probable among all tokens in the model's vocabulary (also called greedy decoding),\nwhile a high `top-K` means that the next token is selected from among the three most probable tokens by using temperature.",
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'AI LLM endpoint params Google', description: 'AI LLM endpoint params Google object.' },
)

export const AiLlmEndpointParamsAWSSchema = t.Object(
  {
    type: t.Literal('aws_params', {
      example: 'aws_params',
      description:
        'The type of the AI LLM endpoint params object for AWS.\nThis parameter is **required**.',
    }),
    temperature: t.Optional(
      t.Union([
        t.Number({
          minimum: 0,
          maximum: 1,
          example: 0.5,
          description:
            'What sampling temperature to use, between 0 and 1. Higher values like 0.8 will make the output more random, \nwhile lower values like 0.2 will make it more focused and deterministic. \nWe generally recommend altering this or `top_p` but not both.',
        }),
        t.Null(),
      ]),
    ),
    top_p: t.Optional(
      t.Union([
        t.Number({
          minimum: 0,
          maximum: 1,
          example: 0.5,
          description:
            'An alternative to sampling with temperature, called nucleus sampling, where the model considers the results \nof the tokens with `top_p` probability mass. So 0.1 means only the tokens comprising the top 10% probability \nmass are considered. We generally recommend altering this or temperature but not both.',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'AI LLM endpoint params AWS', description: 'AI LLM endpoint params AWS object.' },
)

export const AiLlmEndpointParamsIBMSchema = t.Object(
  {
    type: t.Literal('ibm_params', {
      example: 'ibm_params',
      description:
        'The type of the AI LLM endpoint params object for IBM.\nThis parameter is **required**.',
    }),
    temperature: t.Optional(
      t.Union([
        t.Number({
          example: 0.5,
          description:
            'What sampling temperature to use, between 0 and 1. Higher values like 0.8 will make the output more random, \nwhile lower values like 0.2 will make it more focused and deterministic. \nWe generally recommend altering this or `top_p` but not both.',
        }),
        t.Null(),
      ]),
    ),
    top_p: t.Optional(
      t.Union([
        t.Number({
          minimum: 0.1,
          maximum: 1,
          example: 0.5,
          description:
            'An alternative to sampling with temperature, called nucleus sampling, where the model considers the results \nof the tokens with `top_p` probability mass. So 0.1 means only the tokens comprising the top 10% probability \nmass are considered. We generally recommend altering this or temperature but not both.',
        }),
        t.Null(),
      ]),
    ),
    top_k: t.Optional(
      t.Union([
        t.Number({
          example: 1,
          description:
            "`Top-K` changes how the model selects tokens for output. A low `top-K` means the next selected token is\nthe most probable among all tokens in the model's vocabulary (also called greedy decoding),\nwhile a high `top-K` means that the next token is selected from among the three most probable tokens by using temperature.",
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'AI LLM endpoint params IBM', description: 'AI LLM endpoint params IBM object.' },
)

export const AiLlmEndpointParamsSchema = t.Union(
  [
    AiLlmEndpointParamsOpenAiSchema,
    AiLlmEndpointParamsGoogleSchema,
    AiLlmEndpointParamsAWSSchema,
    AiLlmEndpointParamsIBMSchema,
  ],
  {
    title: 'AI LLM endpoint parameters',
    description: 'The parameters for the LLM endpoint specific to a model.',
  },
)

export const AiAgentBasicTextToolBaseSchema = t.Object(
  {
    model: t.Optional(
      t.String({
        example: 'azure__openai__gpt_4o_mini',
        description:
          'The model used for the AI agent for basic text. For specific model values, see the [available models list](https://developer.box.com/guides/box-ai/ai-models).',
      }),
    ),
    num_tokens_for_completion: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        example: 8400,
        description: 'The number of tokens for completion.',
      }),
    ),
    llm_endpoint_params: t.Optional(AiLlmEndpointParamsSchema),
  },
  {
    title: 'AI agent basic text tool',
    description: 'AI agent processor used to handle basic text.',
  },
)

export const AiAgentBasicTextToolSchema = t.Intersect(
  [
    AiAgentBasicTextToolBaseSchema,
    t.Object({
      system_message: t.Optional(
        t.String({
          example: 'You are a helpful travel assistant specialized in budget travel',
          description:
            'System messages try to help the LLM "understand" its role and what it is supposed to do.',
        }),
      ),
      prompt_template: t.Optional(
        t.String({
          pattern:
            '(\\{user_question\\}[\\s\\S]*?\\{content\\}|\\{content\\}[\\s\\S]*?\\{user_question\\})',
          maxLength: 10000,
          example:
            'It is `{current_date}`, consider these travel options `{content}` and answer the `{user_question}`.',
          description:
            'The prompt template contains contextual information of the request and the user prompt.\nWhen passing `prompt_template` parameters, you **must include** inputs for `{user_question}` and `{content}`.\n`{current_date}` is optional, depending on the use.',
        }),
      ),
    }),
  ],
  {
    title: 'AI agent basic text tool',
    description: 'AI agent processor used to handle basic text.',
  },
)

export const AiAgentLongTextToolSchema = t.Intersect(
  [
    AiAgentBasicTextToolSchema,
    t.Object({
      embeddings: t.Optional(
        t.Object({
          model: t.Optional(
            t.String({
              example: 'azure__openai__text_embedding_ada_002',
              description: 'The model used for the AI agent for calculating embeddings.',
            }),
          ),
          strategy: t.Optional(
            t.Object({
              id: t.Optional(
                t.String({
                  example: 'basic',
                  description: 'The strategy used for the AI agent for calculating embeddings.',
                }),
              ),
              num_tokens_per_chunk: t.Optional(
                t.Integer({
                  minimum: 1,
                  maximum: 512,
                  example: 64,
                  description: 'The number of tokens per chunk.',
                }),
              ),
            }),
          ),
        }),
      ),
    }),
  ],
  {
    title: 'AI agent long text tool',
    description: 'AI agent processor used to to handle longer text.',
  },
)

export const AiAgentSpreadsheetToolSchema = t.Object(
  {
    model: t.Optional(
      t.String({
        example: 'azure__openai__gpt_4o_mini',
        description:
          'The model used for the AI agent for spreadsheets. For specific model values, see the [available models list](https://developer.box.com/guides/box-ai/ai-models).',
      }),
    ),
    num_tokens_for_completion: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        example: 8400,
        description: 'The number of tokens for completion.',
      }),
    ),
    llm_endpoint_params: t.Optional(AiLlmEndpointParamsSchema),
  },
  {
    title: 'AI agent spreadsheet tool',
    description: 'The AI agent tool used to handle spreadsheets and tabular data.',
  },
)

export const AiAgentAskSchema = t.Object(
  {
    type: t.Literal('ai_agent_ask', {
      example: 'ai_agent_ask',
      description: 'The type of AI agent used to handle queries.',
    }),
    long_text: t.Optional(AiAgentLongTextToolSchema),
    basic_text: t.Optional(AiAgentBasicTextToolSchema),
    spreadsheet: t.Optional(AiAgentSpreadsheetToolSchema),
    long_text_multi: t.Optional(AiAgentLongTextToolSchema),
    basic_text_multi: t.Optional(AiAgentBasicTextToolSchema),
    basic_image: t.Optional(AiAgentBasicTextToolSchema),
    basic_image_multi: t.Optional(AiAgentBasicTextToolSchema),
  },
  { title: 'AI agent for question requests', description: 'The AI agent used to handle queries.' },
)

export const AiAgentBasicTextToolTextGenSchema = t.Intersect(
  [
    AiAgentBasicTextToolBaseSchema,
    t.Object({
      system_message: t.Optional(
        t.String({
          example: 'You are a helpful travel assistant specialized in budget travel',
          description:
            'System messages aim at helping the LLM understand its role and what it is supposed to do.\nThe input for `{current_date}` is optional, depending on the use.',
        }),
      ),
      prompt_template: t.Optional(
        t.String({
          pattern: '\\{user_question\\}',
          maxLength: 10000,
          example:
            'It is `{current_date}`, and I have $8000 and want to spend a week in the Azores. `{user_question}`',
          description:
            'The prompt template contains contextual information of the request and the user prompt.\n\nWhen using the `prompt_template` parameter, you **must include** input for `{user_question}`.\nInputs for `{current_date}` and `{content}` are optional, depending on the use.',
        }),
      ),
    }),
  ],
  {
    title: 'AI agent basic text tool',
    description: 'AI agent processor used to handle basic text.',
  },
)

export const AiAgentLongTextToolTextGenSchema = t.Intersect(
  [
    AiAgentBasicTextToolTextGenSchema,
    t.Object({
      embeddings: t.Optional(
        t.Object({
          model: t.Optional(
            t.String({
              example: 'azure__openai__text_embedding_ada_002',
              description: 'The model used for the AI agent for calculating embeddings.',
            }),
          ),
          strategy: t.Optional(
            t.Object({
              id: t.Optional(
                t.String({
                  example: 'basic',
                  description: 'The strategy used for the AI agent for calculating embeddings.',
                }),
              ),
              num_tokens_per_chunk: t.Optional(
                t.Integer({
                  minimum: 1,
                  maximum: 512,
                  example: 64,
                  description: 'The number of tokens per chunk.',
                }),
              ),
            }),
          ),
        }),
      ),
    }),
  ],
  {
    title: 'AI agent long text tool',
    description: 'AI agent processor used to to handle longer text.',
  },
)

export const AiAgentBasicGenToolSchema = t.Intersect(
  [
    AiAgentLongTextToolTextGenSchema,
    t.Object({
      content_template: t.Optional(
        t.String({
          example: '---{content}---',
          description:
            'How the content should be included in a request to the LLM.\nInput for `{content}` is optional, depending on the use.',
        }),
      ),
    }),
  ],
  {
    title: 'AI agent basic text generation tool',
    description: 'AI agent basic tool used to generate text.',
  },
)

export const AiAgentTextGenSchema = t.Object(
  {
    type: t.Literal('ai_agent_text_gen', {
      example: 'ai_agent_text_gen',
      description: 'The type of AI agent used for generating text.',
    }),
    basic_gen: t.Optional(AiAgentBasicGenToolSchema),
  },
  {
    title: 'AI agent for text generation requests',
    description: 'The AI agent used for generating text.',
  },
)

export const AiAgentExtractSchema = t.Object(
  {
    type: t.Literal('ai_agent_extract', {
      example: 'ai_agent_extract',
      description: 'The type of AI agent to be used for extraction.',
    }),
    long_text: t.Optional(AiAgentLongTextToolSchema),
    basic_text: t.Optional(AiAgentBasicTextToolSchema),
    basic_image: t.Optional(AiAgentBasicTextToolSchema),
  },
  {
    title: 'AI agent for extract requests',
    description: 'The AI agent to be used for extraction.',
  },
)

export const AiAgentExtractStructuredSchema = t.Object(
  {
    type: t.Literal('ai_agent_extract_structured', {
      example: 'ai_agent_extract_structured',
      description: 'The type of AI agent to be used for extraction.',
    }),
    long_text: t.Optional(AiAgentLongTextToolSchema),
    basic_text: t.Optional(AiAgentBasicTextToolSchema),
    basic_image: t.Optional(AiAgentBasicTextToolSchema),
  },
  {
    title: 'AI agent for structured extract request',
    description: 'The AI agent to be used for structured extraction.',
  },
)

export const AiAgentSchema = t.Union(
  [AiAgentAskSchema, AiAgentTextGenSchema, AiAgentExtractSchema, AiAgentExtractStructuredSchema],
  {
    title: 'AI agent',
    description:
      'Can be one of the following objects:\n  * AI agent for questions\n  * AI agent for text generation\n  * AI agent for freeform metadata extraction\n  * AI agent for structured metadata extraction.',
  },
)

export const UserBaseSchema = t.Object(
  {
    id: t.String({ example: '11446498', description: 'The unique identifier for this user.' }),
    type: t.Literal('user', { example: 'user', description: 'The value will always be `user`.' }),
  },
  {
    title: 'User (Base)',
    description: 'A mini representation of a user, used when\nnested within another resource.',
  },
)

export const GroupBaseSchema = t.Object(
  {
    id: t.String({ example: '11446498', description: 'The unique identifier for this object.' }),
    type: t.Literal('group', {
      example: 'group',
      description: 'The value will always be `group`.',
    }),
  },
  { title: 'Group (Base)', description: 'A base representation of a group.' },
)

export const AiAgentAllowedEntitySchema = t.Union([UserBaseSchema, GroupBaseSchema], {
  title: 'The entity with type and ID',
  description: 'The entity with type and ID.',
})

export const AiAgentInfoSchema = t.Object(
  {
    models: t.Optional(
      t.Array(
        t.Object({
          name: t.Optional(
            t.String({
              example: 'azure__openai__text_embedding_ada_002',
              description: 'The name of the model used for the request.',
            }),
          ),
          provider: t.Optional(
            t.String({
              example: 'azure',
              description: 'The provider that owns the model used for the request.',
            }),
          ),
          supported_purpose: t.Optional(
            t.String({
              example: 'embedding',
              description: 'The supported purpose utilized by the model used for the request.',
            }),
          ),
        }),
        { description: 'The models used for the request.' },
      ),
    ),
    processor: t.Optional(
      t.String({ example: 'basic_text', description: 'The processor used for the request.' }),
    ),
  },
  {
    title: 'The information on the models and processors used in the request.',
    description: 'The information on the models and processors used in the request.',
  },
)

export const AiAgentReferenceSchema = t.Object(
  {
    type: t.Literal('ai_agent_id', {
      example: 'ai_agent_id',
      description: 'The type of AI agent used to handle queries.',
    }),
    id: t.String({
      example: '14031',
      description:
        'The ID of an Agent. This can be a numeric ID for custom agents (for example, `14031`)\nor a unique identifier for pre-built agents (for example, `enhanced_extract_agent`\nfor the [Enhanced Extract Agent](https://developer.box.com/guides/box-ai/ai-tutorials/extract-metadata-structured#enhanced-extract-agent)).',
    }),
  },
  { title: 'AI agent reference', description: 'The AI agent used to handle queries.' },
)

export const AiItemAskSchema = t.Object(
  {
    id: t.String({
      example: '123',
      description: 'The ID of the file, or the ID of the Box Hub when `type` is `hubs`.',
    }),
    type: t.UnionEnum(['file', 'hubs'], {
      example: 'file',
      description:
        'The type of the item. Use `file` to ask a question about a file, or `hubs` to\nsearch across and ask a question about the entire contents of a Box Hub.\nA `hubs` item must be the only item in the request.',
      default: undefined,
    }),
    content: t.Optional(
      t.String({
        example: 'This is file content.',
        description: 'The content of the item, often the text representation.',
      }),
    ),
  },
  { title: 'AI Item Ask', description: 'The item to be processed by the LLM for ask requests.' },
)

export const AiDialogueHistorySchema = t.Object(
  {
    prompt: t.Optional(
      t.String({
        example: 'Make my email about public APIs sound more professional.',
        description: 'The prompt previously provided by the client and answered by the LLM.',
      }),
    ),
    answer: t.Optional(
      t.String({
        example: 'Here is the first draft of your professional email about public APIs.',
        description: 'The answer previously provided by the LLM.',
      }),
    ),
    created_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description:
          'The ISO date formatted timestamp of when the previous answer to the prompt was created.',
      }),
    ),
  },
  {
    title: 'Dialogue history',
    description: 'A context object that can hold prior prompts and answers.',
  },
)

export const AiAskAgentSchema = t.Union([AiAgentReferenceSchema, AiAgentAskSchema], {
  title: 'AI ask request agent',
  description: 'The AI agent to be used to handle the AI ask request.',
})

export const AiAskSchema = t.Object(
  {
    mode: t.UnionEnum(['multiple_item_qa', 'single_item_qa'], {
      example: 'multiple_item_qa',
      description:
        'Box AI handles text documents with text representations up to 2MB in size, or a maximum of 25 files,\nwhichever comes first. If the text file size exceeds 2MB, the first 2MB of text representation will be processed.\nBox AI handles image documents with a resolution of 1024 x 1024 pixels, with a maximum of 5 images or 5 pages\nfor multi-page images. If the number of image or image pages exceeds 5, the first 5 images or pages will\nbe processed. If you set mode parameter to `single_item_qa`, the items array can have one element only.\nCurrently Box AI does not support multi-modal requests. If both images and text are sent Box AI will only\nprocess the text.',
      default: undefined,
    }),
    prompt: t.String({
      example: 'What is the value provided by public APIs based on this document?',
      description:
        "The prompt provided by the client to be answered by the LLM.\nThe prompt's length is limited to 10000 characters.",
    }),
    items: t.Array(AiItemAskSchema, {
      minItems: 1,
      maxItems: 25,
      uniqueItems: true,
      description:
        'The items to be processed by the LLM, often files.\nTo search across and ask questions about the contents of a Box Hub,\npass a single item with `type` set to `hubs`. See the item `type`\nproperty for details.',
    }),
    dialogue_history: t.Optional(
      t.Array(AiDialogueHistorySchema, {
        description:
          'The history of prompts and answers previously passed to the LLM. This provides additional context to the LLM in generating the response.',
      }),
    ),
    include_citations: t.Optional(
      t.Boolean({
        example: true,
        description: 'A flag to indicate whether citations should be returned.',
      }),
    ),
    ai_agent: t.Optional(t.Intersect([AiAskAgentSchema, t.Unknown()])),
  },
  { title: 'AI ask request', description: 'AI ask request object.' },
)

export const AiCitationSchema = t.Object(
  {
    content: t.Optional(
      t.String({
        example: 'Public APIs are key drivers of innovation and growth.',
        description: 'The specific content from where the answer was referenced.',
      }),
    ),
    id: t.Optional(t.String({ example: '123', description: 'The id of the item.' })),
    type: t.Optional(t.Literal('file', { example: 'file', description: 'The type of the item.' })),
    name: t.Optional(
      t.String({
        example: 'The importance of public APIs.pdf',
        description: 'The name of the item.',
      }),
    ),
  },
  {
    title: "The citation of the LLM's answer reference",
    description: "The citation of the LLM's answer reference.",
  },
)

export const AiItemBaseSchema = t.Object(
  {
    id: t.String({ example: '123', description: 'The ID of the file.' }),
    type: t.Literal('file', {
      example: 'file',
      description: 'The type of the item. Currently the value can be `file` only.',
    }),
    content: t.Optional(
      t.String({
        example: 'This is file content.',
        description: 'The content of the item, often the text representation.',
      }),
    ),
  },
  { title: 'AI Item (Base)', description: 'The item to be processed by the LLM.' },
)

export const AiExtractAgentSchema = t.Union([AiAgentReferenceSchema, AiAgentExtractSchema], {
  title: 'AI metadata freeform extraction request agent',
  description: 'The AI agent to be used to handle the AI metadata freeform extraction request.',
})

export const AiExtractSchema = t.Object(
  {
    prompt: t.String({
      example:
        '\\"fields\\":[{\\"type\\":\\"string\\",\\"key\\":\\"name\\",\\"displayName\\":\\"Name\\",\\"description\\":\\"The customer name\\",\\"prompt\\":\\"Name is always the first word in the document\\"},{\\"type\\":\\"date\\",\\"key\\":\\"last_contacted_at\\",\\"displayName\\":\\"Last Contacted At\\",\\"description\\":\\"When this customer was last contacted at\\"}]',
      description:
        'The prompt provided to a Large Language Model (LLM) in the request. The prompt can be up to 10000 characters long and it can be an XML or a JSON schema.',
    }),
    items: t.Array(AiItemBaseSchema, {
      minItems: 1,
      maxItems: 25,
      uniqueItems: true,
      description: 'The items that LLM will process. Currently, you can use files only.',
    }),
    ai_agent: t.Optional(t.Intersect([AiExtractAgentSchema, t.Unknown()])),
  },
  {
    title: 'AI metadata freeform extraction request',
    description: 'AI metadata freeform extraction request object.',
  },
)

export const AiExtractFieldOptionSchema = t.Object(
  { key: t.String({ example: 'First Name', description: 'A unique identifier for the option.' }) },
  { title: 'AI Extract Field Option', description: 'An option for an AI extract field.' },
)

export const AiExtractResponseSchema = t.Record(t.String(), t.Unknown(), {
  title: 'AI extract response',
  description:
    'AI extract response.\nThe content of this response may vary depending on\nthe requested configuration.',
})

export const AiExtractSubFieldSchema = t.Object(
  {
    key: t.String({
      example: 'street_name',
      description: 'A unique identifier for the nested field.',
    }),
    description: t.Optional(
      t.String({
        example: 'The street name of the address.',
        description: 'A description of the nested field.',
      }),
    ),
    displayName: t.Optional(
      t.String({ example: 'Street Name', description: 'The display name of the nested field.' }),
    ),
    prompt: t.Optional(
      t.String({
        example: 'The street name from the address section',
        description:
          'Context about the nested field that may include how to find and how to format it.',
      }),
    ),
    type: t.Optional(
      t.String({
        example: 'string',
        description:
          'The type of the nested field. Allowed types include `string`, `float`, `date`, `number`, `text`, `boolean`, `enum` and `multiSelect`.',
      }),
    ),
    options: t.Optional(
      t.Array(AiExtractFieldOptionSchema, {
        description:
          'A list of options for this nested field. Used with `enum` and `multiSelect` types.',
      }),
    ),
  },
  {
    title: 'AI Extract Structured Nested Field',
    description:
      'A nested field definition for structured and table field types used in AI extraction.',
  },
)

export const AiOptionsRulesSchema = t.Object(
  {
    multi_select: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Indicates whether the field is a multi-select field.\nIf true, the field can have multiple values.',
      }),
    ),
    selectable_levels: t.Optional(
      t.Array(
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'The level of the taxonomy that can be selected.',
        }),
        {
          description:
            'The selectable levels for the field.\nThis is used to limit the levels of the taxonomy that can be selected.',
        },
      ),
    ),
  },
  {
    title: 'AI Options Rules',
    description:
      'An object for a `taxonomy` type template field containing configuration for taxonomy options. Required if using `taxonomy` type field.',
  },
)

export const AiExtractStructuredAgentSchema = t.Union(
  [AiAgentReferenceSchema, AiAgentExtractStructuredSchema],
  {
    title: 'AI Extract Structured Request agent',
    description: 'The AI agent to be used to handle the AI extract structured request.',
  },
)

export const AiTaxonomyReferenceSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('taxonomy', {
        example: 'taxonomy',
        description: 'The type of the taxonomy source.',
      }),
    ),
    taxonomy_key: t.Optional(
      t.String({
        example: 'certification_taxonomy',
        description:
          'The identifier for a taxonomy, which corresponds to the `taxonomy_key` of the taxonomy source.',
      }),
    ),
    namespace: t.Optional(
      t.String({ example: 'enterprise_123', description: 'The namespace of the taxonomy source.' }),
    ),
  },
  {
    title: 'AI Taxonomy Reference',
    description:
      'A taxonomy source to be used for the structured extraction. For your request to work, `fields` must also be provided.',
  },
)

export const AiTaxonomyFileReferenceSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('file', { example: 'file', description: 'The type of the taxonomy source.' }),
    ),
    taxonomy_key: t.Optional(
      t.String({
        example: 'certification_taxonomy',
        description:
          'The identifier for a taxonomy, which corresponds to the `taxonomy_key` of the taxonomy source.',
      }),
    ),
    id: t.Optional(
      t.String({
        example: '1234567890',
        description:
          'The ID of the taxonomy source. Required if the type is `file` and unsupported if the type is `taxonomy`.',
      }),
    ),
  },
  {
    title: 'AI Taxonomy File Reference',
    description:
      'A taxonomy `.csv` file to be used for the structured extraction. For your request to work, `fields` must also be provided.',
  },
)

export const AiTaxonomySourceSchema = t.Union(
  [AiTaxonomyReferenceSchema, AiTaxonomyFileReferenceSchema],
  {
    title: 'AI Taxonomy Source',
    description:
      'A taxonomy source to be used for the structured extraction. It can either be an existing CSV file or a taxonomy.',
  },
)

export const AiExtractStructuredSchema = t.Object(
  {
    items: t.Array(AiItemBaseSchema, {
      minItems: 1,
      maxItems: 25,
      uniqueItems: true,
      description: 'The items to be processed by the LLM. Currently you can use files only.',
    }),
    metadata_template: t.Optional(
      t.Object(
        {
          template_key: t.Optional(
            t.String({
              example: 'invoiceTemplate',
              description: 'The name of the metadata template.',
            }),
          ),
          type: t.Optional(
            t.Literal('metadata_template', {
              example: 'metadata_template',
              description: 'Value is always `metadata_template`.',
            }),
          ),
          scope: t.Optional(
            t.String({
              maxLength: 40,
              example: 'enterprise_12345',
              description:
                'The scope of the metadata template that can either be global or\nenterprise.\n* The **global** scope is used for templates that are\navailable to any Box enterprise.\n* The **enterprise** scope represents templates created within a specific enterprise,\n  containing the ID of that enterprise.',
            }),
          ),
        },
        {
          description:
            'The metadata template containing the fields to extract.\nFor your request to work, you must provide either `metadata_template` or `fields`, but not both.',
        },
      ),
    ),
    fields: t.Optional(
      t.Array(
        t.Object(
          {
            key: t.String({ example: 'name', description: 'A unique identifier for the field.' }),
            description: t.Optional(
              t.String({
                example: 'The name of the person.',
                description: 'A description of the field.',
              }),
            ),
            displayName: t.Optional(
              t.String({ example: 'Name', description: 'The display name of the field.' }),
            ),
            prompt: t.Optional(
              t.String({
                example: 'Name is the first and last name from the email address',
                description:
                  'The context about the key that may include how to find and format it.',
              }),
            ),
            type: t.Optional(
              t.String({
                example: 'enum',
                description:
                  'The type of the field. It can include but is not limited to `string`, `float`, `date`, `enum`, `multiSelect`,`taxonomy`, `struct`, and `table`.',
              }),
            ),
            options: t.Optional(
              t.Array(
                t.Object({
                  key: t.String({
                    example: 'First Name',
                    description: 'A unique identifier for the option.',
                  }),
                }),
                {
                  example: [{ key: 'First Name' }, { key: 'Last Name' }],
                  description:
                    'A list of options for this field. This is most often used in combination with the `enum` and `multiSelect` field types.',
                },
              ),
            ),
            fields: t.Optional(
              t.Array(AiExtractSubFieldSchema, {
                description:
                  'The nested fields for this field. Used with `struct` and `table` field types to define the nested structure.',
              }),
            ),
            taxonomy_key: t.Optional(
              t.String({
                example: 'certification_taxonomy',
                description:
                  'The identifier for a taxonomy, which corresponds to the `key` of the taxonomy source. Required if using `taxonomy` type field.',
              }),
            ),
            namespace: t.Optional(
              t.String({
                example: 'enterprise_123',
                description:
                  'The namespace of the taxonomy source. Required if using `taxonomy` type field from an existing taxonomy.',
              }),
            ),
            options_rules: t.Optional(AiOptionsRulesSchema),
          },
          { description: 'The fields to be extracted from the provided items.' },
        ),
        {
          minItems: 1,
          uniqueItems: true,
          description:
            'The fields to be extracted from the provided items.\nFor your request to work, you must provide either `metadata_template` or `fields`, but not both.',
        },
      ),
    ),
    ai_agent: t.Optional(t.Intersect([AiExtractStructuredAgentSchema, t.Unknown()])),
    include_confidence_score: t.Optional(
      t.Boolean({
        example: true,
        description:
          'A flag to indicate whether confidence scores for every extracted field should be returned. Estimates the likelihood that an extracted metadata field value is accurate and correct. Displays a numerical and categorical confidence score to help users and automated systems quickly determine extraction reliability.',
      }),
    ),
    include_reference: t.Optional(
      t.Boolean({
        example: true,
        description:
          'A flag to indicate whether references for every extracted field should be returned. References and bounding boxes show where the agent extracted the metadata from. They help you check for accuracy and fix any mistakes. References are short, exact quotes from the original document used to verify results. Bounding boxes highlight the specific areas on the page where that text is found.',
      }),
    ),
    taxonomy_sources: t.Optional(
      t.Array(AiTaxonomySourceSchema, {
        uniqueItems: true,
        example: [
          { type: 'taxonomy', taxonomy_key: 'certification_taxonomy', namespace: 'enterprise_123' },
          { type: 'file', taxonomy_key: 'industry_taxonomy', id: '1234567890' },
        ],
        description:
          'The taxonomy sources to be used for the structured extraction. They can either be an existing file or a taxonomy.\nFor your request to work, `fields` must also be provided. `taxonomy_sources` is not supported with `metadata_template`.',
      }),
    ),
  },
  { title: 'AI Extract Structured Request', description: 'AI Extract Structured Request object.' },
)

export const AiExtractStructuredResponseSchema = t.Object(
  {
    answer: AiExtractResponseSchema,
    created_at: t.Date({
      example: '2012-12-12T10:53:43-08:00',
      description: 'The ISO date formatted timestamp of when the answer to the prompt was created.',
    }),
    completion_reason: t.Optional(
      t.String({ example: 'done', description: 'The reason the response finishes.' }),
    ),
    confidence_score: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The confidence score levels and numeric values for each extracted field as a JSON dictionary. This can be empty if no field could be extracted.',
      }),
    ),
    reference: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The reference for each extracted field as a JSON dictionary. This can be empty if no field could be extracted.',
      }),
    ),
    ai_agent_info: t.Optional(AiAgentInfoSchema),
  },
  { title: 'AI extract structured response', description: 'AI extract structured response.' },
)

export const AiSingleAgentResponseSchema = t.Object(
  {
    id: t.String({ example: '1234567890', description: 'The unique identifier of the AI Agent.' }),
    type: t.Optional(
      t.Literal('ai_agent', {
        example: 'ai_agent',
        description: 'The type of agent used to handle queries.',
      }),
    ),
    origin: t.String({ example: 'CUSTOM', description: 'The provider of the AI Agent.' }),
    name: t.String({ example: 'This is my Agent', description: 'The name of the AI Agent.' }),
    access_state: t.String({
      example: 'enabled',
      title: 'Access State',
      description:
        'The state of the AI Agent. Possible values are: `enabled`, `disabled`, and `enabled_for_selected_users`.',
    }),
    created_by: t.Optional(UserBaseSchema),
    created_at: t.Optional(
      t.Date({
        example: '2022-01-01T00:00:00Z',
        description: 'The ISO date-time formatted timestamp of when this AI agent was created.',
      }),
    ),
    modified_by: t.Optional(UserBaseSchema),
    modified_at: t.Optional(
      t.Date({
        example: '2022-01-01T00:00:00Z',
        description:
          'The ISO date-time formatted timestamp of when this AI agent was recently modified.',
      }),
    ),
    icon_reference: t.Optional(
      t.String({
        minLength: 1,
        example: 'https://cdn01.boxcdn.net/app-assets/aistudio/avatars/logo_analytics.svg',
        description: 'The icon reference of the AI Agent.',
      }),
    ),
    allowed_entities: t.Optional(
      t.Array(AiAgentAllowedEntitySchema, { description: 'List of allowed users or groups.' }),
    ),
  },
  { title: 'AI agent', description: 'Standard representation of an AI Agent instance.' },
)

export const AiStudioAgentLongTextToolSchema = t.Intersect(
  [
    AiAgentLongTextToolSchema,
    t.Object({
      is_custom_instructions_included: t.Optional(
        t.Boolean({
          example: false,
          description:
            'True if system message contains custom instructions placeholder, false otherwise.',
        }),
      ),
    }),
  ],
  {
    title: 'AI agent long text tool request',
    description: 'AI agent processor used to to handle longer text.',
  },
)

export const AiStudioAgentLongTextToolResponseSchema = t.Intersect(
  [
    AiStudioAgentLongTextToolSchema,
    t.Object({
      warnings: t.Optional(
        t.Array(t.String(), {
          example: ['MODEL_INACTIVE'],
          description: 'Warnings concerning tool.',
        }),
      ),
    }),
  ],
  {
    title: 'AI agent long text tool',
    description: 'AI agent processor used to to handle longer text.',
  },
)

export const AiStudioAgentBasicTextToolSchema = t.Intersect(
  [
    AiAgentBasicTextToolSchema,
    t.Object({
      is_custom_instructions_included: t.Optional(
        t.Boolean({
          example: false,
          description:
            'True if system message contains custom instructions placeholder, false otherwise.',
        }),
      ),
    }),
  ],
  {
    title: 'AI agent basic text tool request',
    description: 'AI agent processor used to handle basic text.',
  },
)

export const AiStudioAgentBasicTextToolResponseSchema = t.Intersect(
  [
    AiStudioAgentBasicTextToolSchema,
    t.Object({
      warnings: t.Optional(
        t.Array(t.String(), {
          example: ['MODEL_INACTIVE'],
          description: 'Warnings concerning tool.',
        }),
      ),
    }),
  ],
  {
    title: 'AI agent basic text tool',
    description: 'AI agent processor used to handle basic text.',
  },
)

export const AiStudioAgentSpreadsheetToolSchema = t.Intersect(
  [AiAgentSpreadsheetToolSchema, t.Object({})],
  {
    title: 'AI agent spreadsheet tool',
    description: 'The AI agent tool used to handle spreadsheets and tabular data.',
  },
)

export const AiStudioAgentSpreadsheetToolResponseSchema = t.Intersect(
  [
    AiStudioAgentSpreadsheetToolSchema,
    t.Object({
      warnings: t.Optional(
        t.Array(t.String(), {
          example: ['MODEL_INACTIVE'],
          description: 'Warnings concerning tool.',
        }),
      ),
    }),
  ],
  {
    title: 'AI agent spreadsheet tool',
    description: 'The AI agent tool used to handle spreadsheets and tabular data.',
  },
)

export const AiStudioAgentAskResponseSchema = t.Object(
  {
    type: t.Literal('ai_agent_ask', {
      example: 'ai_agent_ask',
      description: 'The type of AI agent used to ask questions.',
    }),
    access_state: t.String({
      example: 'enabled',
      title: 'Capability Access State',
      description:
        'The state of the AI Agent capability. Possible values are: `enabled` and `disabled`.',
    }),
    description: t.String({
      example: 'This is ASK Agent',
      description: 'The description of the AI agent.',
    }),
    custom_instructions: t.Optional(
      t.Union([
        t.String({
          example: 'This is a custom instruction',
          description: 'Custom instructions for the AI agent.',
        }),
        t.Null(),
      ]),
    ),
    suggested_questions: t.Optional(
      t.Array(t.String(), {
        maxItems: 4,
        example: ['What is in this file?', 'What are the main highlights of this document?'],
        description:
          'Suggested questions for the AI agent. If null, suggested question will be generated. If empty, no suggested questions will be displayed.',
      }),
    ),
    long_text: t.Optional(AiStudioAgentLongTextToolResponseSchema),
    basic_text: t.Optional(AiStudioAgentBasicTextToolResponseSchema),
    basic_image: t.Optional(AiStudioAgentBasicTextToolResponseSchema),
    spreadsheet: t.Optional(AiStudioAgentSpreadsheetToolResponseSchema),
    long_text_multi: t.Optional(AiStudioAgentLongTextToolResponseSchema),
    basic_text_multi: t.Optional(AiStudioAgentBasicTextToolResponseSchema),
    basic_image_multi: t.Optional(AiStudioAgentBasicTextToolResponseSchema),
  },
  { title: 'AI agent capability ask', description: 'The AI agent to be used to ask questions.' },
)

export const AiStudioAgentBasicGenToolSchema = t.Intersect(
  [
    AiAgentBasicGenToolSchema,
    t.Object({
      is_custom_instructions_included: t.Optional(
        t.Boolean({
          example: false,
          description:
            'True if system message contains custom instructions placeholder, false otherwise.',
        }),
      ),
    }),
  ],
  {
    title: 'AI agent basic text generation tool request',
    description: 'AI agent basic tool used to generate text.',
  },
)

export const AiStudioAgentBasicGenToolResponseSchema = t.Intersect(
  [
    AiStudioAgentBasicGenToolSchema,
    t.Object({
      warnings: t.Optional(
        t.Array(t.String(), {
          example: ['MODEL_INACTIVE'],
          description: 'Warnings concerning tool.',
        }),
      ),
    }),
  ],
  {
    title: 'AI agent basic text generation tool',
    description: 'AI agent basic tool used to generate text.',
  },
)

export const AiStudioAgentTextGenResponseSchema = t.Object(
  {
    type: t.Literal('ai_agent_text_gen', {
      example: 'ai_agent_text_gen',
      description: 'The type of AI agent used for generating text.',
    }),
    access_state: t.String({
      example: 'enabled',
      title: 'Capability Access State',
      description:
        'The state of the AI Agent capability. Possible values are: `enabled` and `disabled`.',
    }),
    description: t.String({
      example: 'This is ASK Agent',
      description: 'The description of the AI agent.',
    }),
    custom_instructions: t.Optional(
      t.Union([
        t.String({
          example: 'This is a custom instruction',
          description: 'Custom instructions for the AI agent.',
        }),
        t.Null(),
      ]),
    ),
    suggested_questions: t.Optional(
      t.Array(t.String(), {
        maxItems: 4,
        example: ['What is in this file?', 'What are the main highlights of this document?'],
        description:
          'Suggested questions for the AI agent. If null, suggested question will be generated. If empty, no suggested questions will be displayed.',
      }),
    ),
    basic_gen: t.Optional(AiStudioAgentBasicGenToolResponseSchema),
  },
  {
    title: 'AI agent capability text generation',
    description: 'The AI agent to be used to generate text.',
  },
)

export const AiStudioAgentExtractResponseSchema = t.Object(
  {
    type: t.Literal('ai_agent_extract', {
      example: 'ai_agent_extract',
      description: 'The type of AI agent to be used for metadata extraction.',
    }),
    access_state: t.String({
      example: 'enabled',
      title: 'Capability Access State',
      description:
        'The state of the AI Agent capability. Possible values are: `enabled` and `disabled`.',
    }),
    description: t.String({
      example: 'This is ASK Agent',
      description: 'The description of the AI agent.',
    }),
    custom_instructions: t.Optional(
      t.Union([
        t.String({
          example: 'This is a custom instruction',
          description: 'Custom instructions for the AI agent.',
        }),
        t.Null(),
      ]),
    ),
    long_text: t.Optional(AiStudioAgentLongTextToolResponseSchema),
    basic_text: t.Optional(AiStudioAgentBasicTextToolResponseSchema),
    basic_image: t.Optional(AiStudioAgentBasicTextToolResponseSchema),
  },
  {
    title: 'AI agent capability extract',
    description: 'The AI agent to be used for metadata extraction.',
  },
)

export const AiSingleAgentResponseFullSchema = t.Intersect(
  [
    AiSingleAgentResponseSchema,
    t.Object({
      ask: t.Optional(AiStudioAgentAskResponseSchema),
      text_gen: t.Optional(AiStudioAgentTextGenResponseSchema),
      extract: t.Optional(AiStudioAgentExtractResponseSchema),
    }),
  ],
  { title: 'AI agent (Full)', description: 'Full representation of an AI Agent instance.' },
)

export const AiMultipleAgentResponseSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
              description: 'The marker for the start of the next page of results.',
            }),
            t.Null(),
          ]),
        ),
        prev_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih',
              description: 'The marker for the start of the previous page of results.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    t.Object({
      entries: t.Optional(
        t.Array(AiSingleAgentResponseFullSchema, { description: 'The list of AI Agents.' }),
      ),
    }),
  ],
  { title: 'AI agents list', description: 'List of AI Agents with pagination.' },
)

export const AiResponseSchema = t.Object(
  {
    answer: t.String({
      example: 'Public APIs are important because of key and important reasons.',
      description: 'The answer provided by the LLM.',
    }),
    created_at: t.Date({
      example: '2012-12-12T10:53:43-08:00',
      description: 'The ISO date formatted timestamp of when the answer to the prompt was created.',
    }),
    completion_reason: t.Optional(
      t.String({ example: 'done', description: 'The reason the response finishes.' }),
    ),
    ai_agent_info: t.Optional(AiAgentInfoSchema),
  },
  { title: 'AI response', description: 'AI response.' },
)

export const AiResponseFullSchema = t.Intersect(
  [
    AiResponseSchema,
    t.Object({
      citations: t.Optional(
        t.Array(AiCitationSchema, { description: "The citations of the LLM's answer reference." }),
      ),
    }),
  ],
  { title: 'AI response (Full)', description: 'AI ask response.' },
)

export const AiStudioAgentAskSchema = t.Object(
  {
    type: t.Literal('ai_agent_ask', {
      example: 'ai_agent_ask',
      description: 'The type of AI agent used to handle queries.',
    }),
    access_state: t.String({
      example: 'enabled',
      title: 'Capability Access State',
      description:
        'The state of the AI Agent capability. Possible values are: `enabled` and `disabled`.',
    }),
    description: t.String({
      example: 'This is ASK Agent',
      description: 'The description of the AI agent.',
    }),
    custom_instructions: t.Optional(
      t.Union([
        t.String({
          example: 'This is a custom instruction',
          description: 'Custom instructions for the AI agent.',
        }),
        t.Null(),
      ]),
    ),
    suggested_questions: t.Optional(
      t.Array(t.String(), {
        maxItems: 4,
        example: ['What is in this file?', 'What are the main highlights of this document?'],
        description:
          'Suggested questions for the AI agent. If null, suggested question will be generated. If empty, no suggested questions will be displayed.',
      }),
    ),
    long_text: t.Optional(AiStudioAgentLongTextToolSchema),
    basic_text: t.Optional(AiStudioAgentBasicTextToolSchema),
    basic_image: t.Optional(AiStudioAgentBasicTextToolSchema),
    spreadsheet: t.Optional(AiStudioAgentSpreadsheetToolSchema),
    long_text_multi: t.Optional(AiStudioAgentLongTextToolSchema),
    basic_text_multi: t.Optional(AiStudioAgentBasicTextToolSchema),
    basic_image_multi: t.Optional(AiStudioAgentBasicTextToolSchema),
  },
  {
    title: 'AI agent capability ask request',
    description: 'The AI agent to be used to handle queries.',
  },
)

export const AiStudioAgentExtractSchema = t.Object(
  {
    type: t.Literal('ai_agent_extract', {
      example: 'ai_agent_extract',
      description: 'The type of AI agent to be used for metadata extraction.',
    }),
    access_state: t.String({
      example: 'enabled',
      title: 'Capability Access State',
      description:
        'The state of the AI Agent capability. Possible values are: `enabled` and `disabled`.',
    }),
    description: t.String({
      example: 'This is ASK Agent',
      description: 'The description of the AI agent.',
    }),
    custom_instructions: t.Optional(
      t.Union([
        t.String({
          example: 'This is a custom instruction',
          description: 'Custom instructions for the AI agent.',
        }),
        t.Null(),
      ]),
    ),
    long_text: t.Optional(AiStudioAgentLongTextToolSchema),
    basic_text: t.Optional(AiStudioAgentBasicTextToolSchema),
    basic_image: t.Optional(AiStudioAgentBasicTextToolSchema),
  },
  {
    title: 'AI agent capability extract request',
    description: 'The AI agent to be used for metadata extraction.',
  },
)

export const AiStudioAgentTextGenSchema = t.Object(
  {
    type: t.Literal('ai_agent_text_gen', {
      example: 'ai_agent_text_gen',
      description: 'The type of AI agent used for generating text.',
    }),
    access_state: t.String({
      example: 'enabled',
      title: 'Capability Access State',
      description:
        'The state of the AI Agent capability. Possible values are: `enabled` and `disabled`.',
    }),
    description: t.String({
      example: 'This is ASK Agent',
      description: 'The description of the AI agent.',
    }),
    custom_instructions: t.Optional(
      t.Union([
        t.String({
          example: 'This is a custom instruction',
          description: 'Custom instructions for the AI agent.',
        }),
        t.Null(),
      ]),
    ),
    suggested_questions: t.Optional(
      t.Array(t.String(), {
        maxItems: 4,
        example: ['What is in this file?', 'What are the main highlights of this document?'],
        description:
          'Suggested questions for the AI agent. If null, suggested question will be generated. If empty, no suggested questions will be displayed.',
      }),
    ),
    basic_gen: t.Optional(AiStudioAgentBasicGenToolSchema),
  },
  {
    title: 'AI agent capability text generation request',
    description: 'The AI agent to be used to generate text.',
  },
)

export const AiTextGenAgentSchema = t.Union([AiAgentReferenceSchema, AiAgentTextGenSchema], {
  title: 'AI text gen request agent',
  description: 'The AI agent to be used to handle the AI text generation request.',
})

export const AiTextGenSchema = t.Object(
  {
    prompt: t.String({
      example: 'Write an email to a client about the importance of public APIs.',
      description:
        "The prompt provided by the client to be answered by the LLM. The prompt's length is limited to 10000 characters.",
    }),
    items: t.Array(
      t.Object(
        {
          id: t.String({ example: '123', description: 'The ID of the item.' }),
          type: t.Literal('file', { example: 'file', description: 'The type of the item.' }),
          content: t.Optional(
            t.String({
              example: 'This is file content that is relevant to the text gen request.',
              description:
                'The content to use as context for generating new text or editing existing text.',
            }),
          ),
        },
        { description: 'The item to be processed by the LLM.' },
      ),
      {
        minItems: 1,
        maxItems: 1,
        uniqueItems: true,
        description:
          'The items to be processed by the LLM, often files.\nThe array can include **exactly one** element.\n\n**Note**: Box AI handles documents with text representations up to 2MB in size.\nIf the file size exceeds 2MB, the first 2MB of text representation will be processed.',
      },
    ),
    dialogue_history: t.Optional(
      t.Array(AiDialogueHistorySchema, {
        description:
          'The history of prompts and answers previously passed to the LLM. This parameter provides the additional context to the LLM when generating the response.',
      }),
    ),
    ai_agent: t.Optional(t.Intersect([AiTextGenAgentSchema, t.Unknown()])),
  },
  { title: 'AI text gen request', description: 'AI text gen request object.' },
)

export const AppItemSchema = t.Object(
  {
    id: t.String({ example: '12345678', description: 'The unique identifier for this app item.' }),
    type: t.Literal('app_item', {
      example: 'app_item',
      description: 'The value will always be `app_item`.',
    }),
    application_type: t.String({
      example: 'hubs',
      description: 'The type of the app that owns this app item.',
    }),
  },
  {
    title: 'App item',
    description:
      'An app item represents an content object owned by an application. It can\ngroup files and folders together from different paths. That set can be shared\nvia a collaboration.',
  },
)

export const WebLinkBaseSchema = t.Object(
  {
    id: t.String({ example: '11446498', description: 'The unique identifier for this web link.' }),
    type: t.Literal('web_link', {
      example: 'web_link',
      description: 'The value will always be `web_link`.',
    }),
    etag: t.Optional(
      t.String({
        example: '1',
        description: 'The entity tag of this web link. Used with `If-Match`\nheaders.',
      }),
    ),
  },
  {
    title: 'Web link (Base)',
    description:
      'Web links are objects that point to URLs. These objects\nare also known as bookmarks within the Box web application.\n\nWeb link objects are treated similarly to file objects,\nthey will also support most actions that apply to regular files.',
  },
)

export const AppItemAssociatedItemSchema = t.Union(
  [FileBaseSchema, FolderBaseSchema, WebLinkBaseSchema],
  {
    title: 'App item associated item',
    description: 'The file, folder or web link which is associated with the app item.',
  },
)

export const AppItemAssociationSchema = t.Object(
  {
    id: t.String({
      example: '12345678',
      description: 'The unique identifier for this app item association.',
    }),
    type: t.Literal('app_item_association', {
      example: 'app_item_association',
      description: 'The value will always be `app_item_association`.',
    }),
    app_item: t.Intersect([AppItemSchema, t.Unknown()]),
    item: AppItemAssociatedItemSchema,
  },
  {
    title: 'App item association',
    description:
      'An app item association represents an association between a file or\nfolder and an app item. Associations between a folder and an app item\ncascade down to all descendants of the folder.',
  },
)

export const AppItemAssociationsSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
              description: 'The marker for the start of the next page of results.',
            }),
            t.Null(),
          ]),
        ),
        prev_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih',
              description: 'The marker for the start of the previous page of results.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    t.Object({ entries: t.Optional(t.Array(AppItemAssociationSchema)) }),
  ],
  { title: 'App item associations', description: 'A list of app item associations.' },
)

export const UserMiniSchema = t.Intersect(
  [
    UserBaseSchema,
    t.Object({
      name: t.Optional(
        t.String({
          maxLength: 50,
          example: 'Aaron Levie',
          description: 'The display name of this user.',
        }),
      ),
      login: t.Optional(
        t.String({
          format: 'email',
          example: 'ceo@example.com',
          description: 'The primary email address of this user.',
        }),
      ),
    }),
  ],
  {
    title: 'User (Mini)',
    description:
      'A mini representation of a user, as can be returned when nested within other\nresources.',
  },
)

export const GroupMiniSchema = t.Intersect(
  [
    GroupBaseSchema,
    t.Object({
      name: t.Optional(t.String({ example: 'Support', description: 'The name of the group.' })),
      group_type: t.Optional(
        t.UnionEnum(['managed_group', 'all_users_group'], {
          example: 'managed_group',
          description: 'The type of the group.',
          default: undefined,
        }),
      ),
    }),
  ],
  {
    title: 'Group (Mini)',
    description: 'Mini representation of a group, including id and name of\ngroup.',
  },
)

export const AppItemEventSourceSchema = t.Object(
  {
    id: t.String({ example: '6374669741', description: 'The id of the `AppItem`.' }),
    type: t.Literal('app_item', {
      example: 'app_item',
      description: 'The type of the source that this event represents. Can only be `app_item`.',
    }),
    app_item_type: t.String({ example: 'hubs', description: 'The type of the `AppItem`.' }),
    user: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
    group: t.Optional(t.Intersect([GroupMiniSchema, t.Unknown()])),
  },
  {
    title: 'AppItem event source',
    description: 'The AppItem that triggered an event in the event stream.',
  },
)

export const ClassificationSchema = t.Object(
  {
    Box__Security__Classification__Key: t.Optional(
      t.String({
        example: 'Sensitive',
        description: 'The name of the classification applied to the item.',
      }),
    ),
    $parent: t.Optional(
      t.String({
        example: 'folder_59449484661,',
        description:
          'The identifier of the item that this metadata instance\nhas been attached to. This combines the `type` and the `id`\nof the parent in the form `{type}_{id}`.',
      }),
    ),
    $template: t.Optional(
      t.Literal('securityClassification-6VMVochwUWo', {
        example: 'securityClassification-6VMVochwUWo',
        description: 'The value will always be `securityClassification-6VMVochwUWo`.',
      }),
    ),
    $scope: t.Optional(
      t.String({
        example: 'enterprise_27335',
        description:
          'The scope of the enterprise that this classification has been\napplied for.\n\nThis will be in the format `enterprise_{enterprise_id}`.',
      }),
    ),
    $version: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description:
          'The version of the metadata instance. This version starts at 0 and\nincreases every time a classification is updated.',
      }),
    ),
    $type: t.Optional(
      t.String({
        example: 'securityClassification-6VMVochwUWo-fd31537a-0f95-4d86-9f2b-5974a29978f8',
        description:
          'The unique ID of this classification instance. This will be include\nthe name of the classification template and a unique ID.',
      }),
    ),
    $typeVersion: t.Optional(
      t.Number({
        example: 5,
        description:
          'The version of the metadata template. This version starts at 0 and\nincreases every time the template is updated. This is mostly for internal\nuse.',
      }),
    ),
    $canEdit: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether an end user can change the classification.',
      }),
    ),
  },
  {
    title: 'Classification',
    description:
      'An instance of the classification metadata template, containing\nthe classification applied to the file or folder.\n\nTo get more details about the classification applied to an item,\nrequest the classification metadata template.',
  },
)

export const ClassificationTemplateSchema = t.Object(
  {
    id: t.String({
      example: '58063d82-4128-7b43-bba9-92f706befcdf',
      description: 'The ID of the classification template.',
    }),
    type: t.Literal('metadata_template', {
      example: 'metadata_template',
      description: 'The value will always be `metadata_template`.',
    }),
    scope: t.String({
      example: 'enterprise_123456',
      description:
        'The scope of the classification template. This is in the format\n`enterprise_{id}` where the `id` is the enterprise ID.',
    }),
    templateKey: t.Literal('securityClassification-6VMVochwUWo', {
      example: 'securityClassification-6VMVochwUWo',
      description: 'The value will always be `securityClassification-6VMVochwUWo`.',
    }),
    displayName: t.Literal('Classification', {
      example: 'Classification',
      description: 'The name of this template as shown in web and mobile interfaces.',
    }),
    hidden: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Determines if the\ntemplate is always available in web and mobile interfaces.',
      }),
    ),
    copyInstanceOnItemCopy: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Determines if \nclassifications are\ncopied along when the file or folder is\ncopied.',
      }),
    ),
    fields: t.Array(
      t.Object(
        {
          id: t.String({
            example: '822227e0-47a5-921b-88a8-494760b2e6d2',
            description: 'The unique ID of the field.',
          }),
          type: t.Literal('enum', { example: 'enum', description: 'The array item type.' }),
          key: t.Literal('Box__Security__Classification__Key', {
            example: 'Box__Security__Classification__Key',
            description: 'Defines classifications \navailable in the enterprise.',
          }),
          displayName: t.Literal('Classification', {
            example: 'Classification',
            description: 'The value will always be `Classification`.',
          }),
          hidden: t.Optional(
            t.Boolean({
              example: false,
              description: 'Classifications are always visible to web and mobile users.',
            }),
          ),
          options: t.Array(
            t.Object(
              {
                id: t.String({
                  example: '46aea176-3483-4431-856c-6b5b13d1cc50',
                  description: 'The unique ID of this classification.',
                }),
                key: t.String({
                  example: 'Sensitive',
                  description: 'The display name and key for this classification.',
                }),
                staticConfig: t.Optional(
                  t.Object(
                    {
                      classification: t.Optional(
                        t.Object(
                          {
                            classificationDefinition: t.Optional(
                              t.String({
                                example: 'Sensitive information',
                                description: 'A longer description of the classification.',
                              }),
                            ),
                            colorID: t.Optional(
                              t.Integer({
                                format: 'int64',
                                maximum: 9007199254740991,
                                example: 4,
                                description:
                                  'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow.\n* `1`: Orange.\n* `2`: Watermelon red.\n* `3`: Purple rain.\n* `4`: Light blue.\n* `5`: Dark blue.\n* `6`: Light green.\n* `7`: Gray.',
                              }),
                            ),
                          },
                          {
                            description:
                              'Additional information about the classification.\n\nThis is not an exclusive list of properties, and\nmore object fields might be returned. These fields\nare used for internal Box Shield and Box Governance\npurposes and no additional value must be derived from\nthese fields.',
                          },
                        ),
                      ),
                    },
                    { description: 'Additional information about the classification.' },
                  ),
                ),
              },
              { description: 'A single classification available in this enterprise.' },
            ),
            { minItems: 1, description: 'A list of classifications available in this enterprise.' },
          ),
        },
        {
          description:
            'The metadata template field that represents the available\nclassifications.',
        },
      ),
      {
        minItems: 1,
        maxItems: 1,
        description:
          'A list of fields for this classification template. This includes\nonly one field, the `Box__Security__Classification__Key`, which defines\nthe different classifications available in this enterprise.',
      },
    ),
  },
  {
    title: 'Classification Template',
    description:
      'A metadata template that holds the security classifications\ndefined by an enterprise.',
  },
)

export const ClientErrorSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('error', { example: 'error', description: 'The value will always be `error`.' }),
    ),
    status: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 400,
        description: 'The HTTP status of the response.',
      }),
    ),
    code: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          example: 'item_name_invalid',
          description: 'A Box-specific error code.',
          default: undefined,
        },
      ),
    ),
    message: t.Optional(
      t.String({
        example: 'Method Not Allowed',
        description: 'A short message describing the error.',
      }),
    ),
    context_info: t.Optional(
      t.Union([
        t.Record(t.String(), t.Unknown(), {
          example: { message: 'Something went wrong' },
          description:
            'A free-form object that contains additional context\nabout the error. The possible fields are defined on\na per-endpoint basis. `message` is only one example.',
        }),
        t.Null(),
      ]),
    ),
    help_url: t.Optional(
      t.String({
        example: 'https://developer.box.com/guides/api-calls/permissions-and-errors/common-errors/',
        description: 'A URL that links to more information about why this error occurred.',
      }),
    ),
    request_id: t.Optional(
      t.String({
        example: 'abcdef123456',
        description:
          'A unique identifier for this response, which can be used\nwhen contacting Box support.',
      }),
    ),
  },
  { title: 'Client error', description: 'A generic error.' },
)

export const WebLinkMiniSchema = t.Intersect(
  [
    WebLinkBaseSchema,
    t.Object({
      url: t.Optional(
        t.String({
          example: 'https://www.example.com/example/1234',
          description: 'The URL this web link points to.',
        }),
      ),
      sequence_id: t.Optional(
        t.String({
          example: '3',
          description:
            'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
        }),
      ),
      name: t.Optional(
        t.String({ example: 'My Bookmark', description: 'The name of the web link.' }),
      ),
    }),
  ],
  {
    title: 'Web link (Mini)',
    description:
      'Web links are objects that point to URLs. These objects\nare also known as bookmarks within the Box web application.\n\nWeb link objects are treated similarly to file objects,\nthey will also support most actions that apply to regular files.',
  },
)

export const CollaborationItemSchema = t.Union(
  [FileMiniSchema, FolderMiniSchema, WebLinkMiniSchema],
  {
    title: 'Collaboration item',
    description:
      'A mini representation of the file, folder, or web link that a\ncollaboration is granted on.',
  },
)

export const UserCollaborationsSchema = t.Intersect(
  [
    UserBaseSchema,
    t.Object({
      name: t.Optional(
        t.String({
          maxLength: 50,
          example: 'Aaron Levie',
          description:
            'The display name of this user. If the collaboration status is `pending`, an empty string is returned.',
        }),
      ),
      login: t.Optional(
        t.String({
          format: 'email',
          example: 'ceo@example.com',
          description:
            'The primary email address of this user. If the collaboration status is `pending`, a login value is returned.',
        }),
      ),
      is_active: t.Optional(
        t.Boolean({
          example: true,
          description: 'If set to `false`, the user is either deactivated or deleted.',
        }),
      ),
    }),
  ],
  {
    title: 'User (Collaborations)',
    description:
      'A mini representation of a user, can be returned only when\nthe status is `pending`.',
  },
)

export const CollaborationAccessGranteeSchema = t.Union(
  [UserCollaborationsSchema, GroupMiniSchema],
  {
    title: 'Collaboration access grantee',
    description: 'The user or group that is granted access.',
  },
)

export const TermsOfServiceBaseSchema = t.Object(
  {
    id: t.String({
      example: '11446498',
      description: 'The unique identifier for this terms of service.',
    }),
    type: t.Literal('terms_of_service', {
      example: 'terms_of_service',
      description: 'The value will always be `terms_of_service`.',
    }),
  },
  {
    title: 'Terms of service (Base)',
    description: 'The root-level record that is supposed to represent a\nsingle Terms of Service.',
  },
)

export const CollaborationSchema = t.Object(
  {
    id: t.String({
      example: '12345678',
      description: 'The unique identifier for this collaboration.',
    }),
    type: t.Literal('collaboration', {
      example: 'collaboration',
      description: 'The value will always be `collaboration`.',
    }),
    item: t.Optional(t.Union([t.Intersect([CollaborationItemSchema, t.Unknown()]), t.Null()])),
    app_item: t.Optional(t.Union([t.Intersect([AppItemSchema, t.Unknown()]), t.Null()])),
    accessible_by: t.Optional(CollaborationAccessGranteeSchema),
    invite_email: t.Optional(
      t.Union([
        t.String({
          example: 'john@example.com',
          description:
            'The email address used to invite an unregistered collaborator, if\nthey are not a registered user.',
        }),
        t.Null(),
      ]),
    ),
    role: t.Optional(
      t.UnionEnum(
        [
          'editor',
          'viewer',
          'previewer',
          'uploader',
          'previewer uploader',
          'viewer uploader',
          'co-owner',
          'owner',
        ],
        { example: 'editor', description: 'The level of access granted.', default: undefined },
      ),
    ),
    expires_at: t.Optional(
      t.Union([
        t.Date({
          example: '2012-12-26T10:53:43-08:00',
          description:
            'When the collaboration will expire, or `null` if no expiration\ndate is set.',
        }),
        t.Null(),
      ]),
    ),
    is_access_only: t.Optional(
      t.Boolean({
        example: true,
        description:
          "If set to `true`, collaborators have access to\nshared items, but such items won't be visible in the\nAll Files list. Additionally, collaborators won't\nsee the path to the root folder for the\nshared item.",
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['accepted', 'pending', 'rejected'], {
        example: 'accepted',
        description:
          'The status of the collaboration invitation. If the status\nis `pending`, `name` returns an empty string.',
        default: undefined,
      }),
    ),
    acknowledged_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:55:20-08:00',
        description:
          'When the `status` of the collaboration object changed to\n`accepted` or `rejected`.',
      }),
    ),
    created_by: t.Optional(t.Intersect([UserCollaborationsSchema, t.Unknown(), t.Unknown()])),
    created_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'When the collaboration object was created.',
      }),
    ),
    modified_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'When the collaboration object was last modified.',
      }),
    ),
    acceptance_requirements_status: t.Optional(
      t.Object({
        terms_of_service_requirement: t.Optional(
          t.Object({
            is_accepted: t.Optional(
              t.Union([
                t.Boolean({
                  example: true,
                  description:
                    'Whether or not the terms of service have been accepted.  The\nfield is `null` when there is no terms of service required.',
                }),
                t.Null(),
              ]),
            ),
            terms_of_service: t.Optional(t.Intersect([TermsOfServiceBaseSchema, t.Unknown()])),
          }),
        ),
        strong_password_requirement: t.Optional(
          t.Object({
            enterprise_has_strong_password_required_for_external_users: t.Optional(
              t.Boolean({
                example: true,
                description:
                  'Whether or not the enterprise that owns the content requires\na strong password to collaborate on the content, or enforces\nan exposed password detection for the external collaborators.',
              }),
            ),
            user_has_strong_password: t.Optional(
              t.Union([
                t.Boolean({
                  example: true,
                  description:
                    'Whether or not the user has a strong and not exposed password set\nfor their account. The field is `null` when a strong password is\nnot required.',
                }),
                t.Null(),
              ]),
            ),
          }),
        ),
        two_factor_authentication_requirement: t.Optional(
          t.Object({
            enterprise_has_two_factor_auth_enabled: t.Optional(
              t.Boolean({
                example: true,
                description:
                  'Whether or not the enterprise that owns the content requires\ntwo-factor authentication to be enabled in order to\ncollaborate on the content.',
              }),
            ),
            user_has_two_factor_authentication_enabled: t.Optional(
              t.Union([
                t.Boolean({
                  example: true,
                  description:
                    'Whether or not the user has two-factor authentication\nenabled. The field is `null` when two-factor\nauthentication is not required.',
                }),
                t.Null(),
              ]),
            ),
          }),
        ),
      }),
    ),
  },
  {
    title: 'Collaboration',
    description:
      'Collaborations define access permissions for users and groups to files and\nfolders, similar to access control lists. A collaboration object grants a\nuser or group access to a file or folder with permissions defined by a\nspecific role.',
  },
)

export const CollaborationAllowlistEntrySchema = t.Object(
  {
    id: t.Optional(
      t.String({ example: '11446498', description: 'The unique identifier for this entry.' }),
    ),
    type: t.Optional(
      t.Literal('collaboration_whitelist_entry', {
        example: 'collaboration_whitelist_entry',
        description: 'The value will always be `collaboration_whitelist_entry`.',
      }),
    ),
    domain: t.Optional(
      t.String({ example: 'example.com', description: 'The whitelisted domain.' }),
    ),
    direction: t.Optional(
      t.UnionEnum(['inbound', 'outbound', 'both'], {
        example: 'both',
        description: 'The direction of the collaborations to allow.',
        default: undefined,
      }),
    ),
    enterprise: t.Optional(
      t.Intersect([
        t.Object(
          {
            id: t.Optional(
              t.String({
                example: '11446498',
                description: 'The unique identifier for this enterprise.',
              }),
            ),
            type: t.Optional(
              t.Literal('enterprise', {
                example: 'enterprise',
                description: 'The value will always be `enterprise`.',
              }),
            ),
            name: t.Optional(
              t.String({ example: 'Acme Inc.', description: 'The name of the enterprise.' }),
            ),
          },
          { title: 'Enterprise', description: 'A representation of a Box enterprise.' },
        ),
        t.Unknown(),
      ]),
    ),
    created_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'The time the entry was created at.',
      }),
    ),
  },
  {
    title: 'Allowed collaboration domain',
    description:
      'An entry that describes an approved domain for which users can collaborate\nwith files and folders in your enterprise or vice versa.',
  },
)

export const CollaborationAllowlistEntriesSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
              description: 'The marker for the start of the next page of results.',
            }),
            t.Null(),
          ]),
        ),
        prev_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih',
              description: 'The marker for the start of the previous page of results.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    t.Object({
      entries: t.Optional(
        t.Array(CollaborationAllowlistEntrySchema, {
          description: 'A list of allowed collaboration domains.',
        }),
      ),
    }),
  ],
  {
    title: 'Allowed collaboration domains',
    description: 'A list of allowed domains for collaboration.',
  },
)

export const CollaborationAllowlistExemptTargetSchema = t.Object(
  {
    id: t.Optional(
      t.String({ example: '11446498', description: 'The unique identifier for this exemption.' }),
    ),
    type: t.Optional(
      t.Literal('collaboration_whitelist_exempt_target', {
        example: 'collaboration_whitelist_exempt_target',
        description: 'The value will always be `collaboration_whitelist_exempt_target`.',
      }),
    ),
    enterprise: t.Optional(
      t.Intersect([
        t.Object(
          {
            id: t.Optional(
              t.String({
                example: '11446498',
                description: 'The unique identifier for this enterprise.',
              }),
            ),
            type: t.Optional(
              t.Literal('enterprise', {
                example: 'enterprise',
                description: 'The value will always be `enterprise`.',
              }),
            ),
            name: t.Optional(
              t.String({ example: 'Acme Inc.', description: 'The name of the enterprise.' }),
            ),
          },
          { title: 'Enterprise', description: 'A representation of a Box enterprise.' },
        ),
        t.Unknown(),
      ]),
    ),
    user: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
    created_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'The time the entry was created.',
      }),
    ),
    modified_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'The time the entry was modified.',
      }),
    ),
  },
  {
    title: 'Allowed collaboration domains user exemption',
    description:
      'The user that is exempt from any of the restrictions\nimposed by the list of allowed collaboration domains for this enterprise.',
  },
)

export const CollaborationAllowlistExemptTargetsSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
              description: 'The marker for the start of the next page of results.',
            }),
            t.Null(),
          ]),
        ),
        prev_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih',
              description: 'The marker for the start of the previous page of results.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    t.Object({
      entries: t.Optional(
        t.Array(CollaborationAllowlistExemptTargetSchema, {
          description:
            'A list of users exempt from any of the restrictions\nimposed by the list of allowed collaboration domains\nfor this enterprise.',
        }),
      ),
    }),
  ],
  {
    title: 'Allowed collaboration domains user exemptions',
    description:
      'A list of users exempt from any of the restrictions\nimposed by the list of allowed collaboration domains for this enterprise.',
  },
)

export const CollaborationsSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
              description: 'The marker for the start of the next page of results.',
            }),
            t.Null(),
          ]),
        ),
        prev_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih',
              description: 'The marker for the start of the previous page of results.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    t.Object({
      entries: t.Optional(
        t.Array(CollaborationSchema, { description: 'A list of collaborations.' }),
      ),
    }),
  ],
  { title: 'Collaborations', description: 'A list of collaborations.' },
)

export const CollaborationsOffsetPaginatedSchema = t.Intersect(
  [
    t.Object(
      {
        total_count: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 5000,
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          }),
        ),
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        offset: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 2000,
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          }),
        ),
      },
      { description: 'The part of an API response that describes pagination.' },
    ),
    t.Object({
      entries: t.Optional(
        t.Array(CollaborationSchema, { description: 'A list of collaborations.' }),
      ),
    }),
  ],
  { title: 'Collaborations', description: 'A list of collaborations.' },
)

export const CollaboratorVariableSchema = t.Object(
  {
    type: t.Literal('variable', { example: 'variable', description: 'Collaborator\nobject type.' }),
    variable_type: t.Literal('user_list', {
      example: 'user_list',
      description: 'Variable type \nfor the Collaborator\nobject.',
    }),
    variable_value: t.Array(
      t.Object(
        {
          type: t.Literal('user', { example: 'user', description: 'The object type.' }),
          id: t.String({ example: '636281', description: "User's ID." }),
        },
        { description: 'User variable used\nin workflow outcomes.' },
      ),
      { description: 'A list of user IDs.' },
    ),
  },
  {
    title: 'Collaborator variable',
    description:
      "A collaborator\nobject. Allows to\nspecify a list of user\nID's that are affected\nby the workflow result.",
  },
)

export const CollectionSchema = t.Object(
  {
    id: t.Optional(
      t.String({ example: '11446498', description: 'The unique identifier for this collection.' }),
    ),
    type: t.Optional(
      t.Literal('collection', {
        example: 'collection',
        description: 'The value will always be `collection`.',
      }),
    ),
    name: t.Optional(
      t.Literal('Favorites', { example: 'Favorites', description: 'The name of the collection.' }),
    ),
    collection_type: t.Optional(
      t.Literal('favorites', {
        example: 'favorites',
        description:
          'The type of the collection. This is used to\ndetermine the proper visual treatment for\ncollections.',
      }),
    ),
  },
  {
    title: 'Collection',
    description:
      'A collection of items, including files and folders.\n\nCurrently, the only collection available\nis the `favorites` collection.\n\nThe contents of a collection can be explored in a\nsimilar way to which the contents of a folder is\nexplored.',
  },
)

export const CollectionsSchema = t.Intersect(
  [
    t.Object(
      {
        total_count: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 5000,
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          }),
        ),
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        offset: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 2000,
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          }),
        ),
        order: t.Optional(
          t.Array(
            t.Object(
              {
                by: t.Optional(
                  t.String({ example: 'type', description: 'The field to order by.' }),
                ),
                direction: t.Optional(
                  t.UnionEnum(['ASC', 'DESC'], {
                    example: 'ASC',
                    description: 'The direction to order by, either ascending or descending.',
                    default: undefined,
                  }),
                ),
              },
              { description: 'The order in which a pagination is ordered.' },
            ),
            {
              description:
                'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            },
          ),
        ),
      },
      { description: 'The part of an API response that describes pagination.' },
    ),
    t.Object({
      entries: t.Optional(t.Array(CollectionSchema, { description: 'A list of collections.' })),
    }),
  ],
  { title: 'Collections', description: 'A list of collections.' },
)

export const CommentBaseSchema = t.Object(
  {
    id: t.Optional(
      t.String({ example: '11446498', description: 'The unique identifier for this comment.' }),
    ),
    type: t.Optional(
      t.Literal('comment', {
        example: 'comment',
        description: 'The value will always be `comment`.',
      }),
    ),
  },
  { title: 'Comment (Base)', description: 'Base representation of a comment.' },
)

export const CommentSchema = t.Intersect(
  [
    CommentBaseSchema,
    t.Object({
      is_reply_comment: t.Optional(
        t.Boolean({
          example: true,
          description: 'Whether or not this comment is a reply to another\ncomment.',
        }),
      ),
      message: t.Optional(
        t.String({
          example: '@Aaron Levie these tigers are cool!',
          description: 'The text of the comment, as provided by the user.',
        }),
      ),
      created_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
      created_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'The time this comment was created.',
        }),
      ),
      modified_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'The time this comment was last modified.',
        }),
      ),
      item: t.Optional(
        t.Intersect([
          t.Object(
            {
              id: t.Optional(
                t.String({
                  example: '11446498',
                  description: 'The unique identifier for this object.',
                }),
              ),
              type: t.Optional(
                t.String({ example: 'file', description: 'The type for this object.' }),
              ),
            },
            { title: 'Reference', description: 'The bare basic reference for an object.' },
          ),
          t.Unknown(),
        ]),
      ),
    }),
  ],
  { title: 'Comment', description: 'Standard representation of a comment.' },
)

export const CommentFullSchema = t.Intersect(
  [
    CommentSchema,
    t.Object({
      tagged_message: t.Optional(
        t.String({
          example: '@[1234567:Aaron Levie] these tigers are cool!',
          description:
            "The string representing the comment text with\n@mentions included. @mention format is @[id:username]\nwhere `id` is user's Box ID and `username` is\ntheir display name.",
        }),
      ),
    }),
  ],
  {
    title: 'Comment (Full)',
    description:
      'Comments are messages created on files. Comments\ncan be made independently or created as responses to other\ncomments.',
  },
)

export const CommentsSchema = t.Intersect(
  [
    t.Object(
      {
        total_count: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 5000,
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          }),
        ),
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        offset: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 2000,
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          }),
        ),
        order: t.Optional(
          t.Array(
            t.Object(
              {
                by: t.Optional(
                  t.String({ example: 'type', description: 'The field to order by.' }),
                ),
                direction: t.Optional(
                  t.UnionEnum(['ASC', 'DESC'], {
                    example: 'ASC',
                    description: 'The direction to order by, either ascending or descending.',
                    default: undefined,
                  }),
                ),
              },
              { description: 'The order in which a pagination is ordered.' },
            ),
            {
              description:
                'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            },
          ),
        ),
      },
      { description: 'The part of an API response that describes pagination.' },
    ),
    t.Object({
      entries: t.Optional(t.Array(CommentFullSchema, { description: 'A list of comments.' })),
    }),
  ],
  { title: 'Comments', description: 'A list of comments.' },
)

export const CompletionRuleVariableSchema = t.Object(
  {
    type: t.Literal('variable', {
      example: 'variable',
      description: 'Completion\nRule object type.',
    }),
    variable_type: t.Literal('task_completion_rule', {
      example: 'task_completion_rule',
      description: 'Variable type\nfor the Completion\nRule object.',
    }),
    variable_value: t.UnionEnum(['all_assignees', 'any_assignees'], {
      example: 'all_assignees',
      description: 'Variable\nvalues for a completion\nrule.',
      default: undefined,
    }),
  },
  {
    title: 'Completion rule variable',
    description:
      'A completion\nrule object. Determines\nif an action should be completed\nby all or any assignees.',
  },
)

export const FileConflictSchema = t.Intersect(
  [
    FileMiniSchema,
    t.Object({
      sha1: t.Optional(
        t.String({
          example: '85136C79CBF9FE36BB9D05D0639C70C265C18D37',
          description: 'The SHA1 hash of the file.',
        }),
      ),
      file_version: t.Optional(FileVersionMiniSchema),
    }),
  ],
  { title: 'File (Conflict)', description: 'A representation of a file that is used to show.' },
)

export const ConflictErrorSchema = t.Intersect(
  [
    ClientErrorSchema,
    t.Object({
      context_info: t.Optional(
        t.Object({
          conflicts: t.Optional(
            t.Array(FileConflictSchema, {
              description: 'A list of the file conflicts that caused this error.',
            }),
          ),
        }),
      ),
    }),
  ],
  {
    title: 'Conflict error',
    description: 'The error that occurs when a file can not be created due\nto a conflict.',
  },
)

export const CreateAiAgentSchema = t.Object(
  {
    type: t.Literal('ai_agent', {
      example: 'ai_agent',
      description: 'The type of agent used to handle queries.',
    }),
    name: t.String({ example: 'My AI Agent', description: 'The name of the AI Agent.' }),
    access_state: t.String({
      example: 'enabled',
      title: 'Access State',
      description:
        'The state of the AI Agent. Possible values are: `enabled`, `disabled`, and `enabled_for_selected_users`.',
    }),
    icon_reference: t.Optional(
      t.String({
        minLength: 1,
        example: 'https://cdn01.boxcdn.net/app-assets/aistudio/avatars/logo_analytics.svg',
        description:
          'The icon reference of the AI Agent. It should have format of the URL `https://cdn01.boxcdn.net/app-assets/aistudio/avatars/<file_name>`\nwhere possible values of `file_name` are: `logo_boxAi.png`,`logo_stamp.png`,`logo_legal.png`,`logo_finance.png`,`logo_config.png`,`logo_handshake.png`,`logo_analytics.png`,`logo_classification.png`.',
      }),
    ),
    allowed_entities: t.Optional(
      t.Array(AiAgentAllowedEntitySchema, { description: 'List of allowed users or groups.' }),
    ),
    ask: t.Optional(AiStudioAgentAskSchema),
    text_gen: t.Optional(AiStudioAgentTextGenSchema),
    extract: t.Optional(AiStudioAgentExtractSchema),
  },
  { title: 'Create AI agent request', description: 'The schema for AI agent create request.' },
)

export const DevicePinnerSchema = t.Object(
  {
    id: t.Optional(
      t.String({ example: '11446498', description: 'The unique identifier for this device pin.' }),
    ),
    type: t.Optional(
      t.Literal('device_pinner', {
        example: 'device_pinner',
        description: 'The value will always be `device_pinner`.',
      }),
    ),
    owned_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
    product_name: t.Optional(
      t.String({ example: 'iPad', description: 'The type of device being pinned.' }),
    ),
  },
  {
    title: 'Device pinner',
    description:
      'Device pins allow enterprises to control what devices can\nuse native Box applications.',
  },
)

export const DevicePinnersSchema = t.Object(
  {
    entries: t.Optional(t.Array(DevicePinnerSchema, { description: 'A list of device pins.' })),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 200,
        description:
          'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
        default: 100,
      }),
    ),
    next_marker: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 3000,
        description: 'The marker for the start of the next page of results.',
      }),
    ),
    order: t.Optional(
      t.Array(
        t.Object(
          {
            by: t.Optional(
              t.Literal('id', { example: 'id', description: 'The field that is ordered by.' }),
            ),
            direction: t.Optional(
              t.UnionEnum(['asc', 'desc'], {
                example: 'asc',
                description: 'The direction to order by, either ascending or descending.',
                default: undefined,
              }),
            ),
          },
          { description: 'The order in which a pagination is ordered.' },
        ),
        { description: 'The order by which items are returned.' },
      ),
    ),
  },
  { title: 'Device pinners', description: 'A list of device pins.' },
)

export const EmailAliasSchema = t.Object(
  {
    id: t.Optional(
      t.String({ example: '11446498', description: 'The unique identifier for this object.' }),
    ),
    type: t.Optional(
      t.Literal('email_alias', {
        example: 'email_alias',
        description: 'The value will always be `email_alias`.',
      }),
    ),
    email: t.Optional(
      t.String({ example: 'alias@example.com', description: 'The email address.' }),
    ),
    is_confirmed: t.Optional(
      t.Boolean({ example: true, description: 'Whether the email address has been confirmed.' }),
    ),
  },
  { title: 'Email alias', description: 'An email alias for a user.' },
)

export const EmailAliasesSchema = t.Object(
  {
    total_count: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 5000,
        description: 'The number of email aliases.',
      }),
    ),
    entries: t.Optional(t.Array(EmailAliasSchema, { description: 'A list of email aliases.' })),
  },
  { title: 'Email aliases', description: 'A list of email aliases.' },
)

export const EnterpriseBaseSchema = t.Object(
  {
    id: t.Optional(
      t.String({ example: '1910967', description: 'The unique identifier for this enterprise.' }),
    ),
    type: t.Optional(
      t.Literal('enterprise', {
        example: 'enterprise',
        description: 'The value will always be `enterprise`.',
      }),
    ),
  },
  {
    title: 'Enterprise',
    description: 'A representation of a enterprise, used when\nnested within another resource.',
  },
)

export const UserSchema = t.Intersect(
  [
    UserMiniSchema,
    t.Object({
      created_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'When the user object was created.',
        }),
      ),
      modified_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'When the user object was last modified.',
        }),
      ),
      language: t.Optional(
        t.String({
          example: 'en',
          description:
            'The language of the user, formatted in modified version of the\n[ISO 639-1](https://developer.box.com/guides/api-calls/language-codes) format.',
        }),
      ),
      timezone: t.Optional(
        t.String({ example: 'Africa/Bujumbura', description: "The user's timezone." }),
      ),
      space_amount: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 11345156112,
          description: 'The user’s total available space amount in bytes.',
        }),
      ),
      space_used: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1237009912,
          description: 'The amount of space in use by the user.',
        }),
      ),
      max_upload_size: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 2147483648,
          description: 'The maximum individual file size in bytes the user can have.',
        }),
      ),
      status: t.Optional(
        t.UnionEnum(['active', 'inactive', 'cannot_delete_edit', 'cannot_delete_edit_upload'], {
          example: 'active',
          description: "The user's account status.",
          default: undefined,
        }),
      ),
      job_title: t.Optional(
        t.String({ maxLength: 100, example: 'CEO', description: 'The user’s job title.' }),
      ),
      phone: t.Optional(
        t.String({
          maxLength: 100,
          example: '6509241374',
          description: 'The user’s phone number.',
        }),
      ),
      address: t.Optional(
        t.String({
          maxLength: 255,
          example: '900 Jefferson Ave, Redwood City, CA 94063',
          description: 'The user’s address.',
        }),
      ),
      avatar_url: t.Optional(
        t.String({
          example: 'https://www.box.com/api/avatar/large/181216415',
          description: 'URL of the user’s avatar image.',
        }),
      ),
      notification_email: t.Optional(
        t.Union([
          t.Object(
            {
              email: t.Optional(
                t.String({
                  example: 'notifications@example.com',
                  description: 'The email address to send the notifications to.',
                }),
              ),
              is_confirmed: t.Optional(
                t.Boolean({
                  example: true,
                  description: 'Specifies if this email address has been confirmed.',
                }),
              ),
            },
            {
              description:
                "An alternate notification email address to which email\nnotifications are sent. When it's confirmed, this will be\nthe email address to which notifications are sent instead of\nto the primary email address.",
            },
          ),
          t.Null(),
        ]),
      ),
    }),
  ],
  {
    title: 'User',
    description:
      'A standard representation of a user, as returned from any\nuser API endpoints by default.',
  },
)

export const EventSourceSchema = t.Object(
  {
    item_type: t.UnionEnum(['file', 'folder'], {
      example: 'file',
      description: 'The type of the item that the event\nrepresents. Can be `file` or `folder`.',
      default: undefined,
    }),
    item_id: t.String({
      example: '560284318361',
      description: 'The unique identifier that represents the\nitem.',
    }),
    item_name: t.String({ example: 'report.pdf', description: 'The name of the item.' }),
    classification: t.Optional(
      t.Object(
        {
          name: t.Optional(
            t.String({ example: 'Top Secret', description: "The classification's name." }),
          ),
        },
        {
          description:
            'The object containing classification information for the item that\ntriggered the event. This field will not appear if the item does not\nhave a classification set.',
        },
      ),
    ),
    parent: t.Optional(t.Union([t.Intersect([FolderMiniSchema, t.Unknown()]), t.Null()])),
    owned_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown(), t.Unknown()])),
  },
  {
    title: 'Event source',
    description: 'The source file or folder that triggered an event in\nthe event stream.',
  },
)

export const SharedLinkOtpAllowlistEntrySchema = t.Object(
  {
    type: t.UnionEnum(['email', 'domain'], {
      example: 'email',
      description:
        'The kind of allowlist entry.\n\n* `email` - The entry matches a single email address.\n* `domain` - The entry matches every email address under the\n  given domain.',
      default: undefined,
    }),
    value: t.String({
      example: 'alice@example.com',
      description:
        'The value of the allowlist entry.\n\n* For `email` entries, the full email address (must contain `@`).\n* For `domain` entries, the bare domain (e.g. `example.com`).',
    }),
    created_at: t.Date({
      example: '2026-05-19T12:00:00Z',
      description: 'The date and time when the allowlist entry was added.',
    }),
    created_by: t.Intersect([UserBaseSchema, t.Unknown()]),
  },
  {
    title: 'Shared link OTP allowlist entry',
    description:
      'An entry on the OTP allowlist for a shared link. The entry can match\neither a specific email address or every email address that belongs to\na domain.',
  },
)

export const FileSchema = t.Intersect(
  [
    FileMiniSchema,
    t.Object({
      description: t.Optional(
        t.String({
          maxLength: 255,
          example: 'Contract for Q1 renewal',
          description:
            'The optional description of this file.\nIf the description exceeds 255 characters, the first 255 characters\nare set as a file description and the rest of it is ignored.',
        }),
      ),
      size: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 629644,
          description:
            'The file size in bytes. Be careful parsing this integer as it can\nget very large and cause an integer overflow.',
        }),
      ),
      path_collection: t.Optional(
        t.Intersect([
          t.Object(
            {
              total_count: t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 1,
                description: 'The number of folders in this list.',
              }),
              entries: t.Array(FolderMiniSchema, {
                description: 'The parent folders for this item.',
              }),
            },
            { title: 'Path collection', description: 'A list of parent folders for an item.' },
          ),
          t.Unknown(),
          t.Unknown(),
        ]),
      ),
      created_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'The date and time when the file was created on Box.',
        }),
      ),
      modified_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'The date and time when the file was last updated on Box.',
        }),
      ),
      trashed_at: t.Optional(
        t.Union([
          t.Date({
            example: '2012-12-12T10:53:43-08:00',
            description: 'The time at which this file was put in the trash.',
          }),
          t.Null(),
        ]),
      ),
      purged_at: t.Optional(
        t.Union([
          t.Date({
            example: '2012-12-12T10:53:43-08:00',
            description: 'The time at which this file is expected to be purged\nfrom the trash.',
          }),
          t.Null(),
        ]),
      ),
      content_created_at: t.Optional(
        t.Union([
          t.Date({
            example: '2012-12-12T10:53:43-08:00',
            description:
              'The date and time at which this file was originally\ncreated, which might be before it was uploaded to Box.',
          }),
          t.Null(),
        ]),
      ),
      content_modified_at: t.Optional(
        t.Union([
          t.Date({
            example: '2012-12-12T10:53:43-08:00',
            description:
              'The date and time at which this file was last updated,\nwhich might be before it was uploaded to Box.',
          }),
          t.Null(),
        ]),
      ),
      created_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
      modified_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown(), t.Unknown()])),
      owned_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown(), t.Unknown()])),
      shared_link: t.Optional(
        t.Union([
          t.Intersect([
            t.Object(
              {
                url: t.String({
                  format: 'url',
                  example: 'https://www.box.com/s/vspke7y05sb214wjokpk',
                  description:
                    "The URL that can be used to access the item on Box.\n\nThis URL will display the item in Box's preview UI where the file\ncan be downloaded if allowed.\n\nThis URL will continue to work even when a custom `vanity_url`\nhas been set for this shared link.",
                }),
                download_url: t.Optional(
                  t.Union([
                    t.String({
                      format: 'url',
                      example: 'https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg',
                      description:
                        'A URL that can be used to download the file. This URL can be used in\na browser to download the file. This URL includes the file\nextension so that the file will be saved with the right file type.\n\nThis property will be `null` for folders.',
                    }),
                    t.Null(),
                  ]),
                ),
                vanity_url: t.Optional(
                  t.Union([
                    t.String({
                      format: 'url',
                      example: 'https://acme.app.box.com/v/my_url/',
                      description:
                        'The "Custom URL" that can also be used to preview the item on Box.  Custom\nURLs can only be created or modified in the Box Web application.',
                    }),
                    t.Null(),
                  ]),
                ),
                vanity_name: t.Optional(
                  t.Union([
                    t.String({
                      example: 'my_url',
                      description:
                        'The custom name of a shared link, as used in the `vanity_url` field.',
                    }),
                    t.Null(),
                  ]),
                ),
                access: t.Optional(
                  t.UnionEnum(['open', 'company', 'collaborators'], {
                    example: 'open',
                    description:
                      'The access level for this shared link.\n\n* `open` - provides access to this item to anyone with this link\n* `company` - only provides access to this item to people the same company\n* `collaborators` - only provides access to this item to people who are\n   collaborators on this item\n\nIf this field is omitted when creating the shared link, the access level\nwill be set to the default access level specified by the enterprise admin.',
                    default: undefined,
                  }),
                ),
                effective_access: t.UnionEnum(['open', 'company', 'collaborators'], {
                  example: 'company',
                  description:
                    'The effective access level for the shared link. This can be a more\nrestrictive access level than the value in the `access` field when the\nenterprise settings restrict the allowed access levels.',
                  default: undefined,
                }),
                effective_permission: t.UnionEnum(
                  ['can_edit', 'can_download', 'can_preview', 'no_access'],
                  {
                    example: 'can_download',
                    description:
                      'The effective permissions for this shared link.\nThese result in the more restrictive combination of\nthe share link permissions and the item permissions set\nby the administrator, the owner, and any ancestor item\nsuch as a folder.',
                    default: undefined,
                  },
                ),
                unshared_at: t.Optional(
                  t.Union([
                    t.Date({
                      example: '2018-04-13T13:53:23-07:00',
                      description:
                        'The date and time when this link will be unshared. This field can only be\nset by users with paid accounts.',
                    }),
                    t.Null(),
                  ]),
                ),
                is_password_enabled: t.Boolean({
                  example: true,
                  description: 'Defines if the shared link requires a password to access the item.',
                }),
                permissions: t.Optional(
                  t.Object(
                    {
                      can_download: t.Boolean({
                        example: true,
                        description:
                          'Defines if the shared link allows for the item to be downloaded. For\nshared links on folders, this also applies to any items in the folder.\n\nThis value can be set to `true` when the effective access level is\nset to `open` or `company`, not `collaborators`.',
                      }),
                      can_preview: t.Boolean({
                        example: true,
                        description:
                          'Defines if the shared link allows for the item to be previewed.\n\nThis value is always `true`. For shared links on folders this also\napplies to any items in the folder.',
                      }),
                      can_edit: t.Boolean({
                        example: false,
                        description:
                          'Defines if the shared link allows for the item to be edited.\n\nThis value can only be `true` if `can_download` is also `true` and if\nthe item has a type of `file`.',
                      }),
                    },
                    {
                      description:
                        'Defines if this link allows a user to preview, edit, and download an item.\nThese permissions refer to the shared link only and\ndo not supersede permissions applied to the item itself.',
                    },
                  ),
                ),
                download_count: t.Integer({
                  maximum: 9007199254740991,
                  example: 3,
                  description: 'The number of times this item has been downloaded.',
                }),
                preview_count: t.Integer({
                  maximum: 9007199254740991,
                  example: 3,
                  description: 'The number of times this item has been previewed.',
                }),
                one_time_passcode: t.Intersect([
                  t.Object(
                    {
                      mode: t.String({
                        example: 'allowlist',
                        description:
                          'The current OTP enforcement mode for the shared link.\n\n* `none` - OTP enforcement is turned off. The shared link is accessible\n  without any one-time-passcode verification.\n* `open` - Any anonymous recipient can request a one-time-passcode to\n  any email address and access the shared link after verifying it.\n  Collaborators and registered Box users access the link without\n  being prompted.\n* `allowlist` - Anonymous recipients can request a one-time-passcode\n  only when they enter an email that matches an entry on the\n  `allowlist`.',
                      }),
                      allowlist: t.Optional(
                        t.Array(SharedLinkOtpAllowlistEntrySchema, {
                          maxItems: 1000,
                          example: [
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
                          description:
                            'The list of email and domain entries that are permitted to access the\nshared link when `mode` is `allowlist`. Anonymous users whose\nemail matches an entry can request and verify a one-time-passcode.\n\nBecause the entries carry recipient email addresses and the identity\nof the user who added them, this field is only returned to users\nwith owner, co-owner, or editor access on the item. For viewer\ncollaborators and below the field is omitted.\n\nAn allowlist contains at most 1000 entries, matching the limit\nenforced when setting the allowlist on a shared link.',
                        }),
                      ),
                    },
                    {
                      title: 'Shared link OTP settings',
                      description:
                        'One-time-passcode (OTP) settings for a shared link. When OTP enforcement\nis enabled, anonymous users must verify their identity via a\none-time-passcode emailed to them before the shared link will grant\naccess.\n\nOTP can only be used with shared links that have an `access` level of\n`open`. Password protection and OTP cannot be enabled at the same time.',
                    },
                  ),
                  t.Unknown(),
                ]),
              },
              {
                title: 'Shared link',
                description:
                  'Shared links provide direct, read-only access to files or folder on Box.\n\nShared links with open access level allow anyone with the URL\nto access the item, while shared links with company or collaborators access\nlevels can only be accessed by appropriately authenticated Box users.',
              },
            ),
            t.Unknown(),
          ]),
          t.Null(),
        ]),
      ),
      parent: t.Optional(t.Union([t.Intersect([FolderMiniSchema, t.Unknown()]), t.Null()])),
      item_status: t.Optional(
        t.UnionEnum(['active', 'trashed', 'deleted'], {
          example: 'active',
          description:
            'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
          default: undefined,
        }),
      ),
    }),
  ],
  {
    title: 'File',
    description:
      'A standard representation of a file, as returned from any\nfile API endpoints by default.',
  },
)

export const MetadataBaseSchema = t.Object(
  {
    $parent: t.Optional(
      t.String({
        example: 'folder_59449484661,',
        description:
          'The identifier of the item that this metadata instance\nhas been attached to. This combines the `type` and the `id`\nof the parent in the form `{type}_{id}`.',
      }),
    ),
    $template: t.Optional(
      t.String({ example: 'marketingCollateral', description: 'The name of the template.' }),
    ),
    $scope: t.Optional(
      t.String({
        example: 'enterprise_27335',
        description:
          'An ID for the scope in which this template\nhas been applied. This will be `enterprise_{enterprise_id}` for templates\ndefined for use in this enterprise, and `global` for general templates\nthat are available to all enterprises using Box.',
      }),
    ),
    $version: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description:
          'The version of the metadata instance. This version starts at 0 and\nincreases every time a user-defined property is modified.',
      }),
    ),
  },
  {
    title: 'Metadata instance (Base)',
    description: 'The base representation of a metadata instance.',
  },
)

export const MetadataSchema = MetadataBaseSchema

export const MetadataFullSchema = t.Intersect(
  [
    MetadataSchema,
    t.Object({
      $canEdit: t.Optional(
        t.Boolean({
          example: true,
          description: 'Whether the user can edit this metadata instance.',
        }),
      ),
      $id: t.Optional(
        t.String({
          format: 'uuid',
          maxLength: 36,
          example: '01234500-12f1-1234-aa12-b1d234cb567e',
          description: 'A UUID to identify the metadata instance.',
        }),
      ),
      $type: t.Optional(
        t.String({
          example: 'properties-6bcba49f-ca6d-4d2a-a758-57fe6edf44d0',
          description:
            'A unique identifier for the "type" of this instance. This is an\ninternal system property and should not be used by a client\napplication.',
        }),
      ),
      $typeVersion: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 2,
          description:
            'The last-known version of the template of the object. This is an\ninternal system property and should not be used by a client\napplication.',
        }),
      ),
    }),
    t.Record(t.String(), t.Intersect([t.Unknown(), t.Unknown(), t.Unknown()])),
  ],
  {
    title: 'Metadata instance (Full)',
    description: 'An instance of a metadata template, which has been applied to a file or\nfolder.',
  },
)

export const FileFullSchema = t.Intersect(
  [
    FileSchema,
    t.Object({
      version_number: t.Optional(
        t.String({ example: '1', description: 'The version number of this file.' }),
      ),
      comment_count: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 10,
          description: 'The number of comments on this file.',
        }),
      ),
      permissions: t.Optional(
        t.Intersect([
          t.Intersect(
            [
              t.Object(
                {
                  can_delete: t.Boolean({
                    example: true,
                    description: 'Specifies if the current user can delete this item.',
                  }),
                  can_download: t.Boolean({
                    example: true,
                    description: 'Specifies if the current user can download this item.',
                  }),
                  can_invite_collaborator: t.Boolean({
                    example: true,
                    description:
                      'Specifies if the current user can invite new\nusers to collaborate on this item, and if the user can\nupdate the role of a user already collaborated on this\nitem.',
                  }),
                  can_rename: t.Boolean({
                    example: true,
                    description: 'Specifies if the user can rename this item.',
                  }),
                  can_set_share_access: t.Boolean({
                    example: true,
                    description:
                      'Specifies if the user can change the access level of an\nexisting shared link on this item.',
                  }),
                  can_share: t.Boolean({
                    example: true,
                    description: 'Specifies if the user can create a shared link for this item.',
                  }),
                },
                { description: 'The permissions that the authenticated user has for an item.' },
              ),
              t.Object({
                can_annotate: t.Optional(
                  t.Boolean({
                    example: true,
                    description: 'Specifies if the user can place annotations on this file.',
                  }),
                ),
                can_comment: t.Optional(
                  t.Boolean({
                    example: true,
                    description: 'Specifies if the user can place comments on this file.',
                  }),
                ),
                can_preview: t.Optional(
                  t.Boolean({
                    example: true,
                    description: 'Specifies if the user can preview this file.',
                  }),
                ),
                can_upload: t.Optional(
                  t.Boolean({
                    example: true,
                    description: 'Specifies if the user can upload a new version of this file.',
                  }),
                ),
                can_view_annotations_all: t.Optional(
                  t.Boolean({
                    example: true,
                    description: 'Specifies if the user view all annotations placed on this file.',
                  }),
                ),
                can_view_annotations_self: t.Optional(
                  t.Boolean({
                    example: true,
                    description:
                      'Specifies if the user view annotations placed by themselves\non this file.',
                  }),
                ),
                can_apply_watermark: t.Optional(
                  t.Boolean({
                    example: true,
                    description: 'Specifies if the user can apply a watermark to this file.',
                  }),
                ),
              }),
            ],
            { description: 'The permissions that the authenticated user has for a file.' },
          ),
          t.Unknown(),
          t.Unknown(),
        ]),
      ),
      tags: t.Optional(
        t.Intersect([
          t.Array(t.String(), {
            minItems: 1,
            maxItems: 100,
            example: ['approved'],
            description:
              "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
          }),
          t.Unknown(),
        ]),
      ),
      lock: t.Optional(
        t.Union([
          t.Intersect([
            t.Object(
              {
                id: t.Optional(
                  t.String({
                    example: '11446498',
                    description: 'The unique identifier for this lock.',
                  }),
                ),
                type: t.Optional(
                  t.Literal('lock', {
                    example: 'lock',
                    description: 'The value will always be `lock`.',
                  }),
                ),
                created_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
                created_at: t.Optional(
                  t.Date({
                    example: '2012-12-12T10:53:43-08:00',
                    description: 'The time this lock was created at.',
                  }),
                ),
                expired_at: t.Optional(
                  t.Date({
                    example: '2012-12-12T10:53:43-08:00',
                    description: 'The time this lock is to expire at, which might be in the past.',
                  }),
                ),
                is_download_prevented: t.Optional(
                  t.Boolean({
                    example: true,
                    description: 'Whether or not the file can be downloaded while locked.',
                  }),
                ),
                app_type: t.Optional(
                  t.Union([
                    t.UnionEnum(['gsuite', 'office_wopi', 'office_wopiplus', 'other'], {
                      example: 'office_wopiplus',
                      description:
                        'If the lock is managed by an application rather than a user, this\nfield identifies the type of the application that holds the lock.\nThis is an open enum and may be extended with additional values in\nthe future.',
                      default: undefined,
                    }),
                    t.Null(),
                  ]),
                ),
              },
              {
                title: 'Lock',
                description:
                  'The lock held on a file. A lock prevents a file from being moved,\nrenamed, or otherwise changed by anyone else than the user who created the\nlock.',
              },
            ),
            t.Unknown(),
          ]),
          t.Null(),
        ]),
      ),
      extension: t.Optional(
        t.String({
          example: 'pdf',
          description:
            'Indicates the (optional) file extension for this file. By default,\nthis is set to an empty string.',
        }),
      ),
      is_package: t.Optional(
        t.Boolean({
          example: true,
          description:
            'Indicates if the file is a package. Packages are commonly used\nby Mac Applications and can include iWork files.',
        }),
      ),
      expiring_embed_link: t.Optional(
        t.Intersect([
          t.Intersect(
            [
              t.Object(
                {
                  access_token: t.Optional(
                    t.String({
                      example: 'c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ',
                      description: 'The requested access token.',
                    }),
                  ),
                  expires_in: t.Optional(
                    t.Integer({
                      format: 'int64',
                      maximum: 9007199254740991,
                      example: 3600,
                      description: 'The time in seconds by which this token will expire.',
                    }),
                  ),
                  token_type: t.Optional(
                    t.Literal('bearer', {
                      example: 'bearer',
                      description: 'The type of access token returned.',
                    }),
                  ),
                  restricted_to: t.Optional(
                    t.Array(ResourceScopeSchema, {
                      description:
                        'The permissions that this access token permits,\nproviding a list of resources (files, folders, etc)\nand the scopes permitted for each of those resources.',
                    }),
                  ),
                },
                { description: 'The basics of an access token.' },
              ),
              t.Object({
                url: t.Optional(
                  t.String({
                    format: 'url',
                    example: 'https://cloud.app.box.com/preview/expiring_embed/...',
                    description:
                      'The actual expiring embed URL for this file, constructed\nfrom the file ID and access tokens specified in this object.',
                  }),
                ),
              }),
            ],
            { title: 'Expiring embed link', description: 'An expiring Box Embed Link.' },
          ),
          t.Unknown(),
        ]),
      ),
      watermark_info: t.Optional(
        t.Intersect([
          t.Object(
            {
              is_watermarked: t.Optional(
                t.Boolean({
                  example: true,
                  description: 'Specifies if this item has a watermark applied.',
                }),
              ),
              is_watermark_inherited: t.Optional(
                t.Boolean({
                  example: false,
                  description:
                    'Specifies if the watermark is inherited from any parent folder in the hierarchy.',
                }),
              ),
              is_watermarked_by_access_policy: t.Optional(
                t.Boolean({
                  example: false,
                  description: 'Specifies if the watermark is enforced by an access policy.',
                }),
              ),
            },
            { description: 'Details about the watermark applied to this item.' },
          ),
          t.Unknown(),
        ]),
      ),
      is_accessible_via_shared_link: t.Optional(
        t.Boolean({
          example: true,
          description:
            'Specifies if the file can be accessed\nvia the direct shared link or a shared link\nto a parent folder.',
        }),
      ),
      allowed_invitee_roles: t.Optional(
        t.Array(
          t.UnionEnum(
            [
              'editor',
              'viewer',
              'previewer',
              'uploader',
              'previewer uploader',
              'viewer uploader',
              'co-owner',
            ],
            { default: undefined },
          ),
          {
            example: ['editor'],
            description:
              'A list of the types of roles that user can be invited at\nwhen sharing this file.',
          },
        ),
      ),
      is_externally_owned: t.Optional(
        t.Boolean({
          example: true,
          description:
            'Specifies if this file is owned by a user outside of the\nauthenticated enterprise.',
        }),
      ),
      has_collaborations: t.Optional(
        t.Boolean({
          example: true,
          description: 'Specifies if this file has any other collaborators.',
        }),
      ),
      metadata: t.Optional(
        t.Intersect([
          t.Record(
            t.String(),
            t.Record(t.String(), MetadataFullSchema, {
              example: {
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
              description:
                'A list of metadata instances, nested within key-value pairs of their `scope`\nand `templateKey`.',
            }),
            {
              example: {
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
              title: 'Item metadata instances',
              description:
                'A list of metadata instances, nested within key-value pairs of their `scope`\nand `templateKey`.\n\nTo access the metadata for a file or folder, first use the\nmetadata endpoints to determine the metadata templates available to your\nenterprise.\n\nThen use the `GET /files/:id` or `GET /folder/:id`\nendpoint with the `fields` query parameter to get\nthe metadata by ID.\n\nTo request a metadata instance for a particular `scope` and `templateKey`\nuse the following format for the `fields` parameter:\n`metadata.<scope>.<templateKey>`\n\nFor example, `?fields=metadata.enterprise_27335.marketingCollateral`.',
            },
          ),
          t.Unknown(),
        ]),
      ),
      expires_at: t.Optional(
        t.Union([
          t.Date({
            example: '2012-12-12T10:53:43-08:00',
            description: 'When the file will automatically be deleted.',
          }),
          t.Null(),
        ]),
      ),
      representations: t.Optional(
        t.Intersect([
          t.Object(
            {
              entries: t.Optional(
                t.Array(
                  t.Object(
                    {
                      content: t.Optional(
                        t.Object(
                          {
                            url_template: t.Optional(
                              t.String({
                                example:
                                  'https://dl.boxcloud.com/api/2.0/internal_files/123/versions/345/representations/png_paged_2048x2048/content/{+asset_path}?watermark_content=4567',
                                description:
                                  "The download URL that can be used to fetch the representation.\nMake sure to make an authenticated API call to this endpoint.\n\nThis URL is a template and will require the `{+asset_path}` to\nbe replaced by a path. In general, for unpaged representations\nit can be replaced by an empty string.\n\nFor paged representations, replace the `{+asset_path}` with the\npage to request plus the extension for the file, for example\n`1.pdf`.\n\nWhen requesting the download URL the following additional\nquery params can be passed along.\n\n* `set_content_disposition_type` - Sets the\n`Content-Disposition` header in the API response with the\nspecified disposition type of either `inline` or `attachment`.\nIf not supplied, the `Content-Disposition` header is not\nincluded in the response.\n\n* `set_content_disposition_filename` - Allows the application to\n  define the representation's file name used in the\n  `Content-Disposition` header.  If not defined, the filename\n  is derived from the source file name in Box combined with the\n  extension of the representation.",
                              }),
                            ),
                          },
                          {
                            description:
                              'An object containing the URL that can be used to actually fetch\nthe representation.',
                          },
                        ),
                      ),
                      info: t.Optional(
                        t.Object(
                          {
                            url: t.Optional(
                              t.String({
                                example:
                                  'https://api.box.com/2.0/internal_files/123/versions/345/representations/png_paged_2048x2048',
                                description:
                                  'The API URL that can be used to get more info on this file\nrepresentation. Make sure to make an authenticated API call\nto this endpoint.',
                              }),
                            ),
                          },
                          {
                            description:
                              'An object containing the URL that can be used to fetch more info\non this representation.',
                          },
                        ),
                      ),
                      properties: t.Optional(
                        t.Object(
                          {
                            dimensions: t.Optional(
                              t.String({
                                example: '2048x2048',
                                description:
                                  'The width by height size of this representation in pixels.',
                              }),
                            ),
                            paged: t.Optional(
                              t.String({
                                example: 'true',
                                description:
                                  'Indicates if the representation is build up out of multiple\npages.',
                              }),
                            ),
                            thumb: t.Optional(
                              t.String({
                                example: 'true',
                                description:
                                  'Indicates if the representation can be used as a thumbnail of\nthe file.',
                              }),
                            ),
                          },
                          {
                            description:
                              'An object containing the size and type of this presentation.',
                          },
                        ),
                      ),
                      representation: t.Optional(
                        t.String({
                          example: 'png',
                          description: 'Indicates the file type of the returned representation.',
                        }),
                      ),
                      status: t.Optional(
                        t.Object(
                          {
                            state: t.Optional(
                              t.UnionEnum(['success', 'viewable', 'pending', 'none'], {
                                example: 'success',
                                description:
                                  'The status of the representation.\n\n* `success` defines the representation as ready to be viewed.\n* `viewable` defines a video to be ready for viewing.\n* `pending` defines the representation as to be generated. Retry\n  this endpoint to re-check the status.\n* `none` defines that the representation will be created when\n  requested. Request the URL defined in the `info` object to\n  trigger this generation.',
                                default: undefined,
                              }),
                            ),
                          },
                          {
                            description: 'An object containing the status of this representation.',
                          },
                        ),
                      ),
                    },
                    { description: 'A file representation.' },
                  ),
                  { description: 'A list of files.' },
                ),
              ),
            },
            { title: 'Representations', description: 'A list of file representations.' },
          ),
          t.Unknown(),
        ]),
      ),
      classification: t.Optional(
        t.Union([
          t.Intersect([
            t.Object(
              {
                name: t.Optional(
                  t.String({
                    example: 'Top Secret',
                    description: 'The name of the classification.',
                  }),
                ),
                definition: t.Optional(
                  t.String({
                    example: 'Content that should not be shared outside the company.',
                    description: 'An explanation of the meaning of this classification.',
                  }),
                ),
                color: t.Optional(
                  t.String({
                    example: '#FF0000',
                    description:
                      'The color that is used to display the\nclassification label in a user-interface. Colors are defined by the admin\nor co-admin who created the classification in the Box web app.',
                  }),
                ),
              },
              { description: 'The classification applied to an item.' },
            ),
            t.Unknown(),
          ]),
          t.Null(),
        ]),
      ),
      uploader_display_name: t.Optional(
        t.String({
          example: 'Ellis Wiggins',
          title: 'Uploader display name',
          description:
            'The display name of the user that uploaded the file. In most cases this is the\nname of the user logged in at the time of the upload.\n\nIf the file was uploaded using a File Request form that requires the user to\nprovide an email address, this field is populated with that email address. If\nan email address was not required in the File Request form, this field is set\nto return a value of `File Request`.\n\nIn all other anonymous cases where no email was provided this field\nwill default to a value of `Someone`.',
        }),
      ),
      disposition_at: t.Optional(
        t.Union([
          t.Date({
            example: '2012-12-12T10:53:43-08:00',
            description: 'The retention expiration timestamp for the given file.',
          }),
          t.Null(),
        ]),
      ),
      shared_link_permission_options: t.Optional(
        t.Union([
          t.Array(
            t.UnionEnum(['can_preview', 'can_download', 'can_edit'], { default: undefined }),
            {
              example: ['can_preview'],
              description:
                'A list of the types of roles that user can be invited at\nwhen sharing this file.',
            },
          ),
          t.Null(),
        ]),
      ),
      is_associated_with_app_item: t.Optional(
        t.Boolean({
          example: true,
          description:
            'This field will return true if the file or any ancestor of the file\nis associated with at least one app item. Note that this will return\ntrue even if the context user does not have access to the app item(s)\nassociated with the file.',
        }),
      ),
      collections: t.Optional(
        t.Array(CollectionSchema, {
          description:
            'The collections that this file belongs to.\n\nFor more information, see the\n[collections guide](https://developer.box.com/guides/collections).',
        }),
      ),
      is_download_available: t.Optional(
        t.Boolean({
          example: true,
          description:
            "Whether the file's binary content is eligible to be downloaded.\n\nThis is a content-level flag and does not reflect whether the\ncurrent user is authorized to download the file. Use\n`permissions.can_download`, when available, for that.",
        }),
      ),
      download_url: t.Optional(
        t.String({
          format: 'url',
          example: 'https://dl.boxcloud.com/d/1/example_token/download',
          description:
            "A pre-authorized, expiring URL for directly downloading the file's\ncontent. Requires authentication and is valid only for the current\nsession.\n\nThis field is only returned for files, not folders or web links.",
        }),
      ),
      authenticated_download_url: t.Optional(
        t.String({
          format: 'url',
          example: 'https://api.box.com/2.0/files/12345/content',
          description:
            'A stable API URL for the file content endpoint,\n`/2.0/files/{id}/content`. Unlike `download_url`, authorization is\nevaluated when the URL is requested with a valid access token.\n\nThis field is only returned for files, not folders or web links.',
        }),
      ),
      allowed_shared_link_access_levels: t.Optional(
        t.Array(
          t.UnionEnum(['open', 'company', 'collaborators'], {
            example: 'open',
            title: 'Shared link access level',
            description: 'The access level for a shared link.',
            default: undefined,
          }),
          {
            example: ['open'],
            description:
              'The shared link access levels the authenticated user is allowed to\nuse when creating or updating a shared link for this file.\n\nThe list depends on item policy and user authorization, so it may be\nnarrower than the levels available to the owner. An empty array means\nno access level is available to this user.',
          },
        ),
      ),
    }),
  ],
  {
    title: 'File (Full)',
    description:
      'A full representation of a file, as can be returned from any\nfile API endpoints by default.',
  },
)

export const WebLinkSchema = t.Intersect(
  [
    WebLinkMiniSchema,
    t.Object({
      parent: t.Optional(t.Intersect([FolderMiniSchema, t.Unknown()])),
      description: t.Optional(
        t.String({
          example: 'Example page',
          description:
            'The description accompanying the web link. This is\nvisible within the Box web application.',
        }),
      ),
      path_collection: t.Optional(
        t.Intersect([
          t.Object(
            {
              total_count: t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 1,
                description: 'The number of folders in this list.',
              }),
              entries: t.Array(FolderMiniSchema, {
                description: 'The parent folders for this item.',
              }),
            },
            { title: 'Path collection', description: 'A list of parent folders for an item.' },
          ),
          t.Unknown(),
          t.Unknown(),
        ]),
      ),
      created_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'When this file was created on Box’s servers.',
        }),
      ),
      modified_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'When this file was last updated on the Box\nservers.',
        }),
      ),
      trashed_at: t.Optional(
        t.Union([
          t.Date({
            example: '2012-12-12T10:53:43-08:00',
            description: 'When this file was moved to the trash.',
          }),
          t.Null(),
        ]),
      ),
      purged_at: t.Optional(
        t.Union([
          t.Date({
            example: '2012-12-12T10:53:43-08:00',
            description: 'When this file will be permanently deleted.',
          }),
          t.Null(),
        ]),
      ),
      created_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
      modified_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
      owned_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
      shared_link: t.Optional(
        t.Union([
          t.Intersect([
            t.Object(
              {
                url: t.String({
                  format: 'url',
                  example: 'https://www.box.com/s/vspke7y05sb214wjokpk',
                  description:
                    "The URL that can be used to access the item on Box.\n\nThis URL will display the item in Box's preview UI where the file\ncan be downloaded if allowed.\n\nThis URL will continue to work even when a custom `vanity_url`\nhas been set for this shared link.",
                }),
                download_url: t.Optional(
                  t.Union([
                    t.String({
                      format: 'url',
                      example: 'https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg',
                      description:
                        'A URL that can be used to download the file. This URL can be used in\na browser to download the file. This URL includes the file\nextension so that the file will be saved with the right file type.\n\nThis property will be `null` for folders.',
                    }),
                    t.Null(),
                  ]),
                ),
                vanity_url: t.Optional(
                  t.Union([
                    t.String({
                      format: 'url',
                      example: 'https://acme.app.box.com/v/my_url/',
                      description:
                        'The "Custom URL" that can also be used to preview the item on Box.  Custom\nURLs can only be created or modified in the Box Web application.',
                    }),
                    t.Null(),
                  ]),
                ),
                vanity_name: t.Optional(
                  t.Union([
                    t.String({
                      example: 'my_url',
                      description:
                        'The custom name of a shared link, as used in the `vanity_url` field.',
                    }),
                    t.Null(),
                  ]),
                ),
                access: t.Optional(
                  t.UnionEnum(['open', 'company', 'collaborators'], {
                    example: 'open',
                    description:
                      'The access level for this shared link.\n\n* `open` - provides access to this item to anyone with this link\n* `company` - only provides access to this item to people the same company\n* `collaborators` - only provides access to this item to people who are\n   collaborators on this item\n\nIf this field is omitted when creating the shared link, the access level\nwill be set to the default access level specified by the enterprise admin.',
                    default: undefined,
                  }),
                ),
                effective_access: t.UnionEnum(['open', 'company', 'collaborators'], {
                  example: 'company',
                  description:
                    'The effective access level for the shared link. This can be a more\nrestrictive access level than the value in the `access` field when the\nenterprise settings restrict the allowed access levels.',
                  default: undefined,
                }),
                effective_permission: t.UnionEnum(
                  ['can_edit', 'can_download', 'can_preview', 'no_access'],
                  {
                    example: 'can_download',
                    description:
                      'The effective permissions for this shared link.\nThese result in the more restrictive combination of\nthe share link permissions and the item permissions set\nby the administrator, the owner, and any ancestor item\nsuch as a folder.',
                    default: undefined,
                  },
                ),
                unshared_at: t.Optional(
                  t.Union([
                    t.Date({
                      example: '2018-04-13T13:53:23-07:00',
                      description:
                        'The date and time when this link will be unshared. This field can only be\nset by users with paid accounts.',
                    }),
                    t.Null(),
                  ]),
                ),
                is_password_enabled: t.Boolean({
                  example: true,
                  description: 'Defines if the shared link requires a password to access the item.',
                }),
                permissions: t.Optional(
                  t.Object(
                    {
                      can_download: t.Boolean({
                        example: true,
                        description:
                          'Defines if the shared link allows for the item to be downloaded. For\nshared links on folders, this also applies to any items in the folder.\n\nThis value can be set to `true` when the effective access level is\nset to `open` or `company`, not `collaborators`.',
                      }),
                      can_preview: t.Boolean({
                        example: true,
                        description:
                          'Defines if the shared link allows for the item to be previewed.\n\nThis value is always `true`. For shared links on folders this also\napplies to any items in the folder.',
                      }),
                      can_edit: t.Boolean({
                        example: false,
                        description:
                          'Defines if the shared link allows for the item to be edited.\n\nThis value can only be `true` if `can_download` is also `true` and if\nthe item has a type of `file`.',
                      }),
                    },
                    {
                      description:
                        'Defines if this link allows a user to preview, edit, and download an item.\nThese permissions refer to the shared link only and\ndo not supersede permissions applied to the item itself.',
                    },
                  ),
                ),
                download_count: t.Integer({
                  maximum: 9007199254740991,
                  example: 3,
                  description: 'The number of times this item has been downloaded.',
                }),
                preview_count: t.Integer({
                  maximum: 9007199254740991,
                  example: 3,
                  description: 'The number of times this item has been previewed.',
                }),
                one_time_passcode: t.Intersect([
                  t.Object(
                    {
                      mode: t.String({
                        example: 'allowlist',
                        description:
                          'The current OTP enforcement mode for the shared link.\n\n* `none` - OTP enforcement is turned off. The shared link is accessible\n  without any one-time-passcode verification.\n* `open` - Any anonymous recipient can request a one-time-passcode to\n  any email address and access the shared link after verifying it.\n  Collaborators and registered Box users access the link without\n  being prompted.\n* `allowlist` - Anonymous recipients can request a one-time-passcode\n  only when they enter an email that matches an entry on the\n  `allowlist`.',
                      }),
                      allowlist: t.Optional(
                        t.Array(SharedLinkOtpAllowlistEntrySchema, {
                          maxItems: 1000,
                          example: [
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
                          description:
                            'The list of email and domain entries that are permitted to access the\nshared link when `mode` is `allowlist`. Anonymous users whose\nemail matches an entry can request and verify a one-time-passcode.\n\nBecause the entries carry recipient email addresses and the identity\nof the user who added them, this field is only returned to users\nwith owner, co-owner, or editor access on the item. For viewer\ncollaborators and below the field is omitted.\n\nAn allowlist contains at most 1000 entries, matching the limit\nenforced when setting the allowlist on a shared link.',
                        }),
                      ),
                    },
                    {
                      title: 'Shared link OTP settings',
                      description:
                        'One-time-passcode (OTP) settings for a shared link. When OTP enforcement\nis enabled, anonymous users must verify their identity via a\none-time-passcode emailed to them before the shared link will grant\naccess.\n\nOTP can only be used with shared links that have an `access` level of\n`open`. Password protection and OTP cannot be enabled at the same time.',
                    },
                  ),
                  t.Unknown(),
                ]),
              },
              {
                title: 'Shared link',
                description:
                  'Shared links provide direct, read-only access to files or folder on Box.\n\nShared links with open access level allow anyone with the URL\nto access the item, while shared links with company or collaborators access\nlevels can only be accessed by appropriately authenticated Box users.',
              },
            ),
            t.Unknown(),
          ]),
          t.Null(),
        ]),
      ),
      item_status: t.Optional(
        t.UnionEnum(['active', 'trashed', 'deleted'], {
          example: 'active',
          description:
            'Whether this item is deleted or not. Values include `active`,\n`trashed` if the file has been moved to the trash, and `deleted` if\nthe file has been permanently deleted.',
          default: undefined,
        }),
      ),
      collections: t.Optional(
        t.Array(CollectionSchema, {
          description:
            'The collections that this web link belongs to.\n\nFor more information, see the\n[collections guide](https://developer.box.com/guides/collections).',
        }),
      ),
      allowed_shared_link_access_levels: t.Optional(
        t.Array(
          t.UnionEnum(['open', 'company', 'collaborators'], {
            example: 'open',
            title: 'Shared link access level',
            description: 'The access level for a shared link.',
            default: undefined,
          }),
          {
            example: ['open'],
            description:
              'The shared link access levels the authenticated user is allowed to\nuse when creating or updating a shared link for this web link.\n\nThe list depends on item policy and user authorization, so it may be\nnarrower than the levels available to the owner. An empty array means\nno access level is available to this user.',
          },
        ),
      ),
    }),
  ],
  {
    title: 'Web link',
    description:
      'Web links are objects that point to URLs. These objects\nare also known as bookmarks within the Box web application.\n\nWeb link objects are treated similarly to file objects,\nthey will also support most actions that apply to regular files.',
  },
)

export const ItemSchema = t.Union([FileFullSchema, FolderMiniSchema, WebLinkSchema], {
  title: 'Item',
  description: 'An item represents a file, folder, or web link.',
})

export const ItemsSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
              description: 'The marker for the start of the next page of results.',
            }),
            t.Null(),
          ]),
        ),
        prev_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih',
              description: 'The marker for the start of the previous page of results.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    t.Object(
      {
        total_count: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 5000,
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          }),
        ),
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        offset: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 2000,
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          }),
        ),
        order: t.Optional(
          t.Array(
            t.Object(
              {
                by: t.Optional(
                  t.String({ example: 'type', description: 'The field to order by.' }),
                ),
                direction: t.Optional(
                  t.UnionEnum(['ASC', 'DESC'], {
                    example: 'ASC',
                    description: 'The direction to order by, either ascending or descending.',
                    default: undefined,
                  }),
                ),
              },
              { description: 'The order in which a pagination is ordered.' },
            ),
            {
              description:
                'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            },
          ),
        ),
      },
      { description: 'The part of an API response that describes pagination.' },
    ),
    t.Object({
      entries: t.Optional(t.Array(ItemSchema, { description: 'The items in this collection.' })),
    }),
  ],
  {
    title: 'Items',
    description: 'A list of files, folders, and web links in\ntheir mini representation.',
  },
)

export const FolderSchema = t.Intersect(
  [
    FolderMiniSchema,
    t.Object({
      created_at: t.Optional(
        t.Union([
          t.Date({
            example: '2012-12-12T10:53:43-08:00',
            description:
              'The date and time when the folder was created. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
          }),
          t.Null(),
        ]),
      ),
      modified_at: t.Optional(
        t.Union([
          t.Date({
            example: '2012-12-12T10:53:43-08:00',
            description:
              'The date and time when the folder was last updated. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
          }),
          t.Null(),
        ]),
      ),
      description: t.Optional(
        t.String({
          maxLength: 256,
          example: 'Legal contracts for the new ACME deal',
          description: 'The optional description of this folder.',
        }),
      ),
      size: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 629644,
          description:
            'The folder size in bytes.\n\nThis includes the files in the folder and its subfolders, along with\ntheir previous versions. Files in Trash are not included. After a file\nwith many versions is moved to Trash, the value can take several days\nto reflect the change.\n\nBe careful parsing this integer as its\nvalue can get very large.',
        }),
      ),
      path_collection: t.Optional(
        t.Intersect([
          t.Object(
            {
              total_count: t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 1,
                description: 'The number of folders in this list.',
              }),
              entries: t.Array(FolderMiniSchema, {
                description: 'The parent folders for this item.',
              }),
            },
            { title: 'Path collection', description: 'A list of parent folders for an item.' },
          ),
          t.Unknown(),
          t.Unknown(),
        ]),
      ),
      created_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown(), t.Unknown()])),
      modified_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown(), t.Unknown()])),
      trashed_at: t.Optional(
        t.Union([
          t.Date({
            example: '2012-12-12T10:53:43-08:00',
            description: 'The time at which this folder was put in the trash.',
          }),
          t.Null(),
        ]),
      ),
      purged_at: t.Optional(
        t.Union([
          t.Date({
            example: '2012-12-12T10:53:43-08:00',
            description: 'The time at which this folder is expected to be purged\nfrom the trash.',
          }),
          t.Null(),
        ]),
      ),
      content_created_at: t.Optional(
        t.Union([
          t.Date({
            example: '2012-12-12T10:53:43-08:00',
            description: 'The date and time at which this folder was originally\ncreated.',
          }),
          t.Null(),
        ]),
      ),
      content_modified_at: t.Optional(
        t.Union([
          t.Date({
            example: '2012-12-12T10:53:43-08:00',
            description: 'The date and time at which this folder was last updated.',
          }),
          t.Null(),
        ]),
      ),
      owned_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown(), t.Unknown()])),
      shared_link: t.Optional(
        t.Union([
          t.Intersect([
            t.Object(
              {
                url: t.String({
                  format: 'url',
                  example: 'https://www.box.com/s/vspke7y05sb214wjokpk',
                  description:
                    "The URL that can be used to access the item on Box.\n\nThis URL will display the item in Box's preview UI where the file\ncan be downloaded if allowed.\n\nThis URL will continue to work even when a custom `vanity_url`\nhas been set for this shared link.",
                }),
                download_url: t.Optional(
                  t.Union([
                    t.String({
                      format: 'url',
                      example: 'https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg',
                      description:
                        'A URL that can be used to download the file. This URL can be used in\na browser to download the file. This URL includes the file\nextension so that the file will be saved with the right file type.\n\nThis property will be `null` for folders.',
                    }),
                    t.Null(),
                  ]),
                ),
                vanity_url: t.Optional(
                  t.Union([
                    t.String({
                      format: 'url',
                      example: 'https://acme.app.box.com/v/my_url/',
                      description:
                        'The "Custom URL" that can also be used to preview the item on Box.  Custom\nURLs can only be created or modified in the Box Web application.',
                    }),
                    t.Null(),
                  ]),
                ),
                vanity_name: t.Optional(
                  t.Union([
                    t.String({
                      example: 'my_url',
                      description:
                        'The custom name of a shared link, as used in the `vanity_url` field.',
                    }),
                    t.Null(),
                  ]),
                ),
                access: t.Optional(
                  t.UnionEnum(['open', 'company', 'collaborators'], {
                    example: 'open',
                    description:
                      'The access level for this shared link.\n\n* `open` - provides access to this item to anyone with this link\n* `company` - only provides access to this item to people the same company\n* `collaborators` - only provides access to this item to people who are\n   collaborators on this item\n\nIf this field is omitted when creating the shared link, the access level\nwill be set to the default access level specified by the enterprise admin.',
                    default: undefined,
                  }),
                ),
                effective_access: t.UnionEnum(['open', 'company', 'collaborators'], {
                  example: 'company',
                  description:
                    'The effective access level for the shared link. This can be a more\nrestrictive access level than the value in the `access` field when the\nenterprise settings restrict the allowed access levels.',
                  default: undefined,
                }),
                effective_permission: t.UnionEnum(
                  ['can_edit', 'can_download', 'can_preview', 'no_access'],
                  {
                    example: 'can_download',
                    description:
                      'The effective permissions for this shared link.\nThese result in the more restrictive combination of\nthe share link permissions and the item permissions set\nby the administrator, the owner, and any ancestor item\nsuch as a folder.',
                    default: undefined,
                  },
                ),
                unshared_at: t.Optional(
                  t.Union([
                    t.Date({
                      example: '2018-04-13T13:53:23-07:00',
                      description:
                        'The date and time when this link will be unshared. This field can only be\nset by users with paid accounts.',
                    }),
                    t.Null(),
                  ]),
                ),
                is_password_enabled: t.Boolean({
                  example: true,
                  description: 'Defines if the shared link requires a password to access the item.',
                }),
                permissions: t.Optional(
                  t.Object(
                    {
                      can_download: t.Boolean({
                        example: true,
                        description:
                          'Defines if the shared link allows for the item to be downloaded. For\nshared links on folders, this also applies to any items in the folder.\n\nThis value can be set to `true` when the effective access level is\nset to `open` or `company`, not `collaborators`.',
                      }),
                      can_preview: t.Boolean({
                        example: true,
                        description:
                          'Defines if the shared link allows for the item to be previewed.\n\nThis value is always `true`. For shared links on folders this also\napplies to any items in the folder.',
                      }),
                      can_edit: t.Boolean({
                        example: false,
                        description:
                          'Defines if the shared link allows for the item to be edited.\n\nThis value can only be `true` if `can_download` is also `true` and if\nthe item has a type of `file`.',
                      }),
                    },
                    {
                      description:
                        'Defines if this link allows a user to preview, edit, and download an item.\nThese permissions refer to the shared link only and\ndo not supersede permissions applied to the item itself.',
                    },
                  ),
                ),
                download_count: t.Integer({
                  maximum: 9007199254740991,
                  example: 3,
                  description: 'The number of times this item has been downloaded.',
                }),
                preview_count: t.Integer({
                  maximum: 9007199254740991,
                  example: 3,
                  description: 'The number of times this item has been previewed.',
                }),
                one_time_passcode: t.Intersect([
                  t.Object(
                    {
                      mode: t.String({
                        example: 'allowlist',
                        description:
                          'The current OTP enforcement mode for the shared link.\n\n* `none` - OTP enforcement is turned off. The shared link is accessible\n  without any one-time-passcode verification.\n* `open` - Any anonymous recipient can request a one-time-passcode to\n  any email address and access the shared link after verifying it.\n  Collaborators and registered Box users access the link without\n  being prompted.\n* `allowlist` - Anonymous recipients can request a one-time-passcode\n  only when they enter an email that matches an entry on the\n  `allowlist`.',
                      }),
                      allowlist: t.Optional(
                        t.Array(SharedLinkOtpAllowlistEntrySchema, {
                          maxItems: 1000,
                          example: [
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
                          description:
                            'The list of email and domain entries that are permitted to access the\nshared link when `mode` is `allowlist`. Anonymous users whose\nemail matches an entry can request and verify a one-time-passcode.\n\nBecause the entries carry recipient email addresses and the identity\nof the user who added them, this field is only returned to users\nwith owner, co-owner, or editor access on the item. For viewer\ncollaborators and below the field is omitted.\n\nAn allowlist contains at most 1000 entries, matching the limit\nenforced when setting the allowlist on a shared link.',
                        }),
                      ),
                    },
                    {
                      title: 'Shared link OTP settings',
                      description:
                        'One-time-passcode (OTP) settings for a shared link. When OTP enforcement\nis enabled, anonymous users must verify their identity via a\none-time-passcode emailed to them before the shared link will grant\naccess.\n\nOTP can only be used with shared links that have an `access` level of\n`open`. Password protection and OTP cannot be enabled at the same time.',
                    },
                  ),
                  t.Unknown(),
                ]),
              },
              {
                title: 'Shared link',
                description:
                  'Shared links provide direct, read-only access to files or folder on Box.\n\nShared links with open access level allow anyone with the URL\nto access the item, while shared links with company or collaborators access\nlevels can only be accessed by appropriately authenticated Box users.',
              },
            ),
            t.Unknown(),
          ]),
          t.Null(),
        ]),
      ),
      folder_upload_email: t.Optional(
        t.Union([
          t.Object(
            {
              access: t.Optional(
                t.UnionEnum(['open', 'collaborators'], {
                  example: 'open',
                  description:
                    'When this parameter has been set, users can email files\nto the email address that has been automatically\ncreated for this folder.\n\nTo create an email address, set this property either when\ncreating or updating the folder.\n\nWhen set to `collaborators`, only emails from registered email\naddresses for collaborators will be accepted. This includes\nany email aliases a user might have registered.\n\nWhen set to `open` it will accept emails from any email\naddress.',
                  default: undefined,
                }),
              ),
              email: t.Optional(
                t.String({
                  format: 'email',
                  example: 'upload.Contracts.asd7asd@u.box.com',
                  description: 'The optional upload email address for this folder.',
                }),
              ),
            },
            {
              description:
                'The `folder_upload_email` parameter is not `null` if one of the following options is **true**:\n\n  * The **Allow uploads to this folder via email** and the **Only allow email uploads from collaborators in this folder** are [enabled for a folder in the Admin Console](https://support.box.com/hc/en-us/articles/360043697534-Upload-to-Box-Through-Email), and the user has at least **Upload** permissions granted.\n\n  * The **Allow uploads to this folder via email** setting is enabled for a folder in the Admin Console, and the **Only allow email uploads from collaborators in this folder** setting is deactivated (unchecked).\n\nIf the conditions are not met, the parameter will have the following value: `folder_upload_email: null`.',
            },
          ),
          t.Null(),
        ]),
      ),
      parent: t.Optional(t.Union([t.Intersect([FolderMiniSchema, t.Unknown()]), t.Null()])),
      item_status: t.Optional(
        t.UnionEnum(['active', 'trashed', 'deleted'], {
          example: 'active',
          description:
            'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
          default: undefined,
        }),
      ),
      item_collection: t.Optional(t.Intersect([ItemsSchema, t.Unknown(), t.Unknown()])),
    }),
  ],
  {
    title: 'Folder',
    description:
      'A standard representation of a folder, as returned from any\nfolder API endpoints by default.',
  },
)

export const GenericSourceSchema = t.Record(t.String(), t.Intersect([t.Unknown(), t.Unknown()]), {
  title: 'Generic source',
  description: 'A generic event source type.',
})

export const EventSourceResourceSchema = t.Union(
  [
    UserSchema,
    EventSourceSchema,
    FileSchema,
    FolderSchema,
    GenericSourceSchema,
    AppItemEventSourceSchema,
  ],
  { title: 'Event source resource', description: 'The resource that triggered an event.' },
)

export const EventSchema = t.Object(
  {
    type: t.Optional(
      t.String({ example: 'event', description: 'The value will always be `event`.' }),
    ),
    created_at: t.Optional(
      t.Date({
        example: '2022-12-12T10:53:43-08:00',
        description: 'When the event object was created.',
      }),
    ),
    recorded_at: t.Optional(
      t.Date({
        example: '2022-12-12T10:54:43-08:00',
        description: 'When the event object was recorded in database.',
      }),
    ),
    event_id: t.Optional(
      t.String({
        example: 'f82c3ba03e41f7e8a7608363cc6c0390183c3f83',
        description: 'The ID of the event object. You can use this to detect duplicate events.',
      }),
    ),
    created_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
    event_type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          example: 'FILE_MARKED_MALICIOUS',
          title: 'Event Type',
          description: 'The event type that triggered this event.',
          default: undefined,
        },
      ),
    ),
    session_id: t.Optional(
      t.String({
        example: '70090280850c8d2a1933c1',
        description:
          'The session of the user that performed the action. Not all events will\npopulate this attribute.',
      }),
    ),
    source: t.Optional(t.Intersect([EventSourceResourceSchema, t.Unknown()])),
    additional_details: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        example: { key: 'value' },
        description:
          'This object provides additional information about the event if available.\n\nThis can include how a user performed an event as well as additional\ninformation to correlate an event to external KeySafe logs. Not all events\nhave an `additional_details` object.  This object is only available in the\nEnterprise Events.',
      }),
    ),
  },
  { title: 'Event', description: 'The description of an event that happened within Box.' },
)

export const EventsSchema = t.Object(
  {
    chunk_size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2,
        description: 'The number of events returned in this response.',
      }),
    ),
    next_stream_position: t.Optional(
      t.Union([t.String(), t.Integer({ format: 'int64', maximum: 9007199254740991 })], {
        example: '1152922976252290886',
        description: 'The stream position of the start of the next page (chunk)\nof events.',
      }),
    ),
    entries: t.Optional(t.Array(EventSchema, { description: 'A list of events.' })),
  },
  { title: 'Events', description: 'A list of event objects.' },
)

export const FileRequestSchema = t.Object(
  {
    id: t.Readonly(
      t.String({
        example: '42037322',
        description: 'The unique identifier for this file request.',
        readOnly: true,
      }),
    ),
    type: t.Readonly(
      t.Literal('file_request', {
        example: 'file_request',
        description: 'The value will always be `file_request`.',
        readOnly: true,
      }),
    ),
    title: t.Optional(
      t.String({
        example: 'Please upload documents',
        description:
          'The title of file request. This is shown\nin the Box UI to users uploading files.\n\nThis defaults to title of the file request that was\ncopied to create this file request.',
      }),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Following documents are requested for your process',
          description:
            'The optional description of this file request. This is\nshown in the Box UI to users uploading files.\n\nThis defaults to description of the file request that was\ncopied to create this file request.',
        }),
        t.Null(),
      ]),
    ),
    status: t.Optional(
      t.UnionEnum(['active', 'inactive'], {
        example: 'active',
        description:
          'The status of the file request. This defaults\nto `active`.\n\nWhen the status is set to `inactive`, the file request\nwill no longer accept new submissions, and any visitor\nto the file request URL will receive a `HTTP 404` status\ncode.\n\nThis defaults to status of file request that was\ncopied to create this file request.',
        default: undefined,
      }),
    ),
    is_email_required: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether a file request submitter is required to provide\ntheir email address.\n\nWhen this setting is set to true, the Box UI will show\nan email field on the file request form.\n\nThis defaults to setting of file request that was\ncopied to create this file request.',
      }),
    ),
    is_description_required: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether a file request submitter is required to provide\na description of the files they are submitting.\n\nWhen this setting is set to true, the Box UI will show\na description field on the file request form.\n\nThis defaults to setting of file request that was\ncopied to create this file request.',
      }),
    ),
    expires_at: t.Optional(
      t.Date({
        example: '2020-09-28T10:53:43-08:00',
        description:
          'The date after which a file request will no longer accept new\nsubmissions.\n\nAfter this date, the `status` will automatically be set to\n`inactive`.',
      }),
    ),
    folder: t.Intersect([FolderMiniSchema, t.Unknown()]),
    url: t.ReadonlyOptional(
      t.String({
        example: '/f/19e57f40ace247278a8e3d336678c64a',
        description:
          'The generated URL for this file request. This URL can be shared\nwith users to let them upload files to the associated folder.',
        readOnly: true,
      }),
    ),
    etag: t.Optional(
      t.Union([
        t.String({
          example: '1',
          description:
            'The HTTP `etag` of this file. This can be used in combination with\nthe `If-Match` header when updating a file request. By providing that\nheader, a change will only be performed on the  file request if the `etag`\non the file request still matches the `etag` provided in the `If-Match`\nheader.',
        }),
        t.Null(),
      ]),
    ),
    created_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
    created_at: t.Date({
      example: '2020-09-28T10:53:43-08:00',
      description: 'The date and time when the file request was created.',
    }),
    updated_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown(), t.Unknown()])),
    updated_at: t.Date({
      example: '2020-09-28T10:53:43-08:00',
      description: 'The date and time when the file request was last updated.',
    }),
  },
  {
    title: 'File Request',
    description:
      'A standard representation of a file request, as returned\nfrom any file request API endpoints by default.',
  },
)

export const FileRequestUpdateRequestSchema = t.Object(
  {
    title: t.Optional(
      t.String({
        example: 'Please upload required documents',
        description:
          'An optional new title for the file request. This can be\nused to change the title of the file request.\n\nThis will default to the value on the existing file request.',
      }),
    ),
    description: t.Optional(
      t.String({
        example: 'Please upload required documents',
        description:
          'An optional new description for the file request. This can be\nused to change the description of the file request.\n\nThis will default to the value on the existing file request.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['active', 'inactive'], {
        example: 'active',
        description:
          'An optional new status of the file request.\n\nWhen the status is set to `inactive`, the file request\nwill no longer accept new submissions, and any visitor\nto the file request URL will receive a `HTTP 404` status\ncode.\n\nThis will default to the value on the existing file request.',
        default: undefined,
      }),
    ),
    is_email_required: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether a file request submitter is required to provide\ntheir email address.\n\nWhen this setting is set to true, the Box UI will show\nan email field on the file request form.\n\nThis will default to the value on the existing file request.',
      }),
    ),
    is_description_required: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether a file request submitter is required to provide\na description of the files they are submitting.\n\nWhen this setting is set to true, the Box UI will show\na description field on the file request form.\n\nThis will default to the value on the existing file request.',
      }),
    ),
    expires_at: t.Optional(
      t.Date({
        example: '2020-09-28T10:53:43-08:00',
        description:
          'The date after which a file request will no longer accept new\nsubmissions.\n\nAfter this date, the `status` will automatically be set to\n`inactive`.\n\nThis will default to the value on the existing file request.',
      }),
    ),
  },
  { title: 'File Request (Update)', description: 'The request body to update a file request.' },
)

export const FileRequestCopyRequestSchema = t.Intersect(
  [
    FileRequestUpdateRequestSchema,
    t.Object({
      folder: t.Optional(
        t.Object(
          {
            type: t.Optional(
              t.Literal('folder', {
                example: 'folder',
                description: 'The value will always be `folder`.',
              }),
            ),
            id: t.String({
              example: '42037322',
              description: 'The ID of the folder to associate the new\nfile request to.',
            }),
          },
          { description: 'The folder to associate the new file request to.' },
        ),
      ),
    }),
  ],
  { title: 'File Request (Copy)', description: 'The request body to copy a file request.' },
)

export const FilesSchema = t.Object(
  {
    total_count: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1,
        description: 'The number of files.',
      }),
    ),
    entries: t.Optional(t.Array(FileFullSchema, { description: 'A list of files.' })),
  },
  { title: 'Files', description: 'A list of files.' },
)

export const FilesOnHoldSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
              description: 'The marker for the start of the next page of results.',
            }),
            t.Null(),
          ]),
        ),
        prev_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih',
              description: 'The marker for the start of the previous page of results.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    t.Object({ entries: t.Optional(t.Array(FileMiniSchema, { description: 'A list of files.' })) }),
  ],
  { title: 'Files on hold', description: 'A list of files on hold for legal policy assignment.' },
)

export const FilesUnderRetentionSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
              description: 'The marker for the start of the next page of results.',
            }),
            t.Null(),
          ]),
        ),
        prev_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih',
              description: 'The marker for the start of the previous page of results.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    t.Object({ entries: t.Optional(t.Array(FileMiniSchema, { description: 'A list of files.' })) }),
  ],
  { title: 'Files under retention', description: 'A list of files under retention.' },
)

export const FileVersionSchema = t.Intersect(
  [
    FileVersionMiniSchema,
    t.Object({
      name: t.Optional(
        t.String({ example: 'tigers.jpeg', description: 'The name of the file version.' }),
      ),
      size: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 629644,
          description: 'Size of the file version in bytes.',
        }),
      ),
      created_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'When the file version object was created.',
        }),
      ),
      modified_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'When the file version object was last updated.',
        }),
      ),
      modified_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
      trashed_at: t.Optional(
        t.Union([
          t.Date({
            example: '2012-12-12T10:53:43-08:00',
            description: 'When the file version object was trashed.',
          }),
          t.Null(),
        ]),
      ),
      trashed_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
      restored_at: t.Optional(
        t.Union([
          t.Date({
            example: '2012-12-12T10:53:43-08:00',
            description: 'When the file version was restored from the trash.',
          }),
          t.Null(),
        ]),
      ),
      restored_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
      purged_at: t.Optional(
        t.Union([
          t.Date({
            example: '2012-12-12T10:53:43-08:00',
            description: 'When the file version object will be permanently deleted.',
          }),
          t.Null(),
        ]),
      ),
      uploader_display_name: t.Optional(
        t.String({
          example: 'Ellis Wiggins',
          title: 'Uploader display name',
          description:
            'The display name of the user that uploaded the file. In most cases this is the\nname of the user logged in at the time of the upload.\n\nIf the file was uploaded using a File Request form that requires the user to\nprovide an email address, this field is populated with that email address. If\nan email address was not required in the File Request form, this field is set\nto return a value of `File Request`.\n\nIn all other anonymous cases where no email was provided this field\nwill default to a value of `Someone`.',
        }),
      ),
    }),
  ],
  { title: 'File version', description: 'A standard representation of a file version.' },
)

export const FileVersionFullSchema = t.Intersect(
  [
    FileVersionSchema,
    t.Object({
      version_number: t.Optional(
        t.String({ example: '1', description: 'The version number of this file version.' }),
      ),
    }),
  ],
  {
    title: 'File version (Full)',
    description:
      'A full representation of a file version, as can be returned from any\nfile version API endpoints by default.',
  },
)

export const LegalHoldPolicyAssignmentBaseSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '11446498',
        description: 'The unique identifier for this legal hold assignment.',
      }),
    ),
    type: t.Optional(
      t.Literal('legal_hold_policy_assignment', {
        example: 'legal_hold_policy_assignment',
        description: 'The value will always be `legal_hold_policy_assignment`.',
      }),
    ),
  },
  {
    title: 'Legal hold policy assignment (Base)',
    description:
      "Legal Hold Assignments are used to assign Legal Hold\nPolicies to Users, Folders, Files, or File Versions.\n\nCreating a Legal Hold Assignment puts a hold\non the File-Versions that belong to the Assignment's\n'apply-to' entity.",
  },
)

export const LegalHoldPolicyMiniSchema = t.Object(
  {
    id: t.String({
      example: '11446498',
      description: 'The unique identifier for this legal hold policy.',
    }),
    type: t.Literal('legal_hold_policy', {
      example: 'legal_hold_policy',
      description: 'The value will always be `legal_hold_policy`.',
    }),
  },
  { title: 'Legal hold policy (Mini)', description: 'A mini legal hold policy.' },
)

export const LegalHoldPolicyAssignedItemSchema = t.Object(
  {
    type: t.UnionEnum(
      ['file', 'file_version', 'folder', 'user', 'ownership', 'interactions', 'metadata_template'],
      {
        example: 'folder',
        description: 'The type of item the policy is assigned to.',
        default: undefined,
      },
    ),
    id: t.String({
      example: '6564564',
      description: 'The ID of the item the policy is assigned to.',
    }),
  },
  {
    title: 'Legal hold policy item',
    description: 'The item that the legal hold policy is assigned to. Includes type and ID.',
  },
)

export const LegalHoldPolicyAssignmentFilterFieldSchema = t.Object(
  {
    field: t.String({
      example: 'a0f4ee4e-1dc1-4h90-a8a9-aef55fc681d4',
      description: 'The ID of the metadata template field to filter on.',
    }),
    value: t.String({
      example: '0c27b756-0p87-4fe0-a43a-59fb661ccc4e',
      description: 'The value of the metadata template field to filter on.',
    }),
  },
  {
    title: 'Legal hold policy assignment filter field',
    description: 'A metadata template field filter for a legal hold policy assignment.',
  },
)

export const LegalHoldPolicyAssignmentSchema = t.Intersect(
  [
    LegalHoldPolicyAssignmentBaseSchema,
    t.Object({
      legal_hold_policy: t.Optional(t.Intersect([LegalHoldPolicyMiniSchema, t.Unknown()])),
      assigned_to: t.Optional(t.Intersect([LegalHoldPolicyAssignedItemSchema, t.Unknown()])),
      assigned_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
      assigned_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'When the legal hold policy assignment object was\ncreated.',
        }),
      ),
      deleted_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description:
            "When the assignment release request was sent.\n(Because it can take time for an assignment to fully\ndelete, this isn't quite the same time that the\nassignment is fully deleted). If null, Assignment\nwas not deleted.",
        }),
      ),
      filter_fields: t.Optional(
        t.Array(LegalHoldPolicyAssignmentFilterFieldSchema, {
          description:
            'List of metadata template field filters. Only present when `assigned_to.type` is `metadata_template`.',
        }),
      ),
    }),
  ],
  {
    title: 'Legal hold policy assignment',
    description:
      "Legal Hold Assignments are used to assign Legal Hold\nPolicies to an item type of: Users, Folders, Files, File Versions, Ownership, Interactions, or Metadata Templates.\n\nCreating a Legal Hold Assignment puts a hold\non the File-Versions that belong to the Assignment's\n'apply-to' entity.",
  },
)

export const FileVersionLegalHoldSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '11446498',
        description: 'The unique identifier for this file version legal hold.',
      }),
    ),
    type: t.Optional(
      t.Literal('file_version_legal_hold', {
        example: 'file_version_legal_hold',
        description: 'The value will always be `file_version_legal_hold`.',
      }),
    ),
    file_version: t.Optional(t.Intersect([FileVersionMiniSchema, t.Unknown()])),
    file: t.Optional(t.Intersect([FileMiniSchema, t.Unknown()])),
    legal_hold_policy_assignments: t.Optional(
      t.Array(LegalHoldPolicyAssignmentSchema, {
        description: 'List of assignments contributing to this Hold.',
      }),
    ),
    deleted_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'Time that this File-Version-Legal-Hold was\ndeleted.',
      }),
    ),
  },
  {
    title: 'File version legal hold',
    description: 'File version legal hold is an entity representing all\nholds on a File Version.',
  },
)

export const FileVersionLegalHoldsSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
              description: 'The marker for the start of the next page of results.',
            }),
            t.Null(),
          ]),
        ),
        prev_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih',
              description: 'The marker for the start of the previous page of results.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    t.Object({
      entries: t.Optional(
        t.Array(FileVersionLegalHoldSchema, { description: 'A list of file version legal holds.' }),
      ),
    }),
  ],
  { title: 'File version legal holds', description: 'A list of file versions with legal holds.' },
)

export const RetentionPolicyBaseSchema = t.Object(
  {
    id: t.String({
      example: '12345',
      description: 'The unique identifier that represents a retention policy.',
    }),
    type: t.Literal('retention_policy', {
      example: 'retention_policy',
      description: 'The value will always be `retention_policy`.',
    }),
  },
  { title: 'Retention policy (Base)', description: 'A base representation of a retention policy.' },
)

export const RetentionPolicyMaxExtensionLengthResponseSchema = t.Union(
  [t.Literal('none'), t.String({ pattern: '^[1-9]\\d*$' })],
  {
    example: '365',
    title: 'Retention policy max extension length (response)',
    description:
      "The maximum extension length of the retention date.\nThis value specifies the duration in days for which\nthe retention date of the file under policy can be extended.\nIf the policy type is other than 'finite' or\nthe disposition action is other than 'permanently delete',\nor the maximum extension length is undefined,\nthis field will be set to 'none'.",
  },
)

export const RetentionPolicyMiniSchema = t.Intersect(
  [
    RetentionPolicyBaseSchema,
    t.Object({
      policy_name: t.Optional(
        t.String({
          example: 'Some Policy Name',
          description: 'The name given to the retention policy.',
        }),
      ),
      retention_length: t.Optional(
        t.String({
          example: '365',
          description:
            'The length of the retention policy. This value\nspecifies the duration in days that the retention\npolicy will be active for after being assigned to\ncontent.  If the policy has a `policy_type` of\n`indefinite`, the `retention_length` will also be\n`indefinite`.',
        }),
      ),
      disposition_action: t.Optional(
        t.UnionEnum(['permanently_delete', 'remove_retention'], {
          example: 'permanently_delete',
          description:
            'The disposition action of the retention policy.\nThis action can be `permanently_delete`, which\nwill cause the content retained by the policy\nto be permanently deleted, or `remove_retention`,\nwhich will lift the retention policy from the content,\nallowing it to be deleted by users,\nonce the retention policy has expired.',
          default: undefined,
        }),
      ),
      max_extension_length: t.Optional(RetentionPolicyMaxExtensionLengthResponseSchema),
    }),
  ],
  {
    title: 'Retention policy (Mini)',
    description:
      'A mini representation of a retention policy, used when\nnested within another resource.',
  },
)

export const FileVersionRetentionSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '11446498',
        description: 'The unique identifier for this file version retention.',
      }),
    ),
    type: t.Optional(
      t.Literal('file_version_retention', {
        example: 'file_version_retention',
        description: 'The value will always be `file_version_retention`.',
      }),
    ),
    file_version: t.Optional(t.Intersect([FileVersionMiniSchema, t.Unknown()])),
    file: t.Optional(t.Intersect([FileMiniSchema, t.Unknown()])),
    applied_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'When this file version retention object was\ncreated.',
      }),
    ),
    disposition_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'When the retention expires on this file\nversion retention.',
      }),
    ),
    winning_retention_policy: t.Optional(t.Intersect([RetentionPolicyMiniSchema, t.Unknown()])),
  },
  {
    title: 'File version retention',
    description:
      'A retention policy blocks permanent deletion of content\nfor a specified amount of time. Admins can apply policies to\nspecified folders, or an entire enterprise. A file version retention\nis a  record for a retained file version. To use this feature,\nyou must  have the manage retention policies scope enabled for your\nAPI key in your application management console.\n\n**Note**:\nFile retention API is now **deprecated**.\nTo get information about files and file versions under retention,\nsee [files under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-files-under-retention) or [file versions under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-file-versions-under-retention) endpoints.',
  },
)

export const FileVersionRetentionsSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
              description: 'The marker for the start of the next page of results.',
            }),
            t.Null(),
          ]),
        ),
        prev_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih',
              description: 'The marker for the start of the previous page of results.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    t.Object({
      entries: t.Optional(
        t.Array(FileVersionRetentionSchema, { description: 'A list of file version retentions.' }),
      ),
    }),
  ],
  {
    title: 'File version retentions',
    description:
      'A list of file version retentions.\n\n**Note**:\nFile retention API is now **deprecated**.\nTo get information about files and file versions under retention,\nsee [files under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-files-under-retention) or [file versions under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-file-versions-under-retention) endpoints.',
  },
)

export const FileVersionsSchema = t.Intersect(
  [
    t.Object(
      {
        total_count: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 5000,
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          }),
        ),
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        offset: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 2000,
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          }),
        ),
        order: t.Optional(
          t.Array(
            t.Object(
              {
                by: t.Optional(
                  t.String({ example: 'type', description: 'The field to order by.' }),
                ),
                direction: t.Optional(
                  t.UnionEnum(['ASC', 'DESC'], {
                    example: 'ASC',
                    description: 'The direction to order by, either ascending or descending.',
                    default: undefined,
                  }),
                ),
              },
              { description: 'The order in which a pagination is ordered.' },
            ),
            {
              description:
                'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            },
          ),
        ),
      },
      { description: 'The part of an API response that describes pagination.' },
    ),
    t.Object({
      entries: t.Optional(
        t.Array(FileVersionFullSchema, { description: 'A list of file versions.' }),
      ),
    }),
  ],
  { title: 'File versions', description: 'A list of file versions.' },
)

export const FileVersionsOnHoldSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
              description: 'The marker for the start of the next page of results.',
            }),
            t.Null(),
          ]),
        ),
        prev_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih',
              description: 'The marker for the start of the previous page of results.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    t.Object({
      entries: t.Optional(
        t.Array(FileVersionSchema, { description: 'A list of file versions on hold.' }),
      ),
    }),
  ],
  {
    title: 'File versions on hold',
    description: 'A list of files on hold for legal policy assignment.',
  },
)

export const FolderFullSchema = t.Intersect(
  [
    FolderSchema,
    t.Object({
      sync_state: t.Optional(
        t.UnionEnum(['synced', 'not_synced', 'partially_synced'], {
          example: 'synced',
          description:
            "Specifies whether a folder should be synced to a\nuser's device or not. This is used by Box Sync\n(discontinued) and is not used by Box Drive.",
          default: undefined,
        }),
      ),
      has_collaborations: t.Optional(
        t.Boolean({
          example: true,
          description: 'Specifies if this folder has any other collaborators.',
        }),
      ),
      permissions: t.Optional(
        t.Intersect([
          t.Intersect(
            [
              t.Object(
                {
                  can_delete: t.Boolean({
                    example: true,
                    description: 'Specifies if the current user can delete this item.',
                  }),
                  can_download: t.Boolean({
                    example: true,
                    description: 'Specifies if the current user can download this item.',
                  }),
                  can_invite_collaborator: t.Boolean({
                    example: true,
                    description:
                      'Specifies if the current user can invite new\nusers to collaborate on this item, and if the user can\nupdate the role of a user already collaborated on this\nitem.',
                  }),
                  can_rename: t.Boolean({
                    example: true,
                    description: 'Specifies if the user can rename this item.',
                  }),
                  can_set_share_access: t.Boolean({
                    example: true,
                    description:
                      'Specifies if the user can change the access level of an\nexisting shared link on this item.',
                  }),
                  can_share: t.Boolean({
                    example: true,
                    description: 'Specifies if the user can create a shared link for this item.',
                  }),
                },
                { description: 'The permissions that the authenticated user has for an item.' },
              ),
              t.Object({
                can_upload: t.Optional(
                  t.Boolean({
                    example: true,
                    description: 'Specifies if the user can upload into this folder.',
                  }),
                ),
                can_apply_watermark: t.Optional(
                  t.Boolean({
                    example: true,
                    description:
                      'Specifies if the user can apply a watermark to this folder and its contents.',
                  }),
                ),
              }),
            ],
            { description: 'The permissions that the authenticated user has for a folder.' },
          ),
          t.Unknown(),
          t.Unknown(),
        ]),
      ),
      tags: t.Optional(
        t.Intersect([
          t.Array(t.String(), {
            minItems: 1,
            maxItems: 100,
            example: ['approved'],
            description:
              "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
          }),
          t.Unknown(),
        ]),
      ),
      can_non_owners_invite: t.Optional(
        t.Boolean({
          example: true,
          description:
            'Specifies if users who are not the owner\nof the folder can invite new collaborators to the folder.',
        }),
      ),
      is_externally_owned: t.Optional(
        t.Boolean({
          example: true,
          description:
            'Specifies if this folder is owned by a user outside of the\nauthenticated enterprise.',
        }),
      ),
      metadata: t.Optional(
        t.Intersect([
          t.Record(
            t.String(),
            t.Record(t.String(), MetadataFullSchema, {
              example: {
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
              description:
                'A list of metadata instances, nested within key-value pairs of their `scope`\nand `templateKey`.',
            }),
            {
              example: {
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
              title: 'Item metadata instances',
              description:
                'A list of metadata instances, nested within key-value pairs of their `scope`\nand `templateKey`.\n\nTo access the metadata for a file or folder, first use the\nmetadata endpoints to determine the metadata templates available to your\nenterprise.\n\nThen use the `GET /files/:id` or `GET /folder/:id`\nendpoint with the `fields` query parameter to get\nthe metadata by ID.\n\nTo request a metadata instance for a particular `scope` and `templateKey`\nuse the following format for the `fields` parameter:\n`metadata.<scope>.<templateKey>`\n\nFor example, `?fields=metadata.enterprise_27335.marketingCollateral`.',
            },
          ),
          t.Unknown(),
        ]),
      ),
      is_collaboration_restricted_to_enterprise: t.Optional(
        t.Boolean({
          example: true,
          description:
            'Specifies if new invites to this folder are restricted to users\nwithin the enterprise. This does not affect existing\ncollaborations.',
        }),
      ),
      allowed_shared_link_access_levels: t.Optional(
        t.Array(
          t.UnionEnum(['open', 'company', 'collaborators'], {
            example: 'open',
            title: 'Shared link access level',
            description: 'The access level for a shared link.',
            default: undefined,
          }),
          {
            example: ['open'],
            description:
              'The shared link access levels the authenticated user is allowed to\nuse when creating or updating a shared link for this folder.\n\nThe list depends on item policy and user authorization. For some\nfolders, like the root folder, this is always empty as sharing is\nnot allowed at that level.',
          },
        ),
      ),
      allowed_invitee_roles: t.Optional(
        t.Array(
          t.UnionEnum(
            [
              'editor',
              'viewer',
              'previewer',
              'uploader',
              'previewer uploader',
              'viewer uploader',
              'co-owner',
            ],
            { default: undefined },
          ),
          {
            example: ['editor'],
            description:
              'A list of the types of roles that user can be invited at\nwhen sharing this folder.',
          },
        ),
      ),
      watermark_info: t.Optional(
        t.Intersect([
          t.Object(
            {
              is_watermarked: t.Optional(
                t.Boolean({
                  example: true,
                  description: 'Specifies if this item has a watermark applied.',
                }),
              ),
              is_watermark_inherited: t.Optional(
                t.Boolean({
                  example: false,
                  description:
                    'Specifies if the watermark is inherited from any parent folder in the hierarchy.',
                }),
              ),
              is_watermarked_by_access_policy: t.Optional(
                t.Boolean({
                  example: false,
                  description: 'Specifies if the watermark is enforced by an access policy.',
                }),
              ),
            },
            { description: 'Details about the watermark applied to this item.' },
          ),
          t.Unknown(),
          t.Unknown(),
        ]),
      ),
      is_accessible_via_shared_link: t.Optional(
        t.Boolean({
          example: true,
          description:
            'Specifies if the folder can be accessed\nwith the direct shared link or a shared link\nto a parent folder.',
        }),
      ),
      can_non_owners_view_collaborators: t.Optional(
        t.Boolean({
          example: true,
          description:
            'Specifies if collaborators who are not owners\nof this folder are restricted from viewing other\ncollaborations on this folder.\n\nIt also restricts non-owners from inviting new\ncollaborators.',
        }),
      ),
      classification: t.Optional(
        t.Intersect([
          t.Object(
            {
              name: t.Optional(
                t.String({ example: 'Top Secret', description: 'The name of the classification.' }),
              ),
              definition: t.Optional(
                t.String({
                  example: 'Content that should not be shared outside the company.',
                  description: 'An explanation of the meaning of this classification.',
                }),
              ),
              color: t.Optional(
                t.String({
                  example: '#FF0000',
                  description:
                    'The color that is used to display the\nclassification label in a user-interface. Colors are defined by the admin\nor co-admin who created the classification in the Box web app.',
                }),
              ),
            },
            { description: 'The classification applied to an item.' },
          ),
          t.Unknown(),
          t.Unknown(),
        ]),
      ),
      is_associated_with_app_item: t.Optional(
        t.Boolean({
          example: true,
          description:
            'This field will return true if the folder or any ancestor of the\nfolder is associated with at least one app item. Note that this will\nreturn true even if the context user does not have access to the\napp item(s) associated with the folder.',
        }),
      ),
      collections: t.Optional(
        t.Array(CollectionSchema, {
          description:
            'The collections that this folder belongs to.\n\nFor more information, see the\n[collections guide](https://developer.box.com/guides/collections).',
        }),
      ),
    }),
  ],
  {
    title: 'Folder (Full)',
    description:
      'A full representation of a folder, as can be returned from any\nfolder API endpoints by default.',
  },
)

export const FolderLockSchema = t.Object(
  {
    folder: t.Optional(t.Intersect([FolderMiniSchema, t.Unknown()])),
    id: t.Optional(
      t.String({ example: '12345678', description: 'The unique identifier for this folder lock.' }),
    ),
    type: t.Optional(
      t.String({ example: 'folder_lock', description: 'The object type, always `folder_lock`.' }),
    ),
    created_by: t.Optional(t.Intersect([UserBaseSchema, t.Unknown()])),
    created_at: t.Optional(
      t.Date({
        example: '2020-09-14T23:12:53Z',
        description: 'When the folder lock object was created.',
      }),
    ),
    locked_operations: t.Optional(
      t.Object(
        {
          move: t.Boolean({
            example: true,
            description: 'Whether moving the folder is restricted.',
          }),
          delete: t.Boolean({
            example: true,
            description: 'Whether deleting the folder is restricted.',
          }),
        },
        {
          description:
            'The operations that have been locked. Currently the `move`\nand `delete` operations cannot be locked separately, and both need to be\nset to `true`.',
        },
      ),
    ),
    lock_type: t.Optional(
      t.String({ example: 'freeze', description: 'The lock type, always `freeze`.' }),
    ),
  },
  {
    title: 'Folder Lock',
    description:
      'Folder locks define access restrictions placed by folder owners\nto prevent specific folders from being moved or deleted.',
  },
)

export const FolderLocksSchema = t.Object(
  {
    entries: t.Optional(t.Array(FolderLockSchema, { description: 'A list of folder locks.' })),
    limit: t.Optional(
      t.String({
        example: '1000',
        description:
          'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      }),
    ),
    next_marker: t.Optional(
      t.Union([
        t.String({
          example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
          description: 'The marker for the start of the next page of results.',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'Folder Locks', description: 'A list of folder locks.' },
)

export const FolderReferenceSchema = t.Object(
  {
    type: t.Literal('folder', {
      example: 'folder',
      description: 'The value will always be `folder`.',
    }),
    id: t.String({ example: '42037322', description: 'ID of the folder.' }),
  },
  { title: 'Folder reference', description: 'Folder reference.' },
)

export const GroupSchema = t.Intersect(
  [
    GroupMiniSchema,
    t.Object({
      created_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'When the group object was created.',
        }),
      ),
      modified_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'When the group object was last modified.',
        }),
      ),
    }),
  ],
  {
    title: 'Group',
    description:
      'A standard representation of a group, as returned from any\ngroup API endpoints by default.',
  },
)

export const GroupFullSchema = t.Intersect(
  [
    GroupSchema,
    t.Object({
      provenance: t.Optional(
        t.String({
          maxLength: 255,
          example: 'Active Directory',
          description:
            'Keeps track of which external source this group is\ncoming from (e.g. "Active Directory", "Google Groups",\n"Facebook Groups").  Setting this will\nalso prevent Box users from editing the group name\nand its members directly via the Box web application.\nThis is desirable for one-way syncing of groups.',
        }),
      ),
      external_sync_identifier: t.Optional(
        t.String({
          example: 'AD:123456',
          description:
            'An arbitrary identifier that can be used by\nexternal group sync tools to link this Box Group to\nan external group. Example values of this field\ncould be an Active Directory Object ID or a Google\nGroup ID.  We recommend you use of this field in\norder to avoid issues when group names are updated in\neither Box or external systems.',
        }),
      ),
      description: t.Optional(
        t.String({
          maxLength: 255,
          example: 'Support Group - as imported from Active Directory',
          description: 'Human readable description of the group.',
        }),
      ),
      invitability_level: t.Optional(
        t.UnionEnum(['admins_only', 'admins_and_members', 'all_managed_users'], {
          example: 'admins_only',
          description:
            "Specifies who can invite the group to collaborate\non items.\n\nWhen set to `admins_only` the enterprise admin, co-admins,\nand the group's admin can invite the group.\n\nWhen set to `admins_and_members` all the admins listed\nabove and group members can invite the group.\n\nWhen set to `all_managed_users` all managed users in the\nenterprise can invite the group.",
          default: undefined,
        }),
      ),
      member_viewability_level: t.Optional(
        t.UnionEnum(['admins_only', 'admins_and_members', 'all_managed_users'], {
          example: 'admins_only',
          description:
            "Specifies who can view the members of the group\n(Get Memberships for Group).\n\n* `admins_only` - the enterprise admin, co-admins, group's\n  group admin.\n* `admins_and_members` - all admins and group members.\n* `all_managed_users` - all managed users in the\n  enterprise.",
          default: undefined,
        }),
      ),
      permissions: t.Optional(
        t.Intersect([
          t.Object(
            {
              can_invite_as_collaborator: t.Optional(
                t.Boolean({
                  example: true,
                  description:
                    'Specifies if the user can invite the group to collaborate on any items.',
                }),
              ),
            },
            { description: 'The permissions that the authenticated user has for a group.' },
          ),
          t.Unknown(),
        ]),
      ),
    }),
  ],
  {
    title: 'Group (Full)',
    description:
      'Groups contain a set of users, and can be used in place of\nusers in some operations, such as collaborations.',
  },
)

export const GroupMembershipSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '11446498',
        description: 'The unique identifier for this group membership.',
      }),
    ),
    type: t.Optional(
      t.Literal('group_membership', {
        example: 'group_membership',
        description: 'The value will always be `group_membership`.',
      }),
    ),
    user: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
    group: t.Optional(t.Intersect([GroupMiniSchema, t.Unknown()])),
    role: t.Optional(
      t.UnionEnum(['member', 'admin'], {
        example: 'member',
        description: 'The role of the user in the group.',
        default: undefined,
      }),
    ),
    created_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'The time this membership was created.',
      }),
    ),
    modified_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'The time this membership was last modified.',
      }),
    ),
  },
  {
    title: 'Group membership',
    description: 'Membership is used to signify that a user is part of a\ngroup.',
  },
)

export const GroupMembershipsSchema = t.Intersect(
  [
    t.Object(
      {
        total_count: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 5000,
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          }),
        ),
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        offset: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 2000,
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          }),
        ),
        order: t.Optional(
          t.Array(
            t.Object(
              {
                by: t.Optional(
                  t.String({ example: 'type', description: 'The field to order by.' }),
                ),
                direction: t.Optional(
                  t.UnionEnum(['ASC', 'DESC'], {
                    example: 'ASC',
                    description: 'The direction to order by, either ascending or descending.',
                    default: undefined,
                  }),
                ),
              },
              { description: 'The order in which a pagination is ordered.' },
            ),
            {
              description:
                'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            },
          ),
        ),
      },
      { description: 'The part of an API response that describes pagination.' },
    ),
    t.Object({
      entries: t.Optional(
        t.Array(GroupMembershipSchema, { description: 'A list of group memberships.' }),
      ),
    }),
  ],
  { title: 'Group memberships', description: 'A list of group memberships.' },
)

export const GroupsSchema = t.Intersect(
  [
    t.Object(
      {
        total_count: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 5000,
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          }),
        ),
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        offset: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 2000,
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          }),
        ),
        order: t.Optional(
          t.Array(
            t.Object(
              {
                by: t.Optional(
                  t.String({ example: 'type', description: 'The field to order by.' }),
                ),
                direction: t.Optional(
                  t.UnionEnum(['ASC', 'DESC'], {
                    example: 'ASC',
                    description: 'The direction to order by, either ascending or descending.',
                    default: undefined,
                  }),
                ),
              },
              { description: 'The order in which a pagination is ordered.' },
            ),
            {
              description:
                'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            },
          ),
        ),
      },
      { description: 'The part of an API response that describes pagination.' },
    ),
    t.Object({
      entries: t.Optional(t.Array(GroupFullSchema, { description: 'A list of groups.' })),
    }),
  ],
  { title: 'Groups', description: 'A list of groups.' },
)

export const IntegrationMappingBaseSchema = t.Object(
  {
    id: t.String({
      example: '12345',
      description:
        'A unique identifier of a folder mapping\n(part of a composite key together\nwith `integration_type`).',
    }),
    type: t.Literal('integration_mapping', {
      example: 'integration_mapping',
      description: 'Mapping type.',
    }),
  },
  {
    title: 'Integration mapping',
    description: 'A base representation of an\nintegration mapping object.',
  },
)

export const IntegrationMappingSlackOptionsSchema = t.Object(
  {
    is_access_management_disabled: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Indicates whether or not channel member\naccess to the underlying box item\nshould be automatically managed.\nDepending on type of channel, access is managed\nthrough creating collaborations or shared links.',
      }),
    ),
  },
  {
    title: 'Integration mapping options for type Slack',
    description: 'The schema for an integration mapping options object for Slack type.',
  },
)

export const UserIntegrationMappingsSchema = t.Intersect(
  [
    UserBaseSchema,
    t.Object({
      name: t.Optional(
        t.String({
          maxLength: 50,
          example: 'Aaron Levie',
          description: 'The display name of this user.',
        }),
      ),
      login: t.Optional(
        t.String({
          format: 'email',
          example: 'ceo@example.com',
          description: 'The primary email address of this user.',
        }),
      ),
    }),
  ],
  {
    title: 'User (Integration Mappings)',
    description:
      'A user representation for integration mappings\nAPI purposes. Fields name and login are not required.',
  },
)

export const IntegrationMappingPartnerItemSlackSchema = t.Object(
  {
    type: t.Literal('channel', {
      example: 'channel',
      description: 'Type of the mapped item referenced in `id`.',
    }),
    id: t.String({
      example: 'C12378991223',
      description: 'ID of the mapped item (of type referenced in `type`).',
    }),
    slack_workspace_id: t.Optional(
      t.Union([
        t.String({
          example: 'T12352314',
          description:
            'ID of the Slack workspace with which the item is associated. Use this parameter if Box for Slack is installed at a workspace level. Do not use `slack_org_id` at the same time.',
        }),
        t.Null(),
      ]),
    ),
    slack_org_id: t.Optional(
      t.Union([
        t.String({
          example: 'E1234567',
          description:
            'ID of the Slack org with which the item is associated. Use this parameter if Box for Slack is installed at the org level. Do not use `slack_workspace_id` at the same time.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Integration mapping mapped item schema for type Slack',
    description:
      'The schema for an integration mapping mapped item object for type Slack.\n\nDepending if Box for Slack is installed at the org or workspace level,\nprovide **either** `slack_org_id` **or** `slack_workspace_id`.\nDo not use both parameters at the same time.',
  },
)

export const IntegrationMappingSchema = t.Intersect(
  [
    IntegrationMappingBaseSchema,
    t.Object({
      integration_type: t.Optional(
        t.Literal('slack', {
          example: 'slack',
          description:
            'Identifies the Box partner app,\nwith which the mapping is associated.\nCurrently only supports Slack.\n(part of the composite key together with `id`).',
        }),
      ),
      is_manually_created: t.Optional(
        t.Boolean({
          example: true,
          description:
            'Identifies whether the mapping has\nbeen manually set\n(as opposed to being automatically created).',
        }),
      ),
      options: t.Optional(IntegrationMappingSlackOptionsSchema),
      created_by: t.Optional(UserIntegrationMappingsSchema),
      modified_by: t.Optional(UserIntegrationMappingsSchema),
      partner_item: t.Optional(IntegrationMappingPartnerItemSlackSchema),
      box_item: t.Optional(FolderMiniSchema),
      created_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'When the integration mapping object was created.',
        }),
      ),
      modified_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'When the integration mapping object was last modified.',
        }),
      ),
    }),
  ],
  {
    title: 'Integration mapping Slack',
    description: 'A Slack specific representation of an integration\nmapping object.',
  },
)

export const IntegrationMappingBoxItemSlackSchema = t.Object(
  {
    type: t.Literal('folder', {
      example: 'folder',
      description: 'Type of the mapped item referenced in `id`.',
    }),
    id: t.String({
      example: '1234567891',
      description: 'ID of the mapped item (of type referenced in `type`).',
    }),
  },
  {
    title: 'Integration mapping Box item schema for type Slack',
    description: 'The schema for an integration mapping Box item object for type Slack.',
  },
)

export const IntegrationMappingPartnerItemTeamsSchema = t.Object(
  {
    type: t.UnionEnum(['channel', 'team'], {
      example: 'channel',
      description: 'Type of the mapped item referenced in `id`.',
      default: undefined,
    }),
    id: t.String({
      example: '19%ABCD-Avgfggkggyftdtfgghjhkhkhh%40thread:tacv2',
      description: 'ID of the mapped item (of type referenced in `type`).',
    }),
    tenant_id: t.String({
      example: 'abcd-defg-1235-7890',
      description: 'ID of the tenant that is registered with Microsoft Teams.',
    }),
  },
  {
    title: 'Integration mapping mapped item schema for type Teams',
    description: 'The schema for an integration mapping mapped item object for type Teams.',
  },
)

export const IntegrationMappingPartnerItemTeamsCreateRequestSchema = t.Object(
  {
    type: t.UnionEnum(['channel', 'team'], {
      example: 'channel',
      description: 'Type of the mapped item referenced in `id`.',
      default: undefined,
    }),
    id: t.String({
      example: '19%ABCD-Avgfggkggyftdtfgghjhkhkhh%40thread:tacv2',
      description: 'ID of the mapped item (of type referenced in `type`).',
    }),
    tenant_id: t.String({
      example: 'abcd-defg-1235-7890',
      description: 'ID of the tenant that is registered with Microsoft Teams.',
    }),
    team_id: t.String({
      example: 'hjgjgjg-bhhj-564a-b643-hghgj685u',
      description: 'ID of the team that is registered with Microsoft Teams.',
    }),
  },
  {
    title: 'Integration mapping mapped item schema for type Teams',
    description: 'The schema for an integration mapping mapped item object for type Teams.',
  },
)

export const IntegrationMappingsSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
              description: 'The marker for the start of the next page of results.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    t.Object({
      entries: t.Optional(
        t.Array(IntegrationMappingSchema, { description: 'A list of integration mappings.' }),
      ),
    }),
  ],
  { title: 'Integration mappings Slack', description: 'A list of integration mapping\nobjects.' },
)

export const IntegrationMappingSlackCreateRequestSchema = t.Object(
  {
    partner_item: IntegrationMappingPartnerItemSlackSchema,
    box_item: IntegrationMappingBoxItemSlackSchema,
    options: t.Optional(IntegrationMappingSlackOptionsSchema),
  },
  {
    title: 'Create Slack integration mapping request',
    description: 'A request to create a Slack Integration Mapping object.',
  },
)

export const IntegrationMappingTeamsSchema = t.Intersect(
  [
    IntegrationMappingBaseSchema,
    t.Object({
      integration_type: t.Optional(
        t.Literal('teams', {
          example: 'teams',
          description:
            'Identifies the Box partner app,\nwith which the mapping is associated.\nSupports Slack and Teams.\n(part of the composite key together with `id`).',
        }),
      ),
      is_overridden_by_manual_mapping: t.Optional(
        t.Boolean({
          example: true,
          description:
            'Identifies whether the mapping has\nbeen manually set by the team owner from UI for channels\n(as opposed to being automatically created).',
        }),
      ),
      partner_item: t.Optional(IntegrationMappingPartnerItemTeamsSchema),
      box_item: t.Optional(t.Intersect([FolderReferenceSchema, t.Unknown()])),
      created_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'When the integration mapping object was created.',
        }),
      ),
      modified_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'When the integration mapping object was last modified.',
        }),
      ),
    }),
  ],
  {
    title: 'Integration mapping Teams',
    description: 'A Microsoft Teams specific representation of an integration\nmapping object.',
  },
)

export const IntegrationMappingsTeamsSchema = t.Object({
  entries: t.Optional(
    t.Array(IntegrationMappingTeamsSchema, { description: 'A list of integration mappings.' }),
  ),
})

export const IntegrationMappingTeamsCreateRequestSchema = t.Object(
  {
    partner_item: IntegrationMappingPartnerItemTeamsCreateRequestSchema,
    box_item: t.Intersect([FolderReferenceSchema, t.Unknown()]),
  },
  {
    title: 'Create teams integration mapping request',
    description: 'A request to create a Teams Integration Mapping object.',
  },
)

export const InviteSchema = t.Object(
  {
    id: t.String({ example: '11446498', description: 'The unique identifier for this invite.' }),
    type: t.Literal('invite', {
      example: 'invite',
      description: 'The value will always be `invite`.',
    }),
    invited_to: t.Optional(
      t.Object(
        {
          id: t.Optional(
            t.String({
              example: '11446498',
              description: 'The unique identifier for this enterprise.',
            }),
          ),
          type: t.Optional(
            t.Literal('enterprise', {
              example: 'enterprise',
              description: 'The value will always be `enterprise`.',
            }),
          ),
          name: t.Optional(
            t.String({ example: 'Acme Inc.', description: 'The name of the enterprise.' }),
          ),
        },
        { title: 'Enterprise', description: 'A representation of a Box enterprise.' },
      ),
    ),
    actionable_by: t.Optional(UserMiniSchema),
    invited_by: t.Optional(UserMiniSchema),
    status: t.Optional(t.String({ example: 'pending', description: 'The status of the invite.' })),
    created_at: t.Optional(
      t.Date({ example: '2012-12-12T10:53:43-08:00', description: 'When the invite was created.' }),
    ),
    modified_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'When the invite was modified.',
      }),
    ),
    auto_roll_in_at: t.Optional(
      t.Union([
        t.Date({
          example: '2012-12-26T00:00:00-08:00',
          description:
            'The date and time when the user is added to the enterprise\nautomatically, or `null` if the user has to accept the invite.',
        }),
        t.Null(),
      ]),
    ),
    is_auto_roll_in: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether the user is added to the enterprise automatically, without\nhaving to accept the invite. When `true`, `auto_roll_in_at` contains\nthe date and time of the roll-in.',
      }),
    ),
  },
  { title: 'Invite', description: 'An invite for a user to an enterprise.' },
)

export const ItemsOffsetPaginatedSchema = t.Intersect(
  [
    t.Object(
      {
        total_count: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 5000,
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          }),
        ),
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        offset: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 2000,
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          }),
        ),
        order: t.Optional(
          t.Array(
            t.Object(
              {
                by: t.Optional(
                  t.String({ example: 'type', description: 'The field to order by.' }),
                ),
                direction: t.Optional(
                  t.UnionEnum(['ASC', 'DESC'], {
                    example: 'ASC',
                    description: 'The direction to order by, either ascending or descending.',
                    default: undefined,
                  }),
                ),
              },
              { description: 'The order in which a pagination is ordered.' },
            ),
            {
              description:
                'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            },
          ),
        ),
      },
      { description: 'The part of an API response that describes pagination.' },
    ),
    t.Object({
      entries: t.Optional(t.Array(ItemSchema, { description: 'The items in this collection.' })),
    }),
  ],
  {
    title: 'Items',
    description: 'A list of files, folders, and web links in\ntheir mini representation.',
  },
)

export const KeywordSkillCardSchema = t.Object(
  {
    created_at: t.Optional(
      t.Date({
        example: '2018-04-13T13:53:23-07:00',
        description: 'The optional date and time this card was created at.',
      }),
    ),
    type: t.Literal('skill_card', {
      example: 'skill_card',
      description: 'The value will always be `skill_card`.',
    }),
    skill_card_type: t.Literal('keyword', {
      example: 'keyword',
      description: 'The value will always be `keyword`.',
    }),
    skill_card_title: t.Optional(
      t.Object(
        {
          code: t.Optional(
            t.String({ example: 'labels', description: 'An optional identifier for the title.' }),
          ),
          message: t.String({
            example: 'Labels',
            description: 'The actual title to show in the UI.',
          }),
        },
        { description: 'The title of the card.' },
      ),
    ),
    skill: t.Object(
      {
        type: t.Literal('service', {
          example: 'service',
          description: 'The value will always be `service`.',
        }),
        id: t.String({
          example: 'image-recognition-service',
          description:
            'A custom identifier that represent the service that\napplied this metadata.',
        }),
      },
      { description: 'The service that applied this metadata.' },
    ),
    invocation: t.Object(
      {
        type: t.Literal('skill_invocation', {
          example: 'skill_invocation',
          description: 'The value will always be `skill_invocation`.',
        }),
        id: t.String({
          example: 'image-recognition-service-123',
          description:
            'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
        }),
      },
      {
        description:
          'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
      },
    ),
    entries: t.Array(
      t.Object(
        {
          text: t.Optional(
            t.String({ example: 'keyword1', description: 'The text of the keyword.' }),
          ),
        },
        { description: 'An entry in the `entries` attribute of a metadata card.' },
      ),
      { description: 'A list of entries in the metadata card.' },
    ),
  },
  { title: 'Keyword Skill Card', description: 'A skill card that contains a set of keywords.' },
)

export const LegalHoldPolicySchema = t.Intersect(
  [
    LegalHoldPolicyMiniSchema,
    t.Object({
      policy_name: t.Optional(
        t.String({
          maxLength: 254,
          example: 'Policy 4',
          description: 'Name of the legal hold policy.',
        }),
      ),
      description: t.Optional(
        t.String({
          maxLength: 500,
          example: 'Postman created policy',
          description:
            'Description of the legal hold policy. Optional\nproperty with a 500 character limit.',
        }),
      ),
      status: t.Optional(
        t.UnionEnum(['active', 'applying', 'releasing', 'released'], {
          example: 'active',
          description:
            "Possible values:\n* 'active' - the policy is not in a transition state.\n* 'applying' - that the policy is in the process of\n  being applied.\n* 'releasing' - that the process is in the process\n  of being released.\n* 'released' - the policy is no longer active.",
          default: undefined,
        }),
      ),
      assignment_counts: t.Optional(
        t.Object(
          {
            user: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 1,
                description:
                  'The number of users this policy is applied to with the `access` type assignment.',
              }),
            ),
            folder: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 2,
                description: 'The number of folders this policy is applied to.',
              }),
            ),
            file: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 3,
                description: 'The number of files this policy is applied to.',
              }),
            ),
            file_version: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 4,
                description: 'The number of file versions this policy is applied to.',
              }),
            ),
            ownership: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 5,
                description:
                  'The number of users this policy is applied to with the `ownership` type assignment.',
              }),
            ),
            interactions: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 6,
                description:
                  'The number of users this policy is applied to with the `interactions` type assignment.',
              }),
            ),
            metadata_template: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 1,
                description: 'The number of metadata templates this policy is applied to.',
              }),
            ),
          },
          { description: 'Counts of assignments within a legal hold policy by item type.' },
        ),
      ),
      created_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
      created_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'When the legal hold policy object was created.',
        }),
      ),
      modified_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description:
            'When the legal hold policy object was modified.\nDoes not update when assignments are added or removed.',
        }),
      ),
      deleted_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description:
            "When the policy release request was sent. (Because\nit can take time for a policy to fully delete, this\nisn't quite the same time that the policy is fully deleted).\n\nIf `null`, the policy was not deleted.",
        }),
      ),
      filter_started_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description:
            'User-specified, optional date filter applies to\nCustodian assignments only.',
        }),
      ),
      filter_ended_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description:
            'User-specified, optional date filter applies to\nCustodian assignments only.',
        }),
      ),
      release_notes: t.Optional(
        t.String({
          maxLength: 500,
          example: 'Example',
          description: 'Optional notes about why the policy was created.',
        }),
      ),
    }),
  ],
  {
    title: 'Legal hold policy',
    description:
      'Legal Hold Policy information describes the basic\ncharacteristics of the Policy, such as name, description,\nand filter dates.',
  },
)

export const LegalHoldPoliciesSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
              description: 'The marker for the start of the next page of results.',
            }),
            t.Null(),
          ]),
        ),
        prev_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih',
              description: 'The marker for the start of the previous page of results.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    t.Object({
      entries: t.Optional(
        t.Array(LegalHoldPolicySchema, { description: 'A list of legal hold policies.' }),
      ),
    }),
  ],
  { title: 'Legal hold policies', description: 'A list of legal hold policies.' },
)

export const LegalHoldPolicyAssignmentsSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
              description: 'The marker for the start of the next page of results.',
            }),
            t.Null(),
          ]),
        ),
        prev_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih',
              description: 'The marker for the start of the previous page of results.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    t.Object({
      entries: t.Optional(
        t.Array(LegalHoldPolicyAssignmentSchema, {
          description: 'A list of legal hold\npolicy assignments.',
        }),
      ),
    }),
  ],
  {
    title: 'Legal hold policy assignments',
    description: 'A list of legal hold policies assignments.',
  },
)

export const MetadataCascadePolicySchema = t.Object(
  {
    id: t.String({
      example: '6fd4ff89-8fc1-42cf-8b29-1890dedd26d7',
      description: 'The ID of the metadata cascade policy object.',
    }),
    type: t.Literal('metadata_cascade_policy', {
      example: 'metadata_cascade_policy',
      description: 'The value will always be `metadata_cascade_policy`.',
    }),
    owner_enterprise: t.Optional(
      t.Object(
        {
          type: t.Optional(
            t.Literal('enterprise', {
              example: 'enterprise',
              description: 'The value will always be `enterprise`.',
            }),
          ),
          id: t.Optional(
            t.String({
              example: '690678',
              description: 'The ID of the enterprise that owns the policy.',
            }),
          ),
        },
        { description: 'The enterprise that owns this policy.' },
      ),
    ),
    parent: t.Optional(
      t.Object(
        {
          type: t.Optional(
            t.Literal('folder', {
              example: 'folder',
              description: 'The value will always be `folder`.',
            }),
          ),
          id: t.Optional(
            t.String({
              example: '1234567',
              description: 'The ID of the folder the policy is applied to.',
            }),
          ),
        },
        { description: 'Represent the folder the policy is applied to.' },
      ),
    ),
    scope: t.Optional(
      t.String({
        example: 'enterprise_123456',
        description:
          'The scope of the metadata cascade policy can either be `global` or\n`enterprise_*`. The `global` scope is used for policies that are\navailable to any Box enterprise. The `enterprise_*` scope represents\npolicies that have been created within a specific enterprise, where `*`\nwill be the ID of that enterprise.',
      }),
    ),
    templateKey: t.Optional(
      t.String({
        example: 'productInfo',
        description:
          "The key of the template that is cascaded down to the folder's\nchildren.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: https://developer.box.com/reference/get-metadata-templates-enterprise\n[file]: https://developer.box.com/reference/get-files-id-metadata\n[folder]: https://developer.box.com/reference/get-folders-id-metadata",
      }),
    ),
  },
  {
    title: 'Metadata cascade policy',
    description:
      'A metadata cascade policy automatically applies a metadata template instance\nto all the files and folders within the targeted folder.',
  },
)

export const MetadataCascadePoliciesSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
              description: 'The marker for the start of the next page of results.',
            }),
            t.Null(),
          ]),
        ),
        prev_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih',
              description: 'The marker for the start of the previous page of results.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    t.Object({
      entries: t.Optional(
        t.Array(MetadataCascadePolicySchema, {
          description: 'A list of metadata cascade policies.',
        }),
      ),
    }),
  ],
  { title: 'Metadata cascade policies', description: 'A list of metadata cascade policies.' },
)

export const MetadataErrorSchema = t.Object(
  {
    code: t.Optional(
      t.String({ example: 'bad_request', description: 'A Box-specific error code.' }),
    ),
    message: t.Optional(
      t.String({
        example: 'Encountered invalid value for template field key=someKey field type=properties',
        description: 'A short message describing the error.',
      }),
    ),
    request_id: t.Optional(
      t.String({
        example: 'abcdef123456',
        description:
          'A unique identifier for this response, which can be used\nwhen contacting Box support.',
      }),
    ),
  },
  { title: 'Metadata Error', description: 'A generic metadata operation error.' },
)

export const MetadataFieldFilterDateRangeSchema = t.Object(
  {
    lt: t.Optional(
      t.Date({
        example: '2017-08-01T00:00:00Z',
        description:
          'Specifies the (inclusive) upper bound for the metadata field\nvalue. The value of a field must be lower than (`lt`) or\nequal to this value for the search query to match this\ntemplate.',
      }),
    ),
    gt: t.Optional(
      t.Date({
        example: '2016-08-01T00:00:00Z',
        description:
          'Specifies the (inclusive) lower bound for the metadata field\nvalue. The value of a field must be greater than (`gt`) or\nequal to this value for the search query to match this\ntemplate.',
      }),
    ),
  },
  {
    title: 'Metadata field filter (date range)',
    description:
      'Specifies which `date` field on the template to filter the search\nresults by, specifying a range of dates that can match.',
  },
)

export const MetadataFieldFilterFloatRangeSchema = t.Object(
  {
    lt: t.Optional(
      t.Number({
        example: 200000,
        description:
          'Specifies the (inclusive) upper bound for the metadata field\nvalue. The value of a field must be lower than (`lt`) or\nequal to this value for the search query to match this\ntemplate.',
      }),
    ),
    gt: t.Optional(
      t.Number({
        example: 100000,
        description:
          'Specifies the (inclusive) lower bound for the metadata field\nvalue. The value of a field must be greater than (`gt`) or\nequal to this value for the search query to match this\ntemplate.',
      }),
    ),
  },
  {
    title: 'Metadata field filter (float range)',
    description:
      'Specifies which `float` field on the template to filter the search\nresults by, specifying a range of values that can match.',
  },
)

export const MetadataFilterValueSchema = t.Union(
  [
    t.String(),
    t.Number(),
    t.Array(t.String(), {
      example: ['online', 'enterprise'],
      title: 'Metadata field filter (multi-select)',
      description:
        'Specifies the values to match for a `multiSelect` metadata\nfield. When performing a search, the query will essentially\nperform an `OR` operation to match any template where any of\nthe provided values match this field.',
    }),
    MetadataFieldFilterFloatRangeSchema,
    MetadataFieldFilterDateRangeSchema,
  ],
  { title: 'Metadata filter value', description: 'A value of metadata filter.' },
)

export const MetadataFilterSchema = t.Object(
  {
    scope: t.Optional(
      t.UnionEnum(['global', 'enterprise', 'enterprise_{enterprise_id}'], {
        example: 'enterprise',
        description:
          'Specifies the scope of the template to filter search results by.\n\nThis will be `enterprise_{enterprise_id}` for templates defined\nfor use in this enterprise, and `global` for general templates\nthat are available to all enterprises using Box.',
        default: undefined,
      }),
    ),
    templateKey: t.Optional(
      t.String({
        example: 'contract',
        description:
          "The key of the template used to filter search results.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: https://developer.box.com/reference/get-metadata-templates-enterprise\n[file]: https://developer.box.com/reference/get-files-id-metadata\n[folder]: https://developer.box.com/reference/get-folders-id-metadata",
      }),
    ),
    filters: t.Optional(
      t.Record(t.String(), t.Intersect([MetadataFilterValueSchema, t.Unknown(), t.Unknown()]), {
        example: { category: 'online' },
        description:
          'Specifies which fields on the template to filter the search\nresults by. When more than one field is specified, the query\nperforms a logical `AND` to ensure that the instance of the\ntemplate matches each of the fields specified.',
      }),
    ),
  },
  {
    title: 'Metadata filter',
    description: 'A metadata template used to filter the search results.',
  },
)

export const MetadataInstanceValueSchema = t.Union(
  [
    t.String(),
    t.Integer({ maximum: 9007199254740991 }),
    t.Number({ format: 'float' }),
    t.Array(t.String()),
  ],
  {
    example: 'reviewed',
    title: 'Metadata Instance Value',
    description:
      'The value to be set or tested.\n\nRequired for `add`, `replace`, and `test` operations. For `add`,\nif the value exists already the previous value will be overwritten\nby the new value. For `replace`, the value must exist before\nreplacing.\n\nFor `test`, the existing value at the `path` location must match\nthe specified value.',
  },
)

export const MetadataQuerySchema = t.Object(
  {
    from: t.String({
      example: 'enterprise_123456.someTemplate',
      description:
        'Specifies the template used in the query. Must be in the form\n`scope.templateKey`. Not all templates can be used in this field,\nmost notably the built-in, Box-provided classification templates\ncan not be used in a query.',
    }),
    query: t.Optional(
      t.String({
        example: 'value >= :amount',
        description:
          'The query to perform. A query is a logical expression that is very similar\nto a SQL `SELECT` statement. Values in the search query can be turned into\nparameters specified in the `query_param` arguments list to prevent having\nto manually insert search values into the query string.\n\nFor example, a value of `:amount` would represent the `amount` value in\n`query_params` object.',
      }),
    ),
    query_params: t.Optional(
      t.Record(t.String(), t.Intersect([t.Unknown(), t.Unknown(), t.Unknown()]), {
        example: { amount: '100' },
        description:
          'Set of arguments corresponding to the parameters specified in the\n`query`. The type of each parameter used in the `query_params` must match\nthe type of the corresponding metadata template field.',
      }),
    ),
    ancestor_folder_id: t.String({
      example: '0',
      description:
        'The ID of the folder that you are restricting the query to. A\nvalue of zero will return results from all folders you have access\nto. A non-zero value will only return results found in the folder\ncorresponding to the ID or in any of its subfolders.',
    }),
    order_by: t.Optional(
      t.Array(
        t.Object(
          {
            field_key: t.Optional(
              t.String({
                example: 'amount',
                description:
                  'The metadata template field to order by.\n\nThe `field_key` represents the `key` value of a field from the\nmetadata template being searched for.',
              }),
            ),
            direction: t.Optional(
              t.UnionEnum(['ASC', 'DESC', 'asc', 'desc'], {
                example: 'asc',
                description:
                  'The direction to order by, either ascending or descending.\n\nThe `ordering` direction must be the same for each item in the\narray.',
                default: undefined,
              }),
            ),
          },
          {
            description:
              'An object representing one of the metadata template fields to sort the\nmetadata query results by.',
          },
        ),
        {
          description:
            'A list of template fields and directions to sort the metadata query\nresults by.\n\nThe ordering `direction` must be the same for each item in the array.',
        },
      ),
    ),
    limit: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 100,
        example: 50,
        description:
          'A value between 0 and 100 that indicates the maximum number of results\nto return for a single request. This only specifies a maximum\nboundary and will not guarantee the minimum number of results\nreturned.',
        default: 100,
      }),
    ),
    marker: t.Optional(
      t.String({
        example:
          'AAAAAmVYB1FWec8GH6yWu2nwmanfMh07IyYInaa7DZDYjgO1H4KoLW29vPlLY173OKsci6h6xGh61gG73gnaxoS+o0BbI1/h6le6cikjlupVhASwJ2Cj0tOD9wlnrUMHHw3/ISf+uuACzrOMhN6d5fYrbidPzS6MdhJOejuYlvsg4tcBYzjauP3+VU51p77HFAIuObnJT0ff',
        description: 'Marker to use for requesting the next page.',
      }),
    ),
    fields: t.Optional(
      t.Array(t.String(), {
        example: [
          'extension',
          'created_at',
          'item_status',
          'metadata.enterprise_1234.contracts',
          'metadata.enterprise_1234.regions.location',
        ],
        description:
          'By default, this endpoint returns only the most basic info about the items for\nwhich the query matches. This attribute can be used to specify a list of\nadditional attributes to return for any item, including its metadata.\n\nThis attribute takes a list of item fields, metadata template identifiers,\nor metadata template field identifiers.\n\nFor example:\n\n* `created_by` will add the details of the user who created the item to\nthe response.\n* `metadata.<scope>.<templateKey>` will return the mini-representation\nof the metadata instance identified by the `scope` and `templateKey`.\n* `metadata.<scope>.<templateKey>.<field>` will return all the mini-representation\nof the metadata instance identified by the `scope` and `templateKey` plus\nthe field specified by the `field` name. Multiple fields for the same\n`scope` and `templateKey` can be defined.',
      }),
    ),
  },
  {
    title: 'Metadata query search request',
    description:
      'Create a search using SQL-like syntax to return items that match specific\nmetadata.',
  },
)

export const MetadataQueryResultItemSchema = t.Union([FileFullSchema, FolderFullSchema], {
  title: 'Metadata query search result item',
  description: 'The mini representation of a file or folder.',
})

export const MetadataQueryResultsSchema = t.Object(
  {
    entries: t.Optional(
      t.Array(MetadataQueryResultItemSchema, {
        description:
          'The mini representation of the files and folders that match the search\nterms.\n\nBy default, this endpoint returns only the most basic info about the\nitems. To get additional fields for each item, including any of the\nmetadata, use the `fields` attribute in the query.',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 100,
        description:
          'The limit that was used for this search. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
        default: 100,
      }),
    ),
    next_marker: t.Optional(
      t.String({
        example:
          '0!-M7487OpVfBTNBV-XsQjU50gQFlbFFu5nArMWD7Ck61GH_Qo40M1S2xN5zWZPBzEjaQS1SOjJiQoo5BsXEl1bCVLRZ2pTqo4SKp9tyqzWQK2L51KR_nC1EgF5I_TJSFw7uO2Bx4HweGETOjh5_2oPSWw5iMkM-OvGApeR0lGFO48FDKoyzJyLgz5aogxoKd8VE09CesOOnTnmZvrW0puylDc-hFjY5YLmWFBKox3SOWiSDwKFkmZGNHyjEzza1nSwbZg6CYsAdGsDwGJhuCeTNsFzP5Mo5qx9wMloS0lSPuf2CcBInbIJzl2CKlXF3FvqhANttpm2nzdBTQRSoJyJnjVBpf4Q_HjV2eb4KIZBBlLy067UCVdv2AAWQFd5E2i6s1YiGRTtgMEZntOSUYD4IYLMWWm5Ra7ke_SP32SL3GSjbBQYIyCVQ..',
        description: 'The marker for the start of the next page of results.',
      }),
    ),
  },
  {
    title: 'Metadata query search results',
    description: 'A page of files and folders that matched the metadata query.',
  },
)

export const MetadatasSchema = t.Object(
  {
    entries: t.Optional(
      t.Array(MetadataSchema, {
        description: 'A list of metadata instances, as applied to this file or folder.',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description: 'The limit that was used for this page of results.',
      }),
    ),
  },
  {
    title: 'Metadata instances',
    description: 'A list of metadata instances that have been applied to a file or folder.',
  },
)

export const MetadataTaxonomyLevelSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        example: 'Continent',
        description: 'The display name of the level as it is shown to the user.',
      }),
    ),
    description: t.Optional(
      t.String({ example: 'Continent', description: 'A description of the level.' }),
    ),
    level: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description:
          'An index of the level within the taxonomy. Levels are indexed starting from 1.',
      }),
    ),
  },
  {
    title: 'Metadata taxonomy level',
    description:
      'A level in the metadata taxonomy represents a hierarchical category \nwithin the taxonomy structure.',
  },
)

export const MetadataTaxonomySchema = t.Object(
  {
    id: t.String({
      example: '822227e0-47a5-921b-88a8-494760b2e6d2',
      description: 'A unique identifier of the metadata taxonomy.',
    }),
    key: t.Optional(
      t.String({
        pattern: '^[a-zA-Z_][-a-zA-Z0-9_]*$',
        maxLength: 256,
        example: 'geography',
        description:
          'A unique identifier of the metadata taxonomy. The identifier must be unique within \nthe namespace to which it belongs.',
      }),
    ),
    displayName: t.String({
      maxLength: 4096,
      example: 'Geography',
      description:
        'The display name of the metadata taxonomy. This can be seen in the Box web app.',
    }),
    namespace: t.String({
      maxLength: 4096,
      example: 'enterprise_123456',
      description: 'A namespace that the metadata taxonomy is associated with.',
    }),
    levels: t.Optional(
      t.Array(MetadataTaxonomyLevelSchema, { description: 'Levels of the metadata taxonomy.' }),
    ),
  },
  {
    title: 'Metadata taxonomy',
    description: 'A taxonomy object for metadata that can be used in metadata templates.',
  },
)

export const MetadataTaxonomiesSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
              description: 'The marker for the start of the next page of results.',
            }),
            t.Null(),
          ]),
        ),
        prev_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih',
              description: 'The marker for the start of the previous page of results.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    t.Object({
      entries: t.Optional(
        t.Array(MetadataTaxonomySchema, { description: 'A list of metadata taxonomies.' }),
      ),
    }),
  ],
  { title: 'Metadata taxonomies', description: 'A list of metadata taxonomies.' },
)

export const MetadataTaxonomyAncestorSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '14d3d433-c77f-49c5-b146-9dea370f6e32',
        description: 'A unique identifier of the metadata taxonomy node.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        example: 'France',
        description: 'The display name of the metadata taxonomy node.',
      }),
    ),
    level: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        description: 'An index of the level to which the node belongs.',
      }),
    ),
  },
  {
    title: 'Metadata taxonomy ancestor',
    description: 'A node object in the metadata taxonomy that represents an ancestor.',
  },
)

export const MetadataTaxonomyLevelsSchema = t.Object({
  entries: t.Optional(
    t.Array(MetadataTaxonomyLevelSchema, { description: 'An array of all taxonomy levels.' }),
  ),
})

export const MetadataTaxonomyNodeSchema = t.Object(
  {
    id: t.String({
      example: '14d3d433-c77f-49c5-b146-9dea370f6e32',
      description: 'A unique identifier of the metadata taxonomy node.',
    }),
    displayName: t.String({
      example: 'France',
      description: 'The display name of the metadata taxonomy node.',
    }),
    level: t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description: 'An index of the level to which the node belongs.',
    }),
    parentId: t.Optional(
      t.String({
        example: '99df4513-7102-4896-8228-94635ee9d330',
        description: 'The identifier of the parent node.',
      }),
    ),
    nodePath: t.Optional(
      t.Array(t.String(), {
        example: ['99df4513-7102-4896-8228-94635ee9d330'],
        description:
          'An array of identifiers for all ancestor nodes.  \nNot returned for root-level nodes.',
      }),
    ),
    ancestors: t.Optional(
      t.Array(MetadataTaxonomyAncestorSchema, {
        description:
          'An array of objects for all ancestor nodes.  \nNot returned for root-level nodes.',
      }),
    ),
  },
  {
    title: 'Metadata taxonomy node',
    description: 'A node object for metadata taxonomy that can be used in metadata templates.',
  },
)

export const MetadataTaxonomyNodesSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
              description: 'The marker for the start of the next page of results.',
            }),
            t.Null(),
          ]),
        ),
        prev_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih',
              description: 'The marker for the start of the previous page of results.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    t.Object({
      entries: t.Optional(
        t.Array(MetadataTaxonomyNodeSchema, { description: 'A list of metadata taxonomy nodes.' }),
      ),
    }),
  ],
  { title: 'Metadata taxonomy nodes', description: 'A list of metadata taxonomy nodes.' },
)

export const MetadataTemplateSchema = t.Object(
  {
    id: t.String({
      example: '58063d82-4128-7b43-bba9-92f706befcdf',
      description: 'The ID of the metadata template.',
    }),
    type: t.Literal('metadata_template', {
      example: 'metadata_template',
      description: 'The value will always be `metadata_template`.',
    }),
    scope: t.Optional(
      t.String({
        example: 'enterprise_123456',
        description:
          'The scope of the metadata template can either be `global` or\n`enterprise_*`. The `global` scope is used for templates that are\navailable to any Box enterprise. The `enterprise_*` scope represents\ntemplates that have been created within a specific enterprise, where `*`\nwill be the ID of that enterprise.',
      }),
    ),
    templateKey: t.Optional(
      t.String({
        pattern: '^[a-zA-Z_][-a-zA-Z0-9_]*$',
        maxLength: 64,
        example: 'productInfo',
        description:
          'A unique identifier for the template. This identifier is unique across\nthe `scope` of the enterprise to which the metadata template is being\napplied, yet is not necessarily unique across different enterprises.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        maxLength: 4096,
        example: 'Product Info',
        description:
          'The display name of the template. This can be seen in the Box web app\nand mobile apps.',
      }),
    ),
    hidden: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Defines if this template is visible in the Box web app UI, or if\nit is purely intended for usage through the API.',
      }),
    ),
    fields: t.Optional(
      t.Array(
        t.Intersect(
          [
            t.Object(
              {
                type: t.UnionEnum(
                  ['string', 'float', 'date', 'enum', 'multiSelect', 'taxonomy', 'integer'],
                  {
                    example: 'string',
                    description:
                      'The type of field. The basic fields are a `string` field for text, a\n`float` field for numbers, and a `date` fields to present the user with a\ndate-time picker.\n\nAdditionally, metadata templates support an `enum` field for a basic list\nof items, and `multiSelect` field for a similar list of items where the\nuser can select more than one value.\n\nMetadata taxonomies are also supported as a `taxonomy` field type \nwith a specific set of additional properties, which describe its structure.\n\n**Note**: The `integer` value is deprecated.\nIt is still present in the response,\nbut cannot be used in the POST request.',
                    default: undefined,
                  },
                ),
                key: t.String({
                  maxLength: 256,
                  example: 'category',
                  description:
                    'A unique identifier for the field. The identifier must\nbe unique within the template to which it belongs.',
                }),
                displayName: t.String({
                  maxLength: 4096,
                  example: 'Category',
                  description:
                    'The display name of the field as it is shown to the user in the web and\nmobile apps.',
                }),
                description: t.Optional(
                  t.String({
                    maxLength: 4096,
                    example: 'The category',
                    description: 'A description of the field. This is not shown to the user.',
                  }),
                ),
                hidden: t.Optional(
                  t.Boolean({
                    example: true,
                    description:
                      'Whether this field is hidden in the UI for the user and can only be set\nthrough the API instead.',
                  }),
                ),
                options: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        key: t.String({
                          example: 'Category 1',
                          description:
                            'The text value of the option. This represents both the display name of the\noption and the internal key used when updating templates.',
                        }),
                      },
                      {
                        title: 'Metadata Option (Write)',
                        description:
                          'An option for a Metadata Template Field.\n\nOptions only need to be provided for fields of type `enum` and `multiSelect`.\nOptions represent the value(s) a user can select for the field either through\nthe UI or through the API.',
                      },
                    ),
                    {
                      description:
                        'A list of options for this field. This is used in combination with the\n`enum` and `multiSelect` field types.',
                    },
                  ),
                ),
                taxonomyKey: t.Optional(
                  t.String({
                    example: 'locationTaxonomy',
                    description:
                      'The unique key of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
                  }),
                ),
                taxonomyId: t.Optional(
                  t.String({
                    example: '05ece6d7-fec4-4d3f-bfd2-36fd4dddea97',
                    description:
                      'The unique ID of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
                  }),
                ),
                namespace: t.Optional(
                  t.String({
                    example: 'enterprise_123456',
                    description:
                      'The namespace of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
                  }),
                ),
                optionsRules: t.Optional(
                  t.Object(
                    {
                      multiSelect: t.Optional(
                        t.Boolean({
                          example: true,
                          description: 'Whether to allow users to select multiple values.',
                        }),
                      ),
                      selectableLevels: t.Optional(
                        t.Array(t.Integer({ maximum: 9007199254740991 }), {
                          example: [1, 2],
                          description:
                            'An array of integers defining which levels of the taxonomy are\nselectable by users.',
                        }),
                      ),
                    },
                    {
                      description:
                        'An object defining additional rules for the options of the taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
                    },
                  ),
                ),
              },
              {
                title: 'Metadata Field (Read)',
                description:
                  'A field within a metadata template. Fields can be a basic text, date, or\nnumber field, a list of options, or a taxonomy.',
              },
            ),
            t.Object({
              id: t.Optional(
                t.String({
                  example: '822227e0-47a5-921b-88a8-494760b2e6d2',
                  description: 'The unique ID of the metadata template field.',
                }),
              ),
              options: t.Optional(
                t.Array(
                  t.Intersect(
                    [
                      t.Object(
                        {
                          key: t.String({
                            example: 'Category 1',
                            description:
                              'The text value of the option. This represents both the display name of the\noption and the internal key used when updating templates.',
                          }),
                        },
                        {
                          title: 'Metadata Option (Write)',
                          description:
                            'An option for a Metadata Template Field.\n\nOptions only need to be provided for fields of type `enum` and `multiSelect`.\nOptions represent the value(s) a user can select for the field either through\nthe UI or through the API.',
                        },
                      ),
                      t.Object({
                        id: t.Optional(
                          t.String({
                            example: '45dc2849-a4a7-40a9-a751-4a699a589190',
                            description: 'The internal unique identifier of the option.',
                          }),
                        ),
                      }),
                    ],
                    {
                      description:
                        'An option for a Metadata Template Field.\n\nOptions are only present for fields of type `enum` and\n`multiSelect`. Options represent the value(s) a user can\nselect for the field either through the UI or through the API.',
                    },
                  ),
                  {
                    description:
                      'A list of options for this field. This is used in combination\nwith the `enum` and `multiSelect` field types.',
                  },
                ),
              ),
            }),
          ],
          {
            description:
              'A field within a metadata template. Fields can be a basic text, date, or\nnumber field, or a list of options.',
          },
        ),
        {
          description:
            'An ordered list of template fields which are part of the template. Each\nfield can be a regular text field, date field, number field, as well as a\nsingle or multi-select list.',
        },
      ),
    ),
    copyInstanceOnItemCopy: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether or not to include the metadata when a file or folder is copied.',
      }),
    ),
  },
  {
    title: 'Metadata template',
    description: 'A template for metadata that can be applied to files and folders.',
  },
)

export const MetadataTemplatesSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
              description: 'The marker for the start of the next page of results.',
            }),
            t.Null(),
          ]),
        ),
        prev_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih',
              description: 'The marker for the start of the previous page of results.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    t.Object({
      entries: t.Optional(
        t.Array(MetadataTemplateSchema, { description: 'A list of metadata templates.' }),
      ),
    }),
  ],
  { title: 'Metadata templates', description: 'A list of metadata templates.' },
)

export const OAuth2ErrorSchema = t.Object(
  {
    error: t.Optional(
      t.String({ example: 'invalid_client', description: 'The type of the error returned.' }),
    ),
    error_description: t.Optional(
      t.String({
        example: 'The client credentials are not valid',
        description: 'The type of the error returned.',
      }),
    ),
  },
  { title: 'OAuth 2.0 error', description: 'An OAuth 2.0 error.' },
)

export const RoleVariableSchema = t.Object(
  {
    type: t.Literal('variable', { example: 'variable', description: 'Role object type.' }),
    variable_type: t.Literal('collaborator_role', {
      example: 'collaborator_role',
      description: 'The variable type used\nby the object.',
    }),
    variable_value: t.UnionEnum(
      [
        'editor',
        'viewer',
        'previewer',
        'uploader',
        'previewer uploader',
        'viewer uploader',
        'co-owner',
      ],
      {
        example: 'editor',
        description: 'Variable values you can use\nfor the role parameter.',
        default: undefined,
      },
    ),
  },
  {
    title: 'Role variable',
    description: 'Determines if the\nworkflow outcome\naffects a specific\ncollaborator role.',
  },
)

export const OutcomeSchema = t.Object(
  {
    id: t.String({ example: '17363629', description: 'ID of a specific outcome.' }),
    collaborators: t.Optional(t.Intersect([CollaboratorVariableSchema, t.Unknown()])),
    completion_rule: t.Optional(t.Intersect([CompletionRuleVariableSchema, t.Unknown()])),
    file_collaborator_role: t.Optional(t.Intersect([RoleVariableSchema, t.Unknown()])),
    task_collaborators: t.Optional(t.Intersect([CollaboratorVariableSchema, t.Unknown()])),
    role: t.Optional(t.Intersect([RoleVariableSchema, t.Unknown()])),
  },
  { title: 'Outcome', description: 'An instance of an outcome.' },
)

export const PostOAuth2RevokeSchema = t.Object(
  {
    client_id: t.Optional(
      t.String({
        example: 'ly1nj6n11vionaie65emwzk575hnnmrk',
        description: 'The Client ID of the application requesting to revoke the\naccess token.',
      }),
    ),
    client_secret: t.Optional(
      t.String({
        example: 'hOzsTeFlT6ko0dme22uGbQal04SBPYc1',
        description: 'The client secret of the application requesting to revoke\nan access token.',
      }),
    ),
    token: t.Optional(
      t.String({
        example: 'n22JPxrh18m4Y0wIZPIqYZK7VRrsMTWW',
        description: 'The access token to revoke.',
      }),
    ),
  },
  { title: 'Token revocation request', description: 'A request to revoke an OAuth 2.0 token.' },
)

export const PostOAuth2TokenSchema = t.Object(
  {
    grant_type: t.UnionEnum(
      [
        'authorization_code',
        'refresh_token',
        'client_credentials',
        'urn:ietf:params:oauth:grant-type:jwt-bearer',
        'urn:ietf:params:oauth:grant-type:token-exchange',
      ],
      {
        example: 'authorization_code',
        description:
          'The type of request being made, either using a client-side obtained\nauthorization code, a refresh token, a JWT assertion, client credentials\ngrant or another access token for the purpose of downscoping a token.',
        default: undefined,
      },
    ),
    client_id: t.Optional(
      t.String({
        example: 'ly1nj6n11vionaie65emwzk575hnnmrk',
        description:
          'The Client ID of the application requesting an access token.\n\nUsed in combination with `authorization_code`, `client_credentials`, or\n`urn:ietf:params:oauth:grant-type:jwt-bearer` as the `grant_type`.',
      }),
    ),
    client_secret: t.Optional(
      t.String({
        example: 'hOzsTeFlT6ko0dme22uGbQal04SBPYc1',
        description:
          'The client secret of the application requesting an access token.\n\nUsed in combination with `authorization_code`, `client_credentials`, or\n`urn:ietf:params:oauth:grant-type:jwt-bearer` as the `grant_type`.',
      }),
    ),
    code: t.Optional(
      t.String({
        example: 'n22JPxrh18m4Y0wIZPIqYZK7VRrsMTWW',
        description:
          'The client-side authorization code passed to your application by\nBox in the browser redirect after the user has successfully\ngranted your application permission to make API calls on their\nbehalf.\n\nUsed in combination with `authorization_code` as the `grant_type`.',
      }),
    ),
    refresh_token: t.Optional(
      t.String({
        example: 'c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ',
        description:
          'A refresh token used to get a new access token with.\n\nUsed in combination with `refresh_token` as the `grant_type`.',
      }),
    ),
    assertion: t.Optional(
      t.String({
        example: 'xxxxx.yyyyy.zzzzz',
        description:
          'A JWT assertion for which to request a new access token.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:jwt-bearer`\nas the `grant_type`.',
      }),
    ),
    subject_token: t.Optional(
      t.String({
        example: 'c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ',
        description:
          'The token to exchange for a downscoped token. This can be a regular\naccess token, a JWT assertion, or an app token.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
      }),
    ),
    subject_token_type: t.Optional(
      t.Literal('urn:ietf:params:oauth:token-type:access_token', {
        example: 'urn:ietf:params:oauth:token-type:access_token',
        description:
          'The type of `subject_token` passed in.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
      }),
    ),
    actor_token: t.Optional(
      t.String({
        example: 'c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ',
        description:
          'The token used to create an annotator token.\nThis is a JWT assertion.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
      }),
    ),
    actor_token_type: t.Optional(
      t.Literal('urn:ietf:params:oauth:token-type:id_token', {
        example: 'urn:ietf:params:oauth:token-type:id_token',
        description:
          'The type of `actor_token` passed in.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
      }),
    ),
    scope: t.Optional(
      t.String({
        example: 'item_upload item_preview base_explorer',
        description:
          'The space-delimited list of scopes that you want apply to the\nnew access token.\n\nThe `subject_token` will need to have all of these scopes or\nthe call will error with **401 Unauthorized**..',
      }),
    ),
    resource: t.Optional(
      t.String({
        format: 'url',
        example: 'https://api.box.com/2.0/files/123456',
        description: 'Full URL for the file that the token should be generated for.',
      }),
    ),
    box_subject_type: t.Optional(
      t.UnionEnum(['enterprise', 'user'], {
        example: 'enterprise',
        description: 'Used in combination with `client_credentials` as the `grant_type`.',
        default: undefined,
      }),
    ),
    box_subject_id: t.Optional(
      t.String({
        example: '123456789',
        description:
          'Used in combination with `client_credentials` as the `grant_type`.\nValue is determined by `box_subject_type`. If `user` use user ID and if\n`enterprise` use enterprise ID.',
      }),
    ),
    box_shared_link: t.Optional(
      t.String({
        format: 'url',
        example: 'https://cloud.box.com/s/123456',
        description:
          'Full URL of the shared link on the file or folder\nthat the token should be generated for.',
      }),
    ),
  },
  { title: 'Token request', description: 'A request for a new OAuth 2.0 token.' },
)

export const PostOAuth2TokenRefreshAccessTokenSchema = t.Object(
  {
    grant_type: t.Literal('refresh_token', {
      example: 'refresh_token',
      description: 'The type of request being made, in this case a refresh request.',
    }),
    client_id: t.String({
      example: 'ly1nj6n11vionaie65emwzk575hnnmrk',
      description: 'The client ID of the application requesting to refresh the token.',
    }),
    client_secret: t.String({
      example: 'hOzsTeFlT6ko0dme22uGbQal04SBPYc1',
      description: 'The client secret of the application requesting to refresh the token.',
    }),
    refresh_token: t.String({
      example: 'c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ',
      description: 'The refresh token to refresh.',
    }),
  },
  {
    title: 'Refresh access token',
    description:
      'A request to refresh an Access Token. Use this API to refresh an expired\nAccess Token using a valid Refresh Token.',
  },
)

export const RealtimeServerSchema = t.Object(
  {
    type: t.Optional(
      t.String({
        example: 'realtime_server',
        description: 'The value will always be `realtime_server`.',
      }),
    ),
    url: t.Optional(
      t.String({
        example:
          'http://2.realtime.services.box.net/subscribe?channel=cc807c9c4869ffb1c81a&stream_type=all',
        description: 'The URL for the server.',
      }),
    ),
    ttl: t.Optional(
      t.String({
        example: '10',
        description: 'The time in minutes for which this server is available.',
      }),
    ),
    max_retries: t.Optional(
      t.String({
        example: '10',
        description:
          'The maximum number of retries this server will\nallow before a new long poll should be started by\ngetting a [new list of server](https://developer.box.com/reference/options-events).',
      }),
    ),
    retry_timeout: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 610,
        description:
          'The maximum number of seconds without a response\nafter which you should retry the long poll connection.\n\nThis helps to overcome network issues where the long\npoll looks to be working but no packages are coming\nthrough.',
      }),
    ),
  },
  {
    title: 'Real-time server',
    description: 'A real-time server that can be used for\nlong polling user events.',
  },
)

export const RealtimeServersSchema = t.Object(
  {
    chunk_size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1,
        description: 'The number of items in this response.',
      }),
    ),
    entries: t.Optional(
      t.Array(RealtimeServerSchema, { description: 'A list of real-time servers.' }),
    ),
  },
  {
    title: 'Real-time servers',
    description: 'A list of real-time servers that can\nbe used for long-polling.',
  },
)

export const RecentItemResourceSchema = t.Union([FileFullSchema, FolderFullSchema, WebLinkSchema], {
  title: 'Recent item resource',
  description: 'A recently accessed item resource. This can be a file, folder, or web link.',
})

export const RecentItemSchema = t.Object(
  {
    type: t.Optional(
      t.String({ example: 'recent_item', description: 'The value will always be `recent_item`.' }),
    ),
    item: t.Optional(t.Intersect([RecentItemResourceSchema, t.Unknown()])),
    interaction_type: t.Optional(
      t.UnionEnum(['item_preview', 'item_upload', 'item_comment', 'item_open', 'item_modify'], {
        example: 'item_preview',
        description: 'The most recent type of access the user performed on\nthe item.',
        default: undefined,
      }),
    ),
    interacted_at: t.Optional(
      t.Date({
        example: '2018-04-13T13:53:23-07:00',
        description: 'The time of the most recent interaction.',
      }),
    ),
    interaction_shared_link: t.Optional(
      t.String({
        example: 'https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg',
        description:
          'If the item was accessed through a shared link it will appear here,\notherwise this will be null.',
      }),
    ),
  },
  { title: 'Recent item', description: 'A recent item accessed by a user.' },
)

export const RecentItemsSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
              description: 'The marker for the start of the next page of results.',
            }),
            t.Null(),
          ]),
        ),
        prev_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih',
              description: 'The marker for the start of the previous page of results.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    t.Object({
      entries: t.Optional(t.Array(RecentItemSchema, { description: 'A list of recent items.' })),
    }),
  ],
  { title: 'Recent items', description: 'A list of recent items.' },
)

export const RetentionPolicySchema = t.Intersect(
  [
    RetentionPolicyMiniSchema,
    t.Object({
      description: t.Optional(
        t.String({
          example: 'Policy to retain all reports for at least one month',
          description: 'The additional text description of the retention policy.',
        }),
      ),
      policy_type: t.Optional(
        t.UnionEnum(['finite', 'indefinite'], {
          example: 'finite',
          description:
            'The type of the retention policy. A retention\npolicy type can either be `finite`, where a\nspecific amount of time to retain the content is known\nupfront, or `indefinite`, where the amount of time\nto retain the content is still unknown.',
          default: undefined,
        }),
      ),
      retention_type: t.Optional(
        t.UnionEnum(['modifiable', 'non_modifiable'], {
          example: 'non_modifiable',
          description:
            'Specifies the retention type:\n\n* `modifiable`: You can modify the retention policy. For example,\n you can add or remove folders, shorten or lengthen\n the policy duration, or delete the assignment.\n Use this type if your retention policy\n is not related to any regulatory purposes.\n\n* `non-modifiable`: You can modify the retention policy\n only in a limited way: add a folder, lengthen the duration,\n retire the policy, change the disposition action\n or notification settings. You cannot perform other actions,\n such as deleting the assignment or shortening the\n policy duration. Use this type to ensure\n compliance with regulatory retention policies.',
          default: undefined,
        }),
      ),
      status: t.Optional(
        t.UnionEnum(['active', 'retired'], {
          example: 'active',
          description:
            'The status of the retention policy. The status of\na policy will be `active`, unless explicitly retired by an\nadministrator, in which case the status will be `retired`.\nOnce a policy has been retired, it cannot become\nactive again.',
          default: undefined,
        }),
      ),
      created_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
      created_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'When the retention policy object was created.',
        }),
      ),
      modified_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'When the retention policy object was last modified.',
        }),
      ),
      can_owner_extend_retention: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Determines if the owner of items under the policy\ncan extend the retention when the original\nretention duration is about to end.',
        }),
      ),
      are_owners_notified: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Determines if owners and co-owners of items\nunder the policy are notified when\nthe retention duration is about to end.',
        }),
      ),
      custom_notification_recipients: t.Optional(
        t.Array(UserMiniSchema, {
          description:
            'A list of users notified when the retention policy duration is about to end.',
        }),
      ),
      assignment_counts: t.Optional(
        t.Object(
          {
            enterprise: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 1,
                description:
                  'The number of enterprise assignments this policy has. The maximum value is 1.',
              }),
            ),
            folder: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 1,
                description: 'The number of folder assignments this policy has.',
              }),
            ),
            metadata_template: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 1,
                description: 'The number of metadata template assignments this policy has.',
              }),
            ),
          },
          { description: 'Counts the retention policy assignments for each item type.' },
        ),
      ),
    }),
  ],
  {
    title: 'Retention policy',
    description:
      'A retention policy blocks permanent deletion of content\nfor a specified amount of time. Admins can create retention\npolicies and then later assign them to specific folders, metadata\ntemplates, or their entire enterprise.  To use this feature, you must\nhave the manage retention policies scope enabled\nfor your API key via your application management console.',
  },
)

export const RetentionPoliciesSchema = t.Intersect(
  [
    t.Object({
      entries: t.Optional(
        t.Array(RetentionPolicySchema, {
          description: 'A list in which each entry represents a retention policy object.',
        }),
      ),
    }),
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
              description: 'The marker for the start of the next page of results.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
  ],
  { title: 'Retention policies', description: 'A list of retention policies.' },
)

export const RetentionPolicyAssignmentSchema = t.Object(
  {
    id: t.String({
      example: '11446498',
      description: 'The unique identifier for a retention policy assignment.',
    }),
    type: t.Literal('retention_policy_assignment', {
      example: 'retention_policy_assignment',
      description: 'The value will always be `retention_policy_assignment`.',
    }),
    retention_policy: t.Optional(t.Intersect([RetentionPolicyMiniSchema, t.Unknown()])),
    assigned_to: t.Optional(
      t.Object(
        {
          id: t.Optional(
            t.Union([
              t.String({
                example: 'a983f69f-e85f-4ph4-9f46-4afdf9c1af65',
                description:
                  'The ID of the folder, enterprise, or metadata template\nthe policy is assigned to.\nSet to null or omit when type is set to enterprise.',
              }),
              t.Null(),
            ]),
          ),
          type: t.Optional(
            t.UnionEnum(['folder', 'enterprise', 'metadata_template'], {
              example: 'metadata_template',
              description: 'The type of resource the policy is assigned to.',
              default: undefined,
            }),
          ),
        },
        {
          description:
            'The `type` and `id` of the content that is under\nretention. The `type` can either be `folder`\n`enterprise`, or `metadata_template`.',
        },
      ),
    ),
    filter_fields: t.Optional(
      t.Union([
        t.Array(
          t.Union([
            t.Object({
              field: t.Optional(
                t.Union([
                  t.String({
                    example: 'a0f4ee4e-1dc1-4h90-a8a9-aef55fc681d4',
                    description: 'The metadata attribute key id.',
                  }),
                  t.Null(),
                ]),
              ),
              value: t.Optional(
                t.Union([
                  t.String({
                    example: '0c27b756-0p87-4fe0-a43a-59fb661ccc4e',
                    description:
                      'The metadata attribute field id. For value, only\nenum and multiselect types are supported.',
                  }),
                  t.Null(),
                ]),
              ),
            }),
            t.Null(),
          ]),
          {
            description:
              'An array of field objects. Values are only returned if the `assigned_to`\ntype is `metadata_template`. Otherwise, the array is blank.',
          },
        ),
        t.Null(),
      ]),
    ),
    assigned_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
    assigned_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'When the retention policy assignment object was\ncreated.',
      }),
    ),
    start_date_field: t.Optional(
      t.String({
        example: 'upload_date',
        description:
          "The date the retention policy assignment begins.\nIf the `assigned_to` type is `metadata_template`,\nthis field can be a date field's metadata attribute key id.",
      }),
    ),
  },
  {
    title: 'Retention policy assignment',
    description:
      'A retention assignment represents a rule specifying\nthe files a retention policy retains.\nAssignments can retain files based on their folder or metadata,\nor hold all files in the enterprise.',
  },
)

export const RetentionPolicyAssignmentsSchema = t.Intersect(
  [
    t.Object({
      entries: t.Optional(
        t.Array(RetentionPolicyAssignmentSchema, {
          description: 'A list of retention policy assignments.',
        }),
      ),
    }),
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
              description: 'The marker for the start of the next page of results.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
  ],
  { title: 'Retention policy assignments', description: 'A list of retention policy assignments.' },
)

export const RetentionPolicyMaxExtensionLengthRequestSchema = t.Union(
  [
    t.Literal('none'),
    t.String({ pattern: '^[1-9]\\d*$' }),
    t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, multipleOf: 1 }),
  ],
  {
    example: '365',
    title: 'Retention policy max extension length (request)',
    description:
      "The maximum extension length of the retention date.\nThis value specifies the duration in days for which\nthe retention date of the file under policy can be extended.\nIt can be specified only for the 'finite' policy type\nwhere the disposition action is 'permanently delete',\notherwise the server will return status 400.\nIf this value is 'none', it won't be possible to extend\nthe retention.",
  },
)

export const SearchResultItemSchema = t.Union([FileFullSchema, FolderFullSchema, WebLinkSchema], {
  title: 'Search results item',
  description: 'An item in search results. This can be a file, folder, or web link.',
})

export const SearchResultsSchema = t.Intersect(
  [
    t.Object({
      total_count: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 5000,
          description:
            'One greater than the offset of the last entry in the search results.\nThe total number of entries in the collection may be less than\n`total_count`.',
        }),
      ),
      limit: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1000,
          description:
            'The limit that was used for this search. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
        }),
      ),
      offset: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 2000,
          description:
            'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter used.',
        }),
      ),
    }),
    t.Object({
      type: t.Optional(
        t.Literal('search_results_items', {
          example: 'search_results_items',
          description: 'Specifies the response as search result items without shared links.',
        }),
      ),
      entries: t.Optional(
        t.Array(SearchResultItemSchema, {
          description: 'The search results for the query provided.',
        }),
      ),
    }),
  ],
  {
    title: 'Search Results',
    description: 'A list of files, folders and web links that matched the search query.',
  },
)

export const SearchResultWithSharedLinkItemSchema = t.Union(
  [FileFullSchema, FolderFullSchema, WebLinkSchema],
  {
    title: 'Search result item',
    description:
      'An item in search results with a shared link. This can be a file, folder, or web link.',
  },
)

export const SearchResultWithSharedLinkSchema = t.Object(
  {
    accessible_via_shared_link: t.Optional(
      t.String({
        format: 'url',
        example: 'https://www.box.com/s/vspke7y05sb214wjokpk',
        description:
          'The optional shared link through which the user has access to this\nitem. This value is only returned for items for which the user has\nrecently accessed the file through a shared link. For all other\nitems this value will return `null`.',
      }),
    ),
    item: t.Optional(t.Intersect([SearchResultWithSharedLinkItemSchema, t.Unknown()])),
    type: t.Optional(
      t.String({
        example: 'search_result',
        description: 'The result type. The value is always `search_result`.',
      }),
    ),
  },
  {
    title: 'Search Result (including Shared Link)',
    description:
      'A single of files, folder or web link that matched the search query,\nincluding the additional information about the shared link through\nwhich the item has been shared with the user.\n\nThis response format is only returned when the\n`include_recent_shared_links` query parameter has been set to `true`.',
  },
)

export const SearchResultsWithSharedLinksSchema = t.Intersect(
  [
    t.Object({
      total_count: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 5000,
          description:
            'One greater than the offset of the last entry in the search results.\nThe total number of entries in the collection may be less than\n`total_count`.',
        }),
      ),
      limit: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1000,
          description:
            'The limit that was used for this search. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
        }),
      ),
      offset: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 2000,
          description:
            'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter used.',
        }),
      ),
    }),
    t.Object({
      type: t.Optional(
        t.Literal('search_results_with_shared_links', {
          example: 'search_results_with_shared_links',
          description: 'Specifies the response as search result items with shared links.',
        }),
      ),
      entries: t.Optional(
        t.Array(SearchResultWithSharedLinkSchema, {
          description:
            'The search results for the query provided, including the\nadditional information about any shared links through\nwhich the item has been shared with the user.',
        }),
      ),
    }),
  ],
  {
    title: 'Search Results (including Shared Links)',
    description:
      'A list of files, folders and web links that matched the search query,\nincluding the additional information about any shared links through\nwhich the item has been shared with the user.\n\nThis response format is only returned when the `include_recent_shared_links`\nquery parameter has been set to `true`.',
  },
)

export const SearchResultsResponseSchema = t.Union(
  [SearchResultsSchema, SearchResultsWithSharedLinksSchema],
  {
    title: 'Search results response',
    description: 'Search result from the content search endpoint.',
  },
)

export const SessionTerminationMessageSchema = t.Object(
  {
    message: t.Optional(
      t.String({
        example: 'Request is successful, please check the admin\nevents for the status of the job',
        description: 'The unique identifier for the termination job status.',
      }),
    ),
  },
  {
    title: 'Session termination message',
    description: 'A message informing about the\ntermination job status.',
  },
)

export const SharedLinkOtpAllowlistEntryWritableSchema = t.Object(
  {
    type: t.UnionEnum(['email', 'domain'], {
      example: 'email',
      description:
        'The kind of allowlist entry.\n\n* `email` - The entry matches a single email address.\n* `domain` - The entry matches every email address under the\n  given domain.',
      default: undefined,
    }),
    value: t.String({
      example: 'alice@example.com',
      description:
        'The value of the allowlist entry.\n\n* For `email` entries, the full email address (must contain `@`).\n* For `domain` entries, the bare domain (e.g. `example.com`).',
    }),
  },
  {
    title: 'Shared link OTP allowlist entry (Write)',
    description:
      'An entry used to write the OTP allowlist for a shared link. The entry can\nmatch either a specific email address or every email address that\nbelongs to a domain.',
  },
)

export const SharedLinkOtpWritableNoneSchema = t.Object(
  {
    mode: t.Literal('none', {
      example: 'none',
      description: 'Set to `none` to disable OTP enforcement for the shared link.',
    }),
  },
  {
    title: 'OTP turned off',
    description:
      'One-time-passcode (OTP) enforcement is turned off. The shared link is\naccessible without any one-time-passcode verification.',
  },
)

export const SharedLinkOtpWritableOpenSchema = t.Object(
  {
    mode: t.Literal('open', {
      example: 'open',
      description:
        'Set to `open` to allow any anonymous recipient to request a\none-time-passcode to any email address.',
    }),
  },
  {
    title: 'OTP open',
    description:
      'Any anonymous recipient can request a one-time-passcode to any email\naddress and access the shared link after verifying it. Collaborators\nand registered Box users access the link without being prompted.',
  },
)

export const SharedLinkOtpWritableAllowlistSchema = t.Object(
  {
    mode: t.Literal('allowlist', {
      example: 'allowlist',
      description:
        'Set to `allowlist` to restrict OTP requests to emails matching an\nentry on the `allowlist`.',
    }),
    allowlist: t.Array(SharedLinkOtpAllowlistEntryWritableSchema, {
      maxItems: 1000,
      example: [
        { type: 'email', value: 'user@example.com' },
        { type: 'domain', value: 'example.com' },
      ],
      description:
        'The list of email and domain entries that are permitted to access the\nshared link when `mode` is `allowlist`. Anonymous users whose\nemail matches an entry can request and verify a one-time-passcode.\n\nProviding this field replaces the entire existing allowlist; passing\nan empty array clears all entries. Required when `mode` is `allowlist`.',
    }),
  },
  {
    title: 'OTP allowlist',
    description:
      'Anonymous recipients can request a one-time-passcode only when they\nenter an email that matches an entry on the `allowlist`.',
  },
)

export const SharedLinkOtpWritableSchema = t.Union(
  [
    SharedLinkOtpWritableNoneSchema,
    SharedLinkOtpWritableOpenSchema,
    SharedLinkOtpWritableAllowlistSchema,
  ],
  {
    title: 'Shared link OTP settings (Write)',
    description:
      'One-time-passcode (OTP) settings for a shared link. When OTP enforcement\nis enabled, anonymous users must verify their identity via a\none-time-passcode emailed to them before the shared link will grant\naccess.\n\nOTP can only be used with shared links that have an `access` level of\n`open`. Password protection and OTP cannot be enabled at the same time.',
  },
)

export const ShieldInformationBarrierSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '11446498',
        description: 'The unique identifier for the shield information barrier.',
      }),
    ),
    type: t.Optional(
      t.Literal('shield_information_barrier', {
        example: 'shield_information_barrier',
        description: 'The type of the shield information barrier.',
      }),
    ),
    enterprise: t.Optional(EnterpriseBaseSchema),
    status: t.Optional(
      t.UnionEnum(['draft', 'pending', 'disabled', 'enabled', 'invalid'], {
        example: 'draft',
        description: 'Status of the shield information barrier.',
        default: undefined,
      }),
    ),
    created_at: t.Optional(
      t.Date({
        example: '2020-06-26T18:44:45.869Z',
        description:
          'ISO date time string when this\nshield information barrier object was created.',
      }),
    ),
    created_by: t.Optional(UserBaseSchema),
    updated_at: t.Optional(
      t.Date({
        example: '2020-07-26T18:44:45.869Z',
        description: 'ISO date time string when this shield information barrier was updated.',
      }),
    ),
    updated_by: t.Optional(UserBaseSchema),
    enabled_at: t.Optional(
      t.Date({
        example: '2020-07-26T18:44:45.869Z',
        description: 'ISO date time string when this shield information barrier was enabled.',
      }),
    ),
    enabled_by: t.Optional(t.Intersect([UserBaseSchema, t.Unknown()])),
  },
  {
    title: 'Shield information barrier',
    description: 'A standard representation of a\nshield information barrier object.',
  },
)

export const ShieldInformationBarrierBaseSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '11446498',
        description: 'The unique identifier for the shield information barrier.',
      }),
    ),
    type: t.Optional(
      t.Literal('shield_information_barrier', {
        example: 'shield_information_barrier',
        description: 'The type of the shield information barrier.',
      }),
    ),
  },
  {
    title: 'Shield information barrier (Base)',
    description: 'A base representation of a\nshield information barrier object.',
  },
)

export const ShieldInformationBarrierReferenceSchema = t.Object(
  { shield_information_barrier: t.Optional(ShieldInformationBarrierBaseSchema) },
  {
    title: 'Shield information barrier reference',
    description: 'A shield information barrier reference for requests and responses.',
  },
)

export const ShieldInformationBarrierReportBaseSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '11446498',
        description: 'The unique identifier for the shield information barrier report.',
      }),
    ),
    type: t.Optional(
      t.Literal('shield_information_barrier_report', {
        example: 'shield_information_barrier_report',
        description: 'The type of the shield information barrier report.',
      }),
    ),
  },
  {
    title: 'Shield information barrier report (Base)',
    description: 'A base representation of a\nshield information barrier report object.',
  },
)

export const ShieldInformationBarrierReportDetailsSchema = t.Object(
  {
    details: t.Optional(
      t.Object({
        folder_id: t.Optional(
          t.String({ example: '124235', description: 'Folder ID for locating this report.' }),
        ),
      }),
    ),
  },
  {
    title: 'Shield information barrier report details',
    description:
      'Indicates which folder the report\nfile is located and any errors when generating the report.',
  },
)

export const ShieldInformationBarrierReportSchema = t.Intersect(
  [
    ShieldInformationBarrierReportBaseSchema,
    t.Object({
      shield_information_barrier: t.Optional(ShieldInformationBarrierReferenceSchema),
      status: t.Optional(
        t.UnionEnum(['pending', 'error', 'done', 'cancelled'], {
          example: 'pending',
          description: 'Status of the shield information report.',
          default: undefined,
        }),
      ),
      details: t.Optional(ShieldInformationBarrierReportDetailsSchema),
      created_at: t.Optional(
        t.Date({
          example: '2020-06-26T18:44:45.869Z',
          description:
            'ISO date time string when this\nshield information barrier report object was created.',
        }),
      ),
      created_by: t.Optional(t.Intersect([UserBaseSchema, t.Unknown()])),
      updated_at: t.Optional(
        t.Date({
          example: '2020-07-26T18:44:45.869Z',
          description:
            'ISO date time string when this\nshield information barrier report was updated.',
        }),
      ),
    }),
  ],
  {
    title: 'Shield information barrier report',
    description: 'A standard representation\nof a shield information barrier report object.',
  },
)

export const ShieldInformationBarrierReportsSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
              description: 'The marker for the start of the next page of results.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    t.Object({
      entries: t.Optional(
        t.Array(ShieldInformationBarrierReportSchema, {
          description: 'A list of shield information\nbarrier reports.',
        }),
      ),
    }),
  ],
  {
    title: 'List of Shield Information Barrier Reports',
    description: 'A list of shield barrier reports.',
  },
)

export const ShieldInformationBarriersSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
              description: 'The marker for the start of the next page of results.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    t.Object({
      entries: t.Optional(
        t.Array(ShieldInformationBarrierSchema, {
          description: 'A list of shield information barrier objects.',
        }),
      ),
    }),
  ],
  {
    title: 'List of Shield Information Barriers',
    description: 'List of Shield Information Barrier objects.',
  },
)

export const ShieldInformationBarrierSegmentSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '11446498',
        description: 'The unique identifier for the shield information barrier segment.',
      }),
    ),
    type: t.Optional(
      t.Literal('shield_information_barrier_segment', {
        example: 'shield_information_barrier_segment',
        description: 'The type of the shield information barrier segment.',
      }),
    ),
    shield_information_barrier: t.Optional(ShieldInformationBarrierBaseSchema),
    name: t.Optional(
      t.String({
        example: 'Investment Banking',
        description: 'Name of the shield information barrier segment.',
      }),
    ),
    description: t.Optional(
      t.String({
        example:
          "'Corporate division that engages in advisory_based financial\n transactions on behalf of individuals, corporations, and governments.'",
        description: 'Description of the shield information barrier segment.',
      }),
    ),
    created_at: t.Optional(
      t.Date({
        example: '2020-06-26T18:44:45.869Z',
        description:
          'ISO date time string when this shield information\nbarrier object was created.',
      }),
    ),
    created_by: t.Optional(t.Intersect([UserBaseSchema, t.Unknown()])),
    updated_at: t.Optional(
      t.Date({
        example: '2020-07-26T18:44:45.869Z',
        description:
          'ISO date time string when this\nshield information barrier segment was updated.',
      }),
    ),
    updated_by: t.Optional(t.Intersect([UserBaseSchema, t.Unknown()])),
  },
  {
    title: 'Shield information barrier segment',
    description: 'A shield information barrier segment object.',
  },
)

export const ShieldInformationBarrierSegmentMemberBaseSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '11446498',
        description: 'The unique identifier for the\nshield information barrier segment member.',
      }),
    ),
    type: t.Optional(
      t.Literal('shield_information_barrier_segment_member', {
        example: 'shield_information_barrier_segment_member',
        description: 'The type of the shield information barrier segment member.',
      }),
    ),
  },
  {
    title: 'Shield information barrier segment member (Base)',
    description: 'A base representation of a\nshield information barrier segment member object.',
  },
)

export const ShieldInformationBarrierSegmentMemberMiniSchema = t.Intersect(
  [
    ShieldInformationBarrierSegmentMemberBaseSchema,
    t.Object({ user: t.Optional(t.Intersect([UserBaseSchema, t.Unknown()])) }),
  ],
  {
    title: 'Shield information barrier segment member (Mini)',
    description: 'A mini representation of a\nshield information barrier segment member object.',
  },
)

export const ShieldInformationBarrierSegmentMemberSchema = t.Intersect(
  [
    ShieldInformationBarrierSegmentMemberMiniSchema,
    t.Object({
      shield_information_barrier: t.Optional(ShieldInformationBarrierBaseSchema),
      shield_information_barrier_segment: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.String({
                example: '432554',
                description:
                  'The ID reference of the requesting\nshield information barrier segment.',
              }),
            ),
            type: t.Optional(
              t.Literal('shield_information_barrier_segment', {
                example: 'shield_information_barrier_segment',
                description: 'The type of the shield information barrier segment.',
              }),
            ),
          },
          {
            description:
              'The `type` and `id` of the requested\nshield information barrier segment.',
          },
        ),
      ),
      user: t.Optional(t.Intersect([UserBaseSchema, t.Unknown()])),
      created_at: t.Optional(
        t.Date({
          example: '2020-06-26T18:44:45.869Z',
          description:
            'ISO date time string when this shield\ninformation barrier object was created.',
        }),
      ),
      created_by: t.Optional(t.Intersect([UserBaseSchema, t.Unknown()])),
      updated_at: t.Optional(
        t.Date({
          example: '2020-07-26T18:44:45.869Z',
          description:
            'ISO date time string when this\nshield information barrier segment Member was updated.',
        }),
      ),
      updated_by: t.Optional(t.Intersect([UserBaseSchema, t.Unknown()])),
    }),
  ],
  {
    title: 'Shield information barrier segment member',
    description:
      'A standard representation of a\nshield information barrier segment member object.',
  },
)

export const ShieldInformationBarrierSegmentMembersSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
              description: 'The marker for the start of the next page of results.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    t.Object({
      entries: t.Optional(
        t.Array(ShieldInformationBarrierSegmentMemberSchema, {
          description: 'A list of shield information\nbarrier segment members.',
        }),
      ),
    }),
  ],
  {
    title: 'List of Shield Information Barrier Segment Members',
    description: 'List of Shield Information Barrier Member objects.',
  },
)

export const ShieldInformationBarrierSegmentRestrictionBaseSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('shield_information_barrier_segment_restriction', {
        example: 'shield_information_barrier_segment_restriction',
        description: 'Shield information barrier segment restriction.',
      }),
    ),
    id: t.Optional(
      t.String({
        example: '11446498',
        description:
          'The unique identifier for the\nshield information barrier segment restriction.',
      }),
    ),
  },
  {
    title: 'Shield information barrier segment restriction (Base)',
    description:
      'A base representation of\na segment restriction object for\nthe shield information barrier.',
  },
)

export const ShieldInformationBarrierSegmentRestrictionMiniSchema = t.Intersect(
  [
    ShieldInformationBarrierSegmentRestrictionBaseSchema,
    t.Object({
      shield_information_barrier_segment: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.String({
                example: '1910967',
                description:
                  'The ID reference of the\nrequesting shield information barrier segment.',
              }),
            ),
            type: t.Optional(
              t.Literal('shield_information_barrier_segment', {
                example: 'shield_information_barrier_segment',
                description: 'The type of the shield information barrier segment.',
              }),
            ),
          },
          {
            description:
              'The `type` and `id` of the\nrequested shield information barrier segment.',
          },
        ),
      ),
      restricted_segment: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.String({
                example: '1910967',
                description:
                  'The ID reference of the\nrestricted shield information barrier segment.',
              }),
            ),
            type: t.Optional(
              t.Literal('shield_information_barrier_segment', {
                example: 'shield_information_barrier_segment',
                description: 'The type of the shield information segment.',
              }),
            ),
          },
          {
            description:
              'The `type` and `id` of the\nrestricted shield information barrier segment.',
          },
        ),
      ),
    }),
  ],
  {
    title: 'Shield information barrier segment restriction (Mini)',
    description:
      'A mini representation of\na segment restriction object for\nthe shield information barrier.',
  },
)

export const ShieldInformationBarrierSegmentRestrictionSchema = t.Intersect(
  [
    ShieldInformationBarrierSegmentRestrictionMiniSchema,
    t.Object({
      shield_information_barrier: t.Optional(ShieldInformationBarrierBaseSchema),
      created_at: t.Optional(
        t.Date({
          example: '2020-06-26T18:44:45.869Z',
          description:
            'ISO date time string when this\nshield information barrier\nSegment Restriction object was created.',
        }),
      ),
      created_by: t.Optional(t.Intersect([UserBaseSchema, t.Unknown()])),
      updated_at: t.Optional(
        t.Date({
          example: '2020-07-26T18:44:45.869Z',
          description:
            'ISO date time string when this\nshield information barrier segment\nRestriction was updated.',
        }),
      ),
      updated_by: t.Optional(t.Intersect([UserBaseSchema, t.Unknown()])),
    }),
  ],
  {
    title: 'Shield information barrier segment restriction',
    description:
      'A standard representation of a\nsegment restriction of a shield information barrier\nobject.',
  },
)

export const ShieldInformationBarrierSegmentRestrictionsSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
              description: 'The marker for the start of the next page of results.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    t.Object({
      entries: t.Optional(
        t.Array(ShieldInformationBarrierSegmentRestrictionSchema, {
          description: 'A list of shield information barrier\nsegment restriction objects.',
        }),
      ),
    }),
  ],
  {
    title: 'List of Shield Information Barrier Segment Restrictions',
    description: 'List of shield information barrier segment restriction objects.',
  },
)

export const ShieldInformationBarrierSegmentsSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
              description: 'The marker for the start of the next page of results.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    t.Object({
      entries: t.Optional(
        t.Array(ShieldInformationBarrierSegmentSchema, {
          description: 'A list of shield information barrier\nsegments.',
        }),
      ),
    }),
  ],
  {
    title: 'List of Shield Information Barrier Segments',
    description: 'List of Shield Information Barrier Segment objects.',
  },
)

export const SignRequestPrefillTagSchema = t.Object(
  {
    document_tag_id: t.Optional(
      t.Union([
        t.String({
          example: '1234',
          description:
            'This references the ID of a specific tag contained in a file of the signature request.',
        }),
        t.Null(),
      ]),
    ),
    text_value: t.Optional(
      t.Union([t.String({ example: 'text', description: 'Text prefill value.' }), t.Null()]),
    ),
    checkbox_value: t.Optional(
      t.Union([t.Boolean({ example: true, description: 'Checkbox prefill value.' }), t.Null()]),
    ),
    date_value: t.Optional(
      t.Union([t.Date({ example: '2021-04-26', description: 'Date prefill value.' }), t.Null()]),
    ),
  },
  {
    title: 'Sign request prefill tag',
    description:
      'Prefill tags are used to prefill placeholders with signer input data. Only\none value field can be included.',
  },
)

export const SignRequestBaseSchema = t.Object(
  {
    is_document_preparation_needed: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Indicates if the sender should receive a `prepare_url` in the response to complete document preparation using the UI.',
      }),
    ),
    redirect_url: t.Optional(
      t.Union([
        t.String({
          example: 'https://www.example.com',
          description:
            'When specified, the signature request will be redirected to this url when a document is signed.',
        }),
        t.Null(),
      ]),
    ),
    declined_redirect_url: t.Optional(
      t.Union([
        t.String({
          example: 'https://declined-redirect.com',
          description:
            'The uri that a signer will be redirected to after declining to sign a document.',
        }),
        t.Null(),
      ]),
    ),
    are_text_signatures_enabled: t.Optional(
      t.Boolean({
        example: true,
        description: 'Disables the usage of signatures generated by typing (text).',
        default: true,
      }),
    ),
    email_subject: t.Optional(
      t.Union([
        t.String({
          example: 'Sign Request from Acme',
          description:
            'Subject of sign request email. This is cleaned by sign request. If this field is not passed, a default subject will be used.',
        }),
        t.Null(),
      ]),
    ),
    email_message: t.Optional(
      t.Union([
        t.String({
          example: 'Hello! Please sign the document below',
          description:
            'Message to include in sign request email. The field is cleaned through sanitization of specific characters. However, some html tags are allowed. Links included in the message are also converted to hyperlinks in the email. The message may contain the following html tags including `a`, `abbr`, `b`, `blockquote`, `code`, `em`, `i`, `ul`, `li`, `ol`, and `strong`. Be aware that when the text to html ratio is too high, the email may end up in spam filters. Custom styles on these tags are not allowed. If this field is not passed, a default message will be used.',
        }),
        t.Null(),
      ]),
    ),
    are_reminders_enabled: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Reminds signers to sign a document on day 3, 8, 13 and 18. Reminders are only sent to outstanding signers.',
      }),
    ),
    name: t.Optional(t.String({ example: 'name', description: 'Name of the signature request.' })),
    prefill_tags: t.Optional(
      t.Array(SignRequestPrefillTagSchema, {
        description:
          "When a document contains sign-related tags in the content, you can prefill them using this `prefill_tags` by referencing the 'id' of the tag as the `external_id` field of the prefill tag.",
      }),
    ),
    days_valid: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 730,
          example: 2,
          description:
            'Set the number of days after which the created signature request will automatically expire if not completed. By default, we do not apply any expiration date on signature requests, and the signature request does not expire.',
        }),
        t.Null(),
      ]),
    ),
    external_id: t.Optional(
      t.Union([
        t.String({
          example: '123',
          description:
            'This can be used to reference an ID in an external system that the sign request is related to.',
        }),
        t.Null(),
      ]),
    ),
    template_id: t.Optional(
      t.Union([
        t.String({
          example: '123075213-af2c8822-3ef2-4952-8557-52d69c2fe9cb',
          description:
            'When a signature request is created from a template this field will indicate the id of that template.',
        }),
        t.Null(),
      ]),
    ),
    external_system_name: t.Optional(
      t.Union([
        t.String({
          example: 'Box',
          description:
            'Used as an optional system name to appear in the signature log next to the signers who have been assigned the `embed_url_external_id`.',
        }),
        t.Null(),
      ]),
    ),
    request_flow: t.Optional(
      t.Union([
        t.String({
          example: 'standard',
          description:
            'The flow type of the sign request. Values can include `standard` or `cfr11`.\nWhen not specified during creation, a default is chosen based on admin settings.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Box Sign request (Base)',
    description: 'A standard representation of a signature request object.',
  },
)

export const SignRequestSignerVerificationMethodLoginSchema = t.Object(
  {
    type: t.Literal('login', { example: 'login', description: 'The type of verification method.' }),
  },
  {
    title: 'Login Signer Verification Method',
    description:
      'When used as a verification method the signer will need to \nlog in to a Box account before signing the request. If the \nsigner does not have an existing account, they will have the \noption to create a free Box account.',
  },
)

export const SignRequestSignerVerificationMethodPhoneSMSSchema = t.Object(
  {
    type: t.Literal('phone', { example: 'phone', description: 'The type of verification method.' }),
    phone_number: t.String({
      example: '+316314578901',
      description: 'The phone number to where the message will be sent.',
    }),
  },
  {
    title: 'Phone SMS Signer Verification Method',
    description:
      'When used as a verification method, prior to signing the document, \nthe signer will have to verify themselves using two-factor \nauthentication by receiving an SMS message on their phone.',
  },
)

export const SignRequestSignerVerificationMethodCacPivSchema = t.Object(
  {
    type: t.Literal('cac_piv', {
      example: 'cac_piv',
      description: 'The type of verification method.',
    }),
  },
  {
    title: 'CAC/PIV Signer Verification Method',
    description:
      'The verification method to be used when user has to verify themselves using a CAC/PIV smart-card.',
  },
)

export const SignRequestSignerVerificationMethodSchema = t.Union(
  [
    SignRequestSignerVerificationMethodLoginSchema,
    SignRequestSignerVerificationMethodPhoneSMSSchema,
    SignRequestSignerVerificationMethodCacPivSchema,
  ],
  {
    title: 'Verification method for Sign Request Signer',
    description:
      'A verification method for a signer in a Sign Request. \nThis property can be used instead of the `login_required` and `verification_phone_number` properties.\nIf this property is used, the `login_required` and `verification_phone_number` properties will be ignored.',
  },
)

export const SignRequestCreateSignerSchema = t.Object(
  {
    email: t.Optional(
      t.Union([
        t.String({
          example: 'example@gmail.com',
          description:
            'Email address of the signer.\nThe email address of the signer is required when making signature requests, except when using templates that are configured to include emails.',
        }),
        t.Null(),
      ]),
    ),
    role: t.Optional(
      t.UnionEnum(['signer', 'approver', 'final_copy_reader'], {
        example: 'signer',
        description:
          'Defines the role of the signer in the signature request. A `signer`\nmust sign the document and an `approver` must approve the document. A\n`final_copy_reader` only receives the final signed document and signing\nlog.',
        default: 'signer',
      }),
    ),
    is_in_person: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Used in combination with an embed URL for a sender. After the\nsender signs, they are redirected to the next `in_person` signer.',
      }),
    ),
    order: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 2,
        description: 'Order of the signer.',
      }),
    ),
    embed_url_external_user_id: t.Optional(
      t.Union([
        t.String({
          example: '1234',
          description:
            'User ID for the signer in an external application responsible\nfor authentication when accessing the embed URL.',
        }),
        t.Null(),
      ]),
    ),
    redirect_url: t.Optional(
      t.Union([
        t.String({
          example: 'https://example.com',
          description:
            'The URL that a signer will be redirected\nto after signing a document. Defining this URL\noverrides default or global redirect URL\nsettings for a specific signer.\nIf no declined redirect URL is specified,\nthis URL will be used for decline actions as well.',
        }),
        t.Null(),
      ]),
    ),
    declined_redirect_url: t.Optional(
      t.Union([
        t.String({
          example: 'https://declined-example.com',
          description:
            'The URL that a signer will be redirect\nto after declining to sign a document.\nDefining this URL overrides default or global\ndeclined redirect URL settings for a specific signer.',
        }),
        t.Null(),
      ]),
    ),
    login_required: t.Optional(
      t.Union([
        t.Boolean({
          example: true,
          description:
            'If set to true, the signer will need to log in to a Box account\nbefore signing the request. If the signer does not have\nan existing account, they will have the option to create\na free Box account.',
        }),
        t.Null(),
      ]),
    ),
    verification_phone_number: t.Optional(
      t.Union([
        t.String({
          example: '6314578901',
          description:
            'If set, this phone number will be used to verify the signer\nvia two-factor authentication before they are able to sign the document.\nCannot be selected in combination with `login_required`.',
        }),
        t.Null(),
      ]),
    ),
    password: t.Optional(
      t.Union([
        t.String({
          example: 'SecretPassword123',
          description:
            'If set, the signer is required to enter the password before they are able\nto sign a document. This field is write only.',
          writeOnly: true,
        }),
        t.Null(),
      ]),
    ),
    signer_group_id: t.Optional(
      t.Union([
        t.String({
          example: 'cd4ff89-8fc1-42cf-8b29-1890dedd26d7',
          description:
            'If set, signers who have the same value will be assigned to the same input and to the same signer group.\nA signer group is not a Box Group. It is an entity that belongs to a Sign Request and can only be\nused/accessed within this Sign Request. A signer group is expected to have more than one signer.\nIf the provided value is only used for one signer, this value will be ignored and request will be handled\nas it was intended for an individual signer. The value provided can be any string and only used to\ndetermine which signers belongs to same group. A successful response will provide a generated UUID value\ninstead for signers in the same signer group.',
        }),
        t.Null(),
      ]),
    ),
    suppress_notifications: t.Optional(
      t.Union([
        t.Boolean({
          example: false,
          description:
            'If true, no emails about the sign request are sent.\nThe `embed_url_external_user_id` parameter is required when using\n`suppress_notifications` for a signer.',
        }),
        t.Null(),
      ]),
    ),
    language: t.Optional(
      t.Union([
        t.String({
          example: 'en',
          description:
            'The language of the user, formatted in modified version of the\n[ISO 639-1](https://developer.box.com/guides/api-calls/language-codes) format.',
        }),
        t.Null(),
      ]),
    ),
    verification_method: t.Optional(
      t.Union(
        [
          SignRequestSignerVerificationMethodSchema,
          t.Union([
            t.Object(
              {},
              {
                additionalProperties: false,
                title: 'OpenAPI 3.0 null schema type',
                description: 'The definition for a null schema type in OpenAPI `3.0`.',
              },
            ),
            t.Null(),
          ]),
        ],
        { example: { type: 'login' }, description: 'The verification method for the signer.' },
      ),
    ),
  },
  {
    title: 'Signer fields used to create a Box Sign request object.',
    description: 'The schema for a Signer object used in\nfor creating a Box Sign request object.',
  },
)

export const SignRequestSignerInputEmailValidationSchema = t.Object(
  {
    validation_type: t.Literal('email', {
      example: 'email',
      description: 'Validates that the text input is an email address.',
    }),
  },
  {
    title: 'Sign Request Signer Input Email Validation',
    description:
      'Specifies the formatting rules that signers must follow for text field inputs.\nIf set, this validation is mandatory.',
  },
)

export const SignRequestSignerInputCustomValidationSchema = t.Object(
  {
    validation_type: t.Literal('custom', {
      example: 'custom',
      description:
        'Defines the validation format for the text input as custom.\nA custom regular expression is used for validation.',
    }),
    custom_regex: t.Union([
      t.String({
        example: '(^[a-zA-Z0-9._%+-]+)',
        description: 'Regular expression used for validation.',
      }),
      t.Null(),
    ]),
    custom_error_message: t.Union([
      t.String({
        example: 'Please enter a valid value.',
        description: 'Error message shown if input fails custom regular expression validation.',
      }),
      t.Null(),
    ]),
  },
  {
    title: 'Sign Request Signer Input Custom Validation',
    description:
      'Specifies the custom validation rules for a text field input by the signer.\nIf set, this validation is mandatory.',
  },
)

export const SignRequestSignerInputZIPValidationSchema = t.Object(
  {
    validation_type: t.Literal('zip', {
      example: 'zip',
      description: 'Validates that the text input is a ZIP code.',
    }),
  },
  {
    title: 'Sign Request Signer Input ZIP Validation',
    description:
      'Specifies the validation rules for a text field input by the signer.\nIf set, this validation is mandatory.',
  },
)

export const SignRequestSignerInputZIP4ValidationSchema = t.Object(
  {
    validation_type: t.Literal('zip_4', {
      example: 'zip_4',
      description: 'Validates that the text input is a ZIP+4 code.',
    }),
  },
  {
    title: 'Sign Request Signer Input ZIP 4 Validation',
    description:
      'Specifies the validation rules for a text field input by the signer.\nIf set, this validation is mandatory.',
  },
)

export const SignRequestSignerInputZIPJPValidationSchema = t.Object(
  {
    validation_type: t.Literal('zip_jp', {
      example: 'zip_jp',
      description: 'Validates that the text input is a Japanese ZIP code.',
    }),
  },
  {
    title: 'Sign Request Signer Input ZIP JP Validation',
    description:
      'Specifies the validation rules for a text field input by the signer.\nIf set, this validation is mandatory.',
  },
)

export const SignRequestSignerInputSSNValidationSchema = t.Object(
  {
    validation_type: t.Literal('ssn', {
      example: 'ssn',
      description: 'Validates that the text input is a Social Security Number (SSN).',
    }),
  },
  {
    title: 'Sign Request Signer Input SSN Validation',
    description:
      'Specifies the validation rules for a text field input by the signer.\nIf set, this validation is mandatory.',
  },
)

export const SignRequestSignerInputNumberWithPeriodValidationSchema = t.Object(
  {
    validation_type: t.Optional(
      t.Literal('number_with_period', {
        example: 'number_with_period',
        description:
          'Validates that the text input uses a number format with a period as the decimal separator (for example, 1.23).',
      }),
    ),
  },
  {
    title: 'Sign Request Signer Input Number With Period Validation',
    description:
      'Specifies the number with period formatting rules for a text field input by the signer.\nIf set, this validation is mandatory.',
  },
)

export const SignRequestSignerInputNumberWithCommaValidationSchema = t.Object(
  {
    validation_type: t.Optional(
      t.Literal('number_with_comma', {
        example: 'number_with_comma',
        description:
          'Validates that the text input uses a number format with a comma as the decimal separator (for example, 1,23).',
      }),
    ),
  },
  {
    title: 'Sign Request Signer Input Number With Comma Validation',
    description:
      'Specifies the number with comma formatting rules for a text field input by the signer.\nIf set, this validation is mandatory.',
  },
)

export const SignRequestSignerInputDateISOValidationSchema = t.Object(
  {
    validation_type: t.Optional(
      t.Literal('date_iso', {
        example: 'date_iso',
        description: 'Validates that the text input uses the ISO date format `YYYY-MM-DD`.',
      }),
    ),
  },
  {
    title: 'Sign Request Signer Input Date ISO Validation',
    description:
      'Specifies the ISO date formatting rules for a text field input by the signer. \nIf set, this validation is mandatory. \nThe date format follows `YYYY-MM-DD` pattern.',
  },
)

export const SignRequestSignerInputDateUSValidationSchema = t.Object(
  {
    validation_type: t.Optional(
      t.Literal('date_us', {
        example: 'date_us',
        description: 'Validates that the text input uses the US date format `MM/DD/YYYY`.',
      }),
    ),
  },
  {
    title: 'Sign Request Signer Input Date US Validation',
    description:
      'Specifies the US date formatting rules for a text field input by the signer. \nIf set, this validation is mandatory. \nThe date format follows `MM/DD/YYYY` pattern.',
  },
)

export const SignRequestSignerInputDateEUValidationSchema = t.Object(
  {
    validation_type: t.Optional(
      t.Literal('date_eu', {
        example: 'date_eu',
        description: 'Validates that the text input uses the European date format `DD/MM/YYYY`.',
      }),
    ),
  },
  {
    title: 'Sign Request Signer Input Date EU Validation',
    description:
      'Specifies the date formatting rules used in Europe for a text field input by the signer. \nIf set, this validation is mandatory. \nThe date format follows `DD/MM/YYYY` pattern.',
  },
)

export const SignRequestSignerInputDateAsiaValidationSchema = t.Object(
  {
    validation_type: t.Optional(
      t.Literal('date_asia', {
        example: 'date_asia',
        description: 'Validates that the text input uses the Asian date format `YYYY/MM/DD`.',
      }),
    ),
  },
  {
    title: 'Sign Request Signer Input Date Asia Validation',
    description:
      'Specifies the date formatting rules used in Asia for a text field input by the signer. \nIf set, this validation is mandatory. \nThe date format follows `YYYY/MM/DD` pattern.',
  },
)

export const SignRequestSignerInputValidationSchema = t.Union(
  [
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
  ],
  {
    title: 'Sign Request Signer Input Validation',
    description:
      'Specifies the formatting rules that signers must follow for text field inputs.\nIf set, this validation is mandatory. \nThe format can be selected from a predefined list of options (e.g., email, phone number, date) or\ndefined using a custom regular expression.',
  },
)

export const SignRequestSignerInputSchema = t.Intersect(
  [
    SignRequestPrefillTagSchema,
    t.Object({
      type: t.Optional(
        t.UnionEnum(['signature', 'date', 'text', 'checkbox', 'radio', 'dropdown'], {
          example: 'text',
          description: 'Type of input.',
          default: undefined,
        }),
      ),
      content_type: t.Optional(
        t.UnionEnum(
          [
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
          ],
          { example: 'signature', description: 'Content type of input.', default: undefined },
        ),
      ),
      page_index: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 4,
          description: 'Index of page that the input is on.',
        }),
      ),
      read_only: t.Optional(
        t.Boolean({
          example: true,
          description: 'Indicates whether this input is read-only (cannot be modified by signers).',
        }),
      ),
      validation: t.Optional(
        t.Union(
          [
            SignRequestSignerInputValidationSchema,
            t.Union([
              t.Object(
                {},
                {
                  additionalProperties: false,
                  title: 'OpenAPI 3.0 null schema type',
                  description: 'The definition for a null schema type in OpenAPI `3.0`.',
                },
              ),
              t.Null(),
            ]),
          ],
          {
            example: { validation_type: 'email' },
            description:
              'Specifies the formatting rules that signers must follow for text field inputs.\nIf set, this validation is mandatory.',
          },
        ),
      ),
      reason: t.Optional(
        t.Union([
          t.String({
            example: 'I read and approve this document',
            description:
              "The reason for the signer's input, applicable to signature or initial content types\nin a `cfr11` request flow. The value is `null` when not applicable.",
          }),
          t.Null(),
        ]),
      ),
      is_validated: t.Optional(
        t.Union([
          t.Boolean({
            example: true,
            description:
              "Indicates whether the signer's input has been validated through re-authentication.\nApplicable only for signature or initial content types in a `cfr11` request flow.\nThe value is `null` for standard request flows or non-applicable input types.",
          }),
          t.Null(),
        ]),
      ),
    }),
  ],
  {
    title: 'Sign Request Signer Input',
    description: 'Input created by a Signer on a Sign Request.',
  },
)

export const SignRequestSignerAttachmentSchema = t.Object(
  {
    id: t.Optional(
      t.Union([
        t.String({ example: '12345', description: 'Identifier of the attachment file.' }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.Union([
        t.String({
          example: 'proof_of_identity.pdf',
          description: 'Display name of the attachment file.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Signer Attachment',
    description: 'Metadata describing a file uploaded by a signer as an attachment.',
  },
)

export const SignRequestSignerSchema = t.Intersect(
  [
    SignRequestCreateSignerSchema,
    t.Object({
      has_viewed_document: t.ReadonlyOptional(
        t.Boolean({
          example: true,
          description: 'Set to `true` if the signer views the document.',
          readOnly: true,
        }),
      ),
      signer_decision: t.Optional(
        t.Union([
          t.Object(
            {
              type: t.Optional(
                t.UnionEnum(['signed', 'declined'], {
                  example: 'signed',
                  description: 'Type of decision made by the signer.',
                  default: undefined,
                }),
              ),
              finalized_at: t.Optional(
                t.Date({
                  example: '2021-04-26T08:12:13.982Z',
                  description: 'Date and Time that the decision was made.',
                }),
              ),
              additional_info: t.Optional(
                t.Union([
                  t.String({
                    example: 'Requesting changes before signing.',
                    description:
                      'Additional info about the decision, such as the decline reason from the signer.',
                  }),
                  t.Null(),
                ]),
              ),
            },
            { description: 'Final decision made by the signer.' },
          ),
          t.Null(),
        ]),
      ),
      inputs: t.ReadonlyOptional(t.Array(SignRequestSignerInputSchema, { readOnly: true })),
      embed_url: t.ReadonlyOptional(
        t.Union([
          t.String({
            example: 'https://example.com',
            description: 'URL to direct a signer to for signing.',
            readOnly: true,
          }),
          t.Null(),
        ]),
      ),
      iframeable_embed_url: t.Optional(
        t.Union([
          t.String({
            example:
              'https://app.box.com/embed/sign/document/gfhr4222-a331-494b-808b-79bc7f3992a3/f14d7098-a331-494b-808b-79bc7f3992a4',
            description:
              'This URL is specifically designed for\nsigning documents within an HTML `iframe` tag.\nIt will be returned in the response\nonly if the `embed_url_external_user_id`\nparameter was passed in the\n`create Box Sign request` call.',
          }),
          t.Null(),
        ]),
      ),
      attachments: t.Optional(
        t.Union([
          t.Array(SignRequestSignerAttachmentSchema, {
            description: 'Attachments that the signer uploaded.',
          }),
          t.Null(),
        ]),
      ),
    }),
  ],
  {
    title: 'Signer fields for Box Sign request response',
    description: 'The schema for a Signer object used\non the body of a Box Sign request object.',
  },
)

export const SignRequestSchema = t.Intersect(
  [
    SignRequestBaseSchema,
    t.Object({
      type: t.Optional(
        t.Literal('sign-request', {
          example: 'sign-request',
          description: 'The value will always be `sign-request`.',
        }),
      ),
      source_files: t.Optional(
        t.Array(FileBaseSchema, {
          description:
            'List of files to create a signing document from. This is currently limited to ten files. Only the ID and type fields are required for each file.',
        }),
      ),
      signers: t.Optional(
        t.Array(SignRequestSignerSchema, {
          description: 'Array of signers for the signature request.',
        }),
      ),
      signature_color: t.Optional(
        t.Union([
          t.String({
            example: 'blue',
            description: 'Force a specific color for the signature (blue, black, or red).',
          }),
          t.Null(),
        ]),
      ),
      id: t.Optional(t.String({ example: '12345', description: 'Box Sign request ID.' })),
      prepare_url: t.Optional(
        t.Union([
          t.String({
            example: 'https://prepareurl.com',
            description:
              'This URL is returned if `is_document_preparation_needed` is\nset to `true` in the request. The parameter is used to prepare\nthe signature request\nusing the UI. The signature request is not\nsent until the preparation\nphase is complete.',
          }),
          t.Null(),
        ]),
      ),
      signing_log: t.Optional(t.Intersect([FileMiniSchema, t.Unknown()])),
      status: t.Optional(
        t.UnionEnum(
          [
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
          ],
          {
            example: 'converting',
            description: 'Describes the status of the signature request.',
            default: undefined,
          },
        ),
      ),
      sign_files: t.Optional(
        t.Object(
          {
            files: t.Optional(t.Array(FileMiniSchema)),
            is_ready_for_download: t.Optional(
              t.Boolean({
                example: true,
                description:
                  'Indicates whether the `sign_files` documents are processing\nand the PDFs may be out of date. A change to any document\nrequires processing on all `sign_files`. We\nrecommended waiting until processing is finished\n(and this value is true) before downloading the PDFs.',
              }),
            ),
          },
          {
            description:
              'List of files that will be signed, which are copies of the original\nsource files. A new version of these files are created as signers sign\nand can be downloaded at any point in the signing process.',
          },
        ),
      ),
      auto_expire_at: t.Optional(
        t.Union([
          t.Date({
            example: '2021-04-26T08:12:13.982Z',
            description:
              'Uses `days_valid` to calculate the date and time, in GMT, the sign request will expire if unsigned.',
          }),
          t.Null(),
        ]),
      ),
      parent_folder: t.Optional(t.Intersect([FolderMiniSchema, t.Unknown()])),
      collaborator_level: t.Optional(
        t.Union([
          t.String({
            example: 'owner',
            description:
              'The collaborator level of the user to the sign request. Values can include "owner", "editor", and "viewer".',
          }),
          t.Null(),
        ]),
      ),
      short_id: t.Optional(
        t.String({ example: 'SR-12345', description: 'Short identifier for the sign request.' }),
      ),
      created_at: t.Optional(
        t.Date({
          example: '2025-02-01T12:00:00Z',
          description: 'Timestamp marking when the sign request was created.',
        }),
      ),
      finished_at: t.Optional(
        t.Union([
          t.Date({
            example: '2025-02-02T12:00:00Z',
            description: 'Timestamp indicating when all signing actions completed.',
          }),
          t.Null(),
        ]),
      ),
      error_code: t.ReadonlyOptional(
        t.Union([
          t.String({
            example: 'cfr11_validation_failed',
            description:
              'When the sign request is in an error state, identifies the specific\nreason. Null when no error code applies.',
            readOnly: true,
          }),
          t.Null(),
        ]),
      ),
      sender_email: t.Optional(
        t.Union([
          t.String({
            example: 'sender@box.com',
            description: 'The email address of the sender of the sign request.',
          }),
          t.Null(),
        ]),
      ),
      sender_id: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            example: 12345,
            description: 'The user ID of the sender of the sign request.',
          }),
          t.Null(),
        ]),
      ),
    }),
  ],
  { title: 'Box Sign request', description: 'A Box Sign request object.' },
)

export const SignRequestCancelRequestSchema = t.Object(
  {
    reason: t.Optional(
      t.String({
        example: 'Project cancelled',
        description: 'An optional reason for cancelling the sign request.',
      }),
    ),
  },
  {
    title: 'Sign request cancel request',
    description: 'Request body for cancelling a sign request.',
  },
)

export const SignRequestCreateRequestSchema = t.Intersect(
  [
    SignRequestBaseSchema,
    t.Object({
      source_files: t.Optional(
        t.Union([
          t.Array(FileBaseSchema, {
            maxItems: 10,
            description:
              'List of files to create a signing document from. This is currently limited to ten files. Only the ID and type fields are required for each file.',
          }),
          t.Null(),
        ]),
      ),
      signature_color: t.Optional(
        t.Union([
          t.UnionEnum(['blue', 'black', 'red'], {
            example: 'blue',
            description: 'Force a specific color for the signature (blue, black, or red).',
            default: undefined,
          }),
          t.Null(),
        ]),
      ),
      signers: t.Optional(
        t.Array(SignRequestCreateSignerSchema, {
          description:
            'Array of signers for the signature request. 35 is the\nmax number of signers permitted.\n\n**Note**: It may happen that some signers belong to conflicting [segments](https://developer.box.com/reference/resources/shield-information-barrier-segment-member) (user groups).\nThis means that due to the security policies, users are assigned to segments to prevent exchanges or communication that could lead to ethical conflicts.\nIn such a case, an attempt to send the sign request will result in an error.\n\nRead more about [segments and ethical walls](https://support.box.com/hc/en-us/articles/9920431507603-Understanding-Information-Barriers#h_01GFVJEHQA06N7XEZ4GCZ9GFAQ).',
        }),
      ),
      parent_folder: t.Optional(t.Intersect([FolderMiniSchema, t.Unknown()])),
    }),
  ],
  { title: 'Create a Box Sign request', description: 'Creates a Box Sign request object.' },
)

export const SignRequestsSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
              description: 'The marker for the start of the next page of results.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    t.Object({
      entries: t.Optional(
        t.Array(SignRequestSchema, { description: 'A list of Box Sign requests.' }),
      ),
    }),
  ],
  {
    title: 'Box Sign requests',
    description:
      'A standard representation of a signature request, as returned from any Box Sign\nAPI endpoints by default.',
  },
)

export const TemplateSignerInputSchema = t.Intersect(
  [
    SignRequestPrefillTagSchema,
    t.Object({
      type: t.Optional(
        t.UnionEnum(['signature', 'date', 'text', 'checkbox', 'attachment', 'radio', 'dropdown'], {
          example: 'text',
          description: 'Type of input.',
          default: undefined,
        }),
      ),
      content_type: t.Optional(
        t.UnionEnum(
          [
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
          ],
          { example: 'text', description: 'Content type of input.', default: undefined },
        ),
      ),
      is_required: t.Optional(
        t.Boolean({ example: true, description: 'Whether or not the input is required.' }),
      ),
      page_index: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 4,
          description: 'Index of page that the input is on.',
        }),
      ),
      document_id: t.Optional(
        t.Union([
          t.String({
            example: '123075213-eb54b537-8b25-445e-87c1-5a1c67d8cbd7',
            description: 'Document identifier.',
          }),
          t.Null(),
        ]),
      ),
      dropdown_choices: t.Optional(
        t.Union([
          t.Array(t.String(), {
            example: ['Yes', 'No', 'Maybe'],
            description:
              'When the input is of the type `dropdown` this\nvalues will be filled with all the\ndropdown options.',
          }),
          t.Null(),
        ]),
      ),
      group_id: t.Optional(
        t.Union([
          t.String({
            example: 'da317330-225a-4c72-89ad-0d6dcaaf4df6',
            description:
              'When the input is of type `radio` they can be\ngrouped to gather with this identifier.',
          }),
          t.Null(),
        ]),
      ),
      coordinates: t.Optional(
        t.Object(
          {
            x: t.Optional(
              t.Number({
                example: 0.672258592471358,
                description:
                  'Relative x coordinate to the page the input is on, ranging from 0 to 1.',
              }),
            ),
            y: t.Optional(
              t.Number({
                example: 0.18654283173599448,
                description:
                  'Relative y coordinate to the page the input is on, ranging from 0 to 1.',
              }),
            ),
          },
          { description: 'Where the input is located on a page.' },
        ),
      ),
      dimensions: t.Optional(
        t.Object(
          {
            width: t.Optional(
              t.Number({
                example: 0.2618657937806874,
                description: 'Relative width to the page the input is on, ranging from 0 to 1.',
              }),
            ),
            height: t.Optional(
              t.Number({
                example: 0.05311728090109673,
                description: 'Relative height to the page the input is on, ranging from 0 to 1.',
              }),
            ),
          },
          { description: 'The size of the input.' },
        ),
      ),
      label: t.Optional(
        t.Union([
          t.String({
            example: 'Legal name',
            description:
              'The label field is used especially for text, attachment, radio, and checkbox type inputs.',
          }),
          t.Null(),
        ]),
      ),
      read_only: t.Optional(
        t.Boolean({
          example: true,
          description: 'Indicates whether this input is read-only (cannot be modified by signers).',
        }),
      ),
      validation: t.Optional(
        t.Union(
          [
            SignRequestSignerInputValidationSchema,
            t.Union([
              t.Object(
                {},
                {
                  additionalProperties: false,
                  title: 'OpenAPI 3.0 null schema type',
                  description: 'The definition for a null schema type in OpenAPI `3.0`.',
                },
              ),
              t.Null(),
            ]),
          ],
          {
            example: { validation_type: 'email' },
            description:
              'Specifies the formatting rules that signers must follow for text field inputs.\nIf set, this validation is mandatory.',
          },
        ),
      ),
    }),
  ],
  { title: 'Template Signer Input', description: 'Input created by a Signer on a Template.' },
)

export const TemplateSignerVerificationMethodLoginSchema = t.Object(
  {
    type: t.Literal('login', { example: 'login', description: 'The type of verification method.' }),
  },
  {
    title: 'Template Signer Login Verification Method',
    description:
      'When used as a verification method the signer will need to \nlog in to a Box account before signing the request. If the \nsigner does not have an existing account, they will have the \noption to create a free Box account.',
  },
)

export const TemplateSignerVerificationMethodPhoneSMSSchema = t.Object(
  {
    type: t.Literal('phone', { example: 'phone', description: 'The type of verification method.' }),
  },
  {
    title: 'Template Signer Phone SMS Verification Method',
    description:
      'When used as a verification method, prior to signing the document, \nthe signer will have to verify themselves using two-factor \nauthentication by receiving an SMS message on their phone.',
  },
)

export const TemplateSignerVerificationMethodCacPivSchema = t.Object(
  {
    type: t.Literal('cac_piv', {
      example: 'cac_piv',
      description: 'The type of verification method.',
    }),
  },
  {
    title: 'Template Signer CAC/PIV Verification Method',
    description:
      'The verification method to be used when user has to verify themselves using a CAC/PIV smart-card.',
  },
)

export const TemplateSignerVerificationMethodSchema = t.Union(
  [
    TemplateSignerVerificationMethodLoginSchema,
    TemplateSignerVerificationMethodPhoneSMSSchema,
    TemplateSignerVerificationMethodCacPivSchema,
  ],
  {
    title: 'Verification method for Sign Request Template Signer',
    description:
      'A verification method for a signer in a Sign Request Template.\nThis property can be used instead of the `login_required`, `is_phone_number_required` properties.\nIf this property is used, the `login_required` and `is_phone_number_required` properties will be ignored.',
  },
)

export const TemplateSignerSchema = t.Object(
  {
    inputs: t.ReadonlyOptional(t.Array(TemplateSignerInputSchema, { readOnly: true })),
    email: t.Optional(
      t.Union([
        t.String({ example: 'example@mail.com', description: 'Email address of the signer.' }),
        t.Null(),
      ]),
    ),
    role: t.Optional(
      t.UnionEnum(['signer', 'approver', 'final_copy_reader'], {
        example: 'signer',
        description:
          'Defines the role of the signer in the signature request. A role of\n`signer` needs to sign the document, a role `approver`\napproves the document and\na `final_copy_reader` role only\nreceives the final signed document and signing log.',
        default: 'signer',
      }),
    ),
    is_in_person: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Used in combination with an embed URL for a sender.\nAfter the sender signs, they will be\nredirected to the next `in_person` signer.',
      }),
    ),
    order: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 2,
        description: 'Order of the signer.',
      }),
    ),
    signer_group_id: t.Optional(
      t.Union([
        t.String({
          example: 'cd4ff89-8fc1-42cf-8b29-1890dedd26d7',
          description:
            'If provided, this value points signers that are assigned the same inputs and belongs to same signer group.\nA signer group is not a Box Group. It is an entity that belongs to the template itself and can only be used\nwithin Box Sign requests created from it.',
        }),
        t.Null(),
      ]),
    ),
    label: t.Optional(
      t.Union([
        t.String({
          example: 'Jane Doe',
          description:
            'A placeholder label for the signer set by the template creator to differentiate between signers.',
        }),
        t.Null(),
      ]),
    ),
    public_id: t.Optional(
      t.String({
        example: 'RJZYYVPR',
        description:
          'An identifier for the signer. This can be used to identify a signer within the template.',
      }),
    ),
    is_password_required: t.Optional(
      t.Union([
        t.Boolean({
          example: true,
          description:
            'If true for signers with a defined email, the password provided when the template was created is used by default. \nIf true for signers without a specified / defined email, the creator needs to provide a password when using the template.',
        }),
        t.Null(),
      ]),
    ),
    is_phone_number_required: t.Optional(
      t.Union([
        t.Boolean({
          example: true,
          description:
            'If true for signers with a defined email, the phone number provided when the template was created is used by default. \nIf true for signers without a specified / defined email, the template creator needs to provide a phone number when creating a request.',
        }),
        t.Null(),
      ]),
    ),
    login_required: t.Optional(
      t.Union([
        t.Boolean({
          example: true,
          description: 'If true, the signer is required to login to access the document.',
        }),
        t.Null(),
      ]),
    ),
    verification_method: t.Optional(
      t.Union(
        [
          TemplateSignerVerificationMethodSchema,
          t.Union([
            t.Object(
              {},
              {
                additionalProperties: false,
                title: 'OpenAPI 3.0 null schema type',
                description: 'The definition for a null schema type in OpenAPI `3.0`.',
              },
            ),
            t.Null(),
          ]),
        ],
        { example: { type: 'login' }, description: 'The verification method for the signer.' },
      ),
    ),
  },
  { title: 'Signer fields for Templates', description: 'The schema for a Signer for Templates.' },
)

export const SignTemplateSchema = t.Object({
  type: t.Optional(
    t.Literal('sign-template', {
      example: 'sign-template',
      description: 'The value will always be `sign-template`.',
    }),
  ),
  id: t.Optional(
    t.String({
      example: '4206996024-14944f75-c34b-478a-95a1-264b1ff80d35',
      description: 'Template identifier.',
    }),
  ),
  name: t.Optional(
    t.Union([
      t.String({ example: 'Official contract', description: 'The name of the template.' }),
      t.Null(),
    ]),
  ),
  email_subject: t.Optional(
    t.Union([
      t.String({
        example: 'Sign Request from Acme',
        description:
          'Subject of signature request email. This is cleaned by sign\nrequest. If this field is not passed, a default subject will be used.',
      }),
      t.Null(),
    ]),
  ),
  email_message: t.Optional(
    t.Union([
      t.String({
        example: 'Hello! Please sign the document below',
        description:
          'Message to include in signature request email. The field\nis cleaned through sanitization of specific characters. However,\nsome html tags are allowed. Links included in the\nmessage are also converted to hyperlinks in the email. The\nmessage may contain the following html tags including `a`, `abbr`,\n`acronym`, `b`, `blockquote`, `code`, `em`, `i`, `ul`, `li`, `ol`, and\n`strong`. Be aware that when the text\nto html ratio is too high, the email\nmay end up in spam filters. Custom styles on\nthese tags are not allowed.\nIf this field is not passed, a default message will be used.',
      }),
      t.Null(),
    ]),
  ),
  days_valid: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 730,
        example: 2,
        description:
          'Set the number of days after which the\ncreated signature request will automatically\nexpire if not completed. By default, we do\nnot apply any expiration date on signature\nrequests, and the signature request does not expire.',
      }),
      t.Null(),
    ]),
  ),
  parent_folder: t.Optional(t.Intersect([FolderMiniSchema, t.Unknown()])),
  source_files: t.Optional(
    t.Array(FileMiniSchema, {
      description:
        'List of files to create a signing document from.\nOnly the ID and type fields are required\nfor each file.',
    }),
  ),
  are_fields_locked: t.Optional(
    t.Boolean({
      example: false,
      description: 'Indicates if the template input\nfields are editable or not.',
    }),
  ),
  are_options_locked: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Indicates if the template document options\nare editable or not,\nfor example renaming the document.',
    }),
  ),
  are_recipients_locked: t.Optional(
    t.Boolean({
      example: false,
      description: 'Indicates if the template signers are editable or not.',
    }),
  ),
  are_email_settings_locked: t.Optional(
    t.Boolean({
      example: true,
      description: 'Indicates if the template email settings are editable or not.',
    }),
  ),
  are_files_locked: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Indicates if the template files are editable or not.\nThis includes deleting or renaming template files.',
    }),
  ),
  signers: t.Optional(
    t.Array(TemplateSignerSchema, {
      description:
        'Array of signers for the template.\n\n**Note**: It may happen that some signers specified in the template belong to conflicting [segments](https://developer.box.com/reference/resources/shield-information-barrier-segment-member) (user groups).\nThis means that due to the security policies, users are assigned to segments to prevent exchanges or communication that could lead to ethical conflicts.\nIn such a case, an attempt to send a sign request based on a template that lists signers in conflicting segments will result in an error.\n\nRead more about [segments and ethical walls](https://support.box.com/hc/en-us/articles/9920431507603-Understanding-Information-Barriers#h_01GFVJEHQA06N7XEZ4GCZ9GFAQ).',
    }),
  ),
  additional_info: t.Optional(
    t.Object(
      {
        non_editable: t.Optional(
          t.Array(
            t.UnionEnum(
              ['email_subject', 'email_message', 'name', 'days_valid', 'signers', 'source_files'],
              { default: undefined },
            ),
            { example: ['email_subject', 'name'], description: 'Non editable fields.' },
          ),
        ),
        required: t.Optional(
          t.Object(
            {
              signers: t.Optional(
                t.Array(t.Array(t.Literal('email'), { example: ['email'] }), {
                  example: [['email'], ['email']],
                  description: 'Required signer fields.',
                }),
              ),
            },
            { description: 'Required fields.' },
          ),
        ),
      },
      {
        description:
          'Additional information on which fields are\nrequired and which fields are not editable.',
      },
    ),
  ),
  ready_sign_link: t.Optional(
    t.Union([
      t.Object(
        {
          url: t.Optional(
            t.String({
              example:
                '"https://app.box.com/sign/\nready-sign-link/a1cdf2c7-fa81-4a67-8163-1e5f4dbe5178"',
              description: 'The URL that can be sent to signers.',
            }),
          ),
          name: t.Optional(
            t.Union([
              t.String({ example: 'Official contract', description: 'Request name.' }),
              t.Null(),
            ]),
          ),
          instructions: t.Optional(
            t.Union([
              t.String({
                example: 'Hello! Please sign the document below',
                description: 'Extra instructions for all signers.',
              }),
              t.Null(),
            ]),
          ),
          folder_id: t.Optional(
            t.Union([
              t.String({
                example: '12345',
                description:
                  'The destination folder to place final,\nsigned document and signing\nlog. Only `ID` and `type` fields are required.\nThe root folder,\nfolder ID `0`, cannot be used.',
              }),
              t.Null(),
            ]),
          ),
          is_notification_disabled: t.Optional(
            t.Boolean({
              example: true,
              description: 'Whether to disable notifications when\na signer has signed.',
            }),
          ),
          is_active: t.Optional(
            t.Boolean({
              example: false,
              description: 'Whether the ready sign link is enabled or not.',
            }),
          ),
        },
        {
          description:
            "Box's ready-sign link feature enables you to create a\nlink to a signature request that\nyou've created from a template. Use this link\nwhen you want to post a signature request\non a public form — such as an email, social media post,\nor web page — without knowing who the signers will be.\nNote: The ready-sign link feature is\nlimited to Enterprise Plus customers and not\navailable to Box Verified Enterprises.",
        },
      ),
      t.Null(),
    ]),
  ),
  custom_branding: t.Optional(
    t.Union([
      t.Object(
        {
          company_name: t.Optional(
            t.Union([
              t.String({ example: 'Corporation inc.', description: 'Name of the company.' }),
              t.Null(),
            ]),
          ),
          logo_uri: t.Optional(
            t.Union([
              t.String({
                example:
                  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA\nAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A\n8AAQUBAScY42YAAAAASUVORK5CYII=',
                description: 'Custom branding logo URI in the form of a base64 image.',
              }),
              t.Null(),
            ]),
          ),
          branding_color: t.Optional(
            t.Union([
              t.String({ example: '9E5E6F', description: 'Custom branding color in hex.' }),
              t.Null(),
            ]),
          ),
          email_footer_text: t.Optional(
            t.Union([
              t.String({
                example: 'Contact email email@mail.com',
                description: 'Content of the email footer.',
              }),
              t.Null(),
            ]),
          ),
        },
        { description: 'Custom branding applied to notifications\nand signature requests.' },
      ),
      t.Null(),
    ]),
  ),
  request_flow: t.Optional(
    t.Union([
      t.String({
        example: 'standard',
        description:
          'The sign flow of sign requests created from the template. Values can include `standard` or `cfr11`.',
      }),
      t.Null(),
    ]),
  ),
})

export const SignTemplatesSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
              description: 'The marker for the start of the next page of results.',
            }),
            t.Null(),
          ]),
        ),
        prev_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih',
              description: 'The marker for the start of the previous page of results.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    t.Object({
      entries: t.Optional(t.Array(SignTemplateSchema, { description: 'A list of templates.' })),
    }),
  ],
  {
    title: 'Box Sign templates',
    description: 'A list of templates, as returned from any Box Sign\nAPI endpoints by default.',
  },
)

export const TimelineSkillCardSchema = t.Object(
  {
    created_at: t.Optional(
      t.Date({
        example: '2018-04-13T13:53:23-07:00',
        description: 'The optional date and time this card was created at.',
      }),
    ),
    type: t.Literal('skill_card', {
      example: 'skill_card',
      description: 'The value will always be `skill_card`.',
    }),
    skill_card_type: t.Literal('timeline', {
      example: 'timeline',
      description: 'The value will always be `timeline`.',
    }),
    skill_card_title: t.Optional(
      t.Object(
        {
          code: t.Optional(
            t.String({ example: 'Faces', description: 'An optional identifier for the title.' }),
          ),
          message: t.String({
            example: 'Faces',
            description: 'The actual title to show in the UI.',
          }),
        },
        { description: 'The title of the card.' },
      ),
    ),
    skill: t.Object(
      {
        type: t.Literal('service', {
          example: 'service',
          description: 'The value will always be `service`.',
        }),
        id: t.String({
          example: 'image-recognition-service',
          description:
            'A custom identifier that represent the service that\napplied this metadata.',
        }),
      },
      { description: 'The service that applied this metadata.' },
    ),
    invocation: t.Object(
      {
        type: t.Literal('skill_invocation', {
          example: 'skill_invocation',
          description: 'The value will always be `skill_invocation`.',
        }),
        id: t.String({
          example: 'image-recognition-service-123',
          description:
            'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
        }),
      },
      {
        description:
          'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
      },
    ),
    duration: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1000,
        description: 'An total duration in seconds of the timeline.',
      }),
    ),
    entries: t.Array(
      t.Object(
        {
          text: t.Optional(
            t.String({
              example: 'John',
              description:
                'The text of the entry. This would be the display\nname for an item being placed on the timeline, for example the name\nof the person who was detected in a video.',
            }),
          ),
          appears: t.Optional(
            t.Array(
              t.Object(
                {
                  start: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      example: 1,
                      description:
                        'The time in seconds when an\nentry should start appearing on a timeline.',
                    }),
                  ),
                  end: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      example: 20,
                      description:
                        'The time in seconds when an\nentry should stop appearing on a timeline.',
                    }),
                  ),
                },
                { description: 'The timestamp for an entry.' },
              ),
              {
                description:
                  'Defines a list of timestamps for when this item should appear on the\ntimeline.',
              },
            ),
          ),
          image_url: t.Optional(
            t.String({
              example: 'https://example.com/image1.jpg',
              description:
                'The image to show on a for an entry that appears\non a timeline. This image URL is required for every entry.\n\nThe image will be shown in a\nlist of items (for example faces), and clicking\nthe image will show the user where that entry\nappears during the duration of this entry.',
            }),
          ),
        },
        { description: "An single item that's placed on multiple items on the timeline." },
      ),
      { description: 'A list of entries on the timeline.' },
    ),
  },
  {
    title: 'Timeline Skill Card',
    description: 'A Box Skill metadata card that places a list of images on a\ntimeline.',
  },
)

export const TranscriptSkillCardSchema = t.Object(
  {
    created_at: t.Optional(
      t.Date({
        example: '2018-04-13T13:53:23-07:00',
        description: 'The optional date and time this card was created at.',
      }),
    ),
    type: t.Literal('skill_card', {
      example: 'skill_card',
      description: 'The value will always be `skill_card`.',
    }),
    skill_card_type: t.Literal('transcript', {
      example: 'transcript',
      description: 'The value will always be `transcript`.',
    }),
    skill_card_title: t.Optional(
      t.Object(
        {
          code: t.Optional(
            t.String({
              example: 'my_transcripts',
              description: 'An optional identifier for the title.',
            }),
          ),
          message: t.String({
            example: 'My Transcripts',
            description: 'The actual title to show in the UI.',
          }),
        },
        { description: 'The title of the card.' },
      ),
    ),
    skill: t.Object(
      {
        type: t.Literal('service', {
          example: 'service',
          description: 'The value will always be `service`.',
        }),
        id: t.String({
          example: 'transciption-service',
          description:
            'A custom identifier that represent the service that\napplied this metadata.',
        }),
      },
      { description: 'The service that applied this metadata.' },
    ),
    invocation: t.Object(
      {
        type: t.Literal('skill_invocation', {
          example: 'skill_invocation',
          description: 'The value will always be `skill_invocation`.',
        }),
        id: t.String({
          example: 'transciption-service-123',
          description:
            'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
        }),
      },
      {
        description:
          'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
      },
    ),
    duration: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1000,
        description:
          'An optional total duration in seconds.\n\nUsed with a `skill_card_type` of `transcript` or\n`timeline`.',
      }),
    ),
    entries: t.Array(
      t.Object(
        {
          text: t.Optional(
            t.String({
              example: 'Hi, and welcome to this video...',
              description:
                'The text of the entry. This would be the transcribed text assigned\nto the entry on the timeline.',
            }),
          ),
          appears: t.Optional(
            t.Array(
              t.Object(
                {
                  start: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      example: 1,
                      description:
                        'The time in seconds when an\nentry should start appearing on a timeline.',
                    }),
                  ),
                },
                { description: 'The timestamp for an entry.' },
              ),
              {
                description:
                  'Defines when a transcribed bit of text appears. This only includes a\nstart time and no end time.',
              },
            ),
          ),
        },
        { description: 'An entry in the `entries` attribute of a metadata card.' },
      ),
      {
        description:
          'A list of entries for the card. This represents the individual entries of\nthe transcription.',
      },
    ),
  },
  {
    title: 'Transcript Skill Card.',
    description: 'A Box Skill metadata card that adds a transcript to a file.',
  },
)

export const StatusSkillCardSchema = t.Object(
  {
    created_at: t.Optional(
      t.Date({
        example: '2018-04-13T13:53:23-07:00',
        description: 'The optional date and time this card was created at.',
      }),
    ),
    type: t.Literal('skill_card', {
      example: 'skill_card',
      description: 'The value will always be `skill_card`.',
    }),
    skill_card_type: t.Literal('status', {
      example: 'status',
      description: 'The value will always be `status`.',
    }),
    skill_card_title: t.Optional(
      t.Object(
        {
          code: t.Optional(
            t.String({ example: 'status', description: 'An optional identifier for the title.' }),
          ),
          message: t.String({
            example: 'Status',
            description: 'The actual title to show in the UI.',
          }),
        },
        { description: 'The title of the card.' },
      ),
    ),
    status: t.Object(
      {
        code: t.UnionEnum(
          ['invoked', 'processing', 'success', 'transient_failure', 'permanent_failure'],
          {
            example: 'success',
            description:
              'A code for the status of this Skill invocation. By\ndefault each of these will have their own accompanied\nmessages. These can be adjusted by setting the `message`\nvalue on this object.',
            default: undefined,
          },
        ),
        message: t.Optional(
          t.String({
            example: "We're preparing to process your file. Please hold on!",
            description:
              'A custom message that can be provided with this status.\nThis will be shown in the web app to the end user.',
          }),
        ),
      },
      {
        description:
          'Sets the status of the skill. This can be used to show a message to the user while the Skill is processing the data, or if it was not able to process the file.',
      },
    ),
    skill: t.Object(
      {
        type: t.Literal('service', {
          example: 'service',
          description: 'The value will always be `service`.',
        }),
        id: t.String({
          example: 'image-recognition-service',
          description:
            'A custom identifier that represent the service that\napplied this metadata.',
        }),
      },
      { description: 'The service that applied this metadata.' },
    ),
    invocation: t.Object(
      {
        type: t.Literal('skill_invocation', {
          example: 'skill_invocation',
          description: 'The value will always be `skill_invocation`.',
        }),
        id: t.String({
          example: 'image-recognition-service-123',
          description:
            'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
        }),
      },
      {
        description:
          'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
      },
    ),
  },
  {
    title: 'Status Skill Card',
    description: 'A Box Skill metadata card that puts a status message in the metadata sidebar.',
  },
)

export const SkillCardSchema = t.Union(
  [
    KeywordSkillCardSchema,
    TimelineSkillCardSchema,
    TranscriptSkillCardSchema,
    StatusSkillCardSchema,
  ],
  { title: 'Box Skill card', description: 'Box Skill card.' },
)

export const SkillCardsMetadataSchema = t.Object(
  {
    $canEdit: t.Optional(
      t.Boolean({ example: true, description: 'Whether the user can edit this metadata.' }),
    ),
    $id: t.Optional(
      t.String({
        format: 'uuid',
        maxLength: 36,
        example: '01234500-12f1-1234-aa12-b1d234cb567e',
        description: 'A UUID to identify the metadata object.',
      }),
    ),
    $parent: t.Optional(
      t.String({ example: 'folder_59449484661,', description: 'An ID for the parent folder.' }),
    ),
    $scope: t.Optional(
      t.String({
        example: 'enterprise_27335',
        description: 'An ID for the scope in which this template\nhas been applied.',
      }),
    ),
    $template: t.Optional(
      t.String({ example: 'properties', description: 'The name of the template.' }),
    ),
    $type: t.Optional(
      t.String({
        example: 'properties-6bcba49f-ca6d-4d2a-a758-57fe6edf44d0',
        description:
          'A unique identifier for the "type" of this instance. This is an internal\nsystem property and should not be used by a client application.',
      }),
    ),
    $typeVersion: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        description:
          'The last-known version of the template of the object. This is an internal\nsystem property and should not be used by a client application.',
      }),
    ),
    $version: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description:
          'The version of the metadata object. Starts at 0 and increases every time\na user-defined property is modified.',
      }),
    ),
    cards: t.Optional(
      t.Array(SkillCardSchema, {
        description: 'A list of Box Skill cards that have been applied to this file.',
      }),
    ),
  },
  {
    title: 'Skills metadata instance',
    description: 'The metadata assigned to a using for Box skills.',
  },
)

export const StoragePolicyMiniSchema = t.Object(
  {
    id: t.String({
      example: '11446498',
      description: 'The unique identifier for this storage policy.',
    }),
    type: t.Literal('storage_policy', {
      example: 'storage_policy',
      description: 'The value will always be `storage_policy`.',
    }),
  },
  { title: 'Storage policy (Mini)', description: 'A mini description of a Storage Policy object.' },
)

export const StoragePolicySchema = t.Intersect(
  [
    StoragePolicyMiniSchema,
    t.Object({
      name: t.Optional(
        t.String({
          example: 'Montreal / Dublin',
          description: 'A descriptive name of the region.',
        }),
      ),
    }),
  ],
  { title: 'Storage policy', description: 'The Storage Policy object describes the storage zone.' },
)

export const StoragePoliciesSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
              description: 'The marker for the start of the next page of results.',
            }),
            t.Null(),
          ]),
        ),
        prev_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih',
              description: 'The marker for the start of the previous page of results.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    t.Object({
      entries: t.Optional(
        t.Array(StoragePolicySchema, { description: 'A list of storage policies.' }),
      ),
    }),
  ],
  { title: 'Storage policies', description: 'A list of storage policies.' },
)

export const StoragePolicyAssignmentSchema = t.Object(
  {
    id: t.String({
      example: 'ZW50ZXJwcmlzZV8xMjM0NTY3ODkw',
      description: 'The unique identifier for a storage policy assignment.',
    }),
    type: t.Literal('storage_policy_assignment', {
      example: 'storage_policy_assignment',
      description: 'The value will always be `storage_policy_assignment`.',
    }),
    storage_policy: t.Optional(t.Intersect([StoragePolicyMiniSchema, t.Unknown()])),
    assigned_to: t.Optional(
      t.Intersect([
        t.Object(
          {
            id: t.Optional(
              t.String({
                example: '11446498',
                description: 'The unique identifier for this object.',
              }),
            ),
            type: t.Optional(
              t.String({ example: 'file', description: 'The type for this object.' }),
            ),
          },
          { title: 'Reference', description: 'The bare basic reference for an object.' },
        ),
        t.Unknown(),
      ]),
    ),
  },
  {
    title: 'Storage policy assignment',
    description: 'The assignment of a storage policy to a user or enterprise.',
  },
)

export const StoragePolicyAssignmentsSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
              description: 'The marker for the start of the next page of results.',
            }),
            t.Null(),
          ]),
        ),
        prev_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih',
              description: 'The marker for the start of the previous page of results.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    t.Object({
      entries: t.Optional(
        t.Array(StoragePolicyAssignmentSchema, {
          description: 'A list of storage policy assignments.',
        }),
      ),
    }),
  ],
  { title: 'Storage policy assignments', description: 'A list of storage policy assignments.' },
)

export const TaskAssignmentSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '11446498',
        description: 'The unique identifier for this task assignment.',
      }),
    ),
    type: t.Optional(
      t.Literal('task_assignment', {
        example: 'task_assignment',
        description: 'The value will always be `task_assignment`.',
      }),
    ),
    item: t.Optional(t.Intersect([FileMiniSchema, t.Unknown()])),
    assigned_to: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
    message: t.Optional(
      t.String({
        example: 'Please review',
        description:
          'A message that will is included with the task\nassignment. This is visible to the assigned user in the web and mobile\nUI.',
      }),
    ),
    completed_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description:
          'The date at which this task assignment was\ncompleted. This will be `null` if the task is not completed yet.',
      }),
    ),
    assigned_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'The date at which this task was assigned to the user.',
      }),
    ),
    reminded_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'The date at which the assigned user was reminded of this task\nassignment.',
      }),
    ),
    resolution_state: t.Optional(
      t.UnionEnum(['completed', 'incomplete', 'approved', 'rejected'], {
        example: 'incomplete',
        description:
          'The current state of the assignment. The available states depend on\nthe `action` value of the task object.',
        default: undefined,
      }),
    ),
    assigned_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
  },
  {
    title: 'Task assignment',
    description: 'A task assignment defines which task is assigned to which user to complete.',
  },
)

export const TaskAssignmentsSchema = t.Object(
  {
    total_count: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 100,
        description: 'The total number of items in this collection.',
      }),
    ),
    entries: t.Optional(
      t.Array(TaskAssignmentSchema, { description: 'A list of task assignments.' }),
    ),
  },
  { title: 'Task assignments', description: 'A list of task assignments.' },
)

export const TaskSchema = t.Object(
  {
    id: t.Optional(
      t.String({ example: '11446498', description: 'The unique identifier for this task.' }),
    ),
    type: t.Optional(
      t.Literal('task', { example: 'task', description: 'The value will always be `task`.' }),
    ),
    item: t.Optional(t.Intersect([FileMiniSchema, t.Unknown()])),
    due_at: t.Optional(
      t.Date({ example: '2012-12-12T10:53:43-08:00', description: 'When the task is due.' }),
    ),
    action: t.Optional(
      t.UnionEnum(['review', 'complete'], {
        example: 'review',
        description: 'The type of task the task assignee will be prompted to\nperform.',
        default: undefined,
      }),
    ),
    message: t.Optional(
      t.String({
        example: 'Legal review',
        description: 'A message that will be included with the task.',
      }),
    ),
    task_assignment_collection: t.Optional(t.Intersect([TaskAssignmentsSchema, t.Unknown()])),
    is_completed: t.Optional(
      t.Boolean({ example: true, description: 'Whether the task has been completed.' }),
    ),
    created_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
    created_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'When the task object was created.',
      }),
    ),
    completion_rule: t.Optional(
      t.UnionEnum(['all_assignees', 'any_assignee'], {
        example: 'all_assignees',
        description:
          'Defines which assignees need to complete this task before the task\nis considered completed.\n\n* `all_assignees` requires all assignees to review or\napprove the task in order for it to be considered completed.\n* `any_assignee` accepts any one assignee to review or\napprove the task in order for it to be considered completed.',
        default: undefined,
      }),
    ),
  },
  {
    title: 'Task',
    description:
      'A task allows for file-centric workflows within Box. Users can\ncreate tasks on files and assign them to other users for them to complete the\ntasks.',
  },
)

export const TasksSchema = t.Object(
  {
    total_count: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 5000,
        description:
          'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.',
      }),
    ),
    entries: t.Optional(t.Array(TaskSchema, { description: 'A list of tasks.' })),
  },
  { title: 'Tasks', description: 'A list of tasks.' },
)

export const TermsOfServiceSchema = t.Intersect(
  [
    TermsOfServiceBaseSchema,
    t.Object({
      status: t.Optional(
        t.UnionEnum(['enabled', 'disabled'], {
          example: 'enabled',
          description: 'Whether these terms are enabled or not.',
          default: undefined,
        }),
      ),
      enterprise: t.Optional(
        t.Intersect([
          t.Object(
            {
              id: t.Optional(
                t.String({
                  example: '11446498',
                  description: 'The unique identifier for this enterprise.',
                }),
              ),
              type: t.Optional(
                t.Literal('enterprise', {
                  example: 'enterprise',
                  description: 'The value will always be `enterprise`.',
                }),
              ),
              name: t.Optional(
                t.String({ example: 'Acme Inc.', description: 'The name of the enterprise.' }),
              ),
            },
            { title: 'Enterprise', description: 'A representation of a Box enterprise.' },
          ),
          t.Unknown(),
        ]),
      ),
      tos_type: t.Optional(
        t.UnionEnum(['managed', 'external'], {
          example: 'managed',
          description: 'Whether to apply these terms to managed users or external users.',
          default: undefined,
        }),
      ),
      text: t.Optional(
        t.String({
          example: 'By using this service, you agree to ...',
          description:
            'The text for your terms and conditions. This text could be\nempty if the `status` is set to `disabled`.',
        }),
      ),
      created_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'When the legal item was created.',
        }),
      ),
      modified_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'When the legal item was modified.',
        }),
      ),
    }),
  ],
  {
    title: 'Terms of service',
    description: 'The root-level record that is supposed to represent a\nsingle Terms of Service.',
  },
)

export const TermsOfServicesSchema = t.Object(
  {
    total_count: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2,
        description: 'The total number of objects.',
      }),
    ),
    entries: t.Optional(
      t.Array(TermsOfServiceSchema, { description: 'A list of terms of service objects.' }),
    ),
  },
  { title: 'Terms of services', description: 'A list of terms of services.' },
)

export const TermsOfServiceUserStatusSchema = t.Object(
  {
    id: t.String({
      example: '11446498',
      description: 'The unique identifier for this terms of service user status.',
    }),
    type: t.Literal('terms_of_service_user_status', {
      example: 'terms_of_service_user_status',
      description: 'The value will always be `terms_of_service_user_status`.',
    }),
    tos: t.Optional(t.Intersect([TermsOfServiceBaseSchema, t.Unknown()])),
    user: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
    is_accepted: t.Optional(
      t.Boolean({ example: true, description: 'If the user has accepted the terms of services.' }),
    ),
    created_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'When the legal item was created.',
      }),
    ),
    modified_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'When the legal item was modified.',
      }),
    ),
  },
  {
    title: 'Terms of service user status',
    description: 'The association between a Terms of Service and a user.',
  },
)

export const TermsOfServiceUserStatusesSchema = t.Object(
  {
    total_count: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2,
        description: 'The total number of objects.',
      }),
    ),
    entries: t.Optional(
      t.Array(TermsOfServiceUserStatusSchema, {
        description: 'A list of terms of service user statuses.',
      }),
    ),
  },
  {
    title: 'Terms of service user statuses',
    description: 'A list of terms of service user statuses.',
  },
)

export const TrackingCodeSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('tracking_code', {
        example: 'tracking_code',
        description: 'The value will always be `tracking_code`.',
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'department',
        description:
          'The name of the tracking code, which must be preconfigured in\nthe Admin Console.',
      }),
    ),
    value: t.Optional(
      t.String({ example: 'Sales', description: 'The value of the tracking code.' }),
    ),
  },
  {
    title: 'Tracking code',
    description:
      'Tracking codes allow an admin to generate reports from the admin console\nand assign an attribute to a specific group of users.\nThis setting must be enabled for an enterprise before it can be used.',
  },
)

export const TrashFileSchema = t.Object(
  {
    id: t.String({
      example: '123456789',
      description:
        'The unique identifier that represent a file.\n\nThe ID for any file can be determined\nby visiting a file in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/files/123`\nthe `file_id` is `123`.',
    }),
    etag: t.Optional(
      t.Union([
        t.String({
          example: '1',
          description:
            'The HTTP `etag` of this file. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the file if (no) changes have happened.',
        }),
        t.Null(),
      ]),
    ),
    type: t.Literal('file', { example: 'file', description: 'The value will always be `file`.' }),
    sequence_id: t.String({
      example: '3',
      description:
        'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
    }),
    name: t.Optional(t.String({ example: 'Contract.pdf', description: 'The name of the file.' })),
    sha1: t.String({
      example: '85136C79CBF9FE36BB9D05D0639C70C265C18D37',
      description:
        'The SHA1 hash of the file. This can be used to compare the contents\nof a file on Box with a local file.',
    }),
    file_version: t.Optional(t.Intersect([FileVersionMiniSchema, t.Unknown()])),
    description: t.String({
      maxLength: 256,
      example: 'Contract for Q1 renewal',
      description: 'The optional description of this file.',
    }),
    size: t.Integer({
      maximum: 9007199254740991,
      example: 629644,
      description:
        'The file size in bytes. Be careful parsing this integer as it can\nget very large and cause an integer overflow.',
    }),
    path_collection: t.Intersect([
      t.Object(
        {
          total_count: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1,
            description: 'The number of folders in this list.',
          }),
          entries: t.Array(
            t.Object(
              {
                type: t.Optional(
                  t.Literal('folder', {
                    example: 'folder',
                    description: 'The value will always be `folder`.',
                  }),
                ),
                id: t.Optional(
                  t.String({
                    example: '123456789',
                    description: 'The unique identifier that represent a folder.',
                  }),
                ),
                sequence_id: t.Optional(
                  t.Union([
                    t.String({
                      example: null,
                      description: 'This field is null for the Trash folder.',
                    }),
                    t.Null(),
                  ]),
                ),
                etag: t.Optional(
                  t.Union([
                    t.String({
                      example: null,
                      description: 'This field is null for the Trash folder.',
                    }),
                    t.Null(),
                  ]),
                ),
                name: t.Optional(
                  t.String({ example: 'Trash', description: 'The name of the Trash folder.' }),
                ),
              },
              { description: 'The parent folder for this item.' },
            ),
            { description: "Array of folders for this item's path collection." },
          ),
        },
        {
          title: 'Path collection (Trash)',
          description: 'A list of parent folders for an item in the trash.',
        },
      ),
      t.Unknown(),
      t.Unknown(),
    ]),
    created_at: t.Date({
      example: '2012-12-12T10:53:43-08:00',
      description: 'The date and time when the file was created on Box.',
    }),
    modified_at: t.Date({
      example: '2012-12-12T10:53:43-08:00',
      description: 'The date and time when the file was last updated on Box.',
    }),
    trashed_at: t.Optional(
      t.Union([
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'The time at which this file was put in the trash.',
        }),
        t.Null(),
      ]),
    ),
    purged_at: t.Optional(
      t.Union([
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'The time at which this file is expected to be purged\nfrom the trash.',
        }),
        t.Null(),
      ]),
    ),
    content_created_at: t.Optional(
      t.Union([
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description:
            'The date and time at which this file was originally\ncreated, which might be before it was uploaded to Box.',
        }),
        t.Null(),
      ]),
    ),
    content_modified_at: t.Optional(
      t.Union([
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description:
            'The date and time at which this file was last updated,\nwhich might be before it was uploaded to Box.',
        }),
        t.Null(),
      ]),
    ),
    created_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
    modified_by: t.Intersect([UserMiniSchema, t.Unknown(), t.Unknown()]),
    owned_by: t.Intersect([UserMiniSchema, t.Unknown(), t.Unknown()]),
    shared_link: t.Optional(
      t.Union([
        t.String({
          example: null,
          description:
            'The shared link for this file. This will\nbe `null` if a file has been trashed, since the link will no longer\nbe active.',
        }),
        t.Null(),
      ]),
    ),
    parent: t.Optional(t.Intersect([FolderMiniSchema, t.Unknown(), t.Unknown()])),
    item_status: t.UnionEnum(['active', 'trashed', 'deleted'], {
      example: 'trashed',
      description:
        'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
      default: undefined,
    }),
  },
  { title: 'Trashed File', description: 'Represents a trashed file.' },
)

export const TrashFileRestoredSchema = t.Object(
  {
    id: t.String({
      example: '123456789',
      description:
        'The unique identifier that represent a file.\n\nThe ID for any file can be determined\nby visiting a file in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/files/123`\nthe `file_id` is `123`.',
    }),
    etag: t.Optional(
      t.Union([
        t.String({
          example: '1',
          description:
            'The HTTP `etag` of this file. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the file if (no) changes have happened.',
        }),
        t.Null(),
      ]),
    ),
    type: t.Literal('file', { example: 'file', description: 'The value will always be `file`.' }),
    sequence_id: t.String({
      example: '3',
      description:
        'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
    }),
    name: t.Optional(t.String({ example: 'Contract.pdf', description: 'The name of the file.' })),
    sha1: t.String({
      example: '85136C79CBF9FE36BB9D05D0639C70C265C18D37',
      description:
        'The SHA1 hash of the file. This can be used to compare the contents\nof a file on Box with a local file.',
    }),
    file_version: t.Optional(t.Intersect([FileVersionMiniSchema, t.Unknown()])),
    description: t.String({
      maxLength: 256,
      example: 'Contract for Q1 renewal',
      description: 'The optional description of this file.',
    }),
    size: t.Integer({
      maximum: 9007199254740991,
      example: 629644,
      description:
        'The file size in bytes. Be careful parsing this integer as it can\nget very large and cause an integer overflow.',
    }),
    path_collection: t.Intersect([
      t.Object(
        {
          total_count: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1,
            description: 'The number of folders in this list.',
          }),
          entries: t.Array(FolderMiniSchema, { description: 'The parent folders for this item.' }),
        },
        { title: 'Path collection', description: 'A list of parent folders for an item.' },
      ),
      t.Unknown(),
      t.Unknown(),
    ]),
    created_at: t.Date({
      example: '2012-12-12T10:53:43-08:00',
      description: 'The date and time when the file was created on Box.',
    }),
    modified_at: t.Date({
      example: '2012-12-12T10:53:43-08:00',
      description: 'The date and time when the file was last updated on Box.',
    }),
    trashed_at: t.Optional(
      t.Union([
        t.String({
          example: null,
          description:
            'The time at which this file was put in the\ntrash - becomes `null` after restore.',
        }),
        t.Null(),
      ]),
    ),
    purged_at: t.Optional(
      t.Union([
        t.String({
          example: null,
          description:
            'The time at which this file is expected to be purged\nfrom the trash  - becomes `null` after restore.',
        }),
        t.Null(),
      ]),
    ),
    content_created_at: t.Optional(
      t.Union([
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description:
            'The date and time at which this file was originally\ncreated, which might be before it was uploaded to Box.',
        }),
        t.Null(),
      ]),
    ),
    content_modified_at: t.Optional(
      t.Union([
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description:
            'The date and time at which this file was last updated,\nwhich might be before it was uploaded to Box.',
        }),
        t.Null(),
      ]),
    ),
    created_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
    modified_by: t.Intersect([UserMiniSchema, t.Unknown(), t.Unknown()]),
    owned_by: t.Intersect([UserMiniSchema, t.Unknown(), t.Unknown()]),
    shared_link: t.Optional(
      t.Union([
        t.String({
          example: null,
          description:
            'The shared link for this file. This will\nbe `null` if a file had been trashed, even though the original shared\nlink does become active again.',
        }),
        t.Null(),
      ]),
    ),
    parent: t.Optional(t.Intersect([FolderMiniSchema, t.Unknown(), t.Unknown()])),
    item_status: t.UnionEnum(['active', 'trashed', 'deleted'], {
      example: 'active',
      description:
        'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
      default: undefined,
    }),
  },
  { title: 'Trashed File (Restored)', description: 'Represents a file restored from the trash.' },
)

export const TrashFolderSchema = t.Object(
  {
    id: t.String({
      example: '123456789',
      description:
        'The unique identifier that represent a folder.\n\nThe ID for any folder can be determined\nby visiting a folder in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/folders/123`\nthe `folder_id` is `123`.',
    }),
    etag: t.Optional(
      t.Union([
        t.String({
          example: '1',
          description:
            'The HTTP `etag` of this folder. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the folder if (no) changes have happened.',
        }),
        t.Null(),
      ]),
    ),
    type: t.Literal('folder', {
      example: 'folder',
      description: 'The value will always be `folder`.',
    }),
    sequence_id: t.Optional(
      t.String({
        example: '3',
        description:
          'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
      }),
    ),
    name: t.String({ example: 'Contracts', description: 'The name of the folder.' }),
    created_at: t.Optional(
      t.Union([
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description:
            'The date and time when the folder was created. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
        }),
        t.Null(),
      ]),
    ),
    modified_at: t.Optional(
      t.Union([
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description:
            'The date and time when the folder was last updated. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
        }),
        t.Null(),
      ]),
    ),
    description: t.String({
      maxLength: 256,
      example: 'Legal contracts for the new ACME deal',
      description: 'The optional description of this folder.',
    }),
    size: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 629644,
      description:
        'The folder size in bytes.\n\nBe careful parsing this integer as its\nvalue can get very large.',
    }),
    path_collection: t.Intersect([
      t.Object(
        {
          total_count: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1,
            description: 'The number of folders in this list.',
          }),
          entries: t.Array(
            t.Object(
              {
                type: t.Optional(
                  t.Literal('folder', {
                    example: 'folder',
                    description: 'The value will always be `folder`.',
                  }),
                ),
                id: t.Optional(
                  t.String({
                    example: '123456789',
                    description: 'The unique identifier that represent a folder.',
                  }),
                ),
                sequence_id: t.Optional(
                  t.Union([
                    t.String({
                      example: null,
                      description: 'This field is null for the Trash folder.',
                    }),
                    t.Null(),
                  ]),
                ),
                etag: t.Optional(
                  t.Union([
                    t.String({
                      example: null,
                      description: 'This field is null for the Trash folder.',
                    }),
                    t.Null(),
                  ]),
                ),
                name: t.Optional(
                  t.String({ example: 'Trash', description: 'The name of the Trash folder.' }),
                ),
              },
              { description: 'The parent folder for this item.' },
            ),
            { description: "Array of folders for this item's path collection." },
          ),
        },
        {
          title: 'Path collection (Trash)',
          description: 'A list of parent folders for an item in the trash.',
        },
      ),
      t.Unknown(),
      t.Unknown(),
    ]),
    created_by: t.Intersect([UserMiniSchema, t.Unknown(), t.Unknown()]),
    modified_by: t.Intersect([UserMiniSchema, t.Unknown(), t.Unknown()]),
    trashed_at: t.Optional(
      t.Union([
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'The time at which this folder was put in the trash.',
        }),
        t.Null(),
      ]),
    ),
    purged_at: t.Optional(
      t.Union([
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'The time at which this folder is expected to be purged\nfrom the trash.',
        }),
        t.Null(),
      ]),
    ),
    content_created_at: t.Optional(
      t.Union([
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'The date and time at which this folder was originally\ncreated.',
        }),
        t.Null(),
      ]),
    ),
    content_modified_at: t.Optional(
      t.Union([
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'The date and time at which this folder was last updated.',
        }),
        t.Null(),
      ]),
    ),
    owned_by: t.Intersect([UserMiniSchema, t.Unknown(), t.Unknown()]),
    shared_link: t.Optional(
      t.Union([
        t.String({
          example: null,
          description:
            'The shared link for this folder. This will\nbe `null` if a folder has been trashed, since the link will no longer\nbe active.',
        }),
        t.Null(),
      ]),
    ),
    folder_upload_email: t.Optional(
      t.Union([
        t.String({
          example: null,
          description:
            'The folder upload email for this folder. This will\nbe `null` if a folder has been trashed, since the upload will no longer\nwork.',
        }),
        t.Null(),
      ]),
    ),
    parent: t.Optional(t.Intersect([FolderMiniSchema, t.Unknown(), t.Unknown()])),
    item_status: t.UnionEnum(['active', 'trashed', 'deleted'], {
      example: 'trashed',
      description:
        'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
      default: undefined,
    }),
  },
  { title: 'Trashed Folder', description: 'Represents a trashed folder.' },
)

export const TrashFolderRestoredSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '123456789',
        description:
          'The unique identifier that represent a folder.\n\nThe ID for any folder can be determined\nby visiting a folder in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/folders/123`\nthe `folder_id` is `123`.',
      }),
    ),
    etag: t.Optional(
      t.Union([
        t.String({
          example: '1',
          description:
            'The HTTP `etag` of this folder. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the folder if (no) changes have happened.',
        }),
        t.Null(),
      ]),
    ),
    type: t.Optional(
      t.Literal('folder', { example: 'folder', description: 'The value will always be `folder`.' }),
    ),
    sequence_id: t.Optional(
      t.String({
        example: '3',
        description:
          'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
      }),
    ),
    name: t.Optional(t.String({ example: 'Contracts', description: 'The name of the folder.' })),
    created_at: t.Optional(
      t.Union([
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description:
            'The date and time when the folder was created. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
        }),
        t.Null(),
      ]),
    ),
    modified_at: t.Optional(
      t.Union([
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description:
            'The date and time when the folder was last updated. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
        }),
        t.Null(),
      ]),
    ),
    description: t.Optional(
      t.String({
        maxLength: 256,
        example: 'Legal contracts for the new ACME deal',
        description: 'The optional description of this folder.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 629644,
        description:
          'The folder size in bytes.\n\nBe careful parsing this integer as its\nvalue can get very large.',
      }),
    ),
    path_collection: t.Optional(
      t.Intersect([
        t.Object(
          {
            total_count: t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 1,
              description: 'The number of folders in this list.',
            }),
            entries: t.Array(FolderMiniSchema, {
              description: 'The parent folders for this item.',
            }),
          },
          { title: 'Path collection', description: 'A list of parent folders for an item.' },
        ),
        t.Unknown(),
        t.Unknown(),
      ]),
    ),
    created_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown(), t.Unknown()])),
    modified_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown(), t.Unknown()])),
    trashed_at: t.Optional(
      t.Union([
        t.String({
          example: null,
          description:
            'The time at which this folder was put in the\ntrash - becomes `null` after restore.',
        }),
        t.Null(),
      ]),
    ),
    purged_at: t.Optional(
      t.Union([
        t.String({
          example: null,
          description:
            'The time at which this folder is expected to be purged\nfrom the trash  - becomes `null` after restore.',
        }),
        t.Null(),
      ]),
    ),
    content_created_at: t.Optional(
      t.Union([
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'The date and time at which this folder was originally\ncreated.',
        }),
        t.Null(),
      ]),
    ),
    content_modified_at: t.Optional(
      t.Union([
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'The date and time at which this folder was last updated.',
        }),
        t.Null(),
      ]),
    ),
    owned_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown(), t.Unknown()])),
    shared_link: t.Optional(
      t.Union([
        t.String({
          example: null,
          description:
            'The shared link for this file. This will\nbe `null` if a folder had been trashed, even though the original shared\nlink does become active again.',
        }),
        t.Null(),
      ]),
    ),
    folder_upload_email: t.Optional(
      t.Union([
        t.String({
          example: null,
          description:
            'The folder upload email for this folder. This will\nbe `null` if a folder has been trashed, even though the original upload\nemail does become active again.',
        }),
        t.Null(),
      ]),
    ),
    parent: t.Optional(t.Intersect([FolderMiniSchema, t.Unknown(), t.Unknown()])),
    item_status: t.Optional(
      t.UnionEnum(['active', 'trashed', 'deleted'], {
        example: 'active',
        description:
          'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash,\n* `trashed` when the item has been moved to the trash but not deleted,\n* `deleted` when the item has been permanently deleted.',
        default: undefined,
      }),
    ),
  },
  {
    title: 'Trashed Folder (Restored)',
    description: 'Represents a folder restored from the trash.',
  },
)

export const TrashWebLinkSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('web_link', {
        example: 'web_link',
        description: 'The value will always be `web_link`.',
      }),
    ),
    id: t.Optional(
      t.String({ example: '11446498', description: 'The unique identifier for this web link.' }),
    ),
    sequence_id: t.Optional(
      t.String({
        example: '3',
        description:
          'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
      }),
    ),
    etag: t.Optional(
      t.String({
        example: '1',
        description: 'The entity tag of this web link. Used with `If-Match`\nheaders.',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'My Bookmark', description: 'The name of the web link.' }),
    ),
    url: t.Optional(
      t.String({
        example: 'https://www.example.com/example/1234',
        description: 'The URL this web link points to.',
      }),
    ),
    parent: t.Optional(t.Intersect([FolderMiniSchema, t.Unknown()])),
    description: t.Optional(
      t.String({
        example: 'Example page',
        description:
          'The description accompanying the web link. This is\nvisible within the Box web application.',
      }),
    ),
    path_collection: t.Optional(
      t.Intersect([
        t.Object(
          {
            total_count: t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 1,
              description: 'The number of folders in this list.',
            }),
            entries: t.Array(
              t.Object(
                {
                  type: t.Optional(
                    t.Literal('folder', {
                      example: 'folder',
                      description: 'The value will always be `folder`.',
                    }),
                  ),
                  id: t.Optional(
                    t.String({
                      example: '123456789',
                      description: 'The unique identifier that represent a folder.',
                    }),
                  ),
                  sequence_id: t.Optional(
                    t.Union([
                      t.String({
                        example: null,
                        description: 'This field is null for the Trash folder.',
                      }),
                      t.Null(),
                    ]),
                  ),
                  etag: t.Optional(
                    t.Union([
                      t.String({
                        example: null,
                        description: 'This field is null for the Trash folder.',
                      }),
                      t.Null(),
                    ]),
                  ),
                  name: t.Optional(
                    t.String({ example: 'Trash', description: 'The name of the Trash folder.' }),
                  ),
                },
                { description: 'The parent folder for this item.' },
              ),
              { description: "Array of folders for this item's path collection." },
            ),
          },
          {
            title: 'Path collection (Trash)',
            description: 'A list of parent folders for an item in the trash.',
          },
        ),
        t.Unknown(),
        t.Unknown(),
      ]),
    ),
    created_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'When this file was created on Box’s servers.',
      }),
    ),
    modified_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'When this file was last updated on the Box\nservers.',
      }),
    ),
    trashed_at: t.Optional(
      t.Union([
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'When this file was last moved to the trash.',
        }),
        t.Null(),
      ]),
    ),
    purged_at: t.Optional(
      t.Union([
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'When this file will be permanently deleted.',
        }),
        t.Null(),
      ]),
    ),
    created_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
    modified_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
    owned_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
    shared_link: t.Optional(
      t.Union([
        t.String({
          example: null,
          description:
            'The shared link for this bookmark. This will\nbe `null` if a bookmark has been trashed, since the link will no longer\nbe active.',
        }),
        t.Null(),
      ]),
    ),
    item_status: t.Optional(
      t.UnionEnum(['active', 'trashed', 'deleted'], {
        example: 'trashed',
        description:
          'Whether this item is deleted or not. Values include `active`,\n`trashed` if the file has been moved to the trash, and `deleted` if\nthe file has been permanently deleted.',
        default: undefined,
      }),
    ),
  },
  { title: 'Trashed Web Link', description: 'Represents a trashed web link.' },
)

export const TrashWebLinkRestoredSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('web_link', {
        example: 'web_link',
        description: 'The value will always be `web_link`.',
      }),
    ),
    id: t.Optional(
      t.String({ example: '11446498', description: 'The unique identifier for this web link.' }),
    ),
    sequence_id: t.String({
      example: '3',
      description:
        'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
    }),
    etag: t.Optional(
      t.String({
        example: '1',
        description: 'The entity tag of this web link. Used with `If-Match`\nheaders.',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'My Bookmark', description: 'The name of the web link.' }),
    ),
    url: t.Optional(
      t.String({
        example: 'https://www.example.com/example/1234',
        description: 'The URL this web link points to.',
      }),
    ),
    parent: t.Optional(t.Intersect([FolderMiniSchema, t.Unknown()])),
    description: t.Optional(
      t.String({
        example: 'Example page',
        description:
          'The description accompanying the web link. This is\nvisible within the Box web application.',
      }),
    ),
    path_collection: t.Intersect([
      t.Object(
        {
          total_count: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1,
            description: 'The number of folders in this list.',
          }),
          entries: t.Array(FolderMiniSchema, { description: 'The parent folders for this item.' }),
        },
        { title: 'Path collection', description: 'A list of parent folders for an item.' },
      ),
      t.Unknown(),
      t.Unknown(),
    ]),
    created_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'When this file was created on Box’s servers.',
      }),
    ),
    modified_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'When this file was last updated on the Box\nservers.',
      }),
    ),
    trashed_at: t.Optional(
      t.Union([
        t.String({
          example: null,
          description:
            'The time at which this bookmark was put in the\ntrash - becomes `null` after restore.',
        }),
        t.Null(),
      ]),
    ),
    purged_at: t.Optional(
      t.Union([
        t.String({
          example: null,
          description:
            'The time at which this bookmark will be permanently\ndeleted - becomes `null` after restore.',
        }),
        t.Null(),
      ]),
    ),
    created_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
    modified_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
    owned_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
    shared_link: t.Optional(
      t.Union([
        t.String({
          example: null,
          description:
            'The shared link for this bookmark. This will\nbe `null` if a bookmark had been trashed, even though the original shared\nlink does become active again.',
        }),
        t.Null(),
      ]),
    ),
    item_status: t.Optional(
      t.UnionEnum(['active', 'trashed', 'deleted'], {
        example: 'trashed',
        description:
          'Whether this item is deleted or not. Values include `active`,\n`trashed` if the file has been moved to the trash, and `deleted` if\nthe file has been permanently deleted.',
        default: undefined,
      }),
    ),
  },
  {
    title: 'Trashed Web Link (Restored)',
    description: 'Represents a web link restored from the trash.',
  },
)

export const UploadPartMiniSchema = t.Object(
  {
    part_id: t.Optional(
      t.String({ example: '6F2D3486', description: 'The unique ID of the chunk.' }),
    ),
    offset: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 16777216,
        description:
          'The offset of the chunk within the file\nin bytes. The lower bound of the position\nof the chunk within the file.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 3222784,
        description: 'The size of the chunk in bytes.',
      }),
    ),
  },
  {
    title: 'Upload part (Mini)',
    description: 'The basic representation of an upload\nsession chunk.',
  },
)

export const UploadPartSchema = t.Intersect(
  [
    UploadPartMiniSchema,
    t.Object({
      sha1: t.Optional(
        t.String({
          example: '134b65991ed521fcfe4724b7d814ab8ded5185dc',
          description: 'The SHA1 hash of the chunk.',
        }),
      ),
      sha512: t.Optional(
        t.String({
          example:
            'ae78a0ca28abffe70ac9aba830556cd6eb3fcf1501dbd9b2d7a5f45992c00812cb07b51bbd0a9174e2295671c0e86f30354afa91d281d4fbee6a323a483d6383',
          description:
            'The `SHA-512` hash of the chunk, as a hex string\nof 128 lower case characters.',
        }),
      ),
    }),
  ],
  { title: 'Upload part', description: 'The representation of an upload\nsession chunk.' },
)

export const UploadedPartSchema = t.Object(
  { part: t.Optional(UploadPartSchema) },
  {
    title: 'Uploaded part',
    description:
      'A chunk of a file uploaded as part of\nan upload session, as returned by some endpoints.',
  },
)

export const UploadPartPlanSchema = t.Object(
  {
    offset: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 0,
      description:
        'The offset of the chunk within the file\nin bytes. The lower bound of the position\nof the chunk within the file.',
    }),
    size: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 8388608,
      description: 'The size of the chunk in bytes.',
    }),
    sha512: t.String({
      example:
        'ae78a0ca28abffe70ac9aba830556cd6eb3fcf1501dbd9b2d7a5f45992c00812cb07b51bbd0a9174e2295671c0e86f30354afa91d281d4fbee6a323a483d6383',
      description:
        'The `SHA-512` hash of the chunk, as a hex string\nof 128 lower case characters.',
    }),
  },
  {
    title: 'Upload part plan',
    description:
      'Represents a planned upload part with `SHA-512` hash\nfor upload session planning.',
  },
)

export const UploadPartPlanHitSchema = t.Object(
  {
    offset: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 0,
      description:
        'The offset of the chunk within the file\nin bytes. The lower bound of the position\nof the chunk within the file.',
    }),
    size: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 8388608,
      description: 'The size of the chunk in bytes.',
    }),
    sha512: t.String({
      example:
        'ae78a0ca28abffe70ac9aba830556cd6eb3fcf1501dbd9b2d7a5f45992c00812cb07b51bbd0a9174e2295671c0e86f30354afa91d281d4fbee6a323a483d6383',
      description:
        'The `SHA-512` hash of the chunk, as a hex string\nof 128 lower case characters.',
    }),
    part_id: t.String({ example: 'BFDF5379', description: 'The unique ID of the chunk.' }),
  },
  {
    title: 'Upload part plan hit',
    description: 'Represents a planned upload part that already exists\non the server (cache hit).',
  },
)

export const UploadPartsSchema = t.Intersect(
  [
    t.Object(
      {
        total_count: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 5000,
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          }),
        ),
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        offset: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 2000,
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          }),
        ),
        order: t.Optional(
          t.Array(
            t.Object(
              {
                by: t.Optional(
                  t.String({ example: 'type', description: 'The field to order by.' }),
                ),
                direction: t.Optional(
                  t.UnionEnum(['ASC', 'DESC'], {
                    example: 'ASC',
                    description: 'The direction to order by, either ascending or descending.',
                    default: undefined,
                  }),
                ),
              },
              { description: 'The order in which a pagination is ordered.' },
            ),
            {
              description:
                'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            },
          ),
        ),
      },
      { description: 'The part of an API response that describes pagination.' },
    ),
    t.Object({
      entries: t.Optional(
        t.Array(UploadPartSchema, {
          description: 'A list of uploaded chunks for an upload\nsession.',
        }),
      ),
    }),
  ],
  { title: 'Upload parts', description: 'A list of uploaded chunks for an upload\nsession.' },
)

export const UploadSessionSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: 'F971964745A5CD0C001BBE4E58196BFD',
        description: 'The unique identifier for this session.',
      }),
    ),
    type: t.Optional(
      t.Literal('upload_session', {
        example: 'upload_session',
        description: 'The value will always be `upload_session`.',
      }),
    ),
    session_expires_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'The date and time when this session expires.',
      }),
    ),
    part_size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1024,
        description:
          'The size in bytes that must be used for all parts of the\nupload.\n\nOnly the last part is allowed to be of a smaller size.',
      }),
    ),
    total_parts: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1000,
        description:
          'The total number of parts expected in this upload session,\nas determined by the file size and part size.',
      }),
    ),
    num_parts_processed: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 455,
        description:
          'The number of parts that have been uploaded and processed\nby the server. This starts at `0`.\n\nWhen committing a file, inspecting this property can\nprovide insight if all parts have been uploaded correctly.',
      }),
    ),
    session_endpoints: t.Optional(
      t.Intersect([
        t.Object(
          {
            plan: t.Optional(
              t.String({
                example:
                  'https://{box-upload-server}/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD/plan',
                description:
                  'The URL used to plan the upload session by checking which parts\nalready exist on the server.',
              }),
            ),
            upload_part: t.Optional(
              t.String({
                example:
                  'https://{box-upload-server}/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD',
                description: 'The URL to upload parts to.',
              }),
            ),
            commit: t.Optional(
              t.String({
                example:
                  'https://{box-upload-server}/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD/commit',
                description: 'The URL used to commit the file.',
              }),
            ),
            abort: t.Optional(
              t.String({
                example:
                  'https://{box-upload-server}/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD',
                description: 'The URL for used to abort the session.',
              }),
            ),
            list_parts: t.Optional(
              t.String({
                example:
                  'https://{box-upload-server}/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD/parts',
                description: 'The URL users to list all parts.',
              }),
            ),
            status: t.Optional(
              t.String({
                example:
                  'https://{box-upload-server}/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD',
                description: 'The URL used to get the status of the upload.',
              }),
            ),
            log_event: t.Optional(
              t.String({
                example:
                  'https://{box-upload-server}/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD/log',
                description: 'The URL used to get the upload log from.',
              }),
            ),
          },
          {
            title: 'Session endpoints',
            description: 'A list of endpoints for a chunked upload session.',
          },
        ),
        t.Unknown(),
      ]),
    ),
  },
  { title: 'Upload session', description: 'An upload session for chunk uploading a file.' },
)

export const UploadSessionPlanRequestSchema = t.Object(
  {
    parts: t.Array(UploadPartPlanSchema, {
      minItems: 1,
      example: [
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
      description: 'The list of parts to check for existence.',
    }),
  },
  {
    title: 'Upload session plan request',
    description:
      'Request body for planning an upload session.\nThis allows checking which parts already exist\non the server before uploading.',
  },
)

export const UploadSessionPlanResponseSchema = t.Object(
  {
    upload_session_id: t.String({
      example: 'F971964745A5CD0C001BBE4E58196BFD',
      description: 'The unique identifier for this upload session.',
    }),
    hits: t.Array(UploadPartPlanHitSchema, {
      example: [
        {
          offset: 0,
          size: 8388608,
          sha512:
            'ae78a0ca28abffe70ac9aba830556cd6eb3fcf1501dbd9b2d7a5f45992c00812cb07b51bbd0a9174e2295671c0e86f30354afa91d281d4fbee6a323a483d6383',
          part_id: 'BFDF5379',
        },
      ],
      description: 'Parts that already exist on the server and\ndo not need to be uploaded again.',
    }),
    misses: t.Array(UploadPartPlanSchema, {
      example: [
        {
          offset: 8388608,
          size: 8388608,
          sha512:
            '588fde2156e1d8b23c9ca88ed3bed7bd1270e6ba0bb5b97b294ea1498952d7fd505e406097638514df92e9c5fecd0e73bd872499fcd7ea18eeb18567d0e09020',
        },
      ],
      description: 'Parts that do not exist on the server and\nneed to be uploaded.',
    }),
  },
  {
    title: 'Upload session plan response',
    description:
      'Response from planning an upload session.\nContains information about which parts already\nexist (hits) and which need to be uploaded (misses).',
  },
)

export const UploadUrlSchema = t.Object(
  {
    upload_url: t.Optional(
      t.String({
        example: 'https://upload-las.app.box.com/api/2.0/files/content?upload_session_id=1234',
        description: 'A URL for an upload session that can be used to upload\nthe file.',
      }),
    ),
    upload_token: t.Optional(
      t.String({
        example: 'Pc3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQP',
        description: 'An optional access token to use to upload the file.',
      }),
    ),
  },
  { title: 'Upload URL', description: 'The details for the upload session for the file.' },
)

export const UserFullSchema = t.Intersect(
  [
    UserSchema,
    t.Object({
      role: t.Optional(
        t.UnionEnum(['admin', 'coadmin', 'user'], {
          example: 'admin',
          description: 'The user’s enterprise role.',
          default: undefined,
        }),
      ),
      tracking_codes: t.Optional(
        t.Array(TrackingCodeSchema, {
          description:
            'Tracking codes allow an admin to generate reports from the\nadmin console and assign an attribute to a specific group\nof users. This setting must be enabled for an enterprise\nbefore it can be used.',
        }),
      ),
      can_see_managed_users: t.Optional(
        t.Boolean({
          example: true,
          description: 'Whether the user can see other enterprise users in their contact list.',
        }),
      ),
      is_sync_enabled: t.Optional(
        t.Boolean({ example: true, description: 'Whether the user can use Box Sync.' }),
      ),
      is_external_collab_restricted: t.Optional(
        t.Boolean({
          example: true,
          description:
            'Whether the user is allowed to collaborate with users outside their\nenterprise.',
        }),
      ),
      is_exempt_from_device_limits: t.Optional(
        t.Boolean({
          example: true,
          description: 'Whether to exempt the user from Enterprise device limits.',
        }),
      ),
      is_exempt_from_login_verification: t.Optional(
        t.Boolean({
          example: true,
          description: 'Whether the user must use two-factor authentication.',
        }),
      ),
      is_collaborated_content_available_when_owner_inactive: t.Optional(
        t.Boolean({
          example: true,
          description:
            'Whether collaborators can access content owned by the user when the\nuser is inactive. This setting preserves existing collaborator access\nand does not grant new permissions.',
        }),
      ),
      enterprise: t.Optional(
        t.Intersect([
          t.Object(
            {
              id: t.Optional(
                t.String({
                  example: '11446498',
                  description: 'The unique identifier for this enterprise.',
                }),
              ),
              type: t.Optional(
                t.Literal('enterprise', {
                  example: 'enterprise',
                  description: 'The value will always be `enterprise`.',
                }),
              ),
              name: t.Optional(
                t.String({ example: 'Acme Inc.', description: 'The name of the enterprise.' }),
              ),
            },
            { title: 'Enterprise', description: 'A representation of a Box enterprise.' },
          ),
          t.Unknown(),
        ]),
      ),
      my_tags: t.Optional(
        t.Array(t.String(), {
          example: ['important'],
          description:
            'Tags for all files and folders owned by the user. Values returned\nwill only contain tags that were set by the requester.',
        }),
      ),
      hostname: t.Optional(
        t.String({
          example: 'https://example.app.box.com/',
          description:
            'The root (protocol, subdomain, domain) of any links that need to be\ngenerated for the user.',
        }),
      ),
      is_platform_access_only: t.Optional(
        t.Boolean({ example: true, description: 'Whether the user is an App User.' }),
      ),
      external_app_user_id: t.Optional(
        t.String({
          example: 'my-user-1234',
          description:
            'An external identifier for an app user, which can be used to look up\nthe user. This can be used to tie user IDs from external identity\nproviders to Box users.',
        }),
      ),
    }),
  ],
  {
    title: 'User (Full)',
    description: 'A full representation of a user, as can be returned from any\nuser API endpoint.',
  },
)

export const UserAvatarSchema = t.Object(
  {
    pic_urls: t.Optional(
      t.Object(
        {
          small: t.Optional(
            t.String({
              example:
                'https://app.box.com/index.php?rm=pic_storage_auth&pic=euks! pac3kv01!7B6R5cZLmurEV_xB-KkycPk8Oi7oENUX2O_qUtIuO4342CG IldyCto9hqiQP7uxqYU5V2w63Ft4ln4UVVLDtDZu903OqzkflY2O-Lq00 ubA29xU-RJ6b_KzJEWRYgUhX1zEl3dzWo12g8eWRE2rStf123DF7AYahNqM 1BmLmviL_nODc7SDQHedTXPAjxURUAra5BvtLe7B05AizbNXdPlCNp-LNh _S-eZ_RjDXcGO-MkRWd_3BOMHnvjf450t5BfKoJ15WhEfiMlfXH1tmouHXrsC 66cT6-pzF9E40Iir_zThqSlrFxzP_xcmXzHapr_k-0E2qr2TXp4iC396TSlEw\n',
              description: 'The location of a small-sized avatar.',
            }),
          ),
          large: t.Optional(
            t.String({
              example:
                'https://app.box.com/index.php?rm=pic_storage_auth&pic=euks\npac3kv01!lipGQlQQOtCTCoB6zCOArUjVWLFJtLr5tn6aOZMCybhRx0NNuFQbVI36nw\njtEk5YjUUz1KVdVuvU2yDhu_ftK_bvxeKP1Ffrx9vKGVvJ-UJc1z32p6n2CmFzzpc\ngSoX4pnPhFgydAL-u9jDspXUGElr-htDG_HPMiE9DZjqDueOxXHy8xe22wbaPAheC\nao1emv8r_fmufaUgSndeMYmyZj-KqOYsLBrBNgdeiK5tZmPOQggAEUmyQPkrd8W92TQ6sSlIp0r',
              description: 'The location of a large-sized avatar.',
            }),
          ),
          preview: t.Optional(
            t.String({
              example:
                'https://app.box.com/index.php?rm=pic_storage_auth&pic=euks!\npac3kv01!8UcNPweOOAWj2DtHk_dCQB4wJpzyPkl7mT5nHj5ZdjY92ejYCBBZc95--403b29CW\nk-8hSo_uBjh5h9QG42Ihu-cOZ-816sej1kof3SOm5gjn7qjMAx89cHjUaNK-6XasRqSNboenjZ\n04laZuV9vSH12BZGAYycIZvvQ5R66Go8xG5GTMARf2nBU84c4H_SL5iws-HeBS4oQJWOJh6FBl\nsSJDSTI74LGXqeZb3EY_As34VFC95F10uozoTOSubZmPYylPlaKXoKWk2f9wYQso1ZTN7sh-Gc\n9Kp43zMLhArIWhok0Im6FlRAuWOQ03KYgL-k4L5EZp4Gw6B7uqVRwcBbsTwMIorWq1g',
              description: 'The location of the avatar preview.',
            }),
          ),
        },
        { description: 'Represents an object with user avatar URLs.' },
      ),
    ),
  },
  {
    title: 'User avatar',
    description: 'A resource holding URLs to the\navatar uploaded to a Box application.',
  },
)

export const UsersSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
              description: 'The marker for the start of the next page of results.',
            }),
            t.Null(),
          ]),
        ),
        prev_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih',
              description: 'The marker for the start of the previous page of results.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    t.Object(
      {
        total_count: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 5000,
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          }),
        ),
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        offset: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 2000,
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          }),
        ),
        order: t.Optional(
          t.Array(
            t.Object(
              {
                by: t.Optional(
                  t.String({ example: 'type', description: 'The field to order by.' }),
                ),
                direction: t.Optional(
                  t.UnionEnum(['ASC', 'DESC'], {
                    example: 'ASC',
                    description: 'The direction to order by, either ascending or descending.',
                    default: undefined,
                  }),
                ),
              },
              { description: 'The order in which a pagination is ordered.' },
            ),
            {
              description:
                'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            },
          ),
        ),
      },
      { description: 'The part of an API response that describes pagination.' },
    ),
    t.Object({ entries: t.Optional(t.Array(UserFullSchema, { description: 'A list of users.' })) }),
  ],
  { title: 'Users', description: 'A list of users.' },
)

export const WatermarkSchema = t.Object(
  {
    watermark: t.Optional(
      t.Object({
        created_at: t.Optional(
          t.Date({
            example: '2012-12-12T10:53:43-08:00',
            description: 'When this watermark was created.',
          }),
        ),
        modified_at: t.Optional(
          t.Date({
            example: '2012-12-12T10:53:43-08:00',
            description: 'When this task was modified.',
          }),
        ),
      }),
    ),
  },
  {
    title: 'Watermark',
    description:
      "A watermark is a semi-transparent overlay on an embedded file\npreview that displays a viewer's email address or user ID\nand the time of access over a file's content.",
  },
)

export const WebhookMiniSchema = t.Object(
  {
    id: t.Optional(
      t.String({ example: '11446498', description: 'The unique identifier for this webhook.' }),
    ),
    type: t.Optional(
      t.Literal('webhook', {
        example: 'webhook',
        description: 'The value will always be `webhook`.',
      }),
    ),
    target: t.Optional(
      t.Object(
        {
          id: t.Optional(
            t.String({
              example: '1231232',
              description: 'The ID of the item to trigger a webhook.',
            }),
          ),
          type: t.Optional(
            t.UnionEnum(['file', 'folder'], {
              example: 'file',
              description: 'The type of item to trigger a webhook.',
              default: undefined,
            }),
          ),
        },
        { description: 'The item that will trigger the webhook.' },
      ),
    ),
  },
  { title: 'Webhook (Mini)', description: 'Represents a configured webhook.' },
)

export const WebhookSchema = t.Intersect(
  [
    WebhookMiniSchema,
    t.Object({
      created_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
      created_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43-08:00',
          description: 'A timestamp identifying the time that\nthe webhook was created.',
        }),
      ),
      address: t.Optional(
        t.String({
          example: 'https://example.com/webhooks',
          description: 'The URL that is notified by this webhook.',
        }),
      ),
      triggers: t.Optional(
        t.Array(
          t.UnionEnum(
            [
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
            ],
            {
              example: 'FILE.UPLOADED',
              title: 'Webhook Trigger',
              description: 'The event name that triggered this webhook.',
              default: undefined,
            },
          ),
          {
            example: ['FILE.UPLOADED'],
            description: 'An array of event names that this webhook is\nto be triggered for.',
          },
        ),
      ),
    }),
  ],
  { title: 'Webhook', description: 'Represents a configured webhook.' },
)

export const WebhooksSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
              description: 'The marker for the start of the next page of results.',
            }),
            t.Null(),
          ]),
        ),
        prev_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih',
              description: 'The marker for the start of the previous page of results.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    t.Object({
      entries: t.Optional(t.Array(WebhookMiniSchema, { description: 'A list of webhooks.' })),
    }),
  ],
  { title: 'Webhooks', description: 'A list of webhooks.' },
)

export const WorkflowMiniSchema = t.Object(
  {
    id: t.Optional(
      t.String({ example: '11446498', description: 'The unique identifier for the workflow.' }),
    ),
    type: t.Optional(
      t.Literal('workflow', {
        example: 'workflow',
        description: 'The value will always be `workflow`.',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'New Hire Workflow', description: 'The name of the workflow.' }),
    ),
    description: t.Optional(
      t.String({
        example: 'This workflow sets off a new hire approval flow',
        description: 'The description for a workflow.',
      }),
    ),
    is_enabled: t.Optional(
      t.Boolean({ example: true, description: 'Specifies if this workflow is enabled.' }),
    ),
  },
  {
    title: 'Workflow (Mini)',
    description:
      'Box Relay Workflows are objects that represent a named collection of flows.\n\nYou application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in order to use this resource.',
  },
)

export const WorkflowSchema = t.Intersect(
  [
    WorkflowMiniSchema,
    t.Object({
      flows: t.Optional(
        t.Array(
          t.Object(
            {
              id: t.Optional(
                t.String({ example: '12345', description: 'The identifier of the flow.' }),
              ),
              type: t.Optional(
                t.Literal('flow', { example: 'flow', description: "The flow's resource type." }),
              ),
              trigger: t.Optional(
                t.Intersect([
                  t.Object({
                    type: t.Optional(
                      t.Literal('trigger', {
                        example: 'trigger',
                        description: "The trigger's resource type.",
                      }),
                    ),
                    trigger_type: t.Optional(
                      t.Literal('WORKFLOW_MANUAL_START', {
                        example: 'WORKFLOW_MANUAL_START',
                        description: 'The type of trigger selected for this flow.',
                      }),
                    ),
                    scope: t.Optional(
                      t.Array(
                        t.Object(
                          {
                            type: t.Optional(
                              t.Literal('trigger_scope', {
                                example: 'trigger_scope',
                                description: "The trigger scope's resource type.",
                              }),
                            ),
                            ref: t.Optional(
                              t.String({
                                example: '/event/source/parameters/folder',
                                description: 'Indicates the path of the condition value to check.',
                              }),
                            ),
                            object: t.Optional(
                              t.Object(
                                {
                                  type: t.Optional(
                                    t.Literal('folder', {
                                      example: 'folder',
                                      description: 'The type of the object.',
                                    }),
                                  ),
                                  id: t.Optional(
                                    t.String({
                                      example: '12345',
                                      description: 'The id of the object.',
                                    }),
                                  ),
                                },
                                { description: 'The object the `ref` points to.' },
                              ),
                            ),
                          },
                          {
                            description:
                              'Object that describes where and how a Trigger condition is met.',
                          },
                        ),
                        { description: 'List of trigger scopes.' },
                      ),
                    ),
                  }),
                  t.Unknown(),
                ]),
              ),
              outcomes: t.Optional(
                t.Intersect([
                  t.Array(
                    t.Object(
                      {
                        id: t.Optional(
                          t.String({
                            example: '12345',
                            description: 'The identifier of the outcome.',
                          }),
                        ),
                        type: t.Optional(
                          t.Literal('outcome', {
                            example: 'outcome',
                            description: 'The outcomes resource type.',
                          }),
                        ),
                        name: t.Optional(
                          t.String({
                            example: 'Task Approval Outcome',
                            description: 'The name of the outcome.',
                          }),
                        ),
                        action_type: t.Optional(
                          t.UnionEnum(
                            [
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
                            ],
                            {
                              example: 'assign_task',
                              title: 'Action Type',
                              description: 'The type of outcome.',
                              default: undefined,
                            },
                          ),
                        ),
                        if_rejected: t.Optional(
                          t.Array(
                            t.Object({
                              id: t.Optional(
                                t.String({
                                  example: '12345',
                                  description: 'The identifier of the outcome.',
                                }),
                              ),
                              type: t.Optional(
                                t.Literal('outcome', {
                                  example: 'outcome',
                                  description: 'The outcomes resource type.',
                                }),
                              ),
                              name: t.Optional(
                                t.String({
                                  example: 'Approval Rejection Outcome',
                                  description: 'The name of the outcome.',
                                }),
                              ),
                              action_type: t.Optional(
                                t.UnionEnum(
                                  [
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
                                  ],
                                  {
                                    example: 'assign_task',
                                    title: 'Action Type',
                                    description: 'The type of outcome.',
                                    default: undefined,
                                  },
                                ),
                              ),
                            }),
                            {
                              description:
                                'If `action_type` is `assign_task` and the task is rejected, returns a\nlist of outcomes to complete.',
                            },
                          ),
                        ),
                      },
                      {
                        description:
                          'List of outcomes to perform once the conditions of trigger are met.',
                      },
                    ),
                  ),
                  t.Unknown(),
                ]),
              ),
              created_at: t.Optional(
                t.Date({
                  example: '2012-12-12T10:53:43-08:00',
                  description: 'When this flow was created.',
                }),
              ),
              created_by: t.Optional(t.Intersect([UserBaseSchema, t.Unknown()])),
            },
            {
              description:
                'A step in a Box Relay Workflow. Each flow contains a `Trigger` and\na collection of Outcomes to perform once the conditions of a\n`Trigger` are met.',
            },
          ),
          { description: 'A list of flows assigned to a workflow.' },
        ),
      ),
    }),
  ],
  {
    title: 'Workflow',
    description:
      'Box Relay Workflows are objects that represent a named collection of flows.\n\nYour application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in order to use this resource.',
  },
)

export const WorkflowsSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
              description: 'The marker for the start of the next page of results.',
            }),
            t.Null(),
          ]),
        ),
        prev_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih',
              description: 'The marker for the start of the previous page of results.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    t.Object({
      entries: t.Optional(t.Array(WorkflowSchema, { description: 'A list of workflows.' })),
    }),
  ],
  {
    title: 'Workflows',
    description:
      'A list of workflows.\n\nYou application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in order to use this resource.',
  },
)

export const ZipDownloadSchema = t.Object(
  {
    download_url: t.Optional(
      t.String({
        example:
          'https://dl.boxcloud.com/2.0/zip_downloads/Lu6fA9Ob-jyysp3AAvMF4AkLEwZwAYbL=tgj2zIC=eK9RvJnJbjJl9rNh2qBgHDpyOCAOhpM=vajg2mKq8Mdd/content',
        description:
          "The URL that can be used to download the `zip` archive. A `Get` request to\nthis URL will start streaming the items requested. By default, this URL\nis only valid for a few seconds, until the `expires_at` time, unless a\ndownload is started after which it is valid for the duration of the\ndownload.\n\nIt is important to note that the domain and path of this URL might change\nbetween API calls, and therefore it's important to use this URL as-is.",
      }),
    ),
    status_url: t.Optional(
      t.String({
        example:
          'https://api.box.com/2.0/zip_downloads/Lu6fA9Ob-jyysp3AAvMF4AkLEwZwAYbL=tgj2zIC=eK9RvJnJbjJl9rNh2qBgHDpyOCAOhpM=vajg2mKq8Mdd/status',
        description:
          "The URL that can be used to get the status of the `zip` archive being\ndownloaded. A `Get` request to this URL will return the number of files\nin the archive as well as the number of items already downloaded or\nskipped. By default, this URL is only valid for a few seconds, until the\n`expires_at` time, unless a download is started after which the URL is\nvalid for 12 hours from the start of the download.\n\nIt is important to note that the domain and path of this URL might change\nbetween API calls, and therefore it's important to use this URL as-is.",
      }),
    ),
    expires_at: t.Optional(
      t.Date({
        example: '2019-08-29T23:59:00-07:00',
        description:
          'The time and date when this archive will expire. After this time the\n`status_url` and `download_url` will return an error.\n\nBy default, these URLs are only valid for a few seconds, unless a download\nis started after which the `download_url` is valid for the duration of the\ndownload, and the `status_url` is valid for 12 hours from the start of the\ndownload.',
      }),
    ),
    name_conflicts: t.Optional(
      t.Array(
        t.Array(
          t.Object(
            {
              id: t.Optional(
                t.String({ example: '12345', description: 'The identifier of the item.' }),
              ),
              type: t.Optional(
                t.UnionEnum(['file', 'folder'], {
                  example: 'file',
                  description: 'The type of this item.',
                  default: undefined,
                }),
              ),
              original_name: t.Optional(
                t.String({ example: 'Report.pdf', description: 'Box Developer Documentation.' }),
              ),
              download_name: t.Optional(
                t.String({
                  example: '3aa6a7.pdf',
                  description:
                    'The new name of this item as it will appear in the\ndownloaded `zip` archive.',
                }),
              ),
            },
            {
              description:
                "A file or folder for which a conflict was encountered, This object provides the type and identifier of the original item, as well as a mapping between its original name and it's new name as it will appear in the archive.",
            },
          ),
          {
            description:
              'An individual conflict that occurred when trying to create the archive.\nThis includes an array of 2 objects, each containing the original name\nand the renamed filename of a file or folder for which the names\nconflicted.',
          },
        ),
        {
          description:
            "A list of conflicts that occurred when trying to create the archive. This\nwould occur when multiple items have been requested with the\nsame name.\n\nTo solve these conflicts, the API will automatically rename an item\nand return a mapping between the original item's name and its new\nname.\n\nFor every conflict, both files will be renamed and therefore this list\nwill always be a multiple of 2.",
        },
      ),
    ),
  },
  {
    example: {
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
    title: 'Zip download',
    description:
      'Represents a successful request to create a `zip` archive of a list of files\nand folders.',
  },
)

export const ZipDownloadRequestSchema = t.Object(
  {
    items: t.Array(
      t.Object(
        {
          type: t.UnionEnum(['file', 'folder'], {
            example: 'file',
            description: 'The type of the item to add to the archive.',
            default: undefined,
          }),
          id: t.String({
            example: '12345',
            description:
              'The identifier of the item to add to the archive. When this item is\na folder then this can not be the root folder with ID `0`.',
          }),
        },
        { description: 'An item to add to the `zip` archive. This can be a file or a folder.' },
      ),
      {
        description: 'A list of items to add to the `zip` archive. These can\nbe folders or files.',
      },
    ),
    download_file_name: t.Optional(
      t.String({
        example: 'January Financials',
        description:
          'The optional name of the `zip` archive. This name will be appended by the\n`.zip` file extension, for example `January Financials.zip`.',
      }),
    ),
  },
  {
    title: 'Create a `zip` archive',
    description: 'A request to create a `zip` archive to download.',
  },
)

export const ZipDownloadStatusSchema = t.Object(
  {
    total_file_count: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 10000,
        example: 20,
        description: 'The total number of files in the archive.',
      }),
    ),
    downloaded_file_count: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 10,
        description: 'The number of files that have already been downloaded.',
      }),
    ),
    skipped_file_count: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 5,
        description:
          'The number of files that have been skipped as they could not be\ndownloaded. In many cases this is due to permission issues that have\nsurfaced between the creation of the request for the archive and the\narchive being downloaded.',
      }),
    ),
    skipped_folder_count: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 5,
        description:
          'The number of folders that have been skipped as they could not be\ndownloaded. In many cases this is due to permission issues that have\nsurfaced between the creation of the request for the archive and the\narchive being downloaded.',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['in_progress', 'failed', 'succeeded'], {
        example: 'succeeded',
        description: 'The state of the archive being downloaded.',
        default: 'in_progress',
      }),
    ),
  },
  { title: 'Zip download status', description: 'The status of a `zip` archive being downloaded.' },
)
