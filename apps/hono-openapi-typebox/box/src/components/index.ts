import { Type, type Static } from 'typebox'

export const FolderBaseSchema = Type.Object(
  {
    id: Type.String({
      description:
        'The unique identifier that represent a folder.\n\nThe ID for any folder can be determined\nby visiting a folder in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/folders/123`\nthe `folder_id` is `123`.',
      examples: ['12345'],
    }),
    etag: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The HTTP `etag` of this folder. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the folder if (no) changes have happened.',
          examples: ['1'],
        }),
        Type.Null(),
      ]),
    ),
    type: Type.Literal('folder', {
      description: 'The value will always be `folder`.',
      examples: ['folder'],
    }),
  },
  {
    ref: 'Folder--Base',
    description:
      'The bare basic representation of a folder, the minimal\namount of fields returned when using the `fields` query\nparameter.',
  },
)

export type FolderBase = Static<typeof FolderBaseSchema>

export const FolderMiniSchema = Type.Intersect(
  [
    FolderBaseSchema,
    Type.Object({
      sequence_id: Type.Optional(
        Type.Intersect([
          Type.Union([
            Type.String({
              description:
                'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
              examples: ['3'],
            }),
            Type.Null(),
          ]),
          Type.Any(),
        ]),
      ),
      name: Type.Optional(
        Type.String({ description: 'The name of the folder.', examples: ['Contracts'] }),
      ),
    }),
  ],
  {
    ref: 'Folder--Mini',
    description:
      'A mini representation of a file version, used when\nnested under another resource.',
  },
)

export type FolderMini = Static<typeof FolderMiniSchema>

export const FileBaseSchema = Type.Union([
  Type.Object(
    {
      id: Type.String({
        description:
          'The unique identifier that represent a file.\n\nThe ID for any file can be determined\nby visiting a file in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/files/123`\nthe `file_id` is `123`.',
        examples: ['12345'],
      }),
      etag: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The HTTP `etag` of this file. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the file if (no) changes have happened.',
            examples: ['1'],
          }),
          Type.Null(),
        ]),
      ),
      type: Type.Literal('file', {
        description: 'The value will always be `file`.',
        examples: ['file'],
      }),
    },
    {
      ref: 'File--Base',
      description:
        'The bare basic representation of a file, the minimal\namount of fields returned when using the `fields` query\nparameter.',
    },
  ),
  Type.Null(),
])

export type FileBase = Static<typeof FileBaseSchema>

export const FileVersionBaseSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier that represent a file version.',
      examples: ['12345'],
    }),
    type: Type.Literal('file_version', {
      description: 'The value will always be `file_version`.',
      examples: ['file_version'],
    }),
  },
  {
    ref: 'FileVersion--Base',
    description:
      'The bare basic representation of a file version, the minimal\namount of fields returned when using the `fields` query\nparameter.',
  },
)

export type FileVersionBase = Static<typeof FileVersionBaseSchema>

export const FileVersionMiniSchema = Type.Intersect(
  [
    FileVersionBaseSchema,
    Type.Object({
      sha1: Type.Optional(
        Type.String({
          description: 'The SHA1 hash of this version of the file.',
          examples: ['134b65991ed521fcfe4724b7d814ab8ded5185dc'],
        }),
      ),
    }),
  ],
  {
    ref: 'FileVersion--Mini',
    description:
      'A mini representation of a file version, used when\nnested within another resource.',
  },
)

export type FileVersionMini = Static<typeof FileVersionMiniSchema>

export const FileMiniSchema = Type.Union([
  Type.Intersect(
    [
      FileBaseSchema,
      Type.Object({
        sequence_id: Type.Optional(
          Type.Intersect([
            Type.Union([
              Type.String({
                description:
                  'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
                examples: ['3'],
              }),
              Type.Null(),
            ]),
            Type.Any(),
          ]),
        ),
        name: Type.Optional(
          Type.String({ description: 'The name of the file.', examples: ['Contract.pdf'] }),
        ),
        sha1: Type.Optional(
          Type.String({
            description:
              'The SHA1 hash of the file. This can be used to compare the contents\nof a file on Box with a local file.',
            examples: ['85136C79CBF9FE36BB9D05D0639C70C265C18D37'],
          }),
        ),
        file_version: Type.Optional(
          Type.Intersect([
            FileVersionMiniSchema,
            Type.Any({ description: 'The information about the current version of the file.' }),
          ]),
        ),
      }),
    ],
    {
      ref: 'File--Mini',
      description: 'A mini representation of a file, used when\nnested under another resource.',
    },
  ),
  Type.Null(),
])

export type FileMini = Static<typeof FileMiniSchema>

export const ResourceSchema = Type.Union([FolderMiniSchema, FileMiniSchema], {
  ref: 'Resource',
  description: 'The file or folder resource.',
})

export type Resource = Static<typeof ResourceSchema>

export const ResourceScopeSchema = Type.Object(
  {
    scope: Type.Optional(
      Type.Union(
        [
          Type.Literal('annotation_edit'),
          Type.Literal('annotation_view_all'),
          Type.Literal('annotation_view_self'),
          Type.Literal('base_explorer'),
          Type.Literal('base_picker'),
          Type.Literal('base_preview'),
          Type.Literal('base_upload'),
          Type.Literal('item_delete'),
          Type.Literal('item_download'),
          Type.Literal('item_preview'),
          Type.Literal('item_rename'),
          Type.Literal('item_share'),
          Type.Literal('item_upload'),
          Type.Literal('item_read'),
        ],
        { description: 'The scopes for the resource access.', examples: ['item_download'] },
      ),
    ),
    object: Type.Optional(ResourceSchema),
  },
  {
    ref: 'ResourceScope',
    description:
      'A relation between a resource (file or folder) and the scopes for which the resource can be accessed.',
  },
)

export type ResourceScope = Static<typeof ResourceScopeSchema>

export const AccessTokenSchema = Type.Object(
  {
    access_token: Type.Optional(
      Type.String({
        description: 'The requested access token.',
        examples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
      }),
    ),
    expires_in: Type.Optional(
      Type.Integer({
        description: 'The time in seconds by which this token will expire.',
        examples: [3600],
      }),
    ),
    token_type: Type.Optional(
      Type.Literal('bearer', {
        description: 'The type of access token returned.',
        examples: ['bearer'],
      }),
    ),
    restricted_to: Type.Optional(
      Type.Array(ResourceScopeSchema, {
        description:
          'The permissions that this access token permits,\nproviding a list of resources (files, folders, etc)\nand the scopes permitted for each of those resources.',
      }),
    ),
    refresh_token: Type.Optional(
      Type.String({
        description:
          'The refresh token for this access token, which can be used\nto request a new access token when the current one expires.',
        examples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
      }),
    ),
    issued_token_type: Type.Optional(
      Type.Literal('urn:ietf:params:oauth:token-type:access_token', {
        description:
          'The type of downscoped access token returned. This is only\nreturned if an access token has been downscoped.',
        examples: ['urn:ietf:params:oauth:token-type:access_token'],
      }),
    ),
  },
  { ref: 'AccessToken', description: 'A token that can be used to make authenticated API calls.' },
)

export type AccessToken = Static<typeof AccessTokenSchema>

export const AiLlmEndpointParamsOpenAiSchema = Type.Object(
  {
    type: Type.Literal('openai_params', {
      description:
        'The type of the AI LLM endpoint params object for OpenAI.\nThis parameter is **required**.',
      examples: ['openai_params'],
    }),
    temperature: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 2,
          description:
            'What sampling temperature to use, between 0 and 2. Higher values like 0.8 will make the output more random, \nwhile lower values like 0.2 will make it more focused and deterministic. \nWe generally recommend altering this or `top_p` but not both.',
          examples: [0],
        }),
        Type.Null(),
      ]),
    ),
    top_p: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0.1,
          maximum: 1,
          description:
            'An alternative to sampling with temperature, called nucleus sampling, where the model considers the results \nof the tokens with `top_p` probability mass. So 0.1 means only the tokens comprising the top 10% probability \nmass are considered. We generally recommend altering this or temperature but not both.',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    frequency_penalty: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: -2,
          maximum: 2,
          description:
            "A number between -2.0 and 2.0. Positive values penalize new tokens based on their existing frequency in the \ntext so far, decreasing the model's likelihood to repeat the same line verbatim.",
          examples: [1.5],
        }),
        Type.Null(),
      ]),
    ),
    presence_penalty: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: -2,
          maximum: 2,
          description:
            "A number between -2.0 and 2.0. Positive values penalize new tokens based on whether they appear in the text so far, increasing the model's likelihood to talk about new topics.",
          examples: [1.5],
        }),
        Type.Null(),
      ]),
    ),
    stop: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Up to 4 sequences where the API will stop generating further tokens.',
          examples: ['<|im_end|>'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'AiLlmEndpointParamsOpenAi', description: 'AI LLM endpoint params OpenAI object.' },
)

export type AiLlmEndpointParamsOpenAi = Static<typeof AiLlmEndpointParamsOpenAiSchema>

export const AiLlmEndpointParamsGoogleSchema = Type.Object(
  {
    type: Type.Literal('google_params', {
      description:
        'The type of the AI LLM endpoint params object for Google.\nThis parameter is **required**.',
      examples: ['google_params'],
    }),
    temperature: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 2,
          description:
            'The temperature is used for sampling during response generation, which occurs when `top-P` and `top-K` are applied. Temperature controls the degree of randomness in the token selection.',
          examples: [0],
        }),
        Type.Null(),
      ]),
    ),
    top_p: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0.1,
          maximum: 2,
          description:
            '`Top-P` changes how the model selects tokens for output. Tokens are selected from the most (see `top-K`) to least probable until the sum of their probabilities equals the `top-P` value.',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    top_k: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0.1,
          maximum: 2,
          description:
            "`Top-K` changes how the model selects tokens for output. A low `top-K` means the next selected token is\nthe most probable among all tokens in the model's vocabulary (also called greedy decoding),\nwhile a high `top-K` means that the next token is selected from among the three most probable tokens by using temperature.",
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'AiLlmEndpointParamsGoogle', description: 'AI LLM endpoint params Google object.' },
)

export type AiLlmEndpointParamsGoogle = Static<typeof AiLlmEndpointParamsGoogleSchema>

export const AiLlmEndpointParamsAWSSchema = Type.Object(
  {
    type: Type.Literal('aws_params', {
      description:
        'The type of the AI LLM endpoint params object for AWS.\nThis parameter is **required**.',
      examples: ['aws_params'],
    }),
    temperature: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            'What sampling temperature to use, between 0 and 1. Higher values like 0.8 will make the output more random, \nwhile lower values like 0.2 will make it more focused and deterministic. \nWe generally recommend altering this or `top_p` but not both.',
          examples: [0.5],
        }),
        Type.Null(),
      ]),
    ),
    top_p: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            'An alternative to sampling with temperature, called nucleus sampling, where the model considers the results \nof the tokens with `top_p` probability mass. So 0.1 means only the tokens comprising the top 10% probability \nmass are considered. We generally recommend altering this or temperature but not both.',
          examples: [0.5],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'AiLlmEndpointParamsAWS', description: 'AI LLM endpoint params AWS object.' },
)

export type AiLlmEndpointParamsAWS = Static<typeof AiLlmEndpointParamsAWSSchema>

export const AiLlmEndpointParamsIBMSchema = Type.Object(
  {
    type: Type.Literal('ibm_params', {
      description:
        'The type of the AI LLM endpoint params object for IBM.\nThis parameter is **required**.',
      examples: ['ibm_params'],
    }),
    temperature: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'What sampling temperature to use, between 0 and 1. Higher values like 0.8 will make the output more random, \nwhile lower values like 0.2 will make it more focused and deterministic. \nWe generally recommend altering this or `top_p` but not both.',
          examples: [0.5],
        }),
        Type.Null(),
      ]),
    ),
    top_p: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0.1,
          maximum: 1,
          description:
            'An alternative to sampling with temperature, called nucleus sampling, where the model considers the results \nof the tokens with `top_p` probability mass. So 0.1 means only the tokens comprising the top 10% probability \nmass are considered. We generally recommend altering this or temperature but not both.',
          examples: [0.5],
        }),
        Type.Null(),
      ]),
    ),
    top_k: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            "`Top-K` changes how the model selects tokens for output. A low `top-K` means the next selected token is\nthe most probable among all tokens in the model's vocabulary (also called greedy decoding),\nwhile a high `top-K` means that the next token is selected from among the three most probable tokens by using temperature.",
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'AiLlmEndpointParamsIBM', description: 'AI LLM endpoint params IBM object.' },
)

export type AiLlmEndpointParamsIBM = Static<typeof AiLlmEndpointParamsIBMSchema>

export const AiLlmEndpointParamsSchema = Type.Union(
  [
    AiLlmEndpointParamsOpenAiSchema,
    AiLlmEndpointParamsGoogleSchema,
    AiLlmEndpointParamsAWSSchema,
    AiLlmEndpointParamsIBMSchema,
  ],
  {
    ref: 'AiLlmEndpointParams',
    description: 'The parameters for the LLM endpoint specific to a model.',
  },
)

export type AiLlmEndpointParams = Static<typeof AiLlmEndpointParamsSchema>

export const AiAgentBasicTextToolBaseSchema = Type.Object(
  {
    model: Type.Optional(
      Type.String({
        description:
          'The model used for the AI agent for basic text. For specific model values, see the [available models list](https://developer.box.com/guides/box-ai/ai-models).',
        examples: ['azure__openai__gpt_4o_mini'],
      }),
    ),
    num_tokens_for_completion: Type.Optional(
      Type.Integer({
        minimum: 1,
        description: 'The number of tokens for completion.',
        examples: [8400],
      }),
    ),
    llm_endpoint_params: Type.Optional(AiLlmEndpointParamsSchema),
  },
  { ref: 'AiAgentBasicTextToolBase', description: 'AI agent processor used to handle basic text.' },
)

export type AiAgentBasicTextToolBase = Static<typeof AiAgentBasicTextToolBaseSchema>

export const AiAgentBasicTextToolSchema = Type.Intersect(
  [
    AiAgentBasicTextToolBaseSchema,
    Type.Object({
      system_message: Type.Optional(
        Type.String({
          description:
            'System messages try to help the LLM "understand" its role and what it is supposed to do.',
          examples: ['You are a helpful travel assistant specialized in budget travel'],
        }),
      ),
      prompt_template: Type.Optional(
        Type.String({
          pattern:
            '(\\{user_question\\}[\\s\\S]*?\\{content\\}|\\{content\\}[\\s\\S]*?\\{user_question\\})',
          maxLength: 10000,
          description:
            'The prompt template contains contextual information of the request and the user prompt.\nWhen passing `prompt_template` parameters, you **must include** inputs for `{user_question}` and `{content}`.\n`{current_date}` is optional, depending on the use.',
          examples: [
            'It is `{current_date}`, consider these travel options `{content}` and answer the `{user_question}`.',
          ],
        }),
      ),
    }),
  ],
  { ref: 'AiAgentBasicTextTool', description: 'AI agent processor used to handle basic text.' },
)

export type AiAgentBasicTextTool = Static<typeof AiAgentBasicTextToolSchema>

export const AiAgentLongTextToolSchema = Type.Intersect(
  [
    AiAgentBasicTextToolSchema,
    Type.Object({
      embeddings: Type.Optional(
        Type.Object({
          model: Type.Optional(
            Type.String({
              description: 'The model used for the AI agent for calculating embeddings.',
              examples: ['azure__openai__text_embedding_ada_002'],
            }),
          ),
          strategy: Type.Optional(
            Type.Object({
              id: Type.Optional(
                Type.String({
                  description: 'The strategy used for the AI agent for calculating embeddings.',
                  examples: ['basic'],
                }),
              ),
              num_tokens_per_chunk: Type.Optional(
                Type.Integer({
                  minimum: 1,
                  maximum: 512,
                  description: 'The number of tokens per chunk.',
                  examples: [64],
                }),
              ),
            }),
          ),
        }),
      ),
    }),
  ],
  { ref: 'AiAgentLongTextTool', description: 'AI agent processor used to to handle longer text.' },
)

export type AiAgentLongTextTool = Static<typeof AiAgentLongTextToolSchema>

export const AiAgentSpreadsheetToolSchema = Type.Object(
  {
    model: Type.Optional(
      Type.String({
        description:
          'The model used for the AI agent for spreadsheets. For specific model values, see the [available models list](https://developer.box.com/guides/box-ai/ai-models).',
        examples: ['azure__openai__gpt_4o_mini'],
      }),
    ),
    num_tokens_for_completion: Type.Optional(
      Type.Integer({
        minimum: 1,
        description: 'The number of tokens for completion.',
        examples: [8400],
      }),
    ),
    llm_endpoint_params: Type.Optional(AiLlmEndpointParamsSchema),
  },
  {
    ref: 'AiAgentSpreadsheetTool',
    description: 'The AI agent tool used to handle spreadsheets and tabular data.',
  },
)

export type AiAgentSpreadsheetTool = Static<typeof AiAgentSpreadsheetToolSchema>

export const AiAgentAskSchema = Type.Object(
  {
    type: Type.Literal('ai_agent_ask', {
      description: 'The type of AI agent used to handle queries.',
      examples: ['ai_agent_ask'],
    }),
    long_text: Type.Optional(AiAgentLongTextToolSchema),
    basic_text: Type.Optional(AiAgentBasicTextToolSchema),
    spreadsheet: Type.Optional(AiAgentSpreadsheetToolSchema),
    long_text_multi: Type.Optional(AiAgentLongTextToolSchema),
    basic_text_multi: Type.Optional(AiAgentBasicTextToolSchema),
    basic_image: Type.Optional(AiAgentBasicTextToolSchema),
    basic_image_multi: Type.Optional(AiAgentBasicTextToolSchema),
  },
  { ref: 'AiAgentAsk', description: 'The AI agent used to handle queries.' },
)

export type AiAgentAsk = Static<typeof AiAgentAskSchema>

export const AiAgentBasicTextToolTextGenSchema = Type.Intersect(
  [
    AiAgentBasicTextToolBaseSchema,
    Type.Object({
      system_message: Type.Optional(
        Type.String({
          description:
            'System messages aim at helping the LLM understand its role and what it is supposed to do.\nThe input for `{current_date}` is optional, depending on the use.',
          examples: ['You are a helpful travel assistant specialized in budget travel'],
        }),
      ),
      prompt_template: Type.Optional(
        Type.String({
          pattern: '\\{user_question\\}',
          maxLength: 10000,
          description:
            'The prompt template contains contextual information of the request and the user prompt.\n\nWhen using the `prompt_template` parameter, you **must include** input for `{user_question}`.\nInputs for `{current_date}` and `{content}` are optional, depending on the use.',
          examples: [
            'It is `{current_date}`, and I have $8000 and want to spend a week in the Azores. `{user_question}`',
          ],
        }),
      ),
    }),
  ],
  {
    ref: 'AiAgentBasicTextToolTextGen',
    description: 'AI agent processor used to handle basic text.',
  },
)

export type AiAgentBasicTextToolTextGen = Static<typeof AiAgentBasicTextToolTextGenSchema>

export const AiAgentLongTextToolTextGenSchema = Type.Intersect(
  [
    AiAgentBasicTextToolTextGenSchema,
    Type.Object({
      embeddings: Type.Optional(
        Type.Object({
          model: Type.Optional(
            Type.String({
              description: 'The model used for the AI agent for calculating embeddings.',
              examples: ['azure__openai__text_embedding_ada_002'],
            }),
          ),
          strategy: Type.Optional(
            Type.Object({
              id: Type.Optional(
                Type.String({
                  description: 'The strategy used for the AI agent for calculating embeddings.',
                  examples: ['basic'],
                }),
              ),
              num_tokens_per_chunk: Type.Optional(
                Type.Integer({
                  minimum: 1,
                  maximum: 512,
                  description: 'The number of tokens per chunk.',
                  examples: [64],
                }),
              ),
            }),
          ),
        }),
      ),
    }),
  ],
  {
    ref: 'AiAgentLongTextToolTextGen',
    description: 'AI agent processor used to to handle longer text.',
  },
)

export type AiAgentLongTextToolTextGen = Static<typeof AiAgentLongTextToolTextGenSchema>

export const AiAgentBasicGenToolSchema = Type.Intersect(
  [
    AiAgentLongTextToolTextGenSchema,
    Type.Object({
      content_template: Type.Optional(
        Type.String({
          description:
            'How the content should be included in a request to the LLM.\nInput for `{content}` is optional, depending on the use.',
          examples: ['---{content}---'],
        }),
      ),
    }),
  ],
  { ref: 'AiAgentBasicGenTool', description: 'AI agent basic tool used to generate text.' },
)

export type AiAgentBasicGenTool = Static<typeof AiAgentBasicGenToolSchema>

export const AiAgentTextGenSchema = Type.Object(
  {
    type: Type.Literal('ai_agent_text_gen', {
      description: 'The type of AI agent used for generating text.',
      examples: ['ai_agent_text_gen'],
    }),
    basic_gen: Type.Optional(AiAgentBasicGenToolSchema),
  },
  { ref: 'AiAgentTextGen', description: 'The AI agent used for generating text.' },
)

export type AiAgentTextGen = Static<typeof AiAgentTextGenSchema>

export const AiAgentExtractSchema = Type.Object(
  {
    type: Type.Literal('ai_agent_extract', {
      description: 'The type of AI agent to be used for extraction.',
      examples: ['ai_agent_extract'],
    }),
    long_text: Type.Optional(AiAgentLongTextToolSchema),
    basic_text: Type.Optional(AiAgentBasicTextToolSchema),
    basic_image: Type.Optional(AiAgentBasicTextToolSchema),
  },
  { ref: 'AiAgentExtract', description: 'The AI agent to be used for extraction.' },
)

export type AiAgentExtract = Static<typeof AiAgentExtractSchema>

export const AiAgentExtractStructuredSchema = Type.Object(
  {
    type: Type.Literal('ai_agent_extract_structured', {
      description: 'The type of AI agent to be used for extraction.',
      examples: ['ai_agent_extract_structured'],
    }),
    long_text: Type.Optional(AiAgentLongTextToolSchema),
    basic_text: Type.Optional(AiAgentBasicTextToolSchema),
    basic_image: Type.Optional(AiAgentBasicTextToolSchema),
  },
  {
    ref: 'AiAgentExtractStructured',
    description: 'The AI agent to be used for structured extraction.',
  },
)

export type AiAgentExtractStructured = Static<typeof AiAgentExtractStructuredSchema>

export const AiAgentSchema = Type.Union(
  [AiAgentAskSchema, AiAgentTextGenSchema, AiAgentExtractSchema, AiAgentExtractStructuredSchema],
  {
    ref: 'AiAgent',
    description:
      'Can be one of the following objects:\n  * AI agent for questions\n  * AI agent for text generation\n  * AI agent for freeform metadata extraction\n  * AI agent for structured metadata extraction.',
  },
)

export type AiAgent = Static<typeof AiAgentSchema>

export const UserBaseSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for this user.',
      examples: ['11446498'],
    }),
    type: Type.Literal('user', {
      description: 'The value will always be `user`.',
      examples: ['user'],
    }),
  },
  {
    ref: 'User--Base',
    description: 'A mini representation of a user, used when\nnested within another resource.',
  },
)

export type UserBase = Static<typeof UserBaseSchema>

export const GroupBaseSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for this object.',
      examples: ['11446498'],
    }),
    type: Type.Literal('group', {
      description: 'The value will always be `group`.',
      examples: ['group'],
    }),
  },
  { ref: 'Group--Base', description: 'A base representation of a group.' },
)

export type GroupBase = Static<typeof GroupBaseSchema>

export const AiAgentAllowedEntitySchema = Type.Union([UserBaseSchema, GroupBaseSchema], {
  ref: 'AiAgentAllowedEntity',
  description: 'The entity with type and ID.',
})

export type AiAgentAllowedEntity = Static<typeof AiAgentAllowedEntitySchema>

export const AiAgentInfoSchema = Type.Object(
  {
    models: Type.Optional(
      Type.Array(
        Type.Object({
          name: Type.Optional(
            Type.String({
              description: 'The name of the model used for the request.',
              examples: ['azure__openai__text_embedding_ada_002'],
            }),
          ),
          provider: Type.Optional(
            Type.String({
              description: 'The provider that owns the model used for the request.',
              examples: ['azure'],
            }),
          ),
          supported_purpose: Type.Optional(
            Type.String({
              description: 'The supported purpose utilized by the model used for the request.',
              examples: ['embedding'],
            }),
          ),
        }),
        { description: 'The models used for the request.' },
      ),
    ),
    processor: Type.Optional(
      Type.String({ description: 'The processor used for the request.', examples: ['basic_text'] }),
    ),
  },
  {
    ref: 'AiAgentInfo',
    description: 'The information on the models and processors used in the request.',
  },
)

export type AiAgentInfo = Static<typeof AiAgentInfoSchema>

export const AiAgentReferenceSchema = Type.Object(
  {
    type: Type.Literal('ai_agent_id', {
      description: 'The type of AI agent used to handle queries.',
      examples: ['ai_agent_id'],
    }),
    id: Type.String({
      description:
        'The ID of an Agent. This can be a numeric ID for custom agents (for example, `14031`)\nor a unique identifier for pre-built agents (for example, `enhanced_extract_agent`\nfor the [Enhanced Extract Agent](https://developer.box.com/guides/box-ai/ai-tutorials/extract-metadata-structured#enhanced-extract-agent)).',
      examples: ['14031'],
    }),
  },
  { ref: 'AiAgentReference', description: 'The AI agent used to handle queries.' },
)

export type AiAgentReference = Static<typeof AiAgentReferenceSchema>

export const AiItemAskSchema = Type.Object(
  {
    id: Type.String({
      description: 'The ID of the file, or the ID of the Box Hub when `type` is `hubs`.',
      examples: ['123'],
    }),
    type: Type.Union([Type.Literal('file'), Type.Literal('hubs')], {
      description:
        'The type of the item. Use `file` to ask a question about a file, or `hubs` to\nsearch across and ask a question about the entire contents of a Box Hub.\nA `hubs` item must be the only item in the request.',
      examples: ['file'],
    }),
    content: Type.Optional(
      Type.String({
        description: 'The content of the item, often the text representation.',
        examples: ['This is file content.'],
      }),
    ),
  },
  { ref: 'AiItemAsk', description: 'The item to be processed by the LLM for ask requests.' },
)

export type AiItemAsk = Static<typeof AiItemAskSchema>

export const AiDialogueHistorySchema = Type.Object(
  {
    prompt: Type.Optional(
      Type.String({
        description: 'The prompt previously provided by the client and answered by the LLM.',
        examples: ['Make my email about public APIs sound more professional.'],
      }),
    ),
    answer: Type.Optional(
      Type.String({
        description: 'The answer previously provided by the LLM.',
        examples: ['Here is the first draft of your professional email about public APIs.'],
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The ISO date formatted timestamp of when the previous answer to the prompt was created.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
  },
  {
    ref: 'AiDialogueHistory',
    description: 'A context object that can hold prior prompts and answers.',
  },
)

export type AiDialogueHistory = Static<typeof AiDialogueHistorySchema>

export const AiAskAgentSchema = Type.Union([AiAgentReferenceSchema, AiAgentAskSchema], {
  ref: 'AiAskAgent',
  description: 'The AI agent to be used to handle the AI ask request.',
})

export type AiAskAgent = Static<typeof AiAskAgentSchema>

export const AiAskSchema = Type.Object(
  {
    mode: Type.Union([Type.Literal('multiple_item_qa'), Type.Literal('single_item_qa')], {
      description:
        'Box AI handles text documents with text representations up to 2MB in size, or a maximum of 25 files,\nwhichever comes first. If the text file size exceeds 2MB, the first 2MB of text representation will be processed.\nBox AI handles image documents with a resolution of 1024 x 1024 pixels, with a maximum of 5 images or 5 pages\nfor multi-page images. If the number of image or image pages exceeds 5, the first 5 images or pages will\nbe processed. If you set mode parameter to `single_item_qa`, the items array can have one element only.\nCurrently Box AI does not support multi-modal requests. If both images and text are sent Box AI will only\nprocess the text.',
      examples: ['multiple_item_qa'],
    }),
    prompt: Type.String({
      description:
        "The prompt provided by the client to be answered by the LLM.\nThe prompt's length is limited to 10000 characters.",
      examples: ['What is the value provided by public APIs based on this document?'],
    }),
    items: Type.Array(AiItemAskSchema, {
      minItems: 1,
      maxItems: 25,
      uniqueItems: true,
      description:
        'The items to be processed by the LLM, often files.\nTo search across and ask questions about the contents of a Box Hub,\npass a single item with `type` set to `hubs`. See the item `type`\nproperty for details.',
    }),
    dialogue_history: Type.Optional(
      Type.Array(AiDialogueHistorySchema, {
        description:
          'The history of prompts and answers previously passed to the LLM. This provides additional context to the LLM in generating the response.',
      }),
    ),
    include_citations: Type.Optional(
      Type.Boolean({
        description: 'A flag to indicate whether citations should be returned.',
        examples: [true],
      }),
    ),
    ai_agent: Type.Optional(
      Type.Intersect([
        AiAskAgentSchema,
        Type.Any({ description: 'The AI agent to be used to handle the request.' }),
      ]),
    ),
  },
  { ref: 'AiAsk', description: 'AI ask request object.' },
)

export type AiAsk = Static<typeof AiAskSchema>

export const AiCitationSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({
        description: 'The specific content from where the answer was referenced.',
        examples: ['Public APIs are key drivers of innovation and growth.'],
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The id of the item.', examples: ['123'] })),
    type: Type.Optional(
      Type.Literal('file', { description: 'The type of the item.', examples: ['file'] }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the item.',
        examples: ['The importance of public APIs.pdf'],
      }),
    ),
  },
  { ref: 'AiCitation', description: "The citation of the LLM's answer reference." },
)

export type AiCitation = Static<typeof AiCitationSchema>

export const AiItemBaseSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the file.', examples: ['123'] }),
    type: Type.Literal('file', {
      description: 'The type of the item. Currently the value can be `file` only.',
      examples: ['file'],
    }),
    content: Type.Optional(
      Type.String({
        description: 'The content of the item, often the text representation.',
        examples: ['This is file content.'],
      }),
    ),
  },
  { ref: 'AiItem--Base', description: 'The item to be processed by the LLM.' },
)

export type AiItemBase = Static<typeof AiItemBaseSchema>

export const AiExtractAgentSchema = Type.Union([AiAgentReferenceSchema, AiAgentExtractSchema], {
  ref: 'AiExtractAgent',
  description: 'The AI agent to be used to handle the AI metadata freeform extraction request.',
})

export type AiExtractAgent = Static<typeof AiExtractAgentSchema>

export const AiExtractSchema = Type.Object(
  {
    prompt: Type.String({
      description:
        'The prompt provided to a Large Language Model (LLM) in the request. The prompt can be up to 10000 characters long and it can be an XML or a JSON schema.',
      examples: [
        '\\"fields\\":[{\\"type\\":\\"string\\",\\"key\\":\\"name\\",\\"displayName\\":\\"Name\\",\\"description\\":\\"The customer name\\",\\"prompt\\":\\"Name is always the first word in the document\\"},{\\"type\\":\\"date\\",\\"key\\":\\"last_contacted_at\\",\\"displayName\\":\\"Last Contacted At\\",\\"description\\":\\"When this customer was last contacted at\\"}]',
      ],
    }),
    items: Type.Array(AiItemBaseSchema, {
      minItems: 1,
      maxItems: 25,
      uniqueItems: true,
      description: 'The items that LLM will process. Currently, you can use files only.',
    }),
    ai_agent: Type.Optional(
      Type.Intersect([
        AiExtractAgentSchema,
        Type.Any({ description: 'The AI agent to be used for the extraction.' }),
      ]),
    ),
  },
  { ref: 'AiExtract', description: 'AI metadata freeform extraction request object.' },
)

export type AiExtract = Static<typeof AiExtractSchema>

export const AiExtractFieldOptionSchema = Type.Object(
  {
    key: Type.String({
      description: 'A unique identifier for the option.',
      examples: ['First Name'],
    }),
  },
  { ref: 'AiExtractFieldOption', description: 'An option for an AI extract field.' },
)

export type AiExtractFieldOption = Static<typeof AiExtractFieldOptionSchema>

export const AiExtractResponseSchema = Type.Record(Type.String(), Type.Any(), {
  ref: 'AiExtractResponse',
  description:
    'AI extract response.\nThe content of this response may vary depending on\nthe requested configuration.',
})

export type AiExtractResponse = Static<typeof AiExtractResponseSchema>

export const AiExtractSubFieldSchema = Type.Object(
  {
    key: Type.String({
      description: 'A unique identifier for the nested field.',
      examples: ['street_name'],
    }),
    description: Type.Optional(
      Type.String({
        description: 'A description of the nested field.',
        examples: ['The street name of the address.'],
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description: 'The display name of the nested field.',
        examples: ['Street Name'],
      }),
    ),
    prompt: Type.Optional(
      Type.String({
        description:
          'Context about the nested field that may include how to find and how to format it.',
        examples: ['The street name from the address section'],
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The type of the nested field. Allowed types include `string`, `float`, `date`, `number`, `text`, `boolean`, `enum` and `multiSelect`.',
        examples: ['string'],
      }),
    ),
    options: Type.Optional(
      Type.Array(AiExtractFieldOptionSchema, {
        description:
          'A list of options for this nested field. Used with `enum` and `multiSelect` types.',
      }),
    ),
  },
  {
    ref: 'AiExtractSubField',
    description:
      'A nested field definition for structured and table field types used in AI extraction.',
  },
)

export type AiExtractSubField = Static<typeof AiExtractSubFieldSchema>

export const AiOptionsRulesSchema = Type.Object(
  {
    multi_select: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the field is a multi-select field.\nIf true, the field can have multiple values.',
        examples: [true],
      }),
    ),
    selectable_levels: Type.Optional(
      Type.Array(
        Type.Integer({
          description: 'The level of the taxonomy that can be selected.',
          examples: [1],
        }),
        {
          description:
            'The selectable levels for the field.\nThis is used to limit the levels of the taxonomy that can be selected.',
        },
      ),
    ),
  },
  {
    ref: 'AiOptionsRules',
    description:
      'An object for a `taxonomy` type template field containing configuration for taxonomy options. Required if using `taxonomy` type field.',
  },
)

export type AiOptionsRules = Static<typeof AiOptionsRulesSchema>

export const AiExtractStructuredAgentSchema = Type.Union(
  [AiAgentReferenceSchema, AiAgentExtractStructuredSchema],
  {
    ref: 'AiExtractStructuredAgent',
    description: 'The AI agent to be used to handle the AI extract structured request.',
  },
)

export type AiExtractStructuredAgent = Static<typeof AiExtractStructuredAgentSchema>

export const AiTaxonomyReferenceSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('taxonomy', {
        description: 'The type of the taxonomy source.',
        examples: ['taxonomy'],
      }),
    ),
    taxonomy_key: Type.Optional(
      Type.String({
        description:
          'The identifier for a taxonomy, which corresponds to the `taxonomy_key` of the taxonomy source.',
        examples: ['certification_taxonomy'],
      }),
    ),
    namespace: Type.Optional(
      Type.String({
        description: 'The namespace of the taxonomy source.',
        examples: ['enterprise_123'],
      }),
    ),
  },
  {
    ref: 'AiTaxonomyReference',
    description:
      'A taxonomy source to be used for the structured extraction. For your request to work, `fields` must also be provided.',
  },
)

export type AiTaxonomyReference = Static<typeof AiTaxonomyReferenceSchema>

export const AiTaxonomyFileReferenceSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('file', { description: 'The type of the taxonomy source.', examples: ['file'] }),
    ),
    taxonomy_key: Type.Optional(
      Type.String({
        description:
          'The identifier for a taxonomy, which corresponds to the `taxonomy_key` of the taxonomy source.',
        examples: ['certification_taxonomy'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The ID of the taxonomy source. Required if the type is `file` and unsupported if the type is `taxonomy`.',
        examples: ['1234567890'],
      }),
    ),
  },
  {
    ref: 'AiTaxonomyFileReference',
    description:
      'A taxonomy `.csv` file to be used for the structured extraction. For your request to work, `fields` must also be provided.',
  },
)

export type AiTaxonomyFileReference = Static<typeof AiTaxonomyFileReferenceSchema>

export const AiTaxonomySourceSchema = Type.Union(
  [AiTaxonomyReferenceSchema, AiTaxonomyFileReferenceSchema],
  {
    ref: 'AiTaxonomySource',
    description:
      'A taxonomy source to be used for the structured extraction. It can either be an existing CSV file or a taxonomy.',
  },
)

export type AiTaxonomySource = Static<typeof AiTaxonomySourceSchema>

export const AiExtractStructuredSchema = Type.Object(
  {
    items: Type.Array(AiItemBaseSchema, {
      minItems: 1,
      maxItems: 25,
      uniqueItems: true,
      description: 'The items to be processed by the LLM. Currently you can use files only.',
    }),
    metadata_template: Type.Optional(
      Type.Object(
        {
          template_key: Type.Optional(
            Type.String({
              description: 'The name of the metadata template.',
              examples: ['invoiceTemplate'],
            }),
          ),
          type: Type.Optional(
            Type.Literal('metadata_template', {
              description: 'Value is always `metadata_template`.',
              examples: ['metadata_template'],
            }),
          ),
          scope: Type.Optional(
            Type.String({
              maxLength: 40,
              description:
                'The scope of the metadata template that can either be global or\nenterprise.\n* The **global** scope is used for templates that are\navailable to any Box enterprise.\n* The **enterprise** scope represents templates created within a specific enterprise,\n  containing the ID of that enterprise.',
              examples: ['enterprise_12345'],
            }),
          ),
        },
        {
          description:
            'The metadata template containing the fields to extract.\nFor your request to work, you must provide either `metadata_template` or `fields`, but not both.',
        },
      ),
    ),
    fields: Type.Optional(
      Type.Array(
        Type.Object(
          {
            key: Type.String({
              description: 'A unique identifier for the field.',
              examples: ['name'],
            }),
            description: Type.Optional(
              Type.String({
                description: 'A description of the field.',
                examples: ['The name of the person.'],
              }),
            ),
            displayName: Type.Optional(
              Type.String({ description: 'The display name of the field.', examples: ['Name'] }),
            ),
            prompt: Type.Optional(
              Type.String({
                description:
                  'The context about the key that may include how to find and format it.',
                examples: ['Name is the first and last name from the email address'],
              }),
            ),
            type: Type.Optional(
              Type.String({
                description:
                  'The type of the field. It can include but is not limited to `string`, `float`, `date`, `enum`, `multiSelect`,`taxonomy`, `struct`, and `table`.',
                examples: ['enum'],
              }),
            ),
            options: Type.Optional(
              Type.Array(
                Type.Object({
                  key: Type.String({
                    description: 'A unique identifier for the option.',
                    examples: ['First Name'],
                  }),
                }),
                {
                  description:
                    'A list of options for this field. This is most often used in combination with the `enum` and `multiSelect` field types.',
                  examples: [[{ key: 'First Name' }, { key: 'Last Name' }]],
                },
              ),
            ),
            fields: Type.Optional(
              Type.Array(AiExtractSubFieldSchema, {
                description:
                  'The nested fields for this field. Used with `struct` and `table` field types to define the nested structure.',
              }),
            ),
            taxonomy_key: Type.Optional(
              Type.String({
                description:
                  'The identifier for a taxonomy, which corresponds to the `key` of the taxonomy source. Required if using `taxonomy` type field.',
                examples: ['certification_taxonomy'],
              }),
            ),
            namespace: Type.Optional(
              Type.String({
                description:
                  'The namespace of the taxonomy source. Required if using `taxonomy` type field from an existing taxonomy.',
                examples: ['enterprise_123'],
              }),
            ),
            options_rules: Type.Optional(AiOptionsRulesSchema),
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
    ai_agent: Type.Optional(
      Type.Intersect([
        AiExtractStructuredAgentSchema,
        Type.Any({
          description:
            'The AI agent to be used for the structured extraction. Defaults to the Standard Agent if not specified. If you want to use Enhanced Extract Agent, see [Enhanced Extract Agent](https://developer.box.com/guides/box-ai/ai-tutorials/extract-metadata-structured#enhanced-extract-agent) for details.',
        }),
      ]),
    ),
    include_confidence_score: Type.Optional(
      Type.Boolean({
        description:
          'A flag to indicate whether confidence scores for every extracted field should be returned. Estimates the likelihood that an extracted metadata field value is accurate and correct. Displays a numerical and categorical confidence score to help users and automated systems quickly determine extraction reliability.',
        examples: [true],
      }),
    ),
    include_reference: Type.Optional(
      Type.Boolean({
        description:
          'A flag to indicate whether references for every extracted field should be returned. References and bounding boxes show where the agent extracted the metadata from. They help you check for accuracy and fix any mistakes. References are short, exact quotes from the original document used to verify results. Bounding boxes highlight the specific areas on the page where that text is found.',
        examples: [true],
      }),
    ),
    taxonomy_sources: Type.Optional(
      Type.Array(AiTaxonomySourceSchema, {
        uniqueItems: true,
        description:
          'The taxonomy sources to be used for the structured extraction. They can either be an existing file or a taxonomy.\nFor your request to work, `fields` must also be provided. `taxonomy_sources` is not supported with `metadata_template`.',
        examples: [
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
  },
  { ref: 'AiExtractStructured', description: 'AI Extract Structured Request object.' },
)

export type AiExtractStructured = Static<typeof AiExtractStructuredSchema>

export const AiExtractStructuredResponseSchema = Type.Object(
  {
    answer: AiExtractResponseSchema,
    created_at: Type.String({
      format: 'date-time',
      description: 'The ISO date formatted timestamp of when the answer to the prompt was created.',
      examples: ['2012-12-12T10:53:43-08:00'],
    }),
    completion_reason: Type.Optional(
      Type.String({ description: 'The reason the response finishes.', examples: ['done'] }),
    ),
    confidence_score: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          'The confidence score levels and numeric values for each extracted field as a JSON dictionary. This can be empty if no field could be extracted.',
      }),
    ),
    reference: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          'The reference for each extracted field as a JSON dictionary. This can be empty if no field could be extracted.',
      }),
    ),
    ai_agent_info: Type.Optional(AiAgentInfoSchema),
  },
  { ref: 'AiExtractStructuredResponse', description: 'AI extract structured response.' },
)

export type AiExtractStructuredResponse = Static<typeof AiExtractStructuredResponseSchema>

export const AiSingleAgentResponseSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier of the AI Agent.',
      examples: ['1234567890'],
    }),
    type: Type.Optional(
      Type.Literal('ai_agent', {
        description: 'The type of agent used to handle queries.',
        examples: ['ai_agent'],
      }),
    ),
    origin: Type.String({ description: 'The provider of the AI Agent.', examples: ['CUSTOM'] }),
    name: Type.String({ description: 'The name of the AI Agent.', examples: ['This is my Agent'] }),
    access_state: Type.String({
      description:
        'The state of the AI Agent. Possible values are: `enabled`, `disabled`, and `enabled_for_selected_users`.',
      examples: ['enabled'],
    }),
    created_by: Type.Optional(UserBaseSchema),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The ISO date-time formatted timestamp of when this AI agent was created.',
        examples: ['2022-01-01T00:00:00Z'],
      }),
    ),
    modified_by: Type.Optional(UserBaseSchema),
    modified_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The ISO date-time formatted timestamp of when this AI agent was recently modified.',
        examples: ['2022-01-01T00:00:00Z'],
      }),
    ),
    icon_reference: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'The icon reference of the AI Agent.',
        examples: ['https://cdn01.boxcdn.net/app-assets/aistudio/avatars/logo_analytics.svg'],
      }),
    ),
    allowed_entities: Type.Optional(
      Type.Array(AiAgentAllowedEntitySchema, { description: 'List of allowed users or groups.' }),
    ),
  },
  { ref: 'AiSingleAgentResponse', description: 'Standard representation of an AI Agent instance.' },
)

export type AiSingleAgentResponse = Static<typeof AiSingleAgentResponseSchema>

export const AiStudioAgentLongTextToolSchema = Type.Intersect(
  [
    AiAgentLongTextToolSchema,
    Type.Object({
      is_custom_instructions_included: Type.Optional(
        Type.Boolean({
          description:
            'True if system message contains custom instructions placeholder, false otherwise.',
          examples: [false],
        }),
      ),
    }),
  ],
  {
    ref: 'AiStudioAgentLongTextTool',
    description: 'AI agent processor used to to handle longer text.',
  },
)

export type AiStudioAgentLongTextTool = Static<typeof AiStudioAgentLongTextToolSchema>

export const AiStudioAgentLongTextToolResponseSchema = Type.Intersect(
  [
    AiStudioAgentLongTextToolSchema,
    Type.Object({
      warnings: Type.Optional(
        Type.Array(Type.String(), {
          description: 'Warnings concerning tool.',
          examples: [['MODEL_INACTIVE']],
        }),
      ),
    }),
  ],
  {
    ref: 'AiStudioAgentLongTextToolResponse',
    description: 'AI agent processor used to to handle longer text.',
  },
)

export type AiStudioAgentLongTextToolResponse = Static<
  typeof AiStudioAgentLongTextToolResponseSchema
>

export const AiStudioAgentBasicTextToolSchema = Type.Intersect(
  [
    AiAgentBasicTextToolSchema,
    Type.Object({
      is_custom_instructions_included: Type.Optional(
        Type.Boolean({
          description:
            'True if system message contains custom instructions placeholder, false otherwise.',
          examples: [false],
        }),
      ),
    }),
  ],
  {
    ref: 'AiStudioAgentBasicTextTool',
    description: 'AI agent processor used to handle basic text.',
  },
)

export type AiStudioAgentBasicTextTool = Static<typeof AiStudioAgentBasicTextToolSchema>

export const AiStudioAgentBasicTextToolResponseSchema = Type.Intersect(
  [
    AiStudioAgentBasicTextToolSchema,
    Type.Object({
      warnings: Type.Optional(
        Type.Array(Type.String(), {
          description: 'Warnings concerning tool.',
          examples: [['MODEL_INACTIVE']],
        }),
      ),
    }),
  ],
  {
    ref: 'AiStudioAgentBasicTextToolResponse',
    description: 'AI agent processor used to handle basic text.',
  },
)

export type AiStudioAgentBasicTextToolResponse = Static<
  typeof AiStudioAgentBasicTextToolResponseSchema
>

export const AiStudioAgentSpreadsheetToolSchema = Type.Intersect(
  [AiAgentSpreadsheetToolSchema, Type.Object({})],
  {
    ref: 'AiStudioAgentSpreadsheetTool',
    description: 'The AI agent tool used to handle spreadsheets and tabular data.',
  },
)

export type AiStudioAgentSpreadsheetTool = Static<typeof AiStudioAgentSpreadsheetToolSchema>

export const AiStudioAgentSpreadsheetToolResponseSchema = Type.Intersect(
  [
    AiStudioAgentSpreadsheetToolSchema,
    Type.Object({
      warnings: Type.Optional(
        Type.Array(Type.String(), {
          description: 'Warnings concerning tool.',
          examples: [['MODEL_INACTIVE']],
        }),
      ),
    }),
  ],
  {
    ref: 'AiStudioAgentSpreadsheetToolResponse',
    description: 'The AI agent tool used to handle spreadsheets and tabular data.',
  },
)

export type AiStudioAgentSpreadsheetToolResponse = Static<
  typeof AiStudioAgentSpreadsheetToolResponseSchema
>

export const AiStudioAgentAskResponseSchema = Type.Object(
  {
    type: Type.Literal('ai_agent_ask', {
      description: 'The type of AI agent used to ask questions.',
      examples: ['ai_agent_ask'],
    }),
    access_state: Type.String({
      description:
        'The state of the AI Agent capability. Possible values are: `enabled` and `disabled`.',
      examples: ['enabled'],
    }),
    description: Type.String({
      description: 'The description of the AI agent.',
      examples: ['This is ASK Agent'],
    }),
    custom_instructions: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Custom instructions for the AI agent.',
          examples: ['This is a custom instruction'],
        }),
        Type.Null(),
      ]),
    ),
    suggested_questions: Type.Optional(
      Type.Array(Type.String(), {
        maxItems: 4,
        description:
          'Suggested questions for the AI agent. If null, suggested question will be generated. If empty, no suggested questions will be displayed.',
        examples: [['What is in this file?', 'What are the main highlights of this document?']],
      }),
    ),
    long_text: Type.Optional(AiStudioAgentLongTextToolResponseSchema),
    basic_text: Type.Optional(AiStudioAgentBasicTextToolResponseSchema),
    basic_image: Type.Optional(AiStudioAgentBasicTextToolResponseSchema),
    spreadsheet: Type.Optional(AiStudioAgentSpreadsheetToolResponseSchema),
    long_text_multi: Type.Optional(AiStudioAgentLongTextToolResponseSchema),
    basic_text_multi: Type.Optional(AiStudioAgentBasicTextToolResponseSchema),
    basic_image_multi: Type.Optional(AiStudioAgentBasicTextToolResponseSchema),
  },
  { ref: 'AiStudioAgentAskResponse', description: 'The AI agent to be used to ask questions.' },
)

export type AiStudioAgentAskResponse = Static<typeof AiStudioAgentAskResponseSchema>

export const AiStudioAgentBasicGenToolSchema = Type.Intersect(
  [
    AiAgentBasicGenToolSchema,
    Type.Object({
      is_custom_instructions_included: Type.Optional(
        Type.Boolean({
          description:
            'True if system message contains custom instructions placeholder, false otherwise.',
          examples: [false],
        }),
      ),
    }),
  ],
  { ref: 'AiStudioAgentBasicGenTool', description: 'AI agent basic tool used to generate text.' },
)

export type AiStudioAgentBasicGenTool = Static<typeof AiStudioAgentBasicGenToolSchema>

export const AiStudioAgentBasicGenToolResponseSchema = Type.Intersect(
  [
    AiStudioAgentBasicGenToolSchema,
    Type.Object({
      warnings: Type.Optional(
        Type.Array(Type.String(), {
          description: 'Warnings concerning tool.',
          examples: [['MODEL_INACTIVE']],
        }),
      ),
    }),
  ],
  {
    ref: 'AiStudioAgentBasicGenToolResponse',
    description: 'AI agent basic tool used to generate text.',
  },
)

export type AiStudioAgentBasicGenToolResponse = Static<
  typeof AiStudioAgentBasicGenToolResponseSchema
>

export const AiStudioAgentTextGenResponseSchema = Type.Object(
  {
    type: Type.Literal('ai_agent_text_gen', {
      description: 'The type of AI agent used for generating text.',
      examples: ['ai_agent_text_gen'],
    }),
    access_state: Type.String({
      description:
        'The state of the AI Agent capability. Possible values are: `enabled` and `disabled`.',
      examples: ['enabled'],
    }),
    description: Type.String({
      description: 'The description of the AI agent.',
      examples: ['This is ASK Agent'],
    }),
    custom_instructions: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Custom instructions for the AI agent.',
          examples: ['This is a custom instruction'],
        }),
        Type.Null(),
      ]),
    ),
    suggested_questions: Type.Optional(
      Type.Array(Type.String(), {
        maxItems: 4,
        description:
          'Suggested questions for the AI agent. If null, suggested question will be generated. If empty, no suggested questions will be displayed.',
        examples: [['What is in this file?', 'What are the main highlights of this document?']],
      }),
    ),
    basic_gen: Type.Optional(AiStudioAgentBasicGenToolResponseSchema),
  },
  { ref: 'AiStudioAgentTextGenResponse', description: 'The AI agent to be used to generate text.' },
)

export type AiStudioAgentTextGenResponse = Static<typeof AiStudioAgentTextGenResponseSchema>

export const AiStudioAgentExtractResponseSchema = Type.Object(
  {
    type: Type.Literal('ai_agent_extract', {
      description: 'The type of AI agent to be used for metadata extraction.',
      examples: ['ai_agent_extract'],
    }),
    access_state: Type.String({
      description:
        'The state of the AI Agent capability. Possible values are: `enabled` and `disabled`.',
      examples: ['enabled'],
    }),
    description: Type.String({
      description: 'The description of the AI agent.',
      examples: ['This is ASK Agent'],
    }),
    custom_instructions: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Custom instructions for the AI agent.',
          examples: ['This is a custom instruction'],
        }),
        Type.Null(),
      ]),
    ),
    long_text: Type.Optional(AiStudioAgentLongTextToolResponseSchema),
    basic_text: Type.Optional(AiStudioAgentBasicTextToolResponseSchema),
    basic_image: Type.Optional(AiStudioAgentBasicTextToolResponseSchema),
  },
  {
    ref: 'AiStudioAgentExtractResponse',
    description: 'The AI agent to be used for metadata extraction.',
  },
)

export type AiStudioAgentExtractResponse = Static<typeof AiStudioAgentExtractResponseSchema>

export const AiSingleAgentResponseFullSchema = Type.Intersect(
  [
    AiSingleAgentResponseSchema,
    Type.Object({
      ask: Type.Optional(AiStudioAgentAskResponseSchema),
      text_gen: Type.Optional(AiStudioAgentTextGenResponseSchema),
      extract: Type.Optional(AiStudioAgentExtractResponseSchema),
    }),
  ],
  {
    ref: 'AiSingleAgentResponse--Full',
    description: 'Full representation of an AI Agent instance.',
  },
)

export type AiSingleAgentResponseFull = Static<typeof AiSingleAgentResponseFullSchema>

export const AiMultipleAgentResponseSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
            Type.Null(),
          ]),
        ),
        prev_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the previous page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    Type.Object({
      entries: Type.Optional(
        Type.Array(AiSingleAgentResponseFullSchema, { description: 'The list of AI Agents.' }),
      ),
    }),
  ],
  { ref: 'AiMultipleAgentResponse', description: 'List of AI Agents with pagination.' },
)

export type AiMultipleAgentResponse = Static<typeof AiMultipleAgentResponseSchema>

export const AiResponseSchema = Type.Object(
  {
    answer: Type.String({
      description: 'The answer provided by the LLM.',
      examples: ['Public APIs are important because of key and important reasons.'],
    }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The ISO date formatted timestamp of when the answer to the prompt was created.',
      examples: ['2012-12-12T10:53:43-08:00'],
    }),
    completion_reason: Type.Optional(
      Type.String({ description: 'The reason the response finishes.', examples: ['done'] }),
    ),
    ai_agent_info: Type.Optional(AiAgentInfoSchema),
  },
  { ref: 'AiResponse', description: 'AI response.' },
)

export type AiResponse = Static<typeof AiResponseSchema>

export const AiResponseFullSchema = Type.Intersect(
  [
    AiResponseSchema,
    Type.Object({
      citations: Type.Optional(
        Type.Array(AiCitationSchema, {
          description: "The citations of the LLM's answer reference.",
        }),
      ),
    }),
  ],
  { ref: 'AiResponse--Full', description: 'AI ask response.' },
)

export type AiResponseFull = Static<typeof AiResponseFullSchema>

export const AiStudioAgentAskSchema = Type.Object(
  {
    type: Type.Literal('ai_agent_ask', {
      description: 'The type of AI agent used to handle queries.',
      examples: ['ai_agent_ask'],
    }),
    access_state: Type.String({
      description:
        'The state of the AI Agent capability. Possible values are: `enabled` and `disabled`.',
      examples: ['enabled'],
    }),
    description: Type.String({
      description: 'The description of the AI agent.',
      examples: ['This is ASK Agent'],
    }),
    custom_instructions: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Custom instructions for the AI agent.',
          examples: ['This is a custom instruction'],
        }),
        Type.Null(),
      ]),
    ),
    suggested_questions: Type.Optional(
      Type.Array(Type.String(), {
        maxItems: 4,
        description:
          'Suggested questions for the AI agent. If null, suggested question will be generated. If empty, no suggested questions will be displayed.',
        examples: [['What is in this file?', 'What are the main highlights of this document?']],
      }),
    ),
    long_text: Type.Optional(AiStudioAgentLongTextToolSchema),
    basic_text: Type.Optional(AiStudioAgentBasicTextToolSchema),
    basic_image: Type.Optional(AiStudioAgentBasicTextToolSchema),
    spreadsheet: Type.Optional(AiStudioAgentSpreadsheetToolSchema),
    long_text_multi: Type.Optional(AiStudioAgentLongTextToolSchema),
    basic_text_multi: Type.Optional(AiStudioAgentBasicTextToolSchema),
    basic_image_multi: Type.Optional(AiStudioAgentBasicTextToolSchema),
  },
  { ref: 'AiStudioAgentAsk', description: 'The AI agent to be used to handle queries.' },
)

export type AiStudioAgentAsk = Static<typeof AiStudioAgentAskSchema>

export const AiStudioAgentExtractSchema = Type.Object(
  {
    type: Type.Literal('ai_agent_extract', {
      description: 'The type of AI agent to be used for metadata extraction.',
      examples: ['ai_agent_extract'],
    }),
    access_state: Type.String({
      description:
        'The state of the AI Agent capability. Possible values are: `enabled` and `disabled`.',
      examples: ['enabled'],
    }),
    description: Type.String({
      description: 'The description of the AI agent.',
      examples: ['This is ASK Agent'],
    }),
    custom_instructions: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Custom instructions for the AI agent.',
          examples: ['This is a custom instruction'],
        }),
        Type.Null(),
      ]),
    ),
    long_text: Type.Optional(AiStudioAgentLongTextToolSchema),
    basic_text: Type.Optional(AiStudioAgentBasicTextToolSchema),
    basic_image: Type.Optional(AiStudioAgentBasicTextToolSchema),
  },
  { ref: 'AiStudioAgentExtract', description: 'The AI agent to be used for metadata extraction.' },
)

export type AiStudioAgentExtract = Static<typeof AiStudioAgentExtractSchema>

export const AiStudioAgentTextGenSchema = Type.Object(
  {
    type: Type.Literal('ai_agent_text_gen', {
      description: 'The type of AI agent used for generating text.',
      examples: ['ai_agent_text_gen'],
    }),
    access_state: Type.String({
      description:
        'The state of the AI Agent capability. Possible values are: `enabled` and `disabled`.',
      examples: ['enabled'],
    }),
    description: Type.String({
      description: 'The description of the AI agent.',
      examples: ['This is ASK Agent'],
    }),
    custom_instructions: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Custom instructions for the AI agent.',
          examples: ['This is a custom instruction'],
        }),
        Type.Null(),
      ]),
    ),
    suggested_questions: Type.Optional(
      Type.Array(Type.String(), {
        maxItems: 4,
        description:
          'Suggested questions for the AI agent. If null, suggested question will be generated. If empty, no suggested questions will be displayed.',
        examples: [['What is in this file?', 'What are the main highlights of this document?']],
      }),
    ),
    basic_gen: Type.Optional(AiStudioAgentBasicGenToolSchema),
  },
  { ref: 'AiStudioAgentTextGen', description: 'The AI agent to be used to generate text.' },
)

export type AiStudioAgentTextGen = Static<typeof AiStudioAgentTextGenSchema>

export const AiTextGenAgentSchema = Type.Union([AiAgentReferenceSchema, AiAgentTextGenSchema], {
  ref: 'AiTextGenAgent',
  description: 'The AI agent to be used to handle the AI text generation request.',
})

export type AiTextGenAgent = Static<typeof AiTextGenAgentSchema>

export const AiTextGenSchema = Type.Object(
  {
    prompt: Type.String({
      description:
        "The prompt provided by the client to be answered by the LLM. The prompt's length is limited to 10000 characters.",
      examples: ['Write an email to a client about the importance of public APIs.'],
    }),
    items: Type.Array(
      Type.Object(
        {
          id: Type.String({ description: 'The ID of the item.', examples: ['123'] }),
          type: Type.Literal('file', { description: 'The type of the item.', examples: ['file'] }),
          content: Type.Optional(
            Type.String({
              description:
                'The content to use as context for generating new text or editing existing text.',
              examples: ['This is file content that is relevant to the text gen request.'],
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
    dialogue_history: Type.Optional(
      Type.Array(AiDialogueHistorySchema, {
        description:
          'The history of prompts and answers previously passed to the LLM. This parameter provides the additional context to the LLM when generating the response.',
      }),
    ),
    ai_agent: Type.Optional(
      Type.Intersect([
        AiTextGenAgentSchema,
        Type.Any({ description: 'The AI agent to be used for generating text.' }),
      ]),
    ),
  },
  { ref: 'AiTextGen', description: 'AI text gen request object.' },
)

export type AiTextGen = Static<typeof AiTextGenSchema>

export const AppItemSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for this app item.',
      examples: ['12345678'],
    }),
    type: Type.Literal('app_item', {
      description: 'The value will always be `app_item`.',
      examples: ['app_item'],
    }),
    application_type: Type.String({
      description: 'The type of the app that owns this app item.',
      examples: ['hubs'],
    }),
  },
  {
    ref: 'AppItem',
    description:
      'An app item represents an content object owned by an application. It can\ngroup files and folders together from different paths. That set can be shared\nvia a collaboration.',
  },
)

export type AppItem = Static<typeof AppItemSchema>

export const WebLinkBaseSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for this web link.',
      examples: ['11446498'],
    }),
    type: Type.Literal('web_link', {
      description: 'The value will always be `web_link`.',
      examples: ['web_link'],
    }),
    etag: Type.Optional(
      Type.String({
        description: 'The entity tag of this web link. Used with `If-Match`\nheaders.',
        examples: ['1'],
      }),
    ),
  },
  {
    ref: 'WebLink--Base',
    description:
      'Web links are objects that point to URLs. These objects\nare also known as bookmarks within the Box web application.\n\nWeb link objects are treated similarly to file objects,\nthey will also support most actions that apply to regular files.',
  },
)

export type WebLinkBase = Static<typeof WebLinkBaseSchema>

export const AppItemAssociatedItemSchema = Type.Union(
  [FileBaseSchema, FolderBaseSchema, WebLinkBaseSchema],
  {
    ref: 'AppItemAssociatedItem',
    description: 'The file, folder or web link which is associated with the app item.',
  },
)

export type AppItemAssociatedItem = Static<typeof AppItemAssociatedItemSchema>

export const AppItemAssociationSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for this app item association.',
      examples: ['12345678'],
    }),
    type: Type.Literal('app_item_association', {
      description: 'The value will always be `app_item_association`.',
      examples: ['app_item_association'],
    }),
    app_item: Type.Intersect([
      AppItemSchema,
      Type.Any({ description: 'The app item which is associated with the file or folder.' }),
    ]),
    item: AppItemAssociatedItemSchema,
  },
  {
    ref: 'AppItemAssociation',
    description:
      'An app item association represents an association between a file or\nfolder and an app item. Associations between a folder and an app item\ncascade down to all descendants of the folder.',
  },
)

export type AppItemAssociation = Static<typeof AppItemAssociationSchema>

export const AppItemAssociationsSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
            Type.Null(),
          ]),
        ),
        prev_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the previous page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    Type.Object({ entries: Type.Optional(Type.Array(AppItemAssociationSchema)) }),
  ],
  { ref: 'AppItemAssociations', description: 'A list of app item associations.' },
)

export type AppItemAssociations = Static<typeof AppItemAssociationsSchema>

export const UserMiniSchema = Type.Intersect(
  [
    UserBaseSchema,
    Type.Object({
      name: Type.Optional(
        Type.String({
          maxLength: 50,
          description: 'The display name of this user.',
          examples: ['Aaron Levie'],
        }),
      ),
      login: Type.Optional(
        Type.String({
          format: 'email',
          description: 'The primary email address of this user.',
          examples: ['ceo@example.com'],
        }),
      ),
    }),
  ],
  {
    ref: 'User--Mini',
    description:
      'A mini representation of a user, as can be returned when nested within other\nresources.',
  },
)

export type UserMini = Static<typeof UserMiniSchema>

export const GroupMiniSchema = Type.Intersect(
  [
    GroupBaseSchema,
    Type.Object({
      name: Type.Optional(
        Type.String({ description: 'The name of the group.', examples: ['Support'] }),
      ),
      group_type: Type.Optional(
        Type.Union([Type.Literal('managed_group'), Type.Literal('all_users_group')], {
          description: 'The type of the group.',
          examples: ['managed_group'],
        }),
      ),
    }),
  ],
  {
    ref: 'Group--Mini',
    description: 'Mini representation of a group, including id and name of\ngroup.',
  },
)

export type GroupMini = Static<typeof GroupMiniSchema>

export const AppItemEventSourceSchema = Type.Object(
  {
    id: Type.String({ description: 'The id of the `AppItem`.', examples: ['6374669741'] }),
    type: Type.Literal('app_item', {
      description: 'The type of the source that this event represents. Can only be `app_item`.',
      examples: ['app_item'],
    }),
    app_item_type: Type.String({ description: 'The type of the `AppItem`.', examples: ['hubs'] }),
    user: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({ description: 'The user that triggered the event.' }),
      ]),
    ),
    group: Type.Optional(
      Type.Intersect([
        GroupMiniSchema,
        Type.Any({ description: 'The group that triggered the event.' }),
      ]),
    ),
  },
  {
    ref: 'AppItemEventSource',
    description: 'The AppItem that triggered an event in the event stream.',
  },
)

export type AppItemEventSource = Static<typeof AppItemEventSourceSchema>

export const ClassificationSchema = Type.Object(
  {
    Box__Security__Classification__Key: Type.Optional(
      Type.String({
        description: 'The name of the classification applied to the item.',
        examples: ['Sensitive'],
      }),
    ),
    $parent: Type.Optional(
      Type.String({
        description:
          'The identifier of the item that this metadata instance\nhas been attached to. This combines the `type` and the `id`\nof the parent in the form `{type}_{id}`.',
        examples: ['folder_59449484661,'],
      }),
    ),
    $template: Type.Optional(
      Type.Literal('securityClassification-6VMVochwUWo', {
        description: 'The value will always be `securityClassification-6VMVochwUWo`.',
        examples: ['securityClassification-6VMVochwUWo'],
      }),
    ),
    $scope: Type.Optional(
      Type.String({
        description:
          'The scope of the enterprise that this classification has been\napplied for.\n\nThis will be in the format `enterprise_{enterprise_id}`.',
        examples: ['enterprise_27335'],
      }),
    ),
    $version: Type.Optional(
      Type.Integer({
        description:
          'The version of the metadata instance. This version starts at 0 and\nincreases every time a classification is updated.',
        examples: [1],
      }),
    ),
    $type: Type.Optional(
      Type.String({
        description:
          'The unique ID of this classification instance. This will be include\nthe name of the classification template and a unique ID.',
        examples: ['securityClassification-6VMVochwUWo-fd31537a-0f95-4d86-9f2b-5974a29978f8'],
      }),
    ),
    $typeVersion: Type.Optional(
      Type.Number({
        description:
          'The version of the metadata template. This version starts at 0 and\nincreases every time the template is updated. This is mostly for internal\nuse.',
        examples: [5],
      }),
    ),
    $canEdit: Type.Optional(
      Type.Boolean({
        description: 'Whether an end user can change the classification.',
        examples: [true],
      }),
    ),
  },
  {
    ref: 'Classification',
    description:
      'An instance of the classification metadata template, containing\nthe classification applied to the file or folder.\n\nTo get more details about the classification applied to an item,\nrequest the classification metadata template.',
  },
)

export type Classification = Static<typeof ClassificationSchema>

export const ClassificationTemplateSchema = Type.Object(
  {
    id: Type.String({
      description: 'The ID of the classification template.',
      examples: ['58063d82-4128-7b43-bba9-92f706befcdf'],
    }),
    type: Type.Literal('metadata_template', {
      description: 'The value will always be `metadata_template`.',
      examples: ['metadata_template'],
    }),
    scope: Type.String({
      description:
        'The scope of the classification template. This is in the format\n`enterprise_{id}` where the `id` is the enterprise ID.',
      examples: ['enterprise_123456'],
    }),
    templateKey: Type.Literal('securityClassification-6VMVochwUWo', {
      description: 'The value will always be `securityClassification-6VMVochwUWo`.',
      examples: ['securityClassification-6VMVochwUWo'],
    }),
    displayName: Type.Literal('Classification', {
      description: 'The name of this template as shown in web and mobile interfaces.',
      examples: ['Classification'],
    }),
    hidden: Type.Optional(
      Type.Boolean({
        description:
          'Determines if the\ntemplate is always available in web and mobile interfaces.',
        examples: [false],
      }),
    ),
    copyInstanceOnItemCopy: Type.Optional(
      Type.Boolean({
        description:
          'Determines if \nclassifications are\ncopied along when the file or folder is\ncopied.',
        examples: [true],
      }),
    ),
    fields: Type.Array(
      Type.Object(
        {
          id: Type.String({
            description: 'The unique ID of the field.',
            examples: ['822227e0-47a5-921b-88a8-494760b2e6d2'],
          }),
          type: Type.Literal('enum', { description: 'The array item type.', examples: ['enum'] }),
          key: Type.Literal('Box__Security__Classification__Key', {
            description: 'Defines classifications \navailable in the enterprise.',
            examples: ['Box__Security__Classification__Key'],
          }),
          displayName: Type.Literal('Classification', {
            description: 'The value will always be `Classification`.',
            examples: ['Classification'],
          }),
          hidden: Type.Optional(
            Type.Boolean({
              description: 'Classifications are always visible to web and mobile users.',
              examples: [false],
            }),
          ),
          options: Type.Array(
            Type.Object(
              {
                id: Type.String({
                  description: 'The unique ID of this classification.',
                  examples: ['46aea176-3483-4431-856c-6b5b13d1cc50'],
                }),
                key: Type.String({
                  description: 'The display name and key for this classification.',
                  examples: ['Sensitive'],
                }),
                staticConfig: Type.Optional(
                  Type.Object(
                    {
                      classification: Type.Optional(
                        Type.Object(
                          {
                            classificationDefinition: Type.Optional(
                              Type.String({
                                description: 'A longer description of the classification.',
                                examples: ['Sensitive information'],
                              }),
                            ),
                            colorID: Type.Optional(
                              Type.Integer({
                                description:
                                  'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow.\n* `1`: Orange.\n* `2`: Watermelon red.\n* `3`: Purple rain.\n* `4`: Light blue.\n* `5`: Dark blue.\n* `6`: Light green.\n* `7`: Gray.',
                                examples: [4],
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
    ref: 'ClassificationTemplate',
    description:
      'A metadata template that holds the security classifications\ndefined by an enterprise.',
  },
)

export type ClassificationTemplate = Static<typeof ClassificationTemplateSchema>

export const ClientErrorSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('error', {
        description: 'The value will always be `error`.',
        examples: ['error'],
      }),
    ),
    status: Type.Optional(
      Type.Integer({ description: 'The HTTP status of the response.', examples: [400] }),
    ),
    code: Type.Optional(
      Type.Union(
        [
          Type.Literal('created'),
          Type.Literal('accepted'),
          Type.Literal('no_content'),
          Type.Literal('redirect'),
          Type.Literal('not_modified'),
          Type.Literal('bad_request'),
          Type.Literal('unauthorized'),
          Type.Literal('forbidden'),
          Type.Literal('not_found'),
          Type.Literal('method_not_allowed'),
          Type.Literal('conflict'),
          Type.Literal('precondition_failed'),
          Type.Literal('unprocessable_entity'),
          Type.Literal('too_many_requests'),
          Type.Literal('internal_server_error'),
          Type.Literal('unavailable'),
          Type.Literal('item_name_invalid'),
          Type.Literal('insufficient_scope'),
        ],
        { description: 'A Box-specific error code.', examples: ['item_name_invalid'] },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A short message describing the error.',
        examples: ['Method Not Allowed'],
      }),
    ),
    context_info: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Any(), {
          description:
            'A free-form object that contains additional context\nabout the error. The possible fields are defined on\na per-endpoint basis. `message` is only one example.',
          examples: [{ message: 'Something went wrong' }],
        }),
        Type.Null(),
      ]),
    ),
    help_url: Type.Optional(
      Type.String({
        description: 'A URL that links to more information about why this error occurred.',
        examples: [
          'https://developer.box.com/guides/api-calls/permissions-and-errors/common-errors/',
        ],
      }),
    ),
    request_id: Type.Optional(
      Type.String({
        description:
          'A unique identifier for this response, which can be used\nwhen contacting Box support.',
        examples: ['abcdef123456'],
      }),
    ),
  },
  { ref: 'ClientError', description: 'A generic error.' },
)

export type ClientError = Static<typeof ClientErrorSchema>

export const WebLinkMiniSchema = Type.Intersect(
  [
    WebLinkBaseSchema,
    Type.Object({
      url: Type.Optional(
        Type.String({
          description: 'The URL this web link points to.',
          examples: ['https://www.example.com/example/1234'],
        }),
      ),
      sequence_id: Type.Optional(
        Type.Intersect([
          Type.Union([
            Type.String({
              description:
                'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
              examples: ['3'],
            }),
            Type.Null(),
          ]),
          Type.Any(),
        ]),
      ),
      name: Type.Optional(
        Type.String({ description: 'The name of the web link.', examples: ['My Bookmark'] }),
      ),
    }),
  ],
  {
    ref: 'WebLink--Mini',
    description:
      'Web links are objects that point to URLs. These objects\nare also known as bookmarks within the Box web application.\n\nWeb link objects are treated similarly to file objects,\nthey will also support most actions that apply to regular files.',
  },
)

export type WebLinkMini = Static<typeof WebLinkMiniSchema>

export const CollaborationItemSchema = Type.Union(
  [FileMiniSchema, FolderMiniSchema, WebLinkMiniSchema],
  {
    ref: 'CollaborationItem',
    description:
      'A mini representation of the file, folder, or web link that a\ncollaboration is granted on.',
  },
)

export type CollaborationItem = Static<typeof CollaborationItemSchema>

export const UserCollaborationsSchema = Type.Intersect(
  [
    UserBaseSchema,
    Type.Object({
      name: Type.Optional(
        Type.String({
          maxLength: 50,
          description:
            'The display name of this user. If the collaboration status is `pending`, an empty string is returned.',
          examples: ['Aaron Levie'],
        }),
      ),
      login: Type.Optional(
        Type.String({
          format: 'email',
          description:
            'The primary email address of this user. If the collaboration status is `pending`, a login value is returned.',
          examples: ['ceo@example.com'],
        }),
      ),
      is_active: Type.Optional(
        Type.Boolean({
          description: 'If set to `false`, the user is either deactivated or deleted.',
          examples: [true],
        }),
      ),
    }),
  ],
  {
    ref: 'User--Collaborations',
    description:
      'A mini representation of a user, can be returned only when\nthe status is `pending`.',
  },
)

export type UserCollaborations = Static<typeof UserCollaborationsSchema>

export const CollaborationAccessGranteeSchema = Type.Union(
  [UserCollaborationsSchema, GroupMiniSchema],
  { ref: 'CollaborationAccessGrantee', description: 'The user or group that is granted access.' },
)

export type CollaborationAccessGrantee = Static<typeof CollaborationAccessGranteeSchema>

export const TermsOfServiceBaseSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for this terms of service.',
      examples: ['11446498'],
    }),
    type: Type.Literal('terms_of_service', {
      description: 'The value will always be `terms_of_service`.',
      examples: ['terms_of_service'],
    }),
  },
  {
    ref: 'TermsOfService--Base',
    description: 'The root-level record that is supposed to represent a\nsingle Terms of Service.',
  },
)

export type TermsOfServiceBase = Static<typeof TermsOfServiceBaseSchema>

export const CollaborationSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for this collaboration.',
      examples: ['12345678'],
    }),
    type: Type.Literal('collaboration', {
      description: 'The value will always be `collaboration`.',
      examples: ['collaboration'],
    }),
    item: Type.Optional(
      Type.Union([
        Type.Intersect([
          CollaborationItemSchema,
          Type.Any({
            description:
              'The file or folder to which access is granted. The field is\n`null` when the collaboration `status` is `pending` or the\ncollaboration is created on an app item (see `app_item` field).',
          }),
        ]),
        Type.Null(),
      ]),
    ),
    app_item: Type.Optional(
      Type.Union([
        Type.Intersect([
          AppItemSchema,
          Type.Any({
            description:
              'An `app_item` to which access is granted. The field is `null`\nwhen the collaboration is created on an item (see `item`\nfield), or the `app_item` is inaccessible. The role cascades\nto all items associated with the `app_item`.',
          }),
        ]),
        Type.Null(),
      ]),
    ),
    accessible_by: Type.Optional(CollaborationAccessGranteeSchema),
    invite_email: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The email address used to invite an unregistered collaborator, if\nthey are not a registered user.',
          examples: ['john@example.com'],
        }),
        Type.Null(),
      ]),
    ),
    role: Type.Optional(
      Type.Union(
        [
          Type.Literal('editor'),
          Type.Literal('viewer'),
          Type.Literal('previewer'),
          Type.Literal('uploader'),
          Type.Literal('previewer uploader'),
          Type.Literal('viewer uploader'),
          Type.Literal('co-owner'),
          Type.Literal('owner'),
        ],
        { description: 'The level of access granted.', examples: ['editor'] },
      ),
    ),
    expires_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'When the collaboration will expire, or `null` if no expiration\ndate is set.',
          examples: ['2012-12-26T10:53:43-08:00'],
        }),
        Type.Null(),
      ]),
    ),
    is_access_only: Type.Optional(
      Type.Boolean({
        description:
          "If set to `true`, collaborators have access to\nshared items, but such items won't be visible in the\nAll Files list. Additionally, collaborators won't\nsee the path to the root folder for the\nshared item.",
        examples: [true],
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('accepted'), Type.Literal('pending'), Type.Literal('rejected')], {
        description:
          'The status of the collaboration invitation. If the status\nis `pending`, `name` returns an empty string.',
        examples: ['accepted'],
      }),
    ),
    acknowledged_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the `status` of the collaboration object changed to\n`accepted` or `rejected`.',
        examples: ['2012-12-12T10:55:20-08:00'],
      }),
    ),
    created_by: Type.Optional(
      Type.Intersect([
        UserCollaborationsSchema,
        Type.Any({ description: 'The user who created the collaboration object.' }),
        Type.Any({
          examples: [
            [
              { id: 33224412 },
              { type: 'user' },
              { login: 'dylan@example.com' },
              { name: 'Dylan Smith' },
            ],
          ],
        }),
      ]),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the collaboration object was created.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    modified_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the collaboration object was last modified.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    acceptance_requirements_status: Type.Optional(
      Type.Object({
        terms_of_service_requirement: Type.Optional(
          Type.Object({
            is_accepted: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'Whether or not the terms of service have been accepted.  The\nfield is `null` when there is no terms of service required.',
                  examples: [true],
                }),
                Type.Null(),
              ]),
            ),
            terms_of_service: Type.Optional(
              Type.Intersect([
                TermsOfServiceBaseSchema,
                Type.Any({
                  description:
                    'The terms of service that must be accepted before the\ncollaboration can be accepted. The field is `null` when\nthere is no terms of service required.',
                }),
              ]),
            ),
          }),
        ),
        strong_password_requirement: Type.Optional(
          Type.Object({
            enterprise_has_strong_password_required_for_external_users: Type.Optional(
              Type.Boolean({
                description:
                  'Whether or not the enterprise that owns the content requires\na strong password to collaborate on the content, or enforces\nan exposed password detection for the external collaborators.',
                examples: [true],
              }),
            ),
            user_has_strong_password: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'Whether or not the user has a strong and not exposed password set\nfor their account. The field is `null` when a strong password is\nnot required.',
                  examples: [true],
                }),
                Type.Null(),
              ]),
            ),
          }),
        ),
        two_factor_authentication_requirement: Type.Optional(
          Type.Object({
            enterprise_has_two_factor_auth_enabled: Type.Optional(
              Type.Boolean({
                description:
                  'Whether or not the enterprise that owns the content requires\ntwo-factor authentication to be enabled in order to\ncollaborate on the content.',
                examples: [true],
              }),
            ),
            user_has_two_factor_authentication_enabled: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'Whether or not the user has two-factor authentication\nenabled. The field is `null` when two-factor\nauthentication is not required.',
                  examples: [true],
                }),
                Type.Null(),
              ]),
            ),
          }),
        ),
      }),
    ),
  },
  {
    ref: 'Collaboration',
    description:
      'Collaborations define access permissions for users and groups to files and\nfolders, similar to access control lists. A collaboration object grants a\nuser or group access to a file or folder with permissions defined by a\nspecific role.',
  },
)

export type Collaboration = Static<typeof CollaborationSchema>

export const CollaborationAllowlistEntrySchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'The unique identifier for this entry.', examples: ['11446498'] }),
    ),
    type: Type.Optional(
      Type.Literal('collaboration_whitelist_entry', {
        description: 'The value will always be `collaboration_whitelist_entry`.',
        examples: ['collaboration_whitelist_entry'],
      }),
    ),
    domain: Type.Optional(
      Type.String({ description: 'The whitelisted domain.', examples: ['example.com'] }),
    ),
    direction: Type.Optional(
      Type.Union([Type.Literal('inbound'), Type.Literal('outbound'), Type.Literal('both')], {
        description: 'The direction of the collaborations to allow.',
        examples: ['both'],
      }),
    ),
    enterprise: Type.Optional(
      Type.Intersect([
        Type.Object(
          {
            id: Type.Optional(
              Type.String({
                description: 'The unique identifier for this enterprise.',
                examples: ['11446498'],
              }),
            ),
            type: Type.Optional(
              Type.Literal('enterprise', {
                description: 'The value will always be `enterprise`.',
                examples: ['enterprise'],
              }),
            ),
            name: Type.Optional(
              Type.String({ description: 'The name of the enterprise.', examples: ['Acme Inc.'] }),
            ),
          },
          { description: 'A representation of a Box enterprise.' },
        ),
        Type.Any({ description: 'The enterprise this list is applied to.' }),
      ]),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time the entry was created at.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
  },
  {
    ref: 'CollaborationAllowlistEntry',
    description:
      'An entry that describes an approved domain for which users can collaborate\nwith files and folders in your enterprise or vice versa.',
  },
)

export type CollaborationAllowlistEntry = Static<typeof CollaborationAllowlistEntrySchema>

export const CollaborationAllowlistEntriesSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
            Type.Null(),
          ]),
        ),
        prev_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the previous page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    Type.Object({
      entries: Type.Optional(
        Type.Array(CollaborationAllowlistEntrySchema, {
          description: 'A list of allowed collaboration domains.',
        }),
      ),
    }),
  ],
  {
    ref: 'CollaborationAllowlistEntries',
    description: 'A list of allowed domains for collaboration.',
  },
)

export type CollaborationAllowlistEntries = Static<typeof CollaborationAllowlistEntriesSchema>

export const CollaborationAllowlistExemptTargetSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for this exemption.',
        examples: ['11446498'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('collaboration_whitelist_exempt_target', {
        description: 'The value will always be `collaboration_whitelist_exempt_target`.',
        examples: ['collaboration_whitelist_exempt_target'],
      }),
    ),
    enterprise: Type.Optional(
      Type.Intersect([
        Type.Object(
          {
            id: Type.Optional(
              Type.String({
                description: 'The unique identifier for this enterprise.',
                examples: ['11446498'],
              }),
            ),
            type: Type.Optional(
              Type.Literal('enterprise', {
                description: 'The value will always be `enterprise`.',
                examples: ['enterprise'],
              }),
            ),
            name: Type.Optional(
              Type.String({ description: 'The name of the enterprise.', examples: ['Acme Inc.'] }),
            ),
          },
          { description: 'A representation of a Box enterprise.' },
        ),
        Type.Any({ description: 'The enterprise this entry belongs to.' }),
      ]),
    ),
    user: Type.Optional(
      Type.Intersect([UserMiniSchema, Type.Any({ description: 'The user that has been exempt.' })]),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time the entry was created.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    modified_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time the entry was modified.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
  },
  {
    ref: 'CollaborationAllowlistExemptTarget',
    description:
      'The user that is exempt from any of the restrictions\nimposed by the list of allowed collaboration domains for this enterprise.',
  },
)

export type CollaborationAllowlistExemptTarget = Static<
  typeof CollaborationAllowlistExemptTargetSchema
>

export const CollaborationAllowlistExemptTargetsSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
            Type.Null(),
          ]),
        ),
        prev_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the previous page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    Type.Object({
      entries: Type.Optional(
        Type.Array(CollaborationAllowlistExemptTargetSchema, {
          description:
            'A list of users exempt from any of the restrictions\nimposed by the list of allowed collaboration domains\nfor this enterprise.',
        }),
      ),
    }),
  ],
  {
    ref: 'CollaborationAllowlistExemptTargets',
    description:
      'A list of users exempt from any of the restrictions\nimposed by the list of allowed collaboration domains for this enterprise.',
  },
)

export type CollaborationAllowlistExemptTargets = Static<
  typeof CollaborationAllowlistExemptTargetsSchema
>

export const CollaborationsSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
            Type.Null(),
          ]),
        ),
        prev_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the previous page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    Type.Object({
      entries: Type.Optional(
        Type.Array(CollaborationSchema, { description: 'A list of collaborations.' }),
      ),
    }),
  ],
  { ref: 'Collaborations', description: 'A list of collaborations.' },
)

export type Collaborations = Static<typeof CollaborationsSchema>

export const CollaborationsOffsetPaginatedSchema = Type.Intersect(
  [
    Type.Object(
      {
        total_count: Type.Optional(
          Type.Integer({
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [5000],
          }),
        ),
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        offset: Type.Optional(
          Type.Integer({
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [2000],
          }),
        ),
      },
      { description: 'The part of an API response that describes pagination.' },
    ),
    Type.Object({
      entries: Type.Optional(
        Type.Array(CollaborationSchema, { description: 'A list of collaborations.' }),
      ),
    }),
  ],
  { ref: 'CollaborationsOffsetPaginated', description: 'A list of collaborations.' },
)

export type CollaborationsOffsetPaginated = Static<typeof CollaborationsOffsetPaginatedSchema>

export const CollaboratorVariableSchema = Type.Object(
  {
    type: Type.Literal('variable', {
      description: 'Collaborator\nobject type.',
      examples: ['variable'],
    }),
    variable_type: Type.Literal('user_list', {
      description: 'Variable type \nfor the Collaborator\nobject.',
      examples: ['user_list'],
    }),
    variable_value: Type.Array(
      Type.Object(
        {
          type: Type.Literal('user', { description: 'The object type.', examples: ['user'] }),
          id: Type.String({ description: "User's ID.", examples: ['636281'] }),
        },
        { description: 'User variable used\nin workflow outcomes.' },
      ),
      { description: 'A list of user IDs.' },
    ),
  },
  {
    ref: 'CollaboratorVariable',
    description:
      "A collaborator\nobject. Allows to\nspecify a list of user\nID's that are affected\nby the workflow result.",
  },
)

export type CollaboratorVariable = Static<typeof CollaboratorVariableSchema>

export const CollectionSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for this collection.',
        examples: ['11446498'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('collection', {
        description: 'The value will always be `collection`.',
        examples: ['collection'],
      }),
    ),
    name: Type.Optional(
      Type.Literal('Favorites', {
        description: 'The name of the collection.',
        examples: ['Favorites'],
      }),
    ),
    collection_type: Type.Optional(
      Type.Literal('favorites', {
        description:
          'The type of the collection. This is used to\ndetermine the proper visual treatment for\ncollections.',
        examples: ['favorites'],
      }),
    ),
  },
  {
    ref: 'Collection',
    description:
      'A collection of items, including files and folders.\n\nCurrently, the only collection available\nis the `favorites` collection.\n\nThe contents of a collection can be explored in a\nsimilar way to which the contents of a folder is\nexplored.',
  },
)

export type Collection = Static<typeof CollectionSchema>

export const CollectionsSchema = Type.Intersect(
  [
    Type.Object(
      {
        total_count: Type.Optional(
          Type.Integer({
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [5000],
          }),
        ),
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        offset: Type.Optional(
          Type.Integer({
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [2000],
          }),
        ),
        order: Type.Optional(
          Type.Array(
            Type.Object(
              {
                by: Type.Optional(
                  Type.String({ description: 'The field to order by.', examples: ['type'] }),
                ),
                direction: Type.Optional(
                  Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
                    description: 'The direction to order by, either ascending or descending.',
                    examples: ['ASC'],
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
    Type.Object({
      entries: Type.Optional(
        Type.Array(CollectionSchema, { description: 'A list of collections.' }),
      ),
    }),
  ],
  { ref: 'Collections', description: 'A list of collections.' },
)

export type Collections = Static<typeof CollectionsSchema>

export const CommentBaseSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for this comment.',
        examples: ['11446498'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('comment', {
        description: 'The value will always be `comment`.',
        examples: ['comment'],
      }),
    ),
  },
  { ref: 'Comment--Base', description: 'Base representation of a comment.' },
)

export type CommentBase = Static<typeof CommentBaseSchema>

export const CommentSchema = Type.Intersect(
  [
    CommentBaseSchema,
    Type.Object({
      is_reply_comment: Type.Optional(
        Type.Boolean({
          description: 'Whether or not this comment is a reply to another\ncomment.',
          examples: [true],
        }),
      ),
      message: Type.Optional(
        Type.String({
          description: 'The text of the comment, as provided by the user.',
          examples: ['@Aaron Levie these tigers are cool!'],
        }),
      ),
      created_by: Type.Optional(
        Type.Intersect([
          UserMiniSchema,
          Type.Any({ description: 'A mini user object representing the author of the\ncomment.' }),
        ]),
      ),
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The time this comment was created.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      modified_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The time this comment was last modified.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      item: Type.Optional(
        Type.Intersect([
          Type.Object(
            {
              id: Type.Optional(
                Type.String({
                  description: 'The unique identifier for this object.',
                  examples: ['11446498'],
                }),
              ),
              type: Type.Optional(
                Type.String({ description: 'The type for this object.', examples: ['file'] }),
              ),
            },
            { description: 'The bare basic reference for an object.' },
          ),
          Type.Any({ description: 'The file this comment was placed on.' }),
        ]),
      ),
    }),
  ],
  { ref: 'Comment', description: 'Standard representation of a comment.' },
)

export type Comment = Static<typeof CommentSchema>

export const CommentFullSchema = Type.Intersect(
  [
    CommentSchema,
    Type.Object({
      tagged_message: Type.Optional(
        Type.String({
          description:
            "The string representing the comment text with\n@mentions included. @mention format is @[id:username]\nwhere `id` is user's Box ID and `username` is\ntheir display name.",
          examples: ['@[1234567:Aaron Levie] these tigers are cool!'],
        }),
      ),
    }),
  ],
  {
    ref: 'Comment--Full',
    description:
      'Comments are messages created on files. Comments\ncan be made independently or created as responses to other\ncomments.',
  },
)

export type CommentFull = Static<typeof CommentFullSchema>

export const CommentsSchema = Type.Intersect(
  [
    Type.Object(
      {
        total_count: Type.Optional(
          Type.Integer({
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [5000],
          }),
        ),
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        offset: Type.Optional(
          Type.Integer({
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [2000],
          }),
        ),
        order: Type.Optional(
          Type.Array(
            Type.Object(
              {
                by: Type.Optional(
                  Type.String({ description: 'The field to order by.', examples: ['type'] }),
                ),
                direction: Type.Optional(
                  Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
                    description: 'The direction to order by, either ascending or descending.',
                    examples: ['ASC'],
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
    Type.Object({
      entries: Type.Optional(Type.Array(CommentFullSchema, { description: 'A list of comments.' })),
    }),
  ],
  { ref: 'Comments', description: 'A list of comments.' },
)

export type Comments = Static<typeof CommentsSchema>

export const CompletionRuleVariableSchema = Type.Object(
  {
    type: Type.Literal('variable', {
      description: 'Completion\nRule object type.',
      examples: ['variable'],
    }),
    variable_type: Type.Literal('task_completion_rule', {
      description: 'Variable type\nfor the Completion\nRule object.',
      examples: ['task_completion_rule'],
    }),
    variable_value: Type.Union([Type.Literal('all_assignees'), Type.Literal('any_assignees')], {
      description: 'Variable\nvalues for a completion\nrule.',
      examples: ['all_assignees'],
    }),
  },
  {
    ref: 'CompletionRuleVariable',
    description:
      'A completion\nrule object. Determines\nif an action should be completed\nby all or any assignees.',
  },
)

export type CompletionRuleVariable = Static<typeof CompletionRuleVariableSchema>

export const FileConflictSchema = Type.Intersect(
  [
    FileMiniSchema,
    Type.Object({
      sha1: Type.Optional(
        Type.String({
          description: 'The SHA1 hash of the file.',
          examples: ['85136C79CBF9FE36BB9D05D0639C70C265C18D37'],
        }),
      ),
      file_version: Type.Optional(FileVersionMiniSchema),
    }),
  ],
  { ref: 'FileConflict', description: 'A representation of a file that is used to show.' },
)

export type FileConflict = Static<typeof FileConflictSchema>

export const ConflictErrorSchema = Type.Intersect(
  [
    ClientErrorSchema,
    Type.Object({
      context_info: Type.Optional(
        Type.Object({
          conflicts: Type.Optional(
            Type.Array(FileConflictSchema, {
              description: 'A list of the file conflicts that caused this error.',
            }),
          ),
        }),
      ),
    }),
  ],
  {
    ref: 'ConflictError',
    description: 'The error that occurs when a file can not be created due\nto a conflict.',
  },
)

export type ConflictError = Static<typeof ConflictErrorSchema>

export const CreateAiAgentSchema = Type.Object(
  {
    type: Type.Literal('ai_agent', {
      description: 'The type of agent used to handle queries.',
      examples: ['ai_agent'],
    }),
    name: Type.String({ description: 'The name of the AI Agent.', examples: ['My AI Agent'] }),
    access_state: Type.String({
      description:
        'The state of the AI Agent. Possible values are: `enabled`, `disabled`, and `enabled_for_selected_users`.',
      examples: ['enabled'],
    }),
    icon_reference: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'The icon reference of the AI Agent. It should have format of the URL `https://cdn01.boxcdn.net/app-assets/aistudio/avatars/<file_name>`\nwhere possible values of `file_name` are: `logo_boxAi.png`,`logo_stamp.png`,`logo_legal.png`,`logo_finance.png`,`logo_config.png`,`logo_handshake.png`,`logo_analytics.png`,`logo_classification.png`.',
        examples: ['https://cdn01.boxcdn.net/app-assets/aistudio/avatars/logo_analytics.svg'],
      }),
    ),
    allowed_entities: Type.Optional(
      Type.Array(AiAgentAllowedEntitySchema, { description: 'List of allowed users or groups.' }),
    ),
    ask: Type.Optional(AiStudioAgentAskSchema),
    text_gen: Type.Optional(AiStudioAgentTextGenSchema),
    extract: Type.Optional(AiStudioAgentExtractSchema),
  },
  { ref: 'CreateAiAgent', description: 'The schema for AI agent create request.' },
)

export type CreateAiAgent = Static<typeof CreateAiAgentSchema>

export const DevicePinnerSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for this device pin.',
        examples: ['11446498'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('device_pinner', {
        description: 'The value will always be `device_pinner`.',
        examples: ['device_pinner'],
      }),
    ),
    owned_by: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({ description: 'The user that the device pin belongs to.' }),
      ]),
    ),
    product_name: Type.Optional(
      Type.String({ description: 'The type of device being pinned.', examples: ['iPad'] }),
    ),
  },
  {
    ref: 'DevicePinner',
    description:
      'Device pins allow enterprises to control what devices can\nuse native Box applications.',
  },
)

export type DevicePinner = Static<typeof DevicePinnerSchema>

export const DevicePinnersSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(DevicePinnerSchema, { description: 'A list of device pins.' }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
        examples: [200],
        default: 100,
      }),
    ),
    next_marker: Type.Optional(
      Type.Integer({
        description: 'The marker for the start of the next page of results.',
        examples: [3000],
      }),
    ),
    order: Type.Optional(
      Type.Array(
        Type.Object(
          {
            by: Type.Optional(
              Type.Literal('id', {
                description: 'The field that is ordered by.',
                examples: ['id'],
              }),
            ),
            direction: Type.Optional(
              Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
                description: 'The direction to order by, either ascending or descending.',
                examples: ['asc'],
              }),
            ),
          },
          { description: 'The order in which a pagination is ordered.' },
        ),
        { description: 'The order by which items are returned.' },
      ),
    ),
  },
  { ref: 'DevicePinners', description: 'A list of device pins.' },
)

export type DevicePinners = Static<typeof DevicePinnersSchema>

export const EmailAliasSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for this object.',
        examples: ['11446498'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('email_alias', {
        description: 'The value will always be `email_alias`.',
        examples: ['email_alias'],
      }),
    ),
    email: Type.Optional(
      Type.String({ description: 'The email address.', examples: ['alias@example.com'] }),
    ),
    is_confirmed: Type.Optional(
      Type.Boolean({
        description: 'Whether the email address has been confirmed.',
        examples: [true],
      }),
    ),
  },
  { ref: 'EmailAlias', description: 'An email alias for a user.' },
)

export type EmailAlias = Static<typeof EmailAliasSchema>

export const EmailAliasesSchema = Type.Object(
  {
    total_count: Type.Optional(
      Type.Integer({ description: 'The number of email aliases.', examples: [5000] }),
    ),
    entries: Type.Optional(
      Type.Array(EmailAliasSchema, { description: 'A list of email aliases.' }),
    ),
  },
  { ref: 'EmailAliases', description: 'A list of email aliases.' },
)

export type EmailAliases = Static<typeof EmailAliasesSchema>

export const EnterpriseBaseSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for this enterprise.',
        examples: ['1910967'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('enterprise', {
        description: 'The value will always be `enterprise`.',
        examples: ['enterprise'],
      }),
    ),
  },
  {
    ref: 'Enterprise--Base',
    description: 'A representation of a enterprise, used when\nnested within another resource.',
  },
)

export type EnterpriseBase = Static<typeof EnterpriseBaseSchema>

export const UserSchema = Type.Intersect(
  [
    UserMiniSchema,
    Type.Object({
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'When the user object was created.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      modified_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'When the user object was last modified.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      language: Type.Optional(
        Type.String({
          description:
            'The language of the user, formatted in modified version of the\n[ISO 639-1](https://developer.box.com/guides/api-calls/language-codes) format.',
          examples: ['en'],
        }),
      ),
      timezone: Type.Optional(
        Type.String({ description: "The user's timezone.", examples: ['Africa/Bujumbura'] }),
      ),
      space_amount: Type.Optional(
        Type.Integer({
          description: 'The user’s total available space amount in bytes.',
          examples: [11345156112],
        }),
      ),
      space_used: Type.Optional(
        Type.Integer({
          description: 'The amount of space in use by the user.',
          examples: [1237009912],
        }),
      ),
      max_upload_size: Type.Optional(
        Type.Integer({
          description: 'The maximum individual file size in bytes the user can have.',
          examples: [2147483648],
        }),
      ),
      status: Type.Optional(
        Type.Union(
          [
            Type.Literal('active'),
            Type.Literal('inactive'),
            Type.Literal('cannot_delete_edit'),
            Type.Literal('cannot_delete_edit_upload'),
          ],
          { description: "The user's account status.", examples: ['active'] },
        ),
      ),
      job_title: Type.Optional(
        Type.String({ maxLength: 100, description: 'The user’s job title.', examples: ['CEO'] }),
      ),
      phone: Type.Optional(
        Type.String({
          maxLength: 100,
          description: 'The user’s phone number.',
          examples: ['6509241374'],
        }),
      ),
      address: Type.Optional(
        Type.String({
          maxLength: 255,
          description: 'The user’s address.',
          examples: ['900 Jefferson Ave, Redwood City, CA 94063'],
        }),
      ),
      avatar_url: Type.Optional(
        Type.String({
          description: 'URL of the user’s avatar image.',
          examples: ['https://www.box.com/api/avatar/large/181216415'],
        }),
      ),
      notification_email: Type.Optional(
        Type.Union([
          Type.Object(
            {
              email: Type.Optional(
                Type.String({
                  description: 'The email address to send the notifications to.',
                  examples: ['notifications@example.com'],
                }),
              ),
              is_confirmed: Type.Optional(
                Type.Boolean({
                  description: 'Specifies if this email address has been confirmed.',
                  examples: [true],
                }),
              ),
            },
            {
              description:
                "An alternate notification email address to which email\nnotifications are sent. When it's confirmed, this will be\nthe email address to which notifications are sent instead of\nto the primary email address.",
            },
          ),
          Type.Null(),
        ]),
      ),
    }),
  ],
  {
    ref: 'User',
    description:
      'A standard representation of a user, as returned from any\nuser API endpoints by default.',
  },
)

export type User = Static<typeof UserSchema>

export const EventSourceSchema = Type.Object(
  {
    item_type: Type.Union([Type.Literal('file'), Type.Literal('folder')], {
      description: 'The type of the item that the event\nrepresents. Can be `file` or `folder`.',
      examples: ['file'],
    }),
    item_id: Type.String({
      description: 'The unique identifier that represents the\nitem.',
      examples: ['560284318361'],
    }),
    item_name: Type.String({ description: 'The name of the item.', examples: ['report.pdf'] }),
    classification: Type.Optional(
      Type.Object(
        {
          name: Type.Optional(
            Type.String({ description: "The classification's name.", examples: ['Top Secret'] }),
          ),
        },
        {
          description:
            'The object containing classification information for the item that\ntriggered the event. This field will not appear if the item does not\nhave a classification set.',
        },
      ),
    ),
    parent: Type.Optional(
      Type.Union([
        Type.Intersect([
          FolderMiniSchema,
          Type.Any({
            description:
              'The optional folder that this folder is located within.\n\nThis value may be `null` for some folders such as the\nroot folder or the trash folder.',
          }),
        ]),
        Type.Null(),
      ]),
    ),
    owned_by: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({ description: 'The user who owns this item.' }),
        Type.Any(),
      ]),
    ),
  },
  {
    ref: 'EventSource',
    description: 'The source file or folder that triggered an event in\nthe event stream.',
  },
)

export type EventSource = Static<typeof EventSourceSchema>

export const SharedLinkOtpAllowlistEntrySchema = Type.Object(
  {
    type: Type.Union([Type.Literal('email'), Type.Literal('domain')], {
      description:
        'The kind of allowlist entry.\n\n* `email` - The entry matches a single email address.\n* `domain` - The entry matches every email address under the\n  given domain.',
      examples: ['email'],
    }),
    value: Type.String({
      description:
        'The value of the allowlist entry.\n\n* For `email` entries, the full email address (must contain `@`).\n* For `domain` entries, the bare domain (e.g. `example.com`).',
      examples: ['alice@example.com'],
    }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date and time when the allowlist entry was added.',
      examples: ['2026-05-19T12:00:00Z'],
    }),
    created_by: Type.Intersect([
      UserBaseSchema,
      Type.Any({ description: 'User who added this entry.' }),
    ]),
  },
  {
    ref: 'SharedLinkOtpAllowlistEntry',
    description:
      'An entry on the OTP allowlist for a shared link. The entry can match\neither a specific email address or every email address that belongs to\na domain.',
  },
)

export type SharedLinkOtpAllowlistEntry = Static<typeof SharedLinkOtpAllowlistEntrySchema>

export const FileSchema = Type.Intersect(
  [
    FileMiniSchema,
    Type.Object({
      description: Type.Optional(
        Type.String({
          maxLength: 255,
          description:
            'The optional description of this file.\nIf the description exceeds 255 characters, the first 255 characters\nare set as a file description and the rest of it is ignored.',
          examples: ['Contract for Q1 renewal'],
        }),
      ),
      size: Type.Optional(
        Type.Integer({
          description:
            'The file size in bytes. Be careful parsing this integer as it can\nget very large and cause an integer overflow.',
          examples: [629644],
        }),
      ),
      path_collection: Type.Optional(
        Type.Intersect([
          Type.Object(
            {
              total_count: Type.Integer({
                description: 'The number of folders in this list.',
                examples: [1],
              }),
              entries: Type.Array(FolderMiniSchema, {
                description: 'The parent folders for this item.',
              }),
            },
            { description: 'A list of parent folders for an item.' },
          ),
          Type.Any({
            description:
              'The tree of folders that this file is contained in,\nstarting at the root.',
          }),
          Type.Any(),
        ]),
      ),
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The date and time when the file was created on Box.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      modified_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The date and time when the file was last updated on Box.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      trashed_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description: 'The time at which this file was put in the trash.',
            examples: ['2012-12-12T10:53:43-08:00'],
          }),
          Type.Null(),
        ]),
      ),
      purged_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description: 'The time at which this file is expected to be purged\nfrom the trash.',
            examples: ['2012-12-12T10:53:43-08:00'],
          }),
          Type.Null(),
        ]),
      ),
      content_created_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description:
              'The date and time at which this file was originally\ncreated, which might be before it was uploaded to Box.',
            examples: ['2012-12-12T10:53:43-08:00'],
          }),
          Type.Null(),
        ]),
      ),
      content_modified_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description:
              'The date and time at which this file was last updated,\nwhich might be before it was uploaded to Box.',
            examples: ['2012-12-12T10:53:43-08:00'],
          }),
          Type.Null(),
        ]),
      ),
      created_by: Type.Optional(
        Type.Intersect([
          UserMiniSchema,
          Type.Any({ description: 'The user who created this file.' }),
        ]),
      ),
      modified_by: Type.Optional(
        Type.Intersect([
          UserMiniSchema,
          Type.Any({ description: 'The user who last modified this file.' }),
          Type.Any(),
        ]),
      ),
      owned_by: Type.Optional(
        Type.Intersect([
          UserMiniSchema,
          Type.Any({ description: 'The user who owns this file.' }),
          Type.Any(),
        ]),
      ),
      shared_link: Type.Optional(
        Type.Union([
          Type.Intersect([
            Type.Object(
              {
                url: Type.String({
                  description:
                    "The URL that can be used to access the item on Box.\n\nThis URL will display the item in Box's preview UI where the file\ncan be downloaded if allowed.\n\nThis URL will continue to work even when a custom `vanity_url`\nhas been set for this shared link.",
                  examples: ['https://www.box.com/s/vspke7y05sb214wjokpk'],
                }),
                download_url: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'A URL that can be used to download the file. This URL can be used in\na browser to download the file. This URL includes the file\nextension so that the file will be saved with the right file type.\n\nThis property will be `null` for folders.',
                      examples: ['https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg'],
                    }),
                    Type.Null(),
                  ]),
                ),
                vanity_url: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'The "Custom URL" that can also be used to preview the item on Box.  Custom\nURLs can only be created or modified in the Box Web application.',
                      examples: ['https://acme.app.box.com/v/my_url/'],
                    }),
                    Type.Null(),
                  ]),
                ),
                vanity_name: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'The custom name of a shared link, as used in the `vanity_url` field.',
                      examples: ['my_url'],
                    }),
                    Type.Null(),
                  ]),
                ),
                access: Type.Optional(
                  Type.Union(
                    [Type.Literal('open'), Type.Literal('company'), Type.Literal('collaborators')],
                    {
                      description:
                        'The access level for this shared link.\n\n* `open` - provides access to this item to anyone with this link\n* `company` - only provides access to this item to people the same company\n* `collaborators` - only provides access to this item to people who are\n   collaborators on this item\n\nIf this field is omitted when creating the shared link, the access level\nwill be set to the default access level specified by the enterprise admin.',
                      examples: ['open'],
                    },
                  ),
                ),
                effective_access: Type.Union(
                  [Type.Literal('open'), Type.Literal('company'), Type.Literal('collaborators')],
                  {
                    description:
                      'The effective access level for the shared link. This can be a more\nrestrictive access level than the value in the `access` field when the\nenterprise settings restrict the allowed access levels.',
                    examples: ['company'],
                  },
                ),
                effective_permission: Type.Union(
                  [
                    Type.Literal('can_edit'),
                    Type.Literal('can_download'),
                    Type.Literal('can_preview'),
                    Type.Literal('no_access'),
                  ],
                  {
                    description:
                      'The effective permissions for this shared link.\nThese result in the more restrictive combination of\nthe share link permissions and the item permissions set\nby the administrator, the owner, and any ancestor item\nsuch as a folder.',
                    examples: ['can_download'],
                  },
                ),
                unshared_at: Type.Optional(
                  Type.Union([
                    Type.String({
                      format: 'date-time',
                      description:
                        'The date and time when this link will be unshared. This field can only be\nset by users with paid accounts.',
                      examples: ['2018-04-13T13:53:23-07:00'],
                    }),
                    Type.Null(),
                  ]),
                ),
                is_password_enabled: Type.Boolean({
                  description: 'Defines if the shared link requires a password to access the item.',
                  examples: [true],
                }),
                permissions: Type.Optional(
                  Type.Object(
                    {
                      can_download: Type.Boolean({
                        description:
                          'Defines if the shared link allows for the item to be downloaded. For\nshared links on folders, this also applies to any items in the folder.\n\nThis value can be set to `true` when the effective access level is\nset to `open` or `company`, not `collaborators`.',
                        examples: [true],
                      }),
                      can_preview: Type.Boolean({
                        description:
                          'Defines if the shared link allows for the item to be previewed.\n\nThis value is always `true`. For shared links on folders this also\napplies to any items in the folder.',
                        examples: [true],
                      }),
                      can_edit: Type.Boolean({
                        description:
                          'Defines if the shared link allows for the item to be edited.\n\nThis value can only be `true` if `can_download` is also `true` and if\nthe item has a type of `file`.',
                        examples: [false],
                      }),
                    },
                    {
                      description:
                        'Defines if this link allows a user to preview, edit, and download an item.\nThese permissions refer to the shared link only and\ndo not supersede permissions applied to the item itself.',
                    },
                  ),
                ),
                download_count: Type.Integer({
                  description: 'The number of times this item has been downloaded.',
                  examples: [3],
                }),
                preview_count: Type.Integer({
                  description: 'The number of times this item has been previewed.',
                  examples: [3],
                }),
                one_time_passcode: Type.Intersect([
                  Type.Object(
                    {
                      mode: Type.String({
                        description:
                          'The current OTP enforcement mode for the shared link.\n\n* `none` - OTP enforcement is turned off. The shared link is accessible\n  without any one-time-passcode verification.\n* `open` - Any anonymous recipient can request a one-time-passcode to\n  any email address and access the shared link after verifying it.\n  Collaborators and registered Box users access the link without\n  being prompted.\n* `allowlist` - Anonymous recipients can request a one-time-passcode\n  only when they enter an email that matches an entry on the\n  `allowlist`.',
                        examples: ['allowlist'],
                      }),
                      allowlist: Type.Optional(
                        Type.Array(SharedLinkOtpAllowlistEntrySchema, {
                          maxItems: 1000,
                          description:
                            'The list of email and domain entries that are permitted to access the\nshared link when `mode` is `allowlist`. Anonymous users whose\nemail matches an entry can request and verify a one-time-passcode.\n\nBecause the entries carry recipient email addresses and the identity\nof the user who added them, this field is only returned to users\nwith owner, co-owner, or editor access on the item. For viewer\ncollaborators and below the field is omitted.\n\nAn allowlist contains at most 1000 entries, matching the limit\nenforced when setting the allowlist on a shared link.',
                          examples: [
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
                    },
                    {
                      description:
                        'One-time-passcode (OTP) settings for a shared link. When OTP enforcement\nis enabled, anonymous users must verify their identity via a\none-time-passcode emailed to them before the shared link will grant\naccess.\n\nOTP can only be used with shared links that have an `access` level of\n`open`. Password protection and OTP cannot be enabled at the same time.',
                    },
                  ),
                  Type.Any({
                    description:
                      'The one-time-passcode (OTP) settings for this shared link.\n\nThis field is always present. For links where OTP does not\napply (for example, shared links whose `access` is not `open`),\nthe object is returned with `mode` set to `none`.',
                  }),
                ]),
                accessed: Type.Unknown(),
              },
              {
                description:
                  'Shared links provide direct, read-only access to files or folder on Box.\n\nShared links with open access level allow anyone with the URL\nto access the item, while shared links with company or collaborators access\nlevels can only be accessed by appropriately authenticated Box users.',
              },
            ),
            Type.Any({
              description:
                'The shared link for this file. This value will be\n`null` if no shared link has been created for this\nfile.',
            }),
          ]),
          Type.Null(),
        ]),
      ),
      parent: Type.Optional(
        Type.Union([
          Type.Intersect([
            FolderMiniSchema,
            Type.Any({
              description:
                'The folder that this file is located within.\nThis value may be `null` for some folders such as\nthe root folder or the trash folder.',
            }),
          ]),
          Type.Null(),
        ]),
      ),
      item_status: Type.Optional(
        Type.Union([Type.Literal('active'), Type.Literal('trashed'), Type.Literal('deleted')], {
          description:
            'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
          examples: ['active'],
        }),
      ),
    }),
  ],
  {
    ref: 'File',
    description:
      'A standard representation of a file, as returned from any\nfile API endpoints by default.',
  },
)

export type File = Static<typeof FileSchema>

export const MetadataBaseSchema = Type.Object(
  {
    $parent: Type.Optional(
      Type.String({
        description:
          'The identifier of the item that this metadata instance\nhas been attached to. This combines the `type` and the `id`\nof the parent in the form `{type}_{id}`.',
        examples: ['folder_59449484661,'],
      }),
    ),
    $template: Type.Optional(
      Type.String({ description: 'The name of the template.', examples: ['marketingCollateral'] }),
    ),
    $scope: Type.Optional(
      Type.String({
        description:
          'An ID for the scope in which this template\nhas been applied. This will be `enterprise_{enterprise_id}` for templates\ndefined for use in this enterprise, and `global` for general templates\nthat are available to all enterprises using Box.',
        examples: ['enterprise_27335'],
      }),
    ),
    $version: Type.Optional(
      Type.Integer({
        description:
          'The version of the metadata instance. This version starts at 0 and\nincreases every time a user-defined property is modified.',
        examples: [1],
      }),
    ),
  },
  { ref: 'Metadata--Base', description: 'The base representation of a metadata instance.' },
)

export type MetadataBase = Static<typeof MetadataBaseSchema>

export const MetadataSchema = MetadataBaseSchema

export type Metadata = Static<typeof MetadataSchema>

export const MetadataFullSchema = Type.Intersect(
  [
    MetadataSchema,
    Type.Object({
      $canEdit: Type.Optional(
        Type.Boolean({
          description: 'Whether the user can edit this metadata instance.',
          examples: [true],
        }),
      ),
      $id: Type.Optional(
        Type.String({
          format: 'uuid',
          maxLength: 36,
          description: 'A UUID to identify the metadata instance.',
          examples: ['01234500-12f1-1234-aa12-b1d234cb567e'],
        }),
      ),
      $type: Type.Optional(
        Type.String({
          description:
            'A unique identifier for the "type" of this instance. This is an\ninternal system property and should not be used by a client\napplication.',
          examples: ['properties-6bcba49f-ca6d-4d2a-a758-57fe6edf44d0'],
        }),
      ),
      $typeVersion: Type.Optional(
        Type.Integer({
          description:
            'The last-known version of the template of the object. This is an\ninternal system property and should not be used by a client\napplication.',
          examples: [2],
        }),
      ),
    }),
    Type.Record(
      Type.String(),
      Type.Intersect([
        Type.Any(),
        Type.Any({ examples: ['Aaron Levie'] }),
        Type.Any({
          description:
            'A value for each of the fields that are present\non the metadata template.\nFor the `global.properties` template this can be\na list of zero or more fields,\nas this template allows for any generic key-value pairs\nto be stored stored in the template.',
        }),
      ]),
    ),
  ],
  {
    ref: 'Metadata--Full',
    description: 'An instance of a metadata template, which has been applied to a file or\nfolder.',
  },
)

export type MetadataFull = Static<typeof MetadataFullSchema>

export const FileFullSchema = Type.Intersect(
  [
    FileSchema,
    Type.Object({
      version_number: Type.Optional(
        Type.String({ description: 'The version number of this file.', examples: ['1'] }),
      ),
      comment_count: Type.Optional(
        Type.Integer({ description: 'The number of comments on this file.', examples: [10] }),
      ),
      permissions: Type.Optional(
        Type.Intersect([
          Type.Intersect(
            [
              Type.Object(
                {
                  can_delete: Type.Boolean({
                    description: 'Specifies if the current user can delete this item.',
                    examples: [true],
                  }),
                  can_download: Type.Boolean({
                    description: 'Specifies if the current user can download this item.',
                    examples: [true],
                  }),
                  can_invite_collaborator: Type.Boolean({
                    description:
                      'Specifies if the current user can invite new\nusers to collaborate on this item, and if the user can\nupdate the role of a user already collaborated on this\nitem.',
                    examples: [true],
                  }),
                  can_rename: Type.Boolean({
                    description: 'Specifies if the user can rename this item.',
                    examples: [true],
                  }),
                  can_set_share_access: Type.Boolean({
                    description:
                      'Specifies if the user can change the access level of an\nexisting shared link on this item.',
                    examples: [true],
                  }),
                  can_share: Type.Boolean({
                    description: 'Specifies if the user can create a shared link for this item.',
                    examples: [true],
                  }),
                },
                { description: 'The permissions that the authenticated user has for an item.' },
              ),
              Type.Object({
                can_annotate: Type.Optional(
                  Type.Boolean({
                    description: 'Specifies if the user can place annotations on this file.',
                    examples: [true],
                  }),
                ),
                can_comment: Type.Optional(
                  Type.Boolean({
                    description: 'Specifies if the user can place comments on this file.',
                    examples: [true],
                  }),
                ),
                can_preview: Type.Optional(
                  Type.Boolean({
                    description: 'Specifies if the user can preview this file.',
                    examples: [true],
                  }),
                ),
                can_upload: Type.Optional(
                  Type.Boolean({
                    description: 'Specifies if the user can upload a new version of this file.',
                    examples: [true],
                  }),
                ),
                can_view_annotations_all: Type.Optional(
                  Type.Boolean({
                    description: 'Specifies if the user view all annotations placed on this file.',
                    examples: [true],
                  }),
                ),
                can_view_annotations_self: Type.Optional(
                  Type.Boolean({
                    description:
                      'Specifies if the user view annotations placed by themselves\non this file.',
                    examples: [true],
                  }),
                ),
                can_apply_watermark: Type.Optional(
                  Type.Boolean({
                    description: 'Specifies if the user can apply a watermark to this file.',
                    examples: [true],
                  }),
                ),
              }),
            ],
            { description: 'The permissions that the authenticated user has for a file.' },
          ),
          Type.Any({
            description: 'Describes the permissions that the current user has\nfor this file.',
          }),
          Type.Any(),
        ]),
      ),
      tags: Type.Optional(
        Type.Intersect([
          Type.Array(Type.String(), {
            minItems: 1,
            maxItems: 100,
            description:
              "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
            examples: [['approved']],
          }),
          Type.Any(),
        ]),
      ),
      lock: Type.Optional(
        Type.Union([
          Type.Intersect([
            Type.Object(
              {
                id: Type.Optional(
                  Type.String({
                    description: 'The unique identifier for this lock.',
                    examples: ['11446498'],
                  }),
                ),
                type: Type.Optional(
                  Type.Literal('lock', {
                    description: 'The value will always be `lock`.',
                    examples: ['lock'],
                  }),
                ),
                created_by: Type.Optional(
                  Type.Intersect([
                    UserMiniSchema,
                    Type.Any({ description: 'The user who created the lock.' }),
                  ]),
                ),
                created_at: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description: 'The time this lock was created at.',
                    examples: ['2012-12-12T10:53:43-08:00'],
                  }),
                ),
                expired_at: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description: 'The time this lock is to expire at, which might be in the past.',
                    examples: ['2012-12-12T10:53:43-08:00'],
                  }),
                ),
                is_download_prevented: Type.Optional(
                  Type.Boolean({
                    description: 'Whether or not the file can be downloaded while locked.',
                    examples: [true],
                  }),
                ),
                app_type: Type.Optional(
                  Type.Union([
                    Type.Union(
                      [
                        Type.Literal('gsuite'),
                        Type.Literal('office_wopi'),
                        Type.Literal('office_wopiplus'),
                        Type.Literal('other'),
                      ],
                      {
                        description:
                          'If the lock is managed by an application rather than a user, this\nfield identifies the type of the application that holds the lock.\nThis is an open enum and may be extended with additional values in\nthe future.',
                        examples: ['office_wopiplus'],
                      },
                    ),
                    Type.Null(),
                  ]),
                ),
              },
              {
                description:
                  'The lock held on a file. A lock prevents a file from being moved,\nrenamed, or otherwise changed by anyone else than the user who created the\nlock.',
              },
            ),
            Type.Any({
              description:
                'The lock held on this file. If there is no lock, this can either\nbe `null` or have a timestamp in the past.',
            }),
          ]),
          Type.Null(),
        ]),
      ),
      extension: Type.Optional(
        Type.String({
          description:
            'Indicates the (optional) file extension for this file. By default,\nthis is set to an empty string.',
          examples: ['pdf'],
        }),
      ),
      is_package: Type.Optional(
        Type.Boolean({
          description:
            'Indicates if the file is a package. Packages are commonly used\nby Mac Applications and can include iWork files.',
          examples: [true],
        }),
      ),
      expiring_embed_link: Type.Optional(
        Type.Intersect([
          Type.Intersect(
            [
              Type.Object(
                {
                  access_token: Type.Optional(
                    Type.String({
                      description: 'The requested access token.',
                      examples: [
                        'c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ',
                      ],
                    }),
                  ),
                  expires_in: Type.Optional(
                    Type.Integer({
                      description: 'The time in seconds by which this token will expire.',
                      examples: [3600],
                    }),
                  ),
                  token_type: Type.Optional(
                    Type.Literal('bearer', {
                      description: 'The type of access token returned.',
                      examples: ['bearer'],
                    }),
                  ),
                  restricted_to: Type.Optional(
                    Type.Array(ResourceScopeSchema, {
                      description:
                        'The permissions that this access token permits,\nproviding a list of resources (files, folders, etc)\nand the scopes permitted for each of those resources.',
                    }),
                  ),
                },
                { description: 'The basics of an access token.' },
              ),
              Type.Object({
                url: Type.Optional(
                  Type.String({
                    description:
                      'The actual expiring embed URL for this file, constructed\nfrom the file ID and access tokens specified in this object.',
                    examples: ['https://cloud.app.box.com/preview/expiring_embed/...'],
                  }),
                ),
              }),
            ],
            { description: 'An expiring Box Embed Link.' },
          ),
          Type.Any({
            description:
              'Requesting this field creates an expiring Box Embed URL for an\nembedded preview session in an `iframe`.\n\nThis URL will expire after 60 seconds and the session will\nexpire after 60 minutes.\n\nNot all file types are supported for these embed URLs. Box Embed\nis not optimized for mobile browsers and should not be used in web\nexperiences designed for mobile devices. Many UI elements, like\nthe **download** and **print** options might not show in mobile\nbrowsers.',
          }),
        ]),
      ),
      watermark_info: Type.Optional(
        Type.Intersect([
          Type.Object(
            {
              is_watermarked: Type.Optional(
                Type.Boolean({
                  description: 'Specifies if this item has a watermark applied.',
                  examples: [true],
                }),
              ),
              is_watermark_inherited: Type.Optional(
                Type.Boolean({
                  description:
                    'Specifies if the watermark is inherited from any parent folder in the hierarchy.',
                  examples: [false],
                }),
              ),
              is_watermarked_by_access_policy: Type.Optional(
                Type.Boolean({
                  description: 'Specifies if the watermark is enforced by an access policy.',
                  examples: [false],
                }),
              ),
            },
            { description: 'Details about the watermark applied to this item.' },
          ),
          Type.Any({ description: 'Details about the watermark applied to this file.' }),
        ]),
      ),
      is_accessible_via_shared_link: Type.Optional(
        Type.Boolean({
          description:
            'Specifies if the file can be accessed\nvia the direct shared link or a shared link\nto a parent folder.',
          examples: [true],
        }),
      ),
      allowed_invitee_roles: Type.Optional(
        Type.Array(
          Type.Union([
            Type.Literal('editor'),
            Type.Literal('viewer'),
            Type.Literal('previewer'),
            Type.Literal('uploader'),
            Type.Literal('previewer uploader'),
            Type.Literal('viewer uploader'),
            Type.Literal('co-owner'),
          ]),
          {
            description:
              'A list of the types of roles that user can be invited at\nwhen sharing this file.',
            examples: [['editor']],
          },
        ),
      ),
      is_externally_owned: Type.Optional(
        Type.Boolean({
          description:
            'Specifies if this file is owned by a user outside of the\nauthenticated enterprise.',
          examples: [true],
        }),
      ),
      has_collaborations: Type.Optional(
        Type.Boolean({
          description: 'Specifies if this file has any other collaborators.',
          examples: [true],
        }),
      ),
      metadata: Type.Optional(
        Type.Intersect([
          Type.Record(
            Type.String(),
            Type.Record(Type.String(), MetadataFullSchema, {
              description:
                'A list of metadata instances, nested within key-value pairs of their `scope`\nand `templateKey`.',
              examples: [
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
            {
              description:
                'A list of metadata instances, nested within key-value pairs of their `scope`\nand `templateKey`.\n\nTo access the metadata for a file or folder, first use the\nmetadata endpoints to determine the metadata templates available to your\nenterprise.\n\nThen use the `GET /files/:id` or `GET /folder/:id`\nendpoint with the `fields` query parameter to get\nthe metadata by ID.\n\nTo request a metadata instance for a particular `scope` and `templateKey`\nuse the following format for the `fields` parameter:\n`metadata.<scope>.<templateKey>`\n\nFor example, `?fields=metadata.enterprise_27335.marketingCollateral`.',
              examples: [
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
            },
          ),
          Type.Any({
            description:
              'An object containing the metadata instances that have been\nattached to this file.\n\nEach metadata instance is uniquely identified by its `scope` and\n`templateKey`. There can only be one instance of any metadata\ntemplate attached to each file. Each metadata instance is nested\nwithin an object with the `templateKey` as the key, which again\nitself is nested in an object with the `scope` as the key.',
          }),
        ]),
      ),
      expires_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description: 'When the file will automatically be deleted.',
            examples: ['2012-12-12T10:53:43-08:00'],
          }),
          Type.Null(),
        ]),
      ),
      representations: Type.Optional(
        Type.Intersect([
          Type.Object(
            {
              entries: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      content: Type.Optional(
                        Type.Object(
                          {
                            url_template: Type.Optional(
                              Type.String({
                                description:
                                  "The download URL that can be used to fetch the representation.\nMake sure to make an authenticated API call to this endpoint.\n\nThis URL is a template and will require the `{+asset_path}` to\nbe replaced by a path. In general, for unpaged representations\nit can be replaced by an empty string.\n\nFor paged representations, replace the `{+asset_path}` with the\npage to request plus the extension for the file, for example\n`1.pdf`.\n\nWhen requesting the download URL the following additional\nquery params can be passed along.\n\n* `set_content_disposition_type` - Sets the\n`Content-Disposition` header in the API response with the\nspecified disposition type of either `inline` or `attachment`.\nIf not supplied, the `Content-Disposition` header is not\nincluded in the response.\n\n* `set_content_disposition_filename` - Allows the application to\n  define the representation's file name used in the\n  `Content-Disposition` header.  If not defined, the filename\n  is derived from the source file name in Box combined with the\n  extension of the representation.",
                                examples: [
                                  'https://dl.boxcloud.com/api/2.0/internal_files/123/versions/345/representations/png_paged_2048x2048/content/{+asset_path}?watermark_content=4567',
                                ],
                              }),
                            ),
                          },
                          {
                            description:
                              'An object containing the URL that can be used to actually fetch\nthe representation.',
                          },
                        ),
                      ),
                      info: Type.Optional(
                        Type.Object(
                          {
                            url: Type.Optional(
                              Type.String({
                                description:
                                  'The API URL that can be used to get more info on this file\nrepresentation. Make sure to make an authenticated API call\nto this endpoint.',
                                examples: [
                                  'https://api.box.com/2.0/internal_files/123/versions/345/representations/png_paged_2048x2048',
                                ],
                              }),
                            ),
                          },
                          {
                            description:
                              'An object containing the URL that can be used to fetch more info\non this representation.',
                          },
                        ),
                      ),
                      properties: Type.Optional(
                        Type.Object(
                          {
                            dimensions: Type.Optional(
                              Type.String({
                                description:
                                  'The width by height size of this representation in pixels.',
                                examples: ['2048x2048'],
                              }),
                            ),
                            paged: Type.Optional(
                              Type.String({
                                description:
                                  'Indicates if the representation is build up out of multiple\npages.',
                                examples: ['true'],
                              }),
                            ),
                            thumb: Type.Optional(
                              Type.String({
                                description:
                                  'Indicates if the representation can be used as a thumbnail of\nthe file.',
                                examples: ['true'],
                              }),
                            ),
                          },
                          {
                            description:
                              'An object containing the size and type of this presentation.',
                          },
                        ),
                      ),
                      representation: Type.Optional(
                        Type.String({
                          description: 'Indicates the file type of the returned representation.',
                          examples: ['png'],
                        }),
                      ),
                      status: Type.Optional(
                        Type.Object(
                          {
                            state: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('success'),
                                  Type.Literal('viewable'),
                                  Type.Literal('pending'),
                                  Type.Literal('none'),
                                ],
                                {
                                  description:
                                    'The status of the representation.\n\n* `success` defines the representation as ready to be viewed.\n* `viewable` defines a video to be ready for viewing.\n* `pending` defines the representation as to be generated. Retry\n  this endpoint to re-check the status.\n* `none` defines that the representation will be created when\n  requested. Request the URL defined in the `info` object to\n  trigger this generation.',
                                  examples: ['success'],
                                },
                              ),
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
            { description: 'A list of file representations.' },
          ),
          Type.Any({
            description:
              'A list of representations for a file that can be used to\ndisplay a placeholder of the file in your application. By default\nthis returns all representations and we recommend using the\n`x-rep-hints` header to further customize the desired\nrepresentations.',
          }),
        ]),
      ),
      classification: Type.Optional(
        Type.Union([
          Type.Intersect([
            Type.Object(
              {
                name: Type.Optional(
                  Type.String({
                    description: 'The name of the classification.',
                    examples: ['Top Secret'],
                  }),
                ),
                definition: Type.Optional(
                  Type.String({
                    description: 'An explanation of the meaning of this classification.',
                    examples: ['Content that should not be shared outside the company.'],
                  }),
                ),
                color: Type.Optional(
                  Type.String({
                    description:
                      'The color that is used to display the\nclassification label in a user-interface. Colors are defined by the admin\nor co-admin who created the classification in the Box web app.',
                    examples: ['#FF0000'],
                  }),
                ),
              },
              { description: 'The classification applied to an item.' },
            ),
            Type.Any({ description: 'Details about the classification applied to this file.' }),
          ]),
          Type.Null(),
        ]),
      ),
      uploader_display_name: Type.Optional(
        Type.String({
          description:
            'The display name of the user that uploaded the file. In most cases this is the\nname of the user logged in at the time of the upload.\n\nIf the file was uploaded using a File Request form that requires the user to\nprovide an email address, this field is populated with that email address. If\nan email address was not required in the File Request form, this field is set\nto return a value of `File Request`.\n\nIn all other anonymous cases where no email was provided this field\nwill default to a value of `Someone`.',
          examples: ['Ellis Wiggins'],
        }),
      ),
      disposition_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description: 'The retention expiration timestamp for the given file.',
            examples: ['2012-12-12T10:53:43-08:00'],
          }),
          Type.Null(),
        ]),
      ),
      shared_link_permission_options: Type.Optional(
        Type.Union([
          Type.Array(
            Type.Union([
              Type.Literal('can_preview'),
              Type.Literal('can_download'),
              Type.Literal('can_edit'),
            ]),
            {
              description:
                'A list of the types of roles that user can be invited at\nwhen sharing this file.',
              examples: [['can_preview']],
            },
          ),
          Type.Null(),
        ]),
      ),
      is_associated_with_app_item: Type.Optional(
        Type.Boolean({
          description:
            'This field will return true if the file or any ancestor of the file\nis associated with at least one app item. Note that this will return\ntrue even if the context user does not have access to the app item(s)\nassociated with the file.',
          examples: [true],
        }),
      ),
      collections: Type.Optional(
        Type.Array(CollectionSchema, {
          description:
            'The collections that this file belongs to.\n\nFor more information, see the\n[collections guide](https://developer.box.com/guides/collections).',
        }),
      ),
      is_download_available: Type.Optional(
        Type.Boolean({
          description:
            "Whether the file's binary content is eligible to be downloaded.\n\nThis is a content-level flag and does not reflect whether the\ncurrent user is authorized to download the file. Use\n`permissions.can_download`, when available, for that.",
          examples: [true],
        }),
      ),
      download_url: Type.Optional(
        Type.String({
          description:
            "A pre-authorized, expiring URL for directly downloading the file's\ncontent. Requires authentication and is valid only for the current\nsession.\n\nThis field is only returned for files, not folders or web links.",
          examples: ['https://dl.boxcloud.com/d/1/example_token/download'],
        }),
      ),
      authenticated_download_url: Type.Optional(
        Type.String({
          description:
            'A stable API URL for the file content endpoint,\n`/2.0/files/{id}/content`. Unlike `download_url`, authorization is\nevaluated when the URL is requested with a valid access token.\n\nThis field is only returned for files, not folders or web links.',
          examples: ['https://api.box.com/2.0/files/12345/content'],
        }),
      ),
      allowed_shared_link_access_levels: Type.Optional(
        Type.Array(
          Type.Union(
            [Type.Literal('open'), Type.Literal('company'), Type.Literal('collaborators')],
            { description: 'The access level for a shared link.', examples: ['open'] },
          ),
          {
            description:
              'The shared link access levels the authenticated user is allowed to\nuse when creating or updating a shared link for this file.\n\nThe list depends on item policy and user authorization, so it may be\nnarrower than the levels available to the owner. An empty array means\nno access level is available to this user.',
            examples: [['open']],
          },
        ),
      ),
    }),
  ],
  {
    ref: 'File--Full',
    description:
      'A full representation of a file, as can be returned from any\nfile API endpoints by default.',
  },
)

export type FileFull = Static<typeof FileFullSchema>

export const WebLinkSchema = Type.Intersect(
  [
    WebLinkMiniSchema,
    Type.Object({
      parent: Type.Optional(
        Type.Intersect([
          FolderMiniSchema,
          Type.Any({ description: 'The parent object the web link belongs to.' }),
        ]),
      ),
      description: Type.Optional(
        Type.String({
          description:
            'The description accompanying the web link. This is\nvisible within the Box web application.',
          examples: ['Example page'],
        }),
      ),
      path_collection: Type.Optional(
        Type.Intersect([
          Type.Object(
            {
              total_count: Type.Integer({
                description: 'The number of folders in this list.',
                examples: [1],
              }),
              entries: Type.Array(FolderMiniSchema, {
                description: 'The parent folders for this item.',
              }),
            },
            { description: 'A list of parent folders for an item.' },
          ),
          Type.Any({
            description:
              'The tree of folders that this web link is contained in,\nstarting at the root.',
          }),
          Type.Any(),
        ]),
      ),
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'When this file was created on Box’s servers.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      modified_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'When this file was last updated on the Box\nservers.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      trashed_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description: 'When this file was moved to the trash.',
            examples: ['2012-12-12T10:53:43-08:00'],
          }),
          Type.Null(),
        ]),
      ),
      purged_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description: 'When this file will be permanently deleted.',
            examples: ['2012-12-12T10:53:43-08:00'],
          }),
          Type.Null(),
        ]),
      ),
      created_by: Type.Optional(
        Type.Intersect([
          UserMiniSchema,
          Type.Any({ description: 'The user who created this web link.' }),
        ]),
      ),
      modified_by: Type.Optional(
        Type.Intersect([
          UserMiniSchema,
          Type.Any({ description: 'The user who last modified this web link.' }),
        ]),
      ),
      owned_by: Type.Optional(
        Type.Intersect([
          UserMiniSchema,
          Type.Any({ description: 'The user who owns this web link.' }),
        ]),
      ),
      shared_link: Type.Optional(
        Type.Union([
          Type.Intersect([
            Type.Object(
              {
                url: Type.String({
                  description:
                    "The URL that can be used to access the item on Box.\n\nThis URL will display the item in Box's preview UI where the file\ncan be downloaded if allowed.\n\nThis URL will continue to work even when a custom `vanity_url`\nhas been set for this shared link.",
                  examples: ['https://www.box.com/s/vspke7y05sb214wjokpk'],
                }),
                download_url: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'A URL that can be used to download the file. This URL can be used in\na browser to download the file. This URL includes the file\nextension so that the file will be saved with the right file type.\n\nThis property will be `null` for folders.',
                      examples: ['https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg'],
                    }),
                    Type.Null(),
                  ]),
                ),
                vanity_url: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'The "Custom URL" that can also be used to preview the item on Box.  Custom\nURLs can only be created or modified in the Box Web application.',
                      examples: ['https://acme.app.box.com/v/my_url/'],
                    }),
                    Type.Null(),
                  ]),
                ),
                vanity_name: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'The custom name of a shared link, as used in the `vanity_url` field.',
                      examples: ['my_url'],
                    }),
                    Type.Null(),
                  ]),
                ),
                access: Type.Optional(
                  Type.Union(
                    [Type.Literal('open'), Type.Literal('company'), Type.Literal('collaborators')],
                    {
                      description:
                        'The access level for this shared link.\n\n* `open` - provides access to this item to anyone with this link\n* `company` - only provides access to this item to people the same company\n* `collaborators` - only provides access to this item to people who are\n   collaborators on this item\n\nIf this field is omitted when creating the shared link, the access level\nwill be set to the default access level specified by the enterprise admin.',
                      examples: ['open'],
                    },
                  ),
                ),
                effective_access: Type.Union(
                  [Type.Literal('open'), Type.Literal('company'), Type.Literal('collaborators')],
                  {
                    description:
                      'The effective access level for the shared link. This can be a more\nrestrictive access level than the value in the `access` field when the\nenterprise settings restrict the allowed access levels.',
                    examples: ['company'],
                  },
                ),
                effective_permission: Type.Union(
                  [
                    Type.Literal('can_edit'),
                    Type.Literal('can_download'),
                    Type.Literal('can_preview'),
                    Type.Literal('no_access'),
                  ],
                  {
                    description:
                      'The effective permissions for this shared link.\nThese result in the more restrictive combination of\nthe share link permissions and the item permissions set\nby the administrator, the owner, and any ancestor item\nsuch as a folder.',
                    examples: ['can_download'],
                  },
                ),
                unshared_at: Type.Optional(
                  Type.Union([
                    Type.String({
                      format: 'date-time',
                      description:
                        'The date and time when this link will be unshared. This field can only be\nset by users with paid accounts.',
                      examples: ['2018-04-13T13:53:23-07:00'],
                    }),
                    Type.Null(),
                  ]),
                ),
                is_password_enabled: Type.Boolean({
                  description: 'Defines if the shared link requires a password to access the item.',
                  examples: [true],
                }),
                permissions: Type.Optional(
                  Type.Object(
                    {
                      can_download: Type.Boolean({
                        description:
                          'Defines if the shared link allows for the item to be downloaded. For\nshared links on folders, this also applies to any items in the folder.\n\nThis value can be set to `true` when the effective access level is\nset to `open` or `company`, not `collaborators`.',
                        examples: [true],
                      }),
                      can_preview: Type.Boolean({
                        description:
                          'Defines if the shared link allows for the item to be previewed.\n\nThis value is always `true`. For shared links on folders this also\napplies to any items in the folder.',
                        examples: [true],
                      }),
                      can_edit: Type.Boolean({
                        description:
                          'Defines if the shared link allows for the item to be edited.\n\nThis value can only be `true` if `can_download` is also `true` and if\nthe item has a type of `file`.',
                        examples: [false],
                      }),
                    },
                    {
                      description:
                        'Defines if this link allows a user to preview, edit, and download an item.\nThese permissions refer to the shared link only and\ndo not supersede permissions applied to the item itself.',
                    },
                  ),
                ),
                download_count: Type.Integer({
                  description: 'The number of times this item has been downloaded.',
                  examples: [3],
                }),
                preview_count: Type.Integer({
                  description: 'The number of times this item has been previewed.',
                  examples: [3],
                }),
                one_time_passcode: Type.Intersect([
                  Type.Object(
                    {
                      mode: Type.String({
                        description:
                          'The current OTP enforcement mode for the shared link.\n\n* `none` - OTP enforcement is turned off. The shared link is accessible\n  without any one-time-passcode verification.\n* `open` - Any anonymous recipient can request a one-time-passcode to\n  any email address and access the shared link after verifying it.\n  Collaborators and registered Box users access the link without\n  being prompted.\n* `allowlist` - Anonymous recipients can request a one-time-passcode\n  only when they enter an email that matches an entry on the\n  `allowlist`.',
                        examples: ['allowlist'],
                      }),
                      allowlist: Type.Optional(
                        Type.Array(SharedLinkOtpAllowlistEntrySchema, {
                          maxItems: 1000,
                          description:
                            'The list of email and domain entries that are permitted to access the\nshared link when `mode` is `allowlist`. Anonymous users whose\nemail matches an entry can request and verify a one-time-passcode.\n\nBecause the entries carry recipient email addresses and the identity\nof the user who added them, this field is only returned to users\nwith owner, co-owner, or editor access on the item. For viewer\ncollaborators and below the field is omitted.\n\nAn allowlist contains at most 1000 entries, matching the limit\nenforced when setting the allowlist on a shared link.',
                          examples: [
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
                    },
                    {
                      description:
                        'One-time-passcode (OTP) settings for a shared link. When OTP enforcement\nis enabled, anonymous users must verify their identity via a\none-time-passcode emailed to them before the shared link will grant\naccess.\n\nOTP can only be used with shared links that have an `access` level of\n`open`. Password protection and OTP cannot be enabled at the same time.',
                    },
                  ),
                  Type.Any({
                    description:
                      'The one-time-passcode (OTP) settings for this shared link.\n\nThis field is always present. For links where OTP does not\napply (for example, shared links whose `access` is not `open`),\nthe object is returned with `mode` set to `none`.',
                  }),
                ]),
                accessed: Type.Unknown(),
              },
              {
                description:
                  'Shared links provide direct, read-only access to files or folder on Box.\n\nShared links with open access level allow anyone with the URL\nto access the item, while shared links with company or collaborators access\nlevels can only be accessed by appropriately authenticated Box users.',
              },
            ),
            Type.Any({
              description:
                'The shared link object for this item. Will be\n`null` if no shared link has been created.',
            }),
          ]),
          Type.Null(),
        ]),
      ),
      item_status: Type.Optional(
        Type.Union([Type.Literal('active'), Type.Literal('trashed'), Type.Literal('deleted')], {
          description:
            'Whether this item is deleted or not. Values include `active`,\n`trashed` if the file has been moved to the trash, and `deleted` if\nthe file has been permanently deleted.',
          examples: ['active'],
        }),
      ),
      collections: Type.Optional(
        Type.Array(CollectionSchema, {
          description:
            'The collections that this web link belongs to.\n\nFor more information, see the\n[collections guide](https://developer.box.com/guides/collections).',
        }),
      ),
      allowed_shared_link_access_levels: Type.Optional(
        Type.Array(
          Type.Union(
            [Type.Literal('open'), Type.Literal('company'), Type.Literal('collaborators')],
            { description: 'The access level for a shared link.', examples: ['open'] },
          ),
          {
            description:
              'The shared link access levels the authenticated user is allowed to\nuse when creating or updating a shared link for this web link.\n\nThe list depends on item policy and user authorization, so it may be\nnarrower than the levels available to the owner. An empty array means\nno access level is available to this user.',
            examples: [['open']],
          },
        ),
      ),
    }),
  ],
  {
    ref: 'WebLink',
    description:
      'Web links are objects that point to URLs. These objects\nare also known as bookmarks within the Box web application.\n\nWeb link objects are treated similarly to file objects,\nthey will also support most actions that apply to regular files.',
  },
)

export type WebLink = Static<typeof WebLinkSchema>

export const ItemSchema = Type.Union([FileFullSchema, FolderMiniSchema, WebLinkSchema], {
  ref: 'Item',
  description: 'An item represents a file, folder, or web link.',
})

export type Item = Static<typeof ItemSchema>

export const ItemsSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
            Type.Null(),
          ]),
        ),
        prev_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the previous page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    Type.Object(
      {
        total_count: Type.Optional(
          Type.Integer({
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [5000],
          }),
        ),
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        offset: Type.Optional(
          Type.Integer({
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [2000],
          }),
        ),
        order: Type.Optional(
          Type.Array(
            Type.Object(
              {
                by: Type.Optional(
                  Type.String({ description: 'The field to order by.', examples: ['type'] }),
                ),
                direction: Type.Optional(
                  Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
                    description: 'The direction to order by, either ascending or descending.',
                    examples: ['ASC'],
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
    Type.Object({
      entries: Type.Optional(
        Type.Array(ItemSchema, { description: 'The items in this collection.' }),
      ),
    }),
  ],
  {
    ref: 'Items',
    description: 'A list of files, folders, and web links in\ntheir mini representation.',
  },
)

export type Items = Static<typeof ItemsSchema>

export const FolderSchema = Type.Intersect(
  [
    FolderMiniSchema,
    Type.Object({
      created_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description:
              'The date and time when the folder was created. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
            examples: ['2012-12-12T10:53:43-08:00'],
          }),
          Type.Null(),
        ]),
      ),
      modified_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description:
              'The date and time when the folder was last updated. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
            examples: ['2012-12-12T10:53:43-08:00'],
          }),
          Type.Null(),
        ]),
      ),
      description: Type.Optional(
        Type.Intersect([
          Type.String({
            maxLength: 256,
            description: 'The optional description of this folder.',
            examples: ['Legal contracts for the new ACME deal'],
          }),
          Type.Any(),
        ]),
      ),
      size: Type.Optional(
        Type.Integer({
          description:
            'The folder size in bytes.\n\nThis includes the files in the folder and its subfolders, along with\ntheir previous versions. Files in Trash are not included. After a file\nwith many versions is moved to Trash, the value can take several days\nto reflect the change.\n\nBe careful parsing this integer as its\nvalue can get very large.',
          examples: [629644],
        }),
      ),
      path_collection: Type.Optional(
        Type.Intersect([
          Type.Object(
            {
              total_count: Type.Integer({
                description: 'The number of folders in this list.',
                examples: [1],
              }),
              entries: Type.Array(FolderMiniSchema, {
                description: 'The parent folders for this item.',
              }),
            },
            { description: 'A list of parent folders for an item.' },
          ),
          Type.Any({
            description:
              'The tree of folders that this folder is contained in,\nstarting at the root.',
          }),
          Type.Any(),
        ]),
      ),
      created_by: Type.Optional(
        Type.Intersect([
          UserMiniSchema,
          Type.Any({ description: 'The user who created this folder.' }),
          Type.Any(),
        ]),
      ),
      modified_by: Type.Optional(
        Type.Intersect([
          UserMiniSchema,
          Type.Any({ description: 'The user who last modified this folder.' }),
          Type.Any(),
        ]),
      ),
      trashed_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description: 'The time at which this folder was put in the trash.',
            examples: ['2012-12-12T10:53:43-08:00'],
          }),
          Type.Null(),
        ]),
      ),
      purged_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description: 'The time at which this folder is expected to be purged\nfrom the trash.',
            examples: ['2012-12-12T10:53:43-08:00'],
          }),
          Type.Null(),
        ]),
      ),
      content_created_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description: 'The date and time at which this folder was originally\ncreated.',
            examples: ['2012-12-12T10:53:43-08:00'],
          }),
          Type.Null(),
        ]),
      ),
      content_modified_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description: 'The date and time at which this folder was last updated.',
            examples: ['2012-12-12T10:53:43-08:00'],
          }),
          Type.Null(),
        ]),
      ),
      owned_by: Type.Optional(
        Type.Intersect([
          UserMiniSchema,
          Type.Any({ description: 'The user who owns this folder.' }),
          Type.Any(),
        ]),
      ),
      shared_link: Type.Optional(
        Type.Union([
          Type.Intersect([
            Type.Object(
              {
                url: Type.String({
                  description:
                    "The URL that can be used to access the item on Box.\n\nThis URL will display the item in Box's preview UI where the file\ncan be downloaded if allowed.\n\nThis URL will continue to work even when a custom `vanity_url`\nhas been set for this shared link.",
                  examples: ['https://www.box.com/s/vspke7y05sb214wjokpk'],
                }),
                download_url: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'A URL that can be used to download the file. This URL can be used in\na browser to download the file. This URL includes the file\nextension so that the file will be saved with the right file type.\n\nThis property will be `null` for folders.',
                      examples: ['https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg'],
                    }),
                    Type.Null(),
                  ]),
                ),
                vanity_url: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'The "Custom URL" that can also be used to preview the item on Box.  Custom\nURLs can only be created or modified in the Box Web application.',
                      examples: ['https://acme.app.box.com/v/my_url/'],
                    }),
                    Type.Null(),
                  ]),
                ),
                vanity_name: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'The custom name of a shared link, as used in the `vanity_url` field.',
                      examples: ['my_url'],
                    }),
                    Type.Null(),
                  ]),
                ),
                access: Type.Optional(
                  Type.Union(
                    [Type.Literal('open'), Type.Literal('company'), Type.Literal('collaborators')],
                    {
                      description:
                        'The access level for this shared link.\n\n* `open` - provides access to this item to anyone with this link\n* `company` - only provides access to this item to people the same company\n* `collaborators` - only provides access to this item to people who are\n   collaborators on this item\n\nIf this field is omitted when creating the shared link, the access level\nwill be set to the default access level specified by the enterprise admin.',
                      examples: ['open'],
                    },
                  ),
                ),
                effective_access: Type.Union(
                  [Type.Literal('open'), Type.Literal('company'), Type.Literal('collaborators')],
                  {
                    description:
                      'The effective access level for the shared link. This can be a more\nrestrictive access level than the value in the `access` field when the\nenterprise settings restrict the allowed access levels.',
                    examples: ['company'],
                  },
                ),
                effective_permission: Type.Union(
                  [
                    Type.Literal('can_edit'),
                    Type.Literal('can_download'),
                    Type.Literal('can_preview'),
                    Type.Literal('no_access'),
                  ],
                  {
                    description:
                      'The effective permissions for this shared link.\nThese result in the more restrictive combination of\nthe share link permissions and the item permissions set\nby the administrator, the owner, and any ancestor item\nsuch as a folder.',
                    examples: ['can_download'],
                  },
                ),
                unshared_at: Type.Optional(
                  Type.Union([
                    Type.String({
                      format: 'date-time',
                      description:
                        'The date and time when this link will be unshared. This field can only be\nset by users with paid accounts.',
                      examples: ['2018-04-13T13:53:23-07:00'],
                    }),
                    Type.Null(),
                  ]),
                ),
                is_password_enabled: Type.Boolean({
                  description: 'Defines if the shared link requires a password to access the item.',
                  examples: [true],
                }),
                permissions: Type.Optional(
                  Type.Object(
                    {
                      can_download: Type.Boolean({
                        description:
                          'Defines if the shared link allows for the item to be downloaded. For\nshared links on folders, this also applies to any items in the folder.\n\nThis value can be set to `true` when the effective access level is\nset to `open` or `company`, not `collaborators`.',
                        examples: [true],
                      }),
                      can_preview: Type.Boolean({
                        description:
                          'Defines if the shared link allows for the item to be previewed.\n\nThis value is always `true`. For shared links on folders this also\napplies to any items in the folder.',
                        examples: [true],
                      }),
                      can_edit: Type.Boolean({
                        description:
                          'Defines if the shared link allows for the item to be edited.\n\nThis value can only be `true` if `can_download` is also `true` and if\nthe item has a type of `file`.',
                        examples: [false],
                      }),
                    },
                    {
                      description:
                        'Defines if this link allows a user to preview, edit, and download an item.\nThese permissions refer to the shared link only and\ndo not supersede permissions applied to the item itself.',
                    },
                  ),
                ),
                download_count: Type.Integer({
                  description: 'The number of times this item has been downloaded.',
                  examples: [3],
                }),
                preview_count: Type.Integer({
                  description: 'The number of times this item has been previewed.',
                  examples: [3],
                }),
                one_time_passcode: Type.Intersect([
                  Type.Object(
                    {
                      mode: Type.String({
                        description:
                          'The current OTP enforcement mode for the shared link.\n\n* `none` - OTP enforcement is turned off. The shared link is accessible\n  without any one-time-passcode verification.\n* `open` - Any anonymous recipient can request a one-time-passcode to\n  any email address and access the shared link after verifying it.\n  Collaborators and registered Box users access the link without\n  being prompted.\n* `allowlist` - Anonymous recipients can request a one-time-passcode\n  only when they enter an email that matches an entry on the\n  `allowlist`.',
                        examples: ['allowlist'],
                      }),
                      allowlist: Type.Optional(
                        Type.Array(SharedLinkOtpAllowlistEntrySchema, {
                          maxItems: 1000,
                          description:
                            'The list of email and domain entries that are permitted to access the\nshared link when `mode` is `allowlist`. Anonymous users whose\nemail matches an entry can request and verify a one-time-passcode.\n\nBecause the entries carry recipient email addresses and the identity\nof the user who added them, this field is only returned to users\nwith owner, co-owner, or editor access on the item. For viewer\ncollaborators and below the field is omitted.\n\nAn allowlist contains at most 1000 entries, matching the limit\nenforced when setting the allowlist on a shared link.',
                          examples: [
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
                    },
                    {
                      description:
                        'One-time-passcode (OTP) settings for a shared link. When OTP enforcement\nis enabled, anonymous users must verify their identity via a\none-time-passcode emailed to them before the shared link will grant\naccess.\n\nOTP can only be used with shared links that have an `access` level of\n`open`. Password protection and OTP cannot be enabled at the same time.',
                    },
                  ),
                  Type.Any({
                    description:
                      'The one-time-passcode (OTP) settings for this shared link.\n\nThis field is always present. For links where OTP does not\napply (for example, shared links whose `access` is not `open`),\nthe object is returned with `mode` set to `none`.',
                  }),
                ]),
                accessed: Type.Unknown(),
              },
              {
                description:
                  'Shared links provide direct, read-only access to files or folder on Box.\n\nShared links with open access level allow anyone with the URL\nto access the item, while shared links with company or collaborators access\nlevels can only be accessed by appropriately authenticated Box users.',
              },
            ),
            Type.Any({
              description:
                'The shared link for this folder. This will be\n`null` if no shared link has been created for this\nfolder.',
            }),
          ]),
          Type.Null(),
        ]),
      ),
      folder_upload_email: Type.Optional(
        Type.Union([
          Type.Object(
            {
              access: Type.Optional(
                Type.Union([Type.Literal('open'), Type.Literal('collaborators')], {
                  description:
                    'When this parameter has been set, users can email files\nto the email address that has been automatically\ncreated for this folder.\n\nTo create an email address, set this property either when\ncreating or updating the folder.\n\nWhen set to `collaborators`, only emails from registered email\naddresses for collaborators will be accepted. This includes\nany email aliases a user might have registered.\n\nWhen set to `open` it will accept emails from any email\naddress.',
                  examples: ['open'],
                }),
              ),
              email: Type.Optional(
                Type.String({
                  format: 'email',
                  description: 'The optional upload email address for this folder.',
                  examples: ['upload.Contracts.asd7asd@u.box.com'],
                }),
              ),
            },
            {
              description:
                'The `folder_upload_email` parameter is not `null` if one of the following options is **true**:\n\n  * The **Allow uploads to this folder via email** and the **Only allow email uploads from collaborators in this folder** are [enabled for a folder in the Admin Console](https://support.box.com/hc/en-us/articles/360043697534-Upload-to-Box-Through-Email), and the user has at least **Upload** permissions granted.\n\n  * The **Allow uploads to this folder via email** setting is enabled for a folder in the Admin Console, and the **Only allow email uploads from collaborators in this folder** setting is deactivated (unchecked).\n\nIf the conditions are not met, the parameter will have the following value: `folder_upload_email: null`.',
            },
          ),
          Type.Null(),
        ]),
      ),
      parent: Type.Optional(
        Type.Union([
          Type.Intersect([
            FolderMiniSchema,
            Type.Any({
              description:
                'The optional folder that this folder is located within.\n\nThis value may be `null` for some folders such as the\nroot folder or the trash folder.',
            }),
          ]),
          Type.Null(),
        ]),
      ),
      item_status: Type.Optional(
        Type.Union([Type.Literal('active'), Type.Literal('trashed'), Type.Literal('deleted')], {
          description:
            'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
          examples: ['active'],
        }),
      ),
      item_collection: Type.Optional(
        Type.Intersect([
          ItemsSchema,
          Type.Any({
            description:
              "A page of the items that are in the folder.\n\nThis field can only be requested when querying a folder's\ninformation, not when querying a folder's items.",
          }),
          Type.Any(),
        ]),
      ),
    }),
  ],
  {
    ref: 'Folder',
    description:
      'A standard representation of a folder, as returned from any\nfolder API endpoints by default.',
  },
)

export type Folder = Static<typeof FolderSchema>

export const GenericSourceSchema = Type.Record(
  Type.String(),
  Type.Intersect([
    Type.Any(),
    Type.Any({
      description:
        'A definition of a generic\nevent source object. The set of\nparameters depends on the\nobject type. For example, a Box Shield\nevent source would have the following\nset of parameters:\n```yaml\n{\n"barrier_id": 123456,\n"barrier_status": "ENABLED",\n"barrier_segments": [\n  {\n      "name": "8",\n      "member_count": 1\n    },\n  {\n      "name": "9",\n      "member_count": 1\n           }\n       ]\n}   \n```.',
    }),
  ]),
  { ref: 'GenericSource', description: 'A generic event source type.' },
)

export type GenericSource = Static<typeof GenericSourceSchema>

export const EventSourceResourceSchema = Type.Union(
  [
    UserSchema,
    EventSourceSchema,
    FileSchema,
    FolderSchema,
    GenericSourceSchema,
    AppItemEventSourceSchema,
  ],
  { ref: 'EventSourceResource', description: 'The resource that triggered an event.' },
)

export type EventSourceResource = Static<typeof EventSourceResourceSchema>

export const EventSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({ description: 'The value will always be `event`.', examples: ['event'] }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the event object was created.',
        examples: ['2022-12-12T10:53:43-08:00'],
      }),
    ),
    recorded_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the event object was recorded in database.',
        examples: ['2022-12-12T10:54:43-08:00'],
      }),
    ),
    event_id: Type.Optional(
      Type.String({
        description: 'The ID of the event object. You can use this to detect duplicate events.',
        examples: ['f82c3ba03e41f7e8a7608363cc6c0390183c3f83'],
      }),
    ),
    created_by: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({
          description:
            'The user that performed the action represented by the event.\nSome events may be performed by users not logged into Box.\nIn that case, not all attributes of the object are populated and the\nevent is attributed to a unknown user (`user_id = 2`).',
        }),
      ]),
    ),
    event_type: Type.Optional(
      Type.Intersect([
        Type.Union(
          [
            Type.Literal('ACCESS_GRANTED'),
            Type.Literal('ACCESS_REVOKED'),
            Type.Literal('ADD_DEVICE_ASSOCIATION'),
            Type.Literal('ADD_LOGIN_ACTIVITY_DEVICE'),
            Type.Literal('ADMIN_LOGIN'),
            Type.Literal('ADVANCED_FOLDER_SETTINGS_UPDATE'),
            Type.Literal('AI_SECURITY_DETECTION'),
            Type.Literal('ANNOTATIONV2_CREATE'),
            Type.Literal('ANNOTATIONV2_DELETE'),
            Type.Literal('ANNOTATIONV2_EDIT'),
            Type.Literal('APPLICATION_CREATED'),
            Type.Literal('APPLICATION_PUBLIC_KEY_ADDED'),
            Type.Literal('APPLICATION_PUBLIC_KEY_DELETED'),
            Type.Literal('BOX_AI_USER_FAILED_REQUEST'),
            Type.Literal('BOX_AI_USER_REQUEST'),
            Type.Literal('CHANGE_ADMIN_ROLE'),
            Type.Literal('CHANGE_FOLDER_PERMISSION'),
            Type.Literal('COLLABORATION_ACCEPT'),
            Type.Literal('COLLABORATION_EXPIRATION'),
            Type.Literal('COLLABORATION_INVITE'),
            Type.Literal('COLLABORATION_REMOVE'),
            Type.Literal('COLLABORATION_ROLE_CHANGE'),
            Type.Literal('COLLAB_ADD_COLLABORATOR'),
            Type.Literal('COLLAB_INVITE_COLLABORATOR'),
            Type.Literal('COLLAB_REMOVE_COLLABORATOR'),
            Type.Literal('COLLAB_ROLE_CHANGE'),
            Type.Literal('COLLECTION_CREATE'),
            Type.Literal('COLLECTION_DELETE'),
            Type.Literal('COLLECTION_ITEM_CREATE'),
            Type.Literal('COLLECTION_ITEM_DELETE'),
            Type.Literal('COLLECTION_ITEM_UPDATE'),
            Type.Literal('COLLECTION_UPDATE'),
            Type.Literal('COMMENT_CREATE'),
            Type.Literal('COMMENT_DELETE'),
            Type.Literal('COMMENT_EDIT'),
            Type.Literal('CONTENT_ACCESS'),
            Type.Literal('CONTENT_RECOVERY_REPORT_CREATE'),
            Type.Literal('CONTENT_RECOVERY_REPORT_DELETE'),
            Type.Literal('CONTENT_RECOVERY_REPORT_INITIATE'),
            Type.Literal('CONTENT_WORKFLOW_ABNORMAL_DOWNLOAD_ACTIVITY'),
            Type.Literal('CONTENT_WORKFLOW_AUTOMATION_ADD'),
            Type.Literal('CONTENT_WORKFLOW_AUTOMATION_DELETE'),
            Type.Literal('CONTENT_WORKFLOW_POLICY_ADD'),
            Type.Literal('CONTENT_WORKFLOW_SHARING_POLICY_VIOLATION'),
            Type.Literal('CONTENT_WORKFLOW_UPLOAD_POLICY_VIOLATION'),
            Type.Literal('COPY'),
            Type.Literal('DATA_RETENTION_CREATE_RETENTION'),
            Type.Literal('DATA_RETENTION_REMOVE_RETENTION'),
            Type.Literal('DELETE'),
            Type.Literal('DELETE_USER'),
            Type.Literal('DEVICE_TRUST_CHECK_FAILED'),
            Type.Literal('DISABLE_MULTI_FACTOR_AUTH'),
            Type.Literal('DOWNLOAD'),
            Type.Literal('EDIT'),
            Type.Literal('EDIT_USER'),
            Type.Literal('EDR_CROWDSTRIKE_ACCESS_ALLOWED_NO_CROWDSTRIKE_DEVICE'),
            Type.Literal('EDR_CROWDSTRIKE_ACCESS_REVOKED'),
            Type.Literal('EDR_CROWDSTRIKE_BOX_TOOLS_OUTDATED'),
            Type.Literal('EDR_CROWDSTRIKE_DEVICE_DETECTED'),
            Type.Literal('EDR_CROWDSTRIKE_DRIVE_OUTDATED'),
            Type.Literal('EDR_CROWDSTRIKE_NO_BOX_TOOLS'),
            Type.Literal('EMAIL_ALIAS_CONFIRM'),
            Type.Literal('EMAIL_ALIAS_PRIMARY'),
            Type.Literal('EMAIL_ALIAS_REMOVE'),
            Type.Literal('EMAIL_UPLOAD_DISABLED'),
            Type.Literal('EMAIL_UPLOAD_ENABLED'),
            Type.Literal('ENABLE_MULTI_FACTOR_AUTH'),
            Type.Literal('ENABLE_TWO_FACTOR_AUTH'),
            Type.Literal('ENTERPRISE_APP_AUTHORIZATION_UPDATE'),
            Type.Literal('EXTERNAL_COLLAB_SECURITY_SETTINGS'),
            Type.Literal('FAILED_LOGIN'),
            Type.Literal('FAVORITE'),
            Type.Literal('FILE_MARKED_MALICIOUS'),
            Type.Literal('FILE_REQUEST_CREATE'),
            Type.Literal('FILE_REQUEST_DELETE'),
            Type.Literal('FILE_REQUEST_UPDATE'),
            Type.Literal('FILE_VERSION_RESTORE'),
            Type.Literal('FILE_WATERMARKED_DOWNLOAD'),
            Type.Literal('GROUP_ADD_ITEM'),
            Type.Literal('GROUP_ADD_USER'),
            Type.Literal('GROUP_ADMIN_CREATED'),
            Type.Literal('GROUP_ADMIN_DELETED'),
            Type.Literal('GROUP_ADMIN_PERMISSIONS_UPDATED'),
            Type.Literal('GROUP_CREATION'),
            Type.Literal('GROUP_DELETION'),
            Type.Literal('GROUP_EDITED'),
            Type.Literal('GROUP_REMOVE_ITEM'),
            Type.Literal('GROUP_REMOVE_USER'),
            Type.Literal('ILLEGAL_ITEM_OWNERSHIP_TRANSFER_BY_USER'),
            Type.Literal('ITEM_ASSOCIATION_CREATED'),
            Type.Literal('ITEM_ASSOCIATION_DELETED'),
            Type.Literal('ITEM_ASSOCIATION_UPDATED'),
            Type.Literal('ITEM_COPY'),
            Type.Literal('ITEM_CREATE'),
            Type.Literal('ITEM_DOWNLOAD'),
            Type.Literal('ITEM_EMAIL_SEND'),
            Type.Literal('ITEM_MAKE_CURRENT_VERSION'),
            Type.Literal('ITEM_MODIFY'),
            Type.Literal('ITEM_MOVE'),
            Type.Literal('ITEM_OPEN'),
            Type.Literal('ITEM_PREVIEW'),
            Type.Literal('ITEM_RENAME'),
            Type.Literal('ITEM_SHARED'),
            Type.Literal('ITEM_SHARED_CREATE'),
            Type.Literal('ITEM_SHARED_UNSHARE'),
            Type.Literal('ITEM_SHARED_UPDATE'),
            Type.Literal('ITEM_SYNC'),
            Type.Literal('ITEM_TRASH'),
            Type.Literal('ITEM_UNDELETE_VIA_TRASH'),
            Type.Literal('ITEM_UNSYNC'),
            Type.Literal('ITEM_UPLOAD'),
            Type.Literal('LEGAL_HOLD_ASSIGNMENT_CREATE'),
            Type.Literal('LEGAL_HOLD_ASSIGNMENT_DELETE'),
            Type.Literal('LEGAL_HOLD_POLICY_CREATE'),
            Type.Literal('LEGAL_HOLD_POLICY_DELETE'),
            Type.Literal('LEGAL_HOLD_POLICY_UPDATE'),
            Type.Literal('LOCK'),
            Type.Literal('LOCK_CREATE'),
            Type.Literal('LOCK_DESTROY'),
            Type.Literal('LOGIN'),
            Type.Literal('MASTER_INVITE_ACCEPT'),
            Type.Literal('MASTER_INVITE_REJECT'),
            Type.Literal('METADATA_CASCADE_POLICY_APPLY'),
            Type.Literal('METADATA_CASCADE_POLICY_CREATE'),
            Type.Literal('METADATA_INSTANCE_COPY'),
            Type.Literal('METADATA_INSTANCE_CREATE'),
            Type.Literal('METADATA_INSTANCE_DELETE'),
            Type.Literal('METADATA_INSTANCE_UPDATE'),
            Type.Literal('METADATA_TEMPLATE_CREATE'),
            Type.Literal('METADATA_TEMPLATE_DELETE'),
            Type.Literal('METADATA_TEMPLATE_UPDATE'),
            Type.Literal('MOVE'),
            Type.Literal('NEW_USER'),
            Type.Literal('OAUTH2_ACCESS_TOKEN_REVOKE'),
            Type.Literal('OAUTH2_REFRESH_TOKEN_REVOKE'),
            Type.Literal('PREVIEW'),
            Type.Literal('REMOVE_DEVICE_ASSOCIATION'),
            Type.Literal('REMOVE_LOGIN_ACTIVITY_DEVICE'),
            Type.Literal('RENAME'),
            Type.Literal('RETENTION_POLICY_ASSIGNMENT_ADD'),
            Type.Literal('SHARE'),
            Type.Literal('SHARED_LINK_ONE_TIME_PASSCODE_ACCESS'),
            Type.Literal('SHARED_LINK_ONE_TIME_PASSCODE_CHALLENGE'),
            Type.Literal('SHARED_LINK_REDIRECT_OUT_OF_SHARED_CONTEXT'),
            Type.Literal('SHARED_LINK_SEND'),
            Type.Literal('SHARE_EXPIRATION'),
            Type.Literal('SHIELD_ACCESS_POLICY_CREATED'),
            Type.Literal('SHIELD_ACCESS_POLICY_DELETED'),
            Type.Literal('SHIELD_ACCESS_POLICY_UPDATED'),
            Type.Literal('SHIELD_ALERT'),
            Type.Literal('SHIELD_DOWNLOAD_BLOCKED'),
            Type.Literal('SHIELD_EXTERNAL_COLLAB_ACCESS_BLOCKED'),
            Type.Literal('SHIELD_EXTERNAL_COLLAB_ACCESS_BLOCKED_MISSING_JUSTIFICATION'),
            Type.Literal('SHIELD_EXTERNAL_COLLAB_ACCESS_JUSTIFIED'),
            Type.Literal('SHIELD_EXTERNAL_COLLAB_INVITE_BLOCKED'),
            Type.Literal('SHIELD_EXTERNAL_COLLAB_INVITE_BLOCKED_MISSING_JUSTIFICATION'),
            Type.Literal('SHIELD_EXTERNAL_COLLAB_INVITE_JUSTIFIED'),
            Type.Literal('SHIELD_INFORMATION_BARRIER_COLLAB_BLOCKED'),
            Type.Literal('SHIELD_INFORMATION_BARRIER_DISABLED'),
            Type.Literal('SHIELD_INFORMATION_BARRIER_ENABLED'),
            Type.Literal('SHIELD_INFORMATION_BARRIER_GROUP_ADD_USER_BLOCKED'),
            Type.Literal('SHIELD_INFORMATION_BARRIER_ITEM_COPY_BLOCKED'),
            Type.Literal('SHIELD_INFORMATION_BARRIER_ITEM_MOVE_BLOCKED'),
            Type.Literal('SHIELD_INFORMATION_BARRIER_ITEM_OWNER_TRANSFER_BLOCKED'),
            Type.Literal('SHIELD_INFORMATION_BARRIER_PENDING'),
            Type.Literal('SHIELD_INFORMATION_BARRIER_SHARED_ITEM_ACCESS_BLOCKED'),
            Type.Literal('SHIELD_JUSTIFICATION_APPROVAL'),
            Type.Literal('SHIELD_PREVIEW_BLOCKED'),
            Type.Literal('SHIELD_SHARED_LINK_ACCESS_BLOCKED'),
            Type.Literal('SHIELD_SHARED_LINK_STATUS_RESTRICTED_ON_CREATE'),
            Type.Literal('SHIELD_SHARED_LINK_STATUS_RESTRICTED_ON_UPDATE'),
            Type.Literal('SIGN_DOCUMENT_ASSIGNED'),
            Type.Literal('SIGN_DOCUMENT_CANCELLED'),
            Type.Literal('SIGN_DOCUMENT_COMPLETED'),
            Type.Literal('SIGN_DOCUMENT_CONVERTED'),
            Type.Literal('SIGN_DOCUMENT_CREATED'),
            Type.Literal('SIGN_DOCUMENT_DECLINED'),
            Type.Literal('SIGN_DOCUMENT_EXPIRED'),
            Type.Literal('SIGN_DOCUMENT_SIGNED'),
            Type.Literal('SIGN_DOCUMENT_VIEWED_BY_SIGNED'),
            Type.Literal('SIGN_DOCUMENT_VIEWED_BY_SIGNER'),
            Type.Literal('SIGNER_DOWNLOADED'),
            Type.Literal('SIGNER_FORWARDED'),
            Type.Literal('STORAGE_EXPIRATION'),
            Type.Literal('TAG_ITEM_CREATE'),
            Type.Literal('TASK_ASSIGNMENT_CREATE'),
            Type.Literal('TASK_ASSIGNMENT_DELETE'),
            Type.Literal('TASK_ASSIGNMENT_UPDATE'),
            Type.Literal('TASK_CREATE'),
            Type.Literal('TASK_UPDATE'),
            Type.Literal('TERMS_OF_SERVICE_ACCEPT'),
            Type.Literal('TERMS_OF_SERVICE_REJECT'),
            Type.Literal('UNDELETE'),
            Type.Literal('UNFAVORITE'),
            Type.Literal('UNLOCK'),
            Type.Literal('UNSHARE'),
            Type.Literal('UPDATE_COLLABORATION_EXPIRATION'),
            Type.Literal('UPDATE_SHARE_EXPIRATION'),
            Type.Literal('UPLOAD'),
            Type.Literal('USER_AUTHENTICATE_OAUTH2_ACCESS_TOKEN_CREATE'),
            Type.Literal('WATERMARK_LABEL_CREATE'),
            Type.Literal('WATERMARK_LABEL_DELETE'),
            Type.Literal('WORKFLOW_AUTOMATION_CREATE'),
            Type.Literal('WORKFLOW_AUTOMATION_DELETE'),
            Type.Literal('WORKFLOW_AUTOMATION_UPDATE'),
          ],
          {
            description: 'An event type that can trigger an event.',
            examples: ['FILE_MARKED_MALICIOUS'],
          },
        ),
        Type.Any({ description: 'The event type that triggered this event.' }),
      ]),
    ),
    session_id: Type.Optional(
      Type.String({
        description:
          'The session of the user that performed the action. Not all events will\npopulate this attribute.',
        examples: ['70090280850c8d2a1933c1'],
      }),
    ),
    source: Type.Optional(
      Type.Intersect([
        EventSourceResourceSchema,
        Type.Any({
          description:
            'The resource that triggered this event. For more information,\ncheck out the guide on event triggers.',
        }),
      ]),
    ),
    additional_details: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          'This object provides additional information about the event if available.\n\nThis can include how a user performed an event as well as additional\ninformation to correlate an event to external KeySafe logs. Not all events\nhave an `additional_details` object.  This object is only available in the\nEnterprise Events.',
        examples: [{ key: 'value' }],
      }),
    ),
  },
  { ref: 'Event', description: 'The description of an event that happened within Box.' },
)

export type Event = Static<typeof EventSchema>

export const EventsSchema = Type.Object(
  {
    chunk_size: Type.Optional(
      Type.Integer({
        description: 'The number of events returned in this response.',
        examples: [2],
      }),
    ),
    next_stream_position: Type.Optional(
      Type.Union([Type.String(), Type.Integer()], {
        description: 'The stream position of the start of the next page (chunk)\nof events.',
        examples: ['1152922976252290886'],
      }),
    ),
    entries: Type.Optional(Type.Array(EventSchema, { description: 'A list of events.' })),
  },
  { ref: 'Events', description: 'A list of event objects.' },
)

export type Events = Static<typeof EventsSchema>

export const FileRequestSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for this file request.',
      examples: ['42037322'],
      readOnly: true,
    }),
    type: Type.Literal('file_request', {
      description: 'The value will always be `file_request`.',
      examples: ['file_request'],
      readOnly: true,
    }),
    title: Type.Optional(
      Type.String({
        description:
          'The title of file request. This is shown\nin the Box UI to users uploading files.\n\nThis defaults to title of the file request that was\ncopied to create this file request.',
        examples: ['Please upload documents'],
      }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The optional description of this file request. This is\nshown in the Box UI to users uploading files.\n\nThis defaults to description of the file request that was\ncopied to create this file request.',
          examples: ['Following documents are requested for your process'],
        }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
        description:
          'The status of the file request. This defaults\nto `active`.\n\nWhen the status is set to `inactive`, the file request\nwill no longer accept new submissions, and any visitor\nto the file request URL will receive a `HTTP 404` status\ncode.\n\nThis defaults to status of file request that was\ncopied to create this file request.',
        examples: ['active'],
      }),
    ),
    is_email_required: Type.Optional(
      Type.Boolean({
        description:
          'Whether a file request submitter is required to provide\ntheir email address.\n\nWhen this setting is set to true, the Box UI will show\nan email field on the file request form.\n\nThis defaults to setting of file request that was\ncopied to create this file request.',
        examples: [true],
      }),
    ),
    is_description_required: Type.Optional(
      Type.Boolean({
        description:
          'Whether a file request submitter is required to provide\na description of the files they are submitting.\n\nWhen this setting is set to true, the Box UI will show\na description field on the file request form.\n\nThis defaults to setting of file request that was\ncopied to create this file request.',
        examples: [true],
      }),
    ),
    expires_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date after which a file request will no longer accept new\nsubmissions.\n\nAfter this date, the `status` will automatically be set to\n`inactive`.',
        examples: ['2020-09-28T10:53:43-08:00'],
      }),
    ),
    folder: Type.Intersect([
      FolderMiniSchema,
      Type.Any({
        description:
          'The folder that this file request is associated with.\n\nFiles submitted through the file request form will be\nuploaded to this folder.',
      }),
    ]),
    url: Type.Optional(
      Type.String({
        description:
          'The generated URL for this file request. This URL can be shared\nwith users to let them upload files to the associated folder.',
        examples: ['/f/19e57f40ace247278a8e3d336678c64a'],
        readOnly: true,
      }),
    ),
    etag: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The HTTP `etag` of this file. This can be used in combination with\nthe `If-Match` header when updating a file request. By providing that\nheader, a change will only be performed on the  file request if the `etag`\non the file request still matches the `etag` provided in the `If-Match`\nheader.',
          examples: ['1'],
        }),
        Type.Null(),
      ]),
    ),
    created_by: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({ description: 'The user who created this file request.' }),
      ]),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date and time when the file request was created.',
      examples: ['2020-09-28T10:53:43-08:00'],
    }),
    updated_by: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({ description: 'The user who last modified this file request.' }),
        Type.Any(),
      ]),
    ),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date and time when the file request was last updated.',
      examples: ['2020-09-28T10:53:43-08:00'],
    }),
  },
  {
    ref: 'FileRequest',
    description:
      'A standard representation of a file request, as returned\nfrom any file request API endpoints by default.',
  },
)

export type FileRequest = Static<typeof FileRequestSchema>

export const FileRequestUpdateRequestSchema = Type.Object(
  {
    title: Type.Optional(
      Type.String({
        description:
          'An optional new title for the file request. This can be\nused to change the title of the file request.\n\nThis will default to the value on the existing file request.',
        examples: ['Please upload required documents'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'An optional new description for the file request. This can be\nused to change the description of the file request.\n\nThis will default to the value on the existing file request.',
        examples: ['Please upload required documents'],
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
        description:
          'An optional new status of the file request.\n\nWhen the status is set to `inactive`, the file request\nwill no longer accept new submissions, and any visitor\nto the file request URL will receive a `HTTP 404` status\ncode.\n\nThis will default to the value on the existing file request.',
        examples: ['active'],
      }),
    ),
    is_email_required: Type.Optional(
      Type.Boolean({
        description:
          'Whether a file request submitter is required to provide\ntheir email address.\n\nWhen this setting is set to true, the Box UI will show\nan email field on the file request form.\n\nThis will default to the value on the existing file request.',
        examples: [true],
      }),
    ),
    is_description_required: Type.Optional(
      Type.Boolean({
        description:
          'Whether a file request submitter is required to provide\na description of the files they are submitting.\n\nWhen this setting is set to true, the Box UI will show\na description field on the file request form.\n\nThis will default to the value on the existing file request.',
        examples: [true],
      }),
    ),
    expires_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date after which a file request will no longer accept new\nsubmissions.\n\nAfter this date, the `status` will automatically be set to\n`inactive`.\n\nThis will default to the value on the existing file request.',
        examples: ['2020-09-28T10:53:43-08:00'],
      }),
    ),
  },
  { ref: 'FileRequestUpdateRequest', description: 'The request body to update a file request.' },
)

export type FileRequestUpdateRequest = Static<typeof FileRequestUpdateRequestSchema>

export const FileRequestCopyRequestSchema = Type.Intersect(
  [
    FileRequestUpdateRequestSchema,
    Type.Object({
      folder: Type.Optional(
        Type.Object(
          {
            type: Type.Optional(
              Type.Literal('folder', {
                description: 'The value will always be `folder`.',
                examples: ['folder'],
              }),
            ),
            id: Type.String({
              description: 'The ID of the folder to associate the new\nfile request to.',
              examples: ['42037322'],
            }),
          },
          { description: 'The folder to associate the new file request to.' },
        ),
      ),
    }),
  ],
  { ref: 'FileRequestCopyRequest', description: 'The request body to copy a file request.' },
)

export type FileRequestCopyRequest = Static<typeof FileRequestCopyRequestSchema>

export const FilesSchema = Type.Object(
  {
    total_count: Type.Optional(
      Type.Integer({ description: 'The number of files.', examples: [1] }),
    ),
    entries: Type.Optional(Type.Array(FileFullSchema, { description: 'A list of files.' })),
  },
  { ref: 'Files', description: 'A list of files.' },
)

export type Files = Static<typeof FilesSchema>

export const FilesOnHoldSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
            Type.Null(),
          ]),
        ),
        prev_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the previous page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    Type.Object({
      entries: Type.Optional(Type.Array(FileMiniSchema, { description: 'A list of files.' })),
    }),
  ],
  { ref: 'FilesOnHold', description: 'A list of files on hold for legal policy assignment.' },
)

export type FilesOnHold = Static<typeof FilesOnHoldSchema>

export const FilesUnderRetentionSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
            Type.Null(),
          ]),
        ),
        prev_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the previous page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    Type.Object({
      entries: Type.Optional(Type.Array(FileMiniSchema, { description: 'A list of files.' })),
    }),
  ],
  { ref: 'FilesUnderRetention', description: 'A list of files under retention.' },
)

export type FilesUnderRetention = Static<typeof FilesUnderRetentionSchema>

export const FileVersionSchema = Type.Intersect(
  [
    FileVersionMiniSchema,
    Type.Object({
      name: Type.Optional(
        Type.String({ description: 'The name of the file version.', examples: ['tigers.jpeg'] }),
      ),
      size: Type.Optional(
        Type.Integer({ description: 'Size of the file version in bytes.', examples: [629644] }),
      ),
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'When the file version object was created.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      modified_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'When the file version object was last updated.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      modified_by: Type.Optional(
        Type.Intersect([
          UserMiniSchema,
          Type.Any({ description: 'The user who last updated the file version.' }),
        ]),
      ),
      trashed_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description: 'When the file version object was trashed.',
            examples: ['2012-12-12T10:53:43-08:00'],
          }),
          Type.Null(),
        ]),
      ),
      trashed_by: Type.Optional(
        Type.Intersect([
          UserMiniSchema,
          Type.Any({ description: 'The user who trashed the file version.' }),
        ]),
      ),
      restored_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description: 'When the file version was restored from the trash.',
            examples: ['2012-12-12T10:53:43-08:00'],
          }),
          Type.Null(),
        ]),
      ),
      restored_by: Type.Optional(
        Type.Intersect([
          UserMiniSchema,
          Type.Any({ description: 'The user who restored the file version from the trash.' }),
        ]),
      ),
      purged_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description: 'When the file version object will be permanently deleted.',
            examples: ['2012-12-12T10:53:43-08:00'],
          }),
          Type.Null(),
        ]),
      ),
      uploader_display_name: Type.Optional(
        Type.String({
          description:
            'The display name of the user that uploaded the file. In most cases this is the\nname of the user logged in at the time of the upload.\n\nIf the file was uploaded using a File Request form that requires the user to\nprovide an email address, this field is populated with that email address. If\nan email address was not required in the File Request form, this field is set\nto return a value of `File Request`.\n\nIn all other anonymous cases where no email was provided this field\nwill default to a value of `Someone`.',
          examples: ['Ellis Wiggins'],
        }),
      ),
    }),
  ],
  { ref: 'FileVersion', description: 'A standard representation of a file version.' },
)

export type FileVersion = Static<typeof FileVersionSchema>

export const FileVersionFullSchema = Type.Intersect(
  [
    FileVersionSchema,
    Type.Object({
      version_number: Type.Optional(
        Type.String({ description: 'The version number of this file version.', examples: ['1'] }),
      ),
    }),
  ],
  {
    ref: 'FileVersion--Full',
    description:
      'A full representation of a file version, as can be returned from any\nfile version API endpoints by default.',
  },
)

export type FileVersionFull = Static<typeof FileVersionFullSchema>

export const LegalHoldPolicyAssignmentBaseSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for this legal hold assignment.',
        examples: ['11446498'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('legal_hold_policy_assignment', {
        description: 'The value will always be `legal_hold_policy_assignment`.',
        examples: ['legal_hold_policy_assignment'],
      }),
    ),
  },
  {
    ref: 'LegalHoldPolicyAssignment--Base',
    description:
      "Legal Hold Assignments are used to assign Legal Hold\nPolicies to Users, Folders, Files, or File Versions.\n\nCreating a Legal Hold Assignment puts a hold\non the File-Versions that belong to the Assignment's\n'apply-to' entity.",
  },
)

export type LegalHoldPolicyAssignmentBase = Static<typeof LegalHoldPolicyAssignmentBaseSchema>

export const LegalHoldPolicyMiniSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for this legal hold policy.',
      examples: ['11446498'],
    }),
    type: Type.Literal('legal_hold_policy', {
      description: 'The value will always be `legal_hold_policy`.',
      examples: ['legal_hold_policy'],
    }),
  },
  { ref: 'LegalHoldPolicy--Mini', description: 'A mini legal hold policy.' },
)

export type LegalHoldPolicyMini = Static<typeof LegalHoldPolicyMiniSchema>

export const LegalHoldPolicyAssignedItemSchema = Type.Object(
  {
    type: Type.Union(
      [
        Type.Literal('file'),
        Type.Literal('file_version'),
        Type.Literal('folder'),
        Type.Literal('user'),
        Type.Literal('ownership'),
        Type.Literal('interactions'),
        Type.Literal('metadata_template'),
      ],
      { description: 'The type of item the policy is assigned to.', examples: ['folder'] },
    ),
    id: Type.String({
      description: 'The ID of the item the policy is assigned to.',
      examples: ['6564564'],
    }),
  },
  {
    ref: 'LegalHoldPolicyAssignedItem',
    description: 'The item that the legal hold policy is assigned to. Includes type and ID.',
  },
)

export type LegalHoldPolicyAssignedItem = Static<typeof LegalHoldPolicyAssignedItemSchema>

export const LegalHoldPolicyAssignmentFilterFieldSchema = Type.Object(
  {
    field: Type.String({
      description: 'The ID of the metadata template field to filter on.',
      examples: ['a0f4ee4e-1dc1-4h90-a8a9-aef55fc681d4'],
    }),
    value: Type.String({
      description: 'The value of the metadata template field to filter on.',
      examples: ['0c27b756-0p87-4fe0-a43a-59fb661ccc4e'],
    }),
  },
  {
    ref: 'LegalHoldPolicyAssignmentFilterField',
    description: 'A metadata template field filter for a legal hold policy assignment.',
  },
)

export type LegalHoldPolicyAssignmentFilterField = Static<
  typeof LegalHoldPolicyAssignmentFilterFieldSchema
>

export const LegalHoldPolicyAssignmentSchema = Type.Intersect(
  [
    LegalHoldPolicyAssignmentBaseSchema,
    Type.Object({
      legal_hold_policy: Type.Optional(
        Type.Intersect([
          LegalHoldPolicyMiniSchema,
          Type.Any({
            description: 'The policy that the legal hold policy assignment\nis part of.',
          }),
        ]),
      ),
      assigned_to: Type.Optional(
        Type.Intersect([
          LegalHoldPolicyAssignedItemSchema,
          Type.Any({
            description:
              'The item that the legal hold policy\nis assigned to. Includes type and ID.',
          }),
        ]),
      ),
      assigned_by: Type.Optional(
        Type.Intersect([
          UserMiniSchema,
          Type.Any({ description: 'The user who created the legal hold policy\nassignment.' }),
        ]),
      ),
      assigned_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'When the legal hold policy assignment object was\ncreated.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      deleted_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            "When the assignment release request was sent.\n(Because it can take time for an assignment to fully\ndelete, this isn't quite the same time that the\nassignment is fully deleted). If null, Assignment\nwas not deleted.",
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      filter_fields: Type.Optional(
        Type.Array(LegalHoldPolicyAssignmentFilterFieldSchema, {
          description:
            'List of metadata template field filters. Only present when `assigned_to.type` is `metadata_template`.',
        }),
      ),
    }),
  ],
  {
    ref: 'LegalHoldPolicyAssignment',
    description:
      "Legal Hold Assignments are used to assign Legal Hold\nPolicies to an item type of: Users, Folders, Files, File Versions, Ownership, Interactions, or Metadata Templates.\n\nCreating a Legal Hold Assignment puts a hold\non the File-Versions that belong to the Assignment's\n'apply-to' entity.",
  },
)

export type LegalHoldPolicyAssignment = Static<typeof LegalHoldPolicyAssignmentSchema>

export const FileVersionLegalHoldSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for this file version legal hold.',
        examples: ['11446498'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('file_version_legal_hold', {
        description: 'The value will always be `file_version_legal_hold`.',
        examples: ['file_version_legal_hold'],
      }),
    ),
    file_version: Type.Optional(
      Type.Intersect([
        FileVersionMiniSchema,
        Type.Any({ description: 'The file version that is held.' }),
      ]),
    ),
    file: Type.Optional(
      Type.Intersect([
        FileMiniSchema,
        Type.Any({
          description:
            'The file for the file version held.\nNote that there is no guarantee that the current\nversion of this file is held.',
        }),
      ]),
    ),
    legal_hold_policy_assignments: Type.Optional(
      Type.Array(LegalHoldPolicyAssignmentSchema, {
        description: 'List of assignments contributing to this Hold.',
      }),
    ),
    deleted_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time that this File-Version-Legal-Hold was\ndeleted.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
  },
  {
    ref: 'FileVersionLegalHold',
    description: 'File version legal hold is an entity representing all\nholds on a File Version.',
  },
)

export type FileVersionLegalHold = Static<typeof FileVersionLegalHoldSchema>

export const FileVersionLegalHoldsSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
            Type.Null(),
          ]),
        ),
        prev_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the previous page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    Type.Object({
      entries: Type.Optional(
        Type.Array(FileVersionLegalHoldSchema, {
          description: 'A list of file version legal holds.',
        }),
      ),
    }),
  ],
  { ref: 'FileVersionLegalHolds', description: 'A list of file versions with legal holds.' },
)

export type FileVersionLegalHolds = Static<typeof FileVersionLegalHoldsSchema>

export const RetentionPolicyBaseSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier that represents a retention policy.',
      examples: ['12345'],
    }),
    type: Type.Literal('retention_policy', {
      description: 'The value will always be `retention_policy`.',
      examples: ['retention_policy'],
    }),
  },
  { ref: 'RetentionPolicy--Base', description: 'A base representation of a retention policy.' },
)

export type RetentionPolicyBase = Static<typeof RetentionPolicyBaseSchema>

export const RetentionPolicyMaxExtensionLengthResponseSchema = Type.Union(
  [Type.Literal('none'), Type.String({ pattern: '^[1-9]\\d*$' })],
  {
    ref: 'RetentionPolicyMaxExtensionLengthResponse',
    description:
      "The maximum extension length of the retention date.\nThis value specifies the duration in days for which\nthe retention date of the file under policy can be extended.\nIf the policy type is other than 'finite' or\nthe disposition action is other than 'permanently delete',\nor the maximum extension length is undefined,\nthis field will be set to 'none'.",
    examples: ['365'],
  },
)

export type RetentionPolicyMaxExtensionLengthResponse = Static<
  typeof RetentionPolicyMaxExtensionLengthResponseSchema
>

export const RetentionPolicyMiniSchema = Type.Intersect(
  [
    RetentionPolicyBaseSchema,
    Type.Object({
      policy_name: Type.Optional(
        Type.String({
          description: 'The name given to the retention policy.',
          examples: ['Some Policy Name'],
        }),
      ),
      retention_length: Type.Optional(
        Type.String({
          description:
            'The length of the retention policy. This value\nspecifies the duration in days that the retention\npolicy will be active for after being assigned to\ncontent.  If the policy has a `policy_type` of\n`indefinite`, the `retention_length` will also be\n`indefinite`.',
          examples: ['365'],
        }),
      ),
      disposition_action: Type.Optional(
        Type.Union([Type.Literal('permanently_delete'), Type.Literal('remove_retention')], {
          description:
            'The disposition action of the retention policy.\nThis action can be `permanently_delete`, which\nwill cause the content retained by the policy\nto be permanently deleted, or `remove_retention`,\nwhich will lift the retention policy from the content,\nallowing it to be deleted by users,\nonce the retention policy has expired.',
          examples: ['permanently_delete'],
        }),
      ),
      max_extension_length: Type.Optional(RetentionPolicyMaxExtensionLengthResponseSchema),
    }),
  ],
  {
    ref: 'RetentionPolicy--Mini',
    description:
      'A mini representation of a retention policy, used when\nnested within another resource.',
  },
)

export type RetentionPolicyMini = Static<typeof RetentionPolicyMiniSchema>

export const FileVersionRetentionSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for this file version retention.',
        examples: ['11446498'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('file_version_retention', {
        description: 'The value will always be `file_version_retention`.',
        examples: ['file_version_retention'],
      }),
    ),
    file_version: Type.Optional(
      Type.Intersect([
        FileVersionMiniSchema,
        Type.Any({ description: 'The file version this file version retention was\napplied to.' }),
      ]),
    ),
    file: Type.Optional(
      Type.Intersect([
        FileMiniSchema,
        Type.Any({ description: 'The file this file version retention was applied to.' }),
      ]),
    ),
    applied_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When this file version retention object was\ncreated.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    disposition_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the retention expires on this file\nversion retention.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    winning_retention_policy: Type.Optional(
      Type.Intersect([
        RetentionPolicyMiniSchema,
        Type.Any({
          description:
            'The winning retention policy applied to this file\nversion retention. A file version can have multiple\nretention policies applied.',
        }),
      ]),
    ),
  },
  {
    ref: 'FileVersionRetention',
    description:
      'A retention policy blocks permanent deletion of content\nfor a specified amount of time. Admins can apply policies to\nspecified folders, or an entire enterprise. A file version retention\nis a  record for a retained file version. To use this feature,\nyou must  have the manage retention policies scope enabled for your\nAPI key in your application management console.\n\n**Note**:\nFile retention API is now **deprecated**.\nTo get information about files and file versions under retention,\nsee [files under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-files-under-retention) or [file versions under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-file-versions-under-retention) endpoints.',
  },
)

export type FileVersionRetention = Static<typeof FileVersionRetentionSchema>

export const FileVersionRetentionsSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
            Type.Null(),
          ]),
        ),
        prev_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the previous page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    Type.Object({
      entries: Type.Optional(
        Type.Array(FileVersionRetentionSchema, {
          description: 'A list of file version retentions.',
        }),
      ),
    }),
  ],
  {
    ref: 'FileVersionRetentions',
    description:
      'A list of file version retentions.\n\n**Note**:\nFile retention API is now **deprecated**.\nTo get information about files and file versions under retention,\nsee [files under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-files-under-retention) or [file versions under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-file-versions-under-retention) endpoints.',
  },
)

export type FileVersionRetentions = Static<typeof FileVersionRetentionsSchema>

export const FileVersionsSchema = Type.Intersect(
  [
    Type.Object(
      {
        total_count: Type.Optional(
          Type.Integer({
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [5000],
          }),
        ),
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        offset: Type.Optional(
          Type.Integer({
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [2000],
          }),
        ),
        order: Type.Optional(
          Type.Array(
            Type.Object(
              {
                by: Type.Optional(
                  Type.String({ description: 'The field to order by.', examples: ['type'] }),
                ),
                direction: Type.Optional(
                  Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
                    description: 'The direction to order by, either ascending or descending.',
                    examples: ['ASC'],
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
    Type.Object({
      entries: Type.Optional(
        Type.Array(FileVersionFullSchema, { description: 'A list of file versions.' }),
      ),
    }),
  ],
  { ref: 'FileVersions', description: 'A list of file versions.' },
)

export type FileVersions = Static<typeof FileVersionsSchema>

export const FileVersionsOnHoldSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
            Type.Null(),
          ]),
        ),
        prev_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the previous page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    Type.Object({
      entries: Type.Optional(
        Type.Array(FileVersionSchema, { description: 'A list of file versions on hold.' }),
      ),
    }),
  ],
  {
    ref: 'FileVersionsOnHold',
    description: 'A list of files on hold for legal policy assignment.',
  },
)

export type FileVersionsOnHold = Static<typeof FileVersionsOnHoldSchema>

export const FolderFullSchema = Type.Intersect(
  [
    FolderSchema,
    Type.Object({
      sync_state: Type.Optional(
        Type.Union(
          [Type.Literal('synced'), Type.Literal('not_synced'), Type.Literal('partially_synced')],
          {
            description:
              "Specifies whether a folder should be synced to a\nuser's device or not. This is used by Box Sync\n(discontinued) and is not used by Box Drive.",
            examples: ['synced'],
          },
        ),
      ),
      has_collaborations: Type.Optional(
        Type.Boolean({
          description: 'Specifies if this folder has any other collaborators.',
          examples: [true],
        }),
      ),
      permissions: Type.Optional(
        Type.Intersect([
          Type.Intersect(
            [
              Type.Object(
                {
                  can_delete: Type.Boolean({
                    description: 'Specifies if the current user can delete this item.',
                    examples: [true],
                  }),
                  can_download: Type.Boolean({
                    description: 'Specifies if the current user can download this item.',
                    examples: [true],
                  }),
                  can_invite_collaborator: Type.Boolean({
                    description:
                      'Specifies if the current user can invite new\nusers to collaborate on this item, and if the user can\nupdate the role of a user already collaborated on this\nitem.',
                    examples: [true],
                  }),
                  can_rename: Type.Boolean({
                    description: 'Specifies if the user can rename this item.',
                    examples: [true],
                  }),
                  can_set_share_access: Type.Boolean({
                    description:
                      'Specifies if the user can change the access level of an\nexisting shared link on this item.',
                    examples: [true],
                  }),
                  can_share: Type.Boolean({
                    description: 'Specifies if the user can create a shared link for this item.',
                    examples: [true],
                  }),
                },
                { description: 'The permissions that the authenticated user has for an item.' },
              ),
              Type.Object({
                can_upload: Type.Optional(
                  Type.Boolean({
                    description: 'Specifies if the user can upload into this folder.',
                    examples: [true],
                  }),
                ),
                can_apply_watermark: Type.Optional(
                  Type.Boolean({
                    description:
                      'Specifies if the user can apply a watermark to this folder and its contents.',
                    examples: [true],
                  }),
                ),
              }),
            ],
            { description: 'The permissions that the authenticated user has for a folder.' },
          ),
          Type.Any({
            description: 'Describes the permissions that the current user has\nfor this folder.',
          }),
          Type.Any(),
        ]),
      ),
      tags: Type.Optional(
        Type.Intersect([
          Type.Array(Type.String(), {
            minItems: 1,
            maxItems: 100,
            description:
              "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
            examples: [['approved']],
          }),
          Type.Any(),
        ]),
      ),
      can_non_owners_invite: Type.Optional(
        Type.Intersect([
          Type.Boolean({
            description:
              'Specifies if users who are not the owner\nof the folder can invite new collaborators to the folder.',
            examples: [true],
          }),
          Type.Any(),
        ]),
      ),
      is_externally_owned: Type.Optional(
        Type.Boolean({
          description:
            'Specifies if this folder is owned by a user outside of the\nauthenticated enterprise.',
          examples: [true],
        }),
      ),
      metadata: Type.Optional(
        Type.Intersect([
          Type.Record(
            Type.String(),
            Type.Record(Type.String(), MetadataFullSchema, {
              description:
                'A list of metadata instances, nested within key-value pairs of their `scope`\nand `templateKey`.',
              examples: [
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
            {
              description:
                'A list of metadata instances, nested within key-value pairs of their `scope`\nand `templateKey`.\n\nTo access the metadata for a file or folder, first use the\nmetadata endpoints to determine the metadata templates available to your\nenterprise.\n\nThen use the `GET /files/:id` or `GET /folder/:id`\nendpoint with the `fields` query parameter to get\nthe metadata by ID.\n\nTo request a metadata instance for a particular `scope` and `templateKey`\nuse the following format for the `fields` parameter:\n`metadata.<scope>.<templateKey>`\n\nFor example, `?fields=metadata.enterprise_27335.marketingCollateral`.',
              examples: [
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
            },
          ),
          Type.Any({
            description:
              'An object containing the metadata instances that have been\nattached to this folder.\n\nEach metadata instance is uniquely identified by its `scope` and\n`templateKey`. There can only be one instance of any metadata\ntemplate attached to each folder. Each metadata instance is nested\nwithin an object with the `templateKey` as the key, which again\nitself is nested in an object with the `scope` as the key.',
          }),
        ]),
      ),
      is_collaboration_restricted_to_enterprise: Type.Optional(
        Type.Intersect([
          Type.Boolean({
            description:
              'Specifies if new invites to this folder are restricted to users\nwithin the enterprise. This does not affect existing\ncollaborations.',
            examples: [true],
          }),
          Type.Any(),
        ]),
      ),
      allowed_shared_link_access_levels: Type.Optional(
        Type.Array(
          Type.Union(
            [Type.Literal('open'), Type.Literal('company'), Type.Literal('collaborators')],
            { description: 'The access level for a shared link.', examples: ['open'] },
          ),
          {
            description:
              'The shared link access levels the authenticated user is allowed to\nuse when creating or updating a shared link for this folder.\n\nThe list depends on item policy and user authorization. For some\nfolders, like the root folder, this is always empty as sharing is\nnot allowed at that level.',
            examples: [['open']],
          },
        ),
      ),
      allowed_invitee_roles: Type.Optional(
        Type.Array(
          Type.Union([
            Type.Literal('editor'),
            Type.Literal('viewer'),
            Type.Literal('previewer'),
            Type.Literal('uploader'),
            Type.Literal('previewer uploader'),
            Type.Literal('viewer uploader'),
            Type.Literal('co-owner'),
          ]),
          {
            description:
              'A list of the types of roles that user can be invited at\nwhen sharing this folder.',
            examples: [['editor']],
          },
        ),
      ),
      watermark_info: Type.Optional(
        Type.Intersect([
          Type.Object(
            {
              is_watermarked: Type.Optional(
                Type.Boolean({
                  description: 'Specifies if this item has a watermark applied.',
                  examples: [true],
                }),
              ),
              is_watermark_inherited: Type.Optional(
                Type.Boolean({
                  description:
                    'Specifies if the watermark is inherited from any parent folder in the hierarchy.',
                  examples: [false],
                }),
              ),
              is_watermarked_by_access_policy: Type.Optional(
                Type.Boolean({
                  description: 'Specifies if the watermark is enforced by an access policy.',
                  examples: [false],
                }),
              ),
            },
            { description: 'Details about the watermark applied to this item.' },
          ),
          Type.Any({ description: 'Details about the watermark applied to this folder.' }),
          Type.Any(),
        ]),
      ),
      is_accessible_via_shared_link: Type.Optional(
        Type.Boolean({
          description:
            'Specifies if the folder can be accessed\nwith the direct shared link or a shared link\nto a parent folder.',
          examples: [true],
        }),
      ),
      can_non_owners_view_collaborators: Type.Optional(
        Type.Boolean({
          description:
            'Specifies if collaborators who are not owners\nof this folder are restricted from viewing other\ncollaborations on this folder.\n\nIt also restricts non-owners from inviting new\ncollaborators.',
          examples: [true],
        }),
      ),
      classification: Type.Optional(
        Type.Union([
          Type.Intersect([
            Type.Object(
              {
                name: Type.Optional(
                  Type.String({
                    description: 'The name of the classification.',
                    examples: ['Top Secret'],
                  }),
                ),
                definition: Type.Optional(
                  Type.String({
                    description: 'An explanation of the meaning of this classification.',
                    examples: ['Content that should not be shared outside the company.'],
                  }),
                ),
                color: Type.Optional(
                  Type.String({
                    description:
                      'The color that is used to display the\nclassification label in a user-interface. Colors are defined by the admin\nor co-admin who created the classification in the Box web app.',
                    examples: ['#FF0000'],
                  }),
                ),
              },
              { description: 'The classification applied to an item.' },
            ),
            Type.Any({ description: 'Details about the classification applied to this folder.' }),
          ]),
          Type.Null(),
        ]),
      ),
      is_associated_with_app_item: Type.Optional(
        Type.Boolean({
          description:
            'This field will return true if the folder or any ancestor of the\nfolder is associated with at least one app item. Note that this will\nreturn true even if the context user does not have access to the\napp item(s) associated with the folder.',
          examples: [true],
        }),
      ),
      collections: Type.Optional(
        Type.Array(CollectionSchema, {
          description:
            'The collections that this folder belongs to.\n\nFor more information, see the\n[collections guide](https://developer.box.com/guides/collections).',
        }),
      ),
    }),
  ],
  {
    ref: 'Folder--Full',
    description:
      'A full representation of a folder, as can be returned from any\nfolder API endpoints by default.',
  },
)

export type FolderFull = Static<typeof FolderFullSchema>

export const FolderLockSchema = Type.Object(
  {
    folder: Type.Optional(
      Type.Intersect([
        FolderMiniSchema,
        Type.Any({ description: 'The folder that the lock applies to.' }),
      ]),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for this folder lock.',
        examples: ['12345678'],
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The object type, always `folder_lock`.',
        examples: ['folder_lock'],
      }),
    ),
    created_by: Type.Optional(
      Type.Intersect([
        UserBaseSchema,
        Type.Any({ description: 'The user or group that created the lock.' }),
      ]),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the folder lock object was created.',
        examples: ['2020-09-14T23:12:53Z'],
      }),
    ),
    locked_operations: Type.Optional(
      Type.Object(
        {
          move: Type.Boolean({
            description: 'Whether moving the folder is restricted.',
            examples: [true],
          }),
          delete: Type.Boolean({
            description: 'Whether deleting the folder is restricted.',
            examples: [true],
          }),
        },
        {
          description:
            'The operations that have been locked. Currently the `move`\nand `delete` operations cannot be locked separately, and both need to be\nset to `true`.',
        },
      ),
    ),
    lock_type: Type.Optional(
      Type.String({ description: 'The lock type, always `freeze`.', examples: ['freeze'] }),
    ),
  },
  {
    ref: 'FolderLock',
    description:
      'Folder locks define access restrictions placed by folder owners\nto prevent specific folders from being moved or deleted.',
  },
)

export type FolderLock = Static<typeof FolderLockSchema>

export const FolderLocksSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(FolderLockSchema, { description: 'A list of folder locks.' }),
    ),
    limit: Type.Optional(
      Type.String({
        description:
          'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
        examples: ['1000'],
      }),
    ),
    next_marker: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The marker for the start of the next page of results.',
          examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'FolderLocks', description: 'A list of folder locks.' },
)

export type FolderLocks = Static<typeof FolderLocksSchema>

export const FolderReferenceSchema = Type.Object(
  {
    type: Type.Literal('folder', {
      description: 'The value will always be `folder`.',
      examples: ['folder'],
    }),
    id: Type.String({ description: 'ID of the folder.', examples: ['42037322'] }),
  },
  { ref: 'FolderReference', description: 'Folder reference.' },
)

export type FolderReference = Static<typeof FolderReferenceSchema>

export const GroupSchema = Type.Intersect(
  [
    GroupMiniSchema,
    Type.Object({
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'When the group object was created.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      modified_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'When the group object was last modified.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
    }),
  ],
  {
    ref: 'Group',
    description:
      'A standard representation of a group, as returned from any\ngroup API endpoints by default.',
  },
)

export type Group = Static<typeof GroupSchema>

export const GroupFullSchema = Type.Intersect(
  [
    GroupSchema,
    Type.Object({
      provenance: Type.Optional(
        Type.String({
          maxLength: 255,
          description:
            'Keeps track of which external source this group is\ncoming from (e.g. "Active Directory", "Google Groups",\n"Facebook Groups").  Setting this will\nalso prevent Box users from editing the group name\nand its members directly via the Box web application.\nThis is desirable for one-way syncing of groups.',
          examples: ['Active Directory'],
        }),
      ),
      external_sync_identifier: Type.Optional(
        Type.String({
          description:
            'An arbitrary identifier that can be used by\nexternal group sync tools to link this Box Group to\nan external group. Example values of this field\ncould be an Active Directory Object ID or a Google\nGroup ID.  We recommend you use of this field in\norder to avoid issues when group names are updated in\neither Box or external systems.',
          examples: ['AD:123456'],
        }),
      ),
      description: Type.Optional(
        Type.String({
          maxLength: 255,
          description: 'Human readable description of the group.',
          examples: ['Support Group - as imported from Active Directory'],
        }),
      ),
      invitability_level: Type.Optional(
        Type.Union(
          [
            Type.Literal('admins_only'),
            Type.Literal('admins_and_members'),
            Type.Literal('all_managed_users'),
          ],
          {
            description:
              "Specifies who can invite the group to collaborate\non items.\n\nWhen set to `admins_only` the enterprise admin, co-admins,\nand the group's admin can invite the group.\n\nWhen set to `admins_and_members` all the admins listed\nabove and group members can invite the group.\n\nWhen set to `all_managed_users` all managed users in the\nenterprise can invite the group.",
            examples: ['admins_only'],
          },
        ),
      ),
      member_viewability_level: Type.Optional(
        Type.Union(
          [
            Type.Literal('admins_only'),
            Type.Literal('admins_and_members'),
            Type.Literal('all_managed_users'),
          ],
          {
            description:
              "Specifies who can view the members of the group\n(Get Memberships for Group).\n\n* `admins_only` - the enterprise admin, co-admins, group's\n  group admin.\n* `admins_and_members` - all admins and group members.\n* `all_managed_users` - all managed users in the\n  enterprise.",
            examples: ['admins_only'],
          },
        ),
      ),
      permissions: Type.Optional(
        Type.Intersect([
          Type.Object(
            {
              can_invite_as_collaborator: Type.Optional(
                Type.Boolean({
                  description:
                    'Specifies if the user can invite the group to collaborate on any items.',
                  examples: [true],
                }),
              ),
            },
            { description: 'The permissions that the authenticated user has for a group.' },
          ),
          Type.Any({
            description: 'Describes the permissions that the current user has\nfor this group.',
          }),
        ]),
      ),
    }),
  ],
  {
    ref: 'Group--Full',
    description:
      'Groups contain a set of users, and can be used in place of\nusers in some operations, such as collaborations.',
  },
)

export type GroupFull = Static<typeof GroupFullSchema>

export const GroupMembershipSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for this group membership.',
        examples: ['11446498'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('group_membership', {
        description: 'The value will always be `group_membership`.',
        examples: ['group_membership'],
      }),
    ),
    user: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({ description: 'The user that the membership applies to.' }),
      ]),
    ),
    group: Type.Optional(
      Type.Intersect([
        GroupMiniSchema,
        Type.Any({ description: 'The group that the membership applies to.' }),
      ]),
    ),
    role: Type.Optional(
      Type.Union([Type.Literal('member'), Type.Literal('admin')], {
        description: 'The role of the user in the group.',
        examples: ['member'],
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time this membership was created.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    modified_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time this membership was last modified.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
  },
  {
    ref: 'GroupMembership',
    description: 'Membership is used to signify that a user is part of a\ngroup.',
  },
)

export type GroupMembership = Static<typeof GroupMembershipSchema>

export const GroupMembershipsSchema = Type.Intersect(
  [
    Type.Object(
      {
        total_count: Type.Optional(
          Type.Integer({
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [5000],
          }),
        ),
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        offset: Type.Optional(
          Type.Integer({
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [2000],
          }),
        ),
        order: Type.Optional(
          Type.Array(
            Type.Object(
              {
                by: Type.Optional(
                  Type.String({ description: 'The field to order by.', examples: ['type'] }),
                ),
                direction: Type.Optional(
                  Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
                    description: 'The direction to order by, either ascending or descending.',
                    examples: ['ASC'],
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
    Type.Object({
      entries: Type.Optional(
        Type.Array(GroupMembershipSchema, { description: 'A list of group memberships.' }),
      ),
    }),
  ],
  { ref: 'GroupMemberships', description: 'A list of group memberships.' },
)

export type GroupMemberships = Static<typeof GroupMembershipsSchema>

export const GroupsSchema = Type.Intersect(
  [
    Type.Object(
      {
        total_count: Type.Optional(
          Type.Integer({
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [5000],
          }),
        ),
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        offset: Type.Optional(
          Type.Integer({
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [2000],
          }),
        ),
        order: Type.Optional(
          Type.Array(
            Type.Object(
              {
                by: Type.Optional(
                  Type.String({ description: 'The field to order by.', examples: ['type'] }),
                ),
                direction: Type.Optional(
                  Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
                    description: 'The direction to order by, either ascending or descending.',
                    examples: ['ASC'],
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
    Type.Object({
      entries: Type.Optional(Type.Array(GroupFullSchema, { description: 'A list of groups.' })),
    }),
  ],
  { ref: 'Groups', description: 'A list of groups.' },
)

export type Groups = Static<typeof GroupsSchema>

export const IntegrationMappingBaseSchema = Type.Object(
  {
    id: Type.String({
      description:
        'A unique identifier of a folder mapping\n(part of a composite key together\nwith `integration_type`).',
      examples: ['12345'],
    }),
    type: Type.Literal('integration_mapping', {
      description: 'Mapping type.',
      examples: ['integration_mapping'],
    }),
  },
  {
    ref: 'IntegrationMappingBase',
    description: 'A base representation of an\nintegration mapping object.',
  },
)

export type IntegrationMappingBase = Static<typeof IntegrationMappingBaseSchema>

export const IntegrationMappingSlackOptionsSchema = Type.Object(
  {
    is_access_management_disabled: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether or not channel member\naccess to the underlying box item\nshould be automatically managed.\nDepending on type of channel, access is managed\nthrough creating collaborations or shared links.',
        examples: [true],
      }),
    ),
  },
  {
    ref: 'IntegrationMappingSlackOptions',
    description: 'The schema for an integration mapping options object for Slack type.',
  },
)

export type IntegrationMappingSlackOptions = Static<typeof IntegrationMappingSlackOptionsSchema>

export const UserIntegrationMappingsSchema = Type.Intersect(
  [
    UserBaseSchema,
    Type.Object({
      name: Type.Optional(
        Type.String({
          maxLength: 50,
          description: 'The display name of this user.',
          examples: ['Aaron Levie'],
        }),
      ),
      login: Type.Optional(
        Type.String({
          format: 'email',
          description: 'The primary email address of this user.',
          examples: ['ceo@example.com'],
        }),
      ),
    }),
  ],
  {
    ref: 'UserIntegrationMappings',
    description:
      'A user representation for integration mappings\nAPI purposes. Fields name and login are not required.',
  },
)

export type UserIntegrationMappings = Static<typeof UserIntegrationMappingsSchema>

export const IntegrationMappingPartnerItemSlackSchema = Type.Object(
  {
    type: Type.Literal('channel', {
      description: 'Type of the mapped item referenced in `id`.',
      examples: ['channel'],
    }),
    id: Type.String({
      description: 'ID of the mapped item (of type referenced in `type`).',
      examples: ['C12378991223'],
    }),
    slack_workspace_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'ID of the Slack workspace with which the item is associated. Use this parameter if Box for Slack is installed at a workspace level. Do not use `slack_org_id` at the same time.',
          examples: ['T12352314'],
        }),
        Type.Null(),
      ]),
    ),
    slack_org_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'ID of the Slack org with which the item is associated. Use this parameter if Box for Slack is installed at the org level. Do not use `slack_workspace_id` at the same time.',
          examples: ['E1234567'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'IntegrationMappingPartnerItemSlack',
    description:
      'The schema for an integration mapping mapped item object for type Slack.\n\nDepending if Box for Slack is installed at the org or workspace level,\nprovide **either** `slack_org_id` **or** `slack_workspace_id`.\nDo not use both parameters at the same time.',
  },
)

export type IntegrationMappingPartnerItemSlack = Static<
  typeof IntegrationMappingPartnerItemSlackSchema
>

export const IntegrationMappingSchema = Type.Intersect(
  [
    IntegrationMappingBaseSchema,
    Type.Object({
      integration_type: Type.Optional(
        Type.Literal('slack', {
          description:
            'Identifies the Box partner app,\nwith which the mapping is associated.\nCurrently only supports Slack.\n(part of the composite key together with `id`).',
          examples: ['slack'],
        }),
      ),
      is_manually_created: Type.Optional(
        Type.Boolean({
          description:
            'Identifies whether the mapping has\nbeen manually set\n(as opposed to being automatically created).',
          examples: [true],
        }),
      ),
      options: Type.Optional(IntegrationMappingSlackOptionsSchema),
      created_by: Type.Optional(UserIntegrationMappingsSchema),
      modified_by: Type.Optional(UserIntegrationMappingsSchema),
      partner_item: Type.Optional(IntegrationMappingPartnerItemSlackSchema),
      box_item: Type.Optional(FolderMiniSchema),
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'When the integration mapping object was created.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      modified_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'When the integration mapping object was last modified.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
    }),
  ],
  {
    ref: 'IntegrationMapping',
    description: 'A Slack specific representation of an integration\nmapping object.',
  },
)

export type IntegrationMapping = Static<typeof IntegrationMappingSchema>

export const IntegrationMappingBoxItemSlackSchema = Type.Object(
  {
    type: Type.Literal('folder', {
      description: 'Type of the mapped item referenced in `id`.',
      examples: ['folder'],
    }),
    id: Type.String({
      description: 'ID of the mapped item (of type referenced in `type`).',
      examples: ['1234567891'],
    }),
  },
  {
    ref: 'IntegrationMappingBoxItemSlack',
    description: 'The schema for an integration mapping Box item object for type Slack.',
  },
)

export type IntegrationMappingBoxItemSlack = Static<typeof IntegrationMappingBoxItemSlackSchema>

export const IntegrationMappingPartnerItemTeamsSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('channel'), Type.Literal('team')], {
      description: 'Type of the mapped item referenced in `id`.',
      examples: ['channel'],
    }),
    id: Type.String({
      description: 'ID of the mapped item (of type referenced in `type`).',
      examples: ['19%ABCD-Avgfggkggyftdtfgghjhkhkhh%40thread:tacv2'],
    }),
    tenant_id: Type.String({
      description: 'ID of the tenant that is registered with Microsoft Teams.',
      examples: ['abcd-defg-1235-7890'],
    }),
  },
  {
    ref: 'IntegrationMappingPartnerItemTeams',
    description: 'The schema for an integration mapping mapped item object for type Teams.',
  },
)

export type IntegrationMappingPartnerItemTeams = Static<
  typeof IntegrationMappingPartnerItemTeamsSchema
>

export const IntegrationMappingPartnerItemTeamsCreateRequestSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('channel'), Type.Literal('team')], {
      description: 'Type of the mapped item referenced in `id`.',
      examples: ['channel'],
    }),
    id: Type.String({
      description: 'ID of the mapped item (of type referenced in `type`).',
      examples: ['19%ABCD-Avgfggkggyftdtfgghjhkhkhh%40thread:tacv2'],
    }),
    tenant_id: Type.String({
      description: 'ID of the tenant that is registered with Microsoft Teams.',
      examples: ['abcd-defg-1235-7890'],
    }),
    team_id: Type.String({
      description: 'ID of the team that is registered with Microsoft Teams.',
      examples: ['hjgjgjg-bhhj-564a-b643-hghgj685u'],
    }),
  },
  {
    ref: 'IntegrationMappingPartnerItemTeamsCreateRequest',
    description: 'The schema for an integration mapping mapped item object for type Teams.',
  },
)

export type IntegrationMappingPartnerItemTeamsCreateRequest = Static<
  typeof IntegrationMappingPartnerItemTeamsCreateRequestSchema
>

export const IntegrationMappingsSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    Type.Object({
      entries: Type.Optional(
        Type.Array(IntegrationMappingSchema, { description: 'A list of integration mappings.' }),
      ),
    }),
  ],
  { ref: 'IntegrationMappings', description: 'A list of integration mapping\nobjects.' },
)

export type IntegrationMappings = Static<typeof IntegrationMappingsSchema>

export const IntegrationMappingSlackCreateRequestSchema = Type.Object(
  {
    partner_item: IntegrationMappingPartnerItemSlackSchema,
    box_item: IntegrationMappingBoxItemSlackSchema,
    options: Type.Optional(IntegrationMappingSlackOptionsSchema),
  },
  {
    ref: 'IntegrationMappingSlackCreateRequest',
    description: 'A request to create a Slack Integration Mapping object.',
  },
)

export type IntegrationMappingSlackCreateRequest = Static<
  typeof IntegrationMappingSlackCreateRequestSchema
>

export const IntegrationMappingTeamsSchema = Type.Intersect(
  [
    IntegrationMappingBaseSchema,
    Type.Object({
      integration_type: Type.Optional(
        Type.Literal('teams', {
          description:
            'Identifies the Box partner app,\nwith which the mapping is associated.\nSupports Slack and Teams.\n(part of the composite key together with `id`).',
          examples: ['teams'],
        }),
      ),
      is_overridden_by_manual_mapping: Type.Optional(
        Type.Boolean({
          description:
            'Identifies whether the mapping has\nbeen manually set by the team owner from UI for channels\n(as opposed to being automatically created).',
          examples: [true],
        }),
      ),
      partner_item: Type.Optional(IntegrationMappingPartnerItemTeamsSchema),
      box_item: Type.Optional(
        Type.Intersect([
          FolderReferenceSchema,
          Type.Any({
            description:
              'The Box folder, to which the object from the\npartner app domain (referenced in `partner_item_id`) is mapped.',
          }),
        ]),
      ),
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'When the integration mapping object was created.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      modified_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'When the integration mapping object was last modified.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
    }),
  ],
  {
    ref: 'IntegrationMappingTeams',
    description: 'A Microsoft Teams specific representation of an integration\nmapping object.',
  },
)

export type IntegrationMappingTeams = Static<typeof IntegrationMappingTeamsSchema>

export const IntegrationMappingsTeamsSchema = Type.Object({
  entries: Type.Optional(
    Type.Array(IntegrationMappingTeamsSchema, { description: 'A list of integration mappings.' }),
  ),
})

export type IntegrationMappingsTeams = Static<typeof IntegrationMappingsTeamsSchema>

export const IntegrationMappingTeamsCreateRequestSchema = Type.Object(
  {
    partner_item: IntegrationMappingPartnerItemTeamsCreateRequestSchema,
    box_item: Type.Intersect([
      FolderReferenceSchema,
      Type.Any({
        description:
          'The Box folder, to which the object from the\npartner app domain (referenced in `partner_item_id`) is mapped.',
      }),
    ]),
  },
  {
    ref: 'IntegrationMappingTeamsCreateRequest',
    description: 'A request to create a Teams Integration Mapping object.',
  },
)

export type IntegrationMappingTeamsCreateRequest = Static<
  typeof IntegrationMappingTeamsCreateRequestSchema
>

export const InviteSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for this invite.',
      examples: ['11446498'],
    }),
    type: Type.Literal('invite', {
      description: 'The value will always be `invite`.',
      examples: ['invite'],
    }),
    invited_to: Type.Optional(
      Type.Object(
        {
          id: Type.Optional(
            Type.String({
              description: 'The unique identifier for this enterprise.',
              examples: ['11446498'],
            }),
          ),
          type: Type.Optional(
            Type.Literal('enterprise', {
              description: 'The value will always be `enterprise`.',
              examples: ['enterprise'],
            }),
          ),
          name: Type.Optional(
            Type.String({ description: 'The name of the enterprise.', examples: ['Acme Inc.'] }),
          ),
        },
        { description: 'A representation of a Box enterprise.' },
      ),
    ),
    actionable_by: Type.Optional(UserMiniSchema),
    invited_by: Type.Optional(UserMiniSchema),
    status: Type.Optional(
      Type.String({ description: 'The status of the invite.', examples: ['pending'] }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the invite was created.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    modified_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the invite was modified.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    auto_roll_in_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The date and time when the user is added to the enterprise\nautomatically, or `null` if the user has to accept the invite.',
          examples: ['2012-12-26T00:00:00-08:00'],
        }),
        Type.Null(),
      ]),
    ),
    is_auto_roll_in: Type.Optional(
      Type.Boolean({
        description:
          'Whether the user is added to the enterprise automatically, without\nhaving to accept the invite. When `true`, `auto_roll_in_at` contains\nthe date and time of the roll-in.',
        examples: [true],
      }),
    ),
  },
  { ref: 'Invite', description: 'An invite for a user to an enterprise.' },
)

export type Invite = Static<typeof InviteSchema>

export const ItemsOffsetPaginatedSchema = Type.Intersect(
  [
    Type.Object(
      {
        total_count: Type.Optional(
          Type.Integer({
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [5000],
          }),
        ),
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        offset: Type.Optional(
          Type.Integer({
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [2000],
          }),
        ),
        order: Type.Optional(
          Type.Array(
            Type.Object(
              {
                by: Type.Optional(
                  Type.String({ description: 'The field to order by.', examples: ['type'] }),
                ),
                direction: Type.Optional(
                  Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
                    description: 'The direction to order by, either ascending or descending.',
                    examples: ['ASC'],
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
    Type.Object({
      entries: Type.Optional(
        Type.Array(ItemSchema, { description: 'The items in this collection.' }),
      ),
    }),
  ],
  {
    ref: 'ItemsOffsetPaginated',
    description: 'A list of files, folders, and web links in\ntheir mini representation.',
  },
)

export type ItemsOffsetPaginated = Static<typeof ItemsOffsetPaginatedSchema>

export const KeywordSkillCardSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The optional date and time this card was created at.',
        examples: ['2018-04-13T13:53:23-07:00'],
      }),
    ),
    type: Type.Literal('skill_card', {
      description: 'The value will always be `skill_card`.',
      examples: ['skill_card'],
    }),
    skill_card_type: Type.Literal('keyword', {
      description: 'The value will always be `keyword`.',
      examples: ['keyword'],
    }),
    skill_card_title: Type.Optional(
      Type.Object(
        {
          code: Type.Optional(
            Type.String({
              description: 'An optional identifier for the title.',
              examples: ['labels'],
            }),
          ),
          message: Type.String({
            description: 'The actual title to show in the UI.',
            examples: ['Labels'],
          }),
        },
        { description: 'The title of the card.' },
      ),
    ),
    skill: Type.Object(
      {
        type: Type.Literal('service', {
          description: 'The value will always be `service`.',
          examples: ['service'],
        }),
        id: Type.String({
          description:
            'A custom identifier that represent the service that\napplied this metadata.',
          examples: ['image-recognition-service'],
        }),
      },
      { description: 'The service that applied this metadata.' },
    ),
    invocation: Type.Object(
      {
        type: Type.Literal('skill_invocation', {
          description: 'The value will always be `skill_invocation`.',
          examples: ['skill_invocation'],
        }),
        id: Type.String({
          description:
            'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
          examples: ['image-recognition-service-123'],
        }),
      },
      {
        description:
          'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
      },
    ),
    entries: Type.Array(
      Type.Object(
        {
          text: Type.Optional(
            Type.String({ description: 'The text of the keyword.', examples: ['keyword1'] }),
          ),
        },
        { description: 'An entry in the `entries` attribute of a metadata card.' },
      ),
      { description: 'A list of entries in the metadata card.' },
    ),
  },
  { ref: 'KeywordSkillCard', description: 'A skill card that contains a set of keywords.' },
)

export type KeywordSkillCard = Static<typeof KeywordSkillCardSchema>

export const LegalHoldPolicySchema = Type.Intersect(
  [
    LegalHoldPolicyMiniSchema,
    Type.Object({
      policy_name: Type.Optional(
        Type.String({
          maxLength: 254,
          description: 'Name of the legal hold policy.',
          examples: ['Policy 4'],
        }),
      ),
      description: Type.Optional(
        Type.String({
          maxLength: 500,
          description:
            'Description of the legal hold policy. Optional\nproperty with a 500 character limit.',
          examples: ['Postman created policy'],
        }),
      ),
      status: Type.Optional(
        Type.Union(
          [
            Type.Literal('active'),
            Type.Literal('applying'),
            Type.Literal('releasing'),
            Type.Literal('released'),
          ],
          {
            description:
              "Possible values:\n* 'active' - the policy is not in a transition state.\n* 'applying' - that the policy is in the process of\n  being applied.\n* 'releasing' - that the process is in the process\n  of being released.\n* 'released' - the policy is no longer active.",
            examples: ['active'],
          },
        ),
      ),
      assignment_counts: Type.Optional(
        Type.Object(
          {
            user: Type.Optional(
              Type.Integer({
                description:
                  'The number of users this policy is applied to with the `access` type assignment.',
                examples: [1],
              }),
            ),
            folder: Type.Optional(
              Type.Integer({
                description: 'The number of folders this policy is applied to.',
                examples: [2],
              }),
            ),
            file: Type.Optional(
              Type.Integer({
                description: 'The number of files this policy is applied to.',
                examples: [3],
              }),
            ),
            file_version: Type.Optional(
              Type.Integer({
                description: 'The number of file versions this policy is applied to.',
                examples: [4],
              }),
            ),
            ownership: Type.Optional(
              Type.Integer({
                description:
                  'The number of users this policy is applied to with the `ownership` type assignment.',
                examples: [5],
              }),
            ),
            interactions: Type.Optional(
              Type.Integer({
                description:
                  'The number of users this policy is applied to with the `interactions` type assignment.',
                examples: [6],
              }),
            ),
            metadata_template: Type.Optional(
              Type.Integer({
                description: 'The number of metadata templates this policy is applied to.',
                examples: [1],
              }),
            ),
          },
          { description: 'Counts of assignments within a legal hold policy by item type.' },
        ),
      ),
      created_by: Type.Optional(
        Type.Intersect([
          UserMiniSchema,
          Type.Any({ description: 'The user who created the legal hold policy object.' }),
        ]),
      ),
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'When the legal hold policy object was created.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      modified_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'When the legal hold policy object was modified.\nDoes not update when assignments are added or removed.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      deleted_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            "When the policy release request was sent. (Because\nit can take time for a policy to fully delete, this\nisn't quite the same time that the policy is fully deleted).\n\nIf `null`, the policy was not deleted.",
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      filter_started_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'User-specified, optional date filter applies to\nCustodian assignments only.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      filter_ended_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'User-specified, optional date filter applies to\nCustodian assignments only.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      release_notes: Type.Optional(
        Type.String({
          maxLength: 500,
          description: 'Optional notes about why the policy was created.',
          examples: ['Example'],
        }),
      ),
    }),
  ],
  {
    ref: 'LegalHoldPolicy',
    description:
      'Legal Hold Policy information describes the basic\ncharacteristics of the Policy, such as name, description,\nand filter dates.',
  },
)

export type LegalHoldPolicy = Static<typeof LegalHoldPolicySchema>

export const LegalHoldPoliciesSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
            Type.Null(),
          ]),
        ),
        prev_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the previous page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    Type.Object({
      entries: Type.Optional(
        Type.Array(LegalHoldPolicySchema, { description: 'A list of legal hold policies.' }),
      ),
    }),
  ],
  { ref: 'LegalHoldPolicies', description: 'A list of legal hold policies.' },
)

export type LegalHoldPolicies = Static<typeof LegalHoldPoliciesSchema>

export const LegalHoldPolicyAssignmentsSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
            Type.Null(),
          ]),
        ),
        prev_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the previous page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    Type.Object({
      entries: Type.Optional(
        Type.Array(LegalHoldPolicyAssignmentSchema, {
          description: 'A list of legal hold\npolicy assignments.',
        }),
      ),
    }),
  ],
  { ref: 'LegalHoldPolicyAssignments', description: 'A list of legal hold policies assignments.' },
)

export type LegalHoldPolicyAssignments = Static<typeof LegalHoldPolicyAssignmentsSchema>

export const MetadataCascadePolicySchema = Type.Object(
  {
    id: Type.String({
      description: 'The ID of the metadata cascade policy object.',
      examples: ['6fd4ff89-8fc1-42cf-8b29-1890dedd26d7'],
    }),
    type: Type.Literal('metadata_cascade_policy', {
      description: 'The value will always be `metadata_cascade_policy`.',
      examples: ['metadata_cascade_policy'],
    }),
    owner_enterprise: Type.Optional(
      Type.Object(
        {
          type: Type.Optional(
            Type.Literal('enterprise', {
              description: 'The value will always be `enterprise`.',
              examples: ['enterprise'],
            }),
          ),
          id: Type.Optional(
            Type.String({
              description: 'The ID of the enterprise that owns the policy.',
              examples: ['690678'],
            }),
          ),
        },
        { description: 'The enterprise that owns this policy.' },
      ),
    ),
    parent: Type.Optional(
      Type.Object(
        {
          type: Type.Optional(
            Type.Literal('folder', {
              description: 'The value will always be `folder`.',
              examples: ['folder'],
            }),
          ),
          id: Type.Optional(
            Type.String({
              description: 'The ID of the folder the policy is applied to.',
              examples: ['1234567'],
            }),
          ),
        },
        { description: 'Represent the folder the policy is applied to.' },
      ),
    ),
    scope: Type.Optional(
      Type.String({
        description:
          'The scope of the metadata cascade policy can either be `global` or\n`enterprise_*`. The `global` scope is used for policies that are\navailable to any Box enterprise. The `enterprise_*` scope represents\npolicies that have been created within a specific enterprise, where `*`\nwill be the ID of that enterprise.',
        examples: ['enterprise_123456'],
      }),
    ),
    templateKey: Type.Optional(
      Type.String({
        description:
          "The key of the template that is cascaded down to the folder's\nchildren.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: https://developer.box.com/reference/get-metadata-templates-enterprise\n[file]: https://developer.box.com/reference/get-files-id-metadata\n[folder]: https://developer.box.com/reference/get-folders-id-metadata",
        examples: ['productInfo'],
      }),
    ),
  },
  {
    ref: 'MetadataCascadePolicy',
    description:
      'A metadata cascade policy automatically applies a metadata template instance\nto all the files and folders within the targeted folder.',
  },
)

export type MetadataCascadePolicy = Static<typeof MetadataCascadePolicySchema>

export const MetadataCascadePoliciesSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
            Type.Null(),
          ]),
        ),
        prev_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the previous page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    Type.Object({
      entries: Type.Optional(
        Type.Array(MetadataCascadePolicySchema, {
          description: 'A list of metadata cascade policies.',
        }),
      ),
    }),
  ],
  { ref: 'MetadataCascadePolicies', description: 'A list of metadata cascade policies.' },
)

export type MetadataCascadePolicies = Static<typeof MetadataCascadePoliciesSchema>

export const MetadataErrorSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({ description: 'A Box-specific error code.', examples: ['bad_request'] }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A short message describing the error.',
        examples: [
          'Encountered invalid value for template field key=someKey field type=properties',
        ],
      }),
    ),
    request_id: Type.Optional(
      Type.String({
        description:
          'A unique identifier for this response, which can be used\nwhen contacting Box support.',
        examples: ['abcdef123456'],
      }),
    ),
  },
  { ref: 'MetadataError', description: 'A generic metadata operation error.' },
)

export type MetadataError = Static<typeof MetadataErrorSchema>

export const MetadataFieldFilterDateRangeSchema = Type.Object(
  {
    lt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Specifies the (inclusive) upper bound for the metadata field\nvalue. The value of a field must be lower than (`lt`) or\nequal to this value for the search query to match this\ntemplate.',
        examples: ['2017-08-01T00:00:00Z'],
      }),
    ),
    gt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Specifies the (inclusive) lower bound for the metadata field\nvalue. The value of a field must be greater than (`gt`) or\nequal to this value for the search query to match this\ntemplate.',
        examples: ['2016-08-01T00:00:00Z'],
      }),
    ),
  },
  {
    ref: 'MetadataFieldFilterDateRange',
    description:
      'Specifies which `date` field on the template to filter the search\nresults by, specifying a range of dates that can match.',
  },
)

export type MetadataFieldFilterDateRange = Static<typeof MetadataFieldFilterDateRangeSchema>

export const MetadataFieldFilterFloatRangeSchema = Type.Object(
  {
    lt: Type.Optional(
      Type.Number({
        description:
          'Specifies the (inclusive) upper bound for the metadata field\nvalue. The value of a field must be lower than (`lt`) or\nequal to this value for the search query to match this\ntemplate.',
        examples: [200000],
      }),
    ),
    gt: Type.Optional(
      Type.Number({
        description:
          'Specifies the (inclusive) lower bound for the metadata field\nvalue. The value of a field must be greater than (`gt`) or\nequal to this value for the search query to match this\ntemplate.',
        examples: [100000],
      }),
    ),
  },
  {
    ref: 'MetadataFieldFilterFloatRange',
    description:
      'Specifies which `float` field on the template to filter the search\nresults by, specifying a range of values that can match.',
  },
)

export type MetadataFieldFilterFloatRange = Static<typeof MetadataFieldFilterFloatRangeSchema>

export const MetadataFilterValueSchema = Type.Union(
  [
    Type.String(),
    Type.Number(),
    Type.Array(Type.String(), {
      description:
        'Specifies the values to match for a `multiSelect` metadata\nfield. When performing a search, the query will essentially\nperform an `OR` operation to match any template where any of\nthe provided values match this field.',
      examples: [['online', 'enterprise']],
    }),
    MetadataFieldFilterFloatRangeSchema,
    MetadataFieldFilterDateRangeSchema,
  ],
  { ref: 'MetadataFilterValue', description: 'A value of metadata filter.' },
)

export type MetadataFilterValue = Static<typeof MetadataFilterValueSchema>

export const MetadataFilterSchema = Type.Object(
  {
    scope: Type.Optional(
      Type.Union(
        [
          Type.Literal('global'),
          Type.Literal('enterprise'),
          Type.Literal('enterprise_{enterprise_id}'),
        ],
        {
          description:
            'Specifies the scope of the template to filter search results by.\n\nThis will be `enterprise_{enterprise_id}` for templates defined\nfor use in this enterprise, and `global` for general templates\nthat are available to all enterprises using Box.',
          examples: ['enterprise'],
        },
      ),
    ),
    templateKey: Type.Optional(
      Type.String({
        description:
          "The key of the template used to filter search results.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: https://developer.box.com/reference/get-metadata-templates-enterprise\n[file]: https://developer.box.com/reference/get-files-id-metadata\n[folder]: https://developer.box.com/reference/get-folders-id-metadata",
        examples: ['contract'],
      }),
    ),
    filters: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Intersect([MetadataFilterValueSchema, Type.Any({ examples: ['online'] }), Type.Any()]),
        {
          description:
            'Specifies which fields on the template to filter the search\nresults by. When more than one field is specified, the query\nperforms a logical `AND` to ensure that the instance of the\ntemplate matches each of the fields specified.',
          examples: [{ category: 'online' }],
        },
      ),
    ),
  },
  { ref: 'MetadataFilter', description: 'A metadata template used to filter the search results.' },
)

export type MetadataFilter = Static<typeof MetadataFilterSchema>

export const MetadataInstanceValueSchema = Type.Union(
  [Type.String(), Type.Integer(), Type.Number(), Type.Array(Type.String())],
  {
    ref: 'MetadataInstanceValue',
    description:
      'The value to be set or tested.\n\nRequired for `add`, `replace`, and `test` operations. For `add`,\nif the value exists already the previous value will be overwritten\nby the new value. For `replace`, the value must exist before\nreplacing.\n\nFor `test`, the existing value at the `path` location must match\nthe specified value.',
    examples: ['reviewed'],
  },
)

export type MetadataInstanceValue = Static<typeof MetadataInstanceValueSchema>

export const MetadataQuerySchema = Type.Object(
  {
    from: Type.String({
      description:
        'Specifies the template used in the query. Must be in the form\n`scope.templateKey`. Not all templates can be used in this field,\nmost notably the built-in, Box-provided classification templates\ncan not be used in a query.',
      examples: ['enterprise_123456.someTemplate'],
    }),
    query: Type.Optional(
      Type.String({
        description:
          'The query to perform. A query is a logical expression that is very similar\nto a SQL `SELECT` statement. Values in the search query can be turned into\nparameters specified in the `query_param` arguments list to prevent having\nto manually insert search values into the query string.\n\nFor example, a value of `:amount` would represent the `amount` value in\n`query_params` object.',
        examples: ['value >= :amount'],
      }),
    ),
    query_params: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Intersect([
          Type.Any(),
          Type.Any({
            description:
              'The value for the argument being used in the metadata search.\n\nThe type of this parameter must match the type of the corresponding\nmetadata template field.',
          }),
          Type.Any({ examples: ['100'] }),
        ]),
        {
          description:
            'Set of arguments corresponding to the parameters specified in the\n`query`. The type of each parameter used in the `query_params` must match\nthe type of the corresponding metadata template field.',
          examples: [{ amount: '100' }],
        },
      ),
    ),
    ancestor_folder_id: Type.String({
      description:
        'The ID of the folder that you are restricting the query to. A\nvalue of zero will return results from all folders you have access\nto. A non-zero value will only return results found in the folder\ncorresponding to the ID or in any of its subfolders.',
      examples: ['0'],
    }),
    order_by: Type.Optional(
      Type.Array(
        Type.Object(
          {
            field_key: Type.Optional(
              Type.String({
                description:
                  'The metadata template field to order by.\n\nThe `field_key` represents the `key` value of a field from the\nmetadata template being searched for.',
                examples: ['amount'],
              }),
            ),
            direction: Type.Optional(
              Type.Union(
                [
                  Type.Literal('ASC'),
                  Type.Literal('DESC'),
                  Type.Literal('asc'),
                  Type.Literal('desc'),
                ],
                {
                  description:
                    'The direction to order by, either ascending or descending.\n\nThe `ordering` direction must be the same for each item in the\narray.',
                  examples: ['asc'],
                },
              ),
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
    limit: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 100,
        description:
          'A value between 0 and 100 that indicates the maximum number of results\nto return for a single request. This only specifies a maximum\nboundary and will not guarantee the minimum number of results\nreturned.',
        examples: [50],
        default: 100,
      }),
    ),
    marker: Type.Optional(
      Type.String({
        description: 'Marker to use for requesting the next page.',
        examples: [
          'AAAAAmVYB1FWec8GH6yWu2nwmanfMh07IyYInaa7DZDYjgO1H4KoLW29vPlLY173OKsci6h6xGh61gG73gnaxoS+o0BbI1/h6le6cikjlupVhASwJ2Cj0tOD9wlnrUMHHw3/ISf+uuACzrOMhN6d5fYrbidPzS6MdhJOejuYlvsg4tcBYzjauP3+VU51p77HFAIuObnJT0ff',
        ],
      }),
    ),
    fields: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'By default, this endpoint returns only the most basic info about the items for\nwhich the query matches. This attribute can be used to specify a list of\nadditional attributes to return for any item, including its metadata.\n\nThis attribute takes a list of item fields, metadata template identifiers,\nor metadata template field identifiers.\n\nFor example:\n\n* `created_by` will add the details of the user who created the item to\nthe response.\n* `metadata.<scope>.<templateKey>` will return the mini-representation\nof the metadata instance identified by the `scope` and `templateKey`.\n* `metadata.<scope>.<templateKey>.<field>` will return all the mini-representation\nof the metadata instance identified by the `scope` and `templateKey` plus\nthe field specified by the `field` name. Multiple fields for the same\n`scope` and `templateKey` can be defined.',
        examples: [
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
  },
  {
    ref: 'MetadataQuery',
    description:
      'Create a search using SQL-like syntax to return items that match specific\nmetadata.',
  },
)

export type MetadataQuery = Static<typeof MetadataQuerySchema>

export const MetadataQueryResultItemSchema = Type.Union([FileFullSchema, FolderFullSchema], {
  ref: 'MetadataQueryResultItem',
  description: 'The mini representation of a file or folder.',
})

export type MetadataQueryResultItem = Static<typeof MetadataQueryResultItemSchema>

export const MetadataQueryResultsSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(MetadataQueryResultItemSchema, {
        description:
          'The mini representation of the files and folders that match the search\nterms.\n\nBy default, this endpoint returns only the most basic info about the\nitems. To get additional fields for each item, including any of the\nmetadata, use the `fields` attribute in the query.',
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          'The limit that was used for this search. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
        examples: [100],
        default: 100,
      }),
    ),
    next_marker: Type.Optional(
      Type.String({
        description: 'The marker for the start of the next page of results.',
        examples: [
          '0!-M7487OpVfBTNBV-XsQjU50gQFlbFFu5nArMWD7Ck61GH_Qo40M1S2xN5zWZPBzEjaQS1SOjJiQoo5BsXEl1bCVLRZ2pTqo4SKp9tyqzWQK2L51KR_nC1EgF5I_TJSFw7uO2Bx4HweGETOjh5_2oPSWw5iMkM-OvGApeR0lGFO48FDKoyzJyLgz5aogxoKd8VE09CesOOnTnmZvrW0puylDc-hFjY5YLmWFBKox3SOWiSDwKFkmZGNHyjEzza1nSwbZg6CYsAdGsDwGJhuCeTNsFzP5Mo5qx9wMloS0lSPuf2CcBInbIJzl2CKlXF3FvqhANttpm2nzdBTQRSoJyJnjVBpf4Q_HjV2eb4KIZBBlLy067UCVdv2AAWQFd5E2i6s1YiGRTtgMEZntOSUYD4IYLMWWm5Ra7ke_SP32SL3GSjbBQYIyCVQ..',
        ],
      }),
    ),
  },
  {
    ref: 'MetadataQueryResults',
    description: 'A page of files and folders that matched the metadata query.',
  },
)

export type MetadataQueryResults = Static<typeof MetadataQueryResultsSchema>

export const MetadatasSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(MetadataSchema, {
        description: 'A list of metadata instances, as applied to this file or folder.',
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description: 'The limit that was used for this page of results.',
        examples: [100],
      }),
    ),
  },
  {
    ref: 'Metadatas',
    description: 'A list of metadata instances that have been applied to a file or folder.',
  },
)

export type Metadatas = Static<typeof MetadatasSchema>

export const MetadataTaxonomyLevelSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description: 'The display name of the level as it is shown to the user.',
        examples: ['Continent'],
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'A description of the level.', examples: ['Continent'] }),
    ),
    level: Type.Optional(
      Type.Integer({
        description:
          'An index of the level within the taxonomy. Levels are indexed starting from 1.',
        examples: [1],
      }),
    ),
  },
  {
    ref: 'MetadataTaxonomyLevel',
    description:
      'A level in the metadata taxonomy represents a hierarchical category \nwithin the taxonomy structure.',
  },
)

export type MetadataTaxonomyLevel = Static<typeof MetadataTaxonomyLevelSchema>

export const MetadataTaxonomySchema = Type.Object(
  {
    id: Type.String({
      description: 'A unique identifier of the metadata taxonomy.',
      examples: ['822227e0-47a5-921b-88a8-494760b2e6d2'],
    }),
    key: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z_][-a-zA-Z0-9_]*$',
        maxLength: 256,
        description:
          'A unique identifier of the metadata taxonomy. The identifier must be unique within \nthe namespace to which it belongs.',
        examples: ['geography'],
      }),
    ),
    displayName: Type.String({
      maxLength: 4096,
      description:
        'The display name of the metadata taxonomy. This can be seen in the Box web app.',
      examples: ['Geography'],
    }),
    namespace: Type.String({
      maxLength: 4096,
      description: 'A namespace that the metadata taxonomy is associated with.',
      examples: ['enterprise_123456'],
    }),
    levels: Type.Optional(
      Type.Array(MetadataTaxonomyLevelSchema, { description: 'Levels of the metadata taxonomy.' }),
    ),
  },
  {
    ref: 'MetadataTaxonomy',
    description: 'A taxonomy object for metadata that can be used in metadata templates.',
  },
)

export type MetadataTaxonomy = Static<typeof MetadataTaxonomySchema>

export const MetadataTaxonomiesSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
            Type.Null(),
          ]),
        ),
        prev_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the previous page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    Type.Object({
      entries: Type.Optional(
        Type.Array(MetadataTaxonomySchema, { description: 'A list of metadata taxonomies.' }),
      ),
    }),
  ],
  { ref: 'MetadataTaxonomies', description: 'A list of metadata taxonomies.' },
)

export type MetadataTaxonomies = Static<typeof MetadataTaxonomiesSchema>

export const MetadataTaxonomyAncestorSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'A unique identifier of the metadata taxonomy node.',
        examples: ['14d3d433-c77f-49c5-b146-9dea370f6e32'],
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description: 'The display name of the metadata taxonomy node.',
        examples: ['France'],
      }),
    ),
    level: Type.Optional(
      Type.Integer({
        description: 'An index of the level to which the node belongs.',
        examples: [2],
      }),
    ),
  },
  {
    ref: 'MetadataTaxonomyAncestor',
    description: 'A node object in the metadata taxonomy that represents an ancestor.',
  },
)

export type MetadataTaxonomyAncestor = Static<typeof MetadataTaxonomyAncestorSchema>

export const MetadataTaxonomyLevelsSchema = Type.Object({
  entries: Type.Optional(
    Type.Array(MetadataTaxonomyLevelSchema, { description: 'An array of all taxonomy levels.' }),
  ),
})

export type MetadataTaxonomyLevels = Static<typeof MetadataTaxonomyLevelsSchema>

export const MetadataTaxonomyNodeSchema = Type.Object(
  {
    id: Type.String({
      description: 'A unique identifier of the metadata taxonomy node.',
      examples: ['14d3d433-c77f-49c5-b146-9dea370f6e32'],
    }),
    displayName: Type.String({
      description: 'The display name of the metadata taxonomy node.',
      examples: ['France'],
    }),
    level: Type.Integer({
      description: 'An index of the level to which the node belongs.',
      examples: [2],
    }),
    parentId: Type.Optional(
      Type.String({
        description: 'The identifier of the parent node.',
        examples: ['99df4513-7102-4896-8228-94635ee9d330'],
      }),
    ),
    nodePath: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'An array of identifiers for all ancestor nodes.  \nNot returned for root-level nodes.',
        examples: [['99df4513-7102-4896-8228-94635ee9d330']],
      }),
    ),
    ancestors: Type.Optional(
      Type.Array(MetadataTaxonomyAncestorSchema, {
        description:
          'An array of objects for all ancestor nodes.  \nNot returned for root-level nodes.',
      }),
    ),
  },
  {
    ref: 'MetadataTaxonomyNode',
    description: 'A node object for metadata taxonomy that can be used in metadata templates.',
  },
)

export type MetadataTaxonomyNode = Static<typeof MetadataTaxonomyNodeSchema>

export const MetadataTaxonomyNodesSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
            Type.Null(),
          ]),
        ),
        prev_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the previous page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    Type.Object({
      entries: Type.Optional(
        Type.Array(MetadataTaxonomyNodeSchema, {
          description: 'A list of metadata taxonomy nodes.',
        }),
      ),
    }),
  ],
  { ref: 'MetadataTaxonomyNodes', description: 'A list of metadata taxonomy nodes.' },
)

export type MetadataTaxonomyNodes = Static<typeof MetadataTaxonomyNodesSchema>

export const MetadataTemplateSchema = Type.Object(
  {
    id: Type.String({
      description: 'The ID of the metadata template.',
      examples: ['58063d82-4128-7b43-bba9-92f706befcdf'],
    }),
    type: Type.Literal('metadata_template', {
      description: 'The value will always be `metadata_template`.',
      examples: ['metadata_template'],
    }),
    scope: Type.Optional(
      Type.String({
        description:
          'The scope of the metadata template can either be `global` or\n`enterprise_*`. The `global` scope is used for templates that are\navailable to any Box enterprise. The `enterprise_*` scope represents\ntemplates that have been created within a specific enterprise, where `*`\nwill be the ID of that enterprise.',
        examples: ['enterprise_123456'],
      }),
    ),
    templateKey: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z_][-a-zA-Z0-9_]*$',
        maxLength: 64,
        description:
          'A unique identifier for the template. This identifier is unique across\nthe `scope` of the enterprise to which the metadata template is being\napplied, yet is not necessarily unique across different enterprises.',
        examples: ['productInfo'],
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        maxLength: 4096,
        description:
          'The display name of the template. This can be seen in the Box web app\nand mobile apps.',
        examples: ['Product Info'],
      }),
    ),
    hidden: Type.Optional(
      Type.Boolean({
        description:
          'Defines if this template is visible in the Box web app UI, or if\nit is purely intended for usage through the API.',
        examples: [true],
      }),
    ),
    fields: Type.Optional(
      Type.Array(
        Type.Intersect(
          [
            Type.Object(
              {
                type: Type.Union(
                  [
                    Type.Literal('string'),
                    Type.Literal('float'),
                    Type.Literal('date'),
                    Type.Literal('enum'),
                    Type.Literal('multiSelect'),
                    Type.Literal('taxonomy'),
                    Type.Literal('integer'),
                  ],
                  {
                    description:
                      'The type of field. The basic fields are a `string` field for text, a\n`float` field for numbers, and a `date` fields to present the user with a\ndate-time picker.\n\nAdditionally, metadata templates support an `enum` field for a basic list\nof items, and `multiSelect` field for a similar list of items where the\nuser can select more than one value.\n\nMetadata taxonomies are also supported as a `taxonomy` field type \nwith a specific set of additional properties, which describe its structure.\n\n**Note**: The `integer` value is deprecated.\nIt is still present in the response,\nbut cannot be used in the POST request.',
                    examples: ['string'],
                  },
                ),
                key: Type.String({
                  maxLength: 256,
                  description:
                    'A unique identifier for the field. The identifier must\nbe unique within the template to which it belongs.',
                  examples: ['category'],
                }),
                displayName: Type.String({
                  maxLength: 4096,
                  description:
                    'The display name of the field as it is shown to the user in the web and\nmobile apps.',
                  examples: ['Category'],
                }),
                description: Type.Optional(
                  Type.String({
                    maxLength: 4096,
                    description: 'A description of the field. This is not shown to the user.',
                    examples: ['The category'],
                  }),
                ),
                hidden: Type.Optional(
                  Type.Boolean({
                    description:
                      'Whether this field is hidden in the UI for the user and can only be set\nthrough the API instead.',
                    examples: [true],
                  }),
                ),
                options: Type.Optional(
                  Type.Array(
                    Type.Object(
                      {
                        key: Type.String({
                          description:
                            'The text value of the option. This represents both the display name of the\noption and the internal key used when updating templates.',
                          examples: ['Category 1'],
                        }),
                      },
                      {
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
                taxonomyKey: Type.Optional(
                  Type.String({
                    description:
                      'The unique key of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
                    examples: ['locationTaxonomy'],
                  }),
                ),
                taxonomyId: Type.Optional(
                  Type.String({
                    description:
                      'The unique ID of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
                    examples: ['05ece6d7-fec4-4d3f-bfd2-36fd4dddea97'],
                  }),
                ),
                namespace: Type.Optional(
                  Type.String({
                    description:
                      'The namespace of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
                    examples: ['enterprise_123456'],
                  }),
                ),
                optionsRules: Type.Optional(
                  Type.Object(
                    {
                      multiSelect: Type.Optional(
                        Type.Boolean({
                          description: 'Whether to allow users to select multiple values.',
                          examples: [true],
                        }),
                      ),
                      selectableLevels: Type.Optional(
                        Type.Array(Type.Integer(), {
                          description:
                            'An array of integers defining which levels of the taxonomy are\nselectable by users.',
                          examples: [[1, 2]],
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
                description:
                  'A field within a metadata template. Fields can be a basic text, date, or\nnumber field, a list of options, or a taxonomy.',
              },
            ),
            Type.Object({
              id: Type.Optional(
                Type.String({
                  description: 'The unique ID of the metadata template field.',
                  examples: ['822227e0-47a5-921b-88a8-494760b2e6d2'],
                }),
              ),
              options: Type.Optional(
                Type.Array(
                  Type.Intersect(
                    [
                      Type.Object(
                        {
                          key: Type.String({
                            description:
                              'The text value of the option. This represents both the display name of the\noption and the internal key used when updating templates.',
                            examples: ['Category 1'],
                          }),
                        },
                        {
                          description:
                            'An option for a Metadata Template Field.\n\nOptions only need to be provided for fields of type `enum` and `multiSelect`.\nOptions represent the value(s) a user can select for the field either through\nthe UI or through the API.',
                        },
                      ),
                      Type.Object({
                        id: Type.Optional(
                          Type.String({
                            description: 'The internal unique identifier of the option.',
                            examples: ['45dc2849-a4a7-40a9-a751-4a699a589190'],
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
    copyInstanceOnItemCopy: Type.Optional(
      Type.Boolean({
        description: 'Whether or not to include the metadata when a file or folder is copied.',
        examples: [true],
      }),
    ),
  },
  {
    ref: 'MetadataTemplate',
    description: 'A template for metadata that can be applied to files and folders.',
  },
)

export type MetadataTemplate = Static<typeof MetadataTemplateSchema>

export const MetadataTemplatesSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
            Type.Null(),
          ]),
        ),
        prev_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the previous page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    Type.Object({
      entries: Type.Optional(
        Type.Array(MetadataTemplateSchema, { description: 'A list of metadata templates.' }),
      ),
    }),
  ],
  { ref: 'MetadataTemplates', description: 'A list of metadata templates.' },
)

export type MetadataTemplates = Static<typeof MetadataTemplatesSchema>

export const OAuth2ErrorSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({ description: 'The type of the error returned.', examples: ['invalid_client'] }),
    ),
    error_description: Type.Optional(
      Type.String({
        description: 'The type of the error returned.',
        examples: ['The client credentials are not valid'],
      }),
    ),
  },
  { ref: 'OAuth2Error', description: 'An OAuth 2.0 error.' },
)

export type OAuth2Error = Static<typeof OAuth2ErrorSchema>

export const RoleVariableSchema = Type.Object(
  {
    type: Type.Literal('variable', { description: 'Role object type.', examples: ['variable'] }),
    variable_type: Type.Literal('collaborator_role', {
      description: 'The variable type used\nby the object.',
      examples: ['collaborator_role'],
    }),
    variable_value: Type.Intersect([
      Type.Union(
        [
          Type.Literal('editor'),
          Type.Literal('viewer'),
          Type.Literal('previewer'),
          Type.Literal('uploader'),
          Type.Literal('previewer uploader'),
          Type.Literal('viewer uploader'),
          Type.Literal('co-owner'),
        ],
        { description: 'The level of access granted.', examples: ['editor'] },
      ),
      Type.Any({ description: 'Variable values you can use\nfor the role parameter.' }),
    ]),
  },
  {
    ref: 'RoleVariable',
    description: 'Determines if the\nworkflow outcome\naffects a specific\ncollaborator role.',
  },
)

export type RoleVariable = Static<typeof RoleVariableSchema>

export const OutcomeSchema = Type.Object(
  {
    id: Type.String({ description: 'ID of a specific outcome.', examples: ['17363629'] }),
    collaborators: Type.Optional(
      Type.Intersect([
        CollaboratorVariableSchema,
        Type.Any({ description: 'Lists collaborators\naffected by the workflow\nresult.' }),
      ]),
    ),
    completion_rule: Type.Optional(
      Type.Intersect([
        CompletionRuleVariableSchema,
        Type.Any({
          description: 'Determines\nif an action should be completed\nby all or any assignees.',
        }),
      ]),
    ),
    file_collaborator_role: Type.Optional(
      Type.Intersect([
        RoleVariableSchema,
        Type.Any({
          description:
            'Determines if the\nworkflow outcome for\na file\naffects a specific\ncollaborator role.',
        }),
      ]),
    ),
    task_collaborators: Type.Optional(
      Type.Intersect([
        CollaboratorVariableSchema,
        Type.Any({ description: 'Lists collaborators\naffected by the task workflow\nresult.' }),
      ]),
    ),
    role: Type.Optional(
      Type.Intersect([
        RoleVariableSchema,
        Type.Any({
          description:
            'Determines if the\nworkflow outcome\naffects a specific\ncollaborator role.',
        }),
      ]),
    ),
  },
  { ref: 'Outcome', description: 'An instance of an outcome.' },
)

export type Outcome = Static<typeof OutcomeSchema>

export const PostOAuth2RevokeSchema = Type.Object(
  {
    client_id: Type.Optional(
      Type.String({
        description: 'The Client ID of the application requesting to revoke the\naccess token.',
        examples: ['ly1nj6n11vionaie65emwzk575hnnmrk'],
      }),
    ),
    client_secret: Type.Optional(
      Type.String({
        description: 'The client secret of the application requesting to revoke\nan access token.',
        examples: ['hOzsTeFlT6ko0dme22uGbQal04SBPYc1'],
      }),
    ),
    token: Type.Optional(
      Type.String({
        description: 'The access token to revoke.',
        examples: ['n22JPxrh18m4Y0wIZPIqYZK7VRrsMTWW'],
      }),
    ),
    grant_type: Type.Unknown(),
  },
  { ref: 'PostOAuth2Revoke', description: 'A request to revoke an OAuth 2.0 token.' },
)

export type PostOAuth2Revoke = Static<typeof PostOAuth2RevokeSchema>

export const PostOAuth2TokenSchema = Type.Object(
  {
    grant_type: Type.Union(
      [
        Type.Literal('authorization_code'),
        Type.Literal('refresh_token'),
        Type.Literal('client_credentials'),
        Type.Literal('urn:ietf:params:oauth:grant-type:jwt-bearer'),
        Type.Literal('urn:ietf:params:oauth:grant-type:token-exchange'),
      ],
      {
        description:
          'The type of request being made, either using a client-side obtained\nauthorization code, a refresh token, a JWT assertion, client credentials\ngrant or another access token for the purpose of downscoping a token.',
        examples: ['authorization_code'],
      },
    ),
    client_id: Type.Optional(
      Type.String({
        description:
          'The Client ID of the application requesting an access token.\n\nUsed in combination with `authorization_code`, `client_credentials`, or\n`urn:ietf:params:oauth:grant-type:jwt-bearer` as the `grant_type`.',
        examples: ['ly1nj6n11vionaie65emwzk575hnnmrk'],
      }),
    ),
    client_secret: Type.Optional(
      Type.String({
        description:
          'The client secret of the application requesting an access token.\n\nUsed in combination with `authorization_code`, `client_credentials`, or\n`urn:ietf:params:oauth:grant-type:jwt-bearer` as the `grant_type`.',
        examples: ['hOzsTeFlT6ko0dme22uGbQal04SBPYc1'],
      }),
    ),
    code: Type.Optional(
      Type.String({
        description:
          'The client-side authorization code passed to your application by\nBox in the browser redirect after the user has successfully\ngranted your application permission to make API calls on their\nbehalf.\n\nUsed in combination with `authorization_code` as the `grant_type`.',
        examples: ['n22JPxrh18m4Y0wIZPIqYZK7VRrsMTWW'],
      }),
    ),
    refresh_token: Type.Optional(
      Type.String({
        description:
          'A refresh token used to get a new access token with.\n\nUsed in combination with `refresh_token` as the `grant_type`.',
        examples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
      }),
    ),
    assertion: Type.Optional(
      Type.String({
        description:
          'A JWT assertion for which to request a new access token.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:jwt-bearer`\nas the `grant_type`.',
        examples: ['xxxxx.yyyyy.zzzzz'],
      }),
    ),
    subject_token: Type.Optional(
      Type.String({
        description:
          'The token to exchange for a downscoped token. This can be a regular\naccess token, a JWT assertion, or an app token.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
        examples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
      }),
    ),
    subject_token_type: Type.Optional(
      Type.Literal('urn:ietf:params:oauth:token-type:access_token', {
        description:
          'The type of `subject_token` passed in.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
        examples: ['urn:ietf:params:oauth:token-type:access_token'],
      }),
    ),
    actor_token: Type.Optional(
      Type.String({
        description:
          'The token used to create an annotator token.\nThis is a JWT assertion.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
        examples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
      }),
    ),
    actor_token_type: Type.Optional(
      Type.Literal('urn:ietf:params:oauth:token-type:id_token', {
        description:
          'The type of `actor_token` passed in.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
        examples: ['urn:ietf:params:oauth:token-type:id_token'],
      }),
    ),
    scope: Type.Optional(
      Type.String({
        description:
          'The space-delimited list of scopes that you want apply to the\nnew access token.\n\nThe `subject_token` will need to have all of these scopes or\nthe call will error with **401 Unauthorized**..',
        examples: ['item_upload item_preview base_explorer'],
      }),
    ),
    resource: Type.Optional(
      Type.String({
        description: 'Full URL for the file that the token should be generated for.',
        examples: ['https://api.box.com/2.0/files/123456'],
      }),
    ),
    box_subject_type: Type.Optional(
      Type.Union([Type.Literal('enterprise'), Type.Literal('user')], {
        description: 'Used in combination with `client_credentials` as the `grant_type`.',
        examples: ['enterprise'],
      }),
    ),
    box_subject_id: Type.Optional(
      Type.String({
        description:
          'Used in combination with `client_credentials` as the `grant_type`.\nValue is determined by `box_subject_type`. If `user` use user ID and if\n`enterprise` use enterprise ID.',
        examples: ['123456789'],
      }),
    ),
    box_shared_link: Type.Optional(
      Type.String({
        description:
          'Full URL of the shared link on the file or folder\nthat the token should be generated for.',
        examples: ['https://cloud.box.com/s/123456'],
      }),
    ),
  },
  { ref: 'PostOAuth2Token', description: 'A request for a new OAuth 2.0 token.' },
)

export type PostOAuth2Token = Static<typeof PostOAuth2TokenSchema>

export const PostOAuth2TokenRefreshAccessTokenSchema = Type.Object(
  {
    grant_type: Type.Literal('refresh_token', {
      description: 'The type of request being made, in this case a refresh request.',
      examples: ['refresh_token'],
    }),
    client_id: Type.String({
      description: 'The client ID of the application requesting to refresh the token.',
      examples: ['ly1nj6n11vionaie65emwzk575hnnmrk'],
    }),
    client_secret: Type.String({
      description: 'The client secret of the application requesting to refresh the token.',
      examples: ['hOzsTeFlT6ko0dme22uGbQal04SBPYc1'],
    }),
    refresh_token: Type.String({
      description: 'The refresh token to refresh.',
      examples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
    }),
  },
  {
    ref: 'PostOAuth2Token--RefreshAccessToken',
    description:
      'A request to refresh an Access Token. Use this API to refresh an expired\nAccess Token using a valid Refresh Token.',
  },
)

export type PostOAuth2TokenRefreshAccessToken = Static<
  typeof PostOAuth2TokenRefreshAccessTokenSchema
>

export const RealtimeServerSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description: 'The value will always be `realtime_server`.',
        examples: ['realtime_server'],
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'The URL for the server.',
        examples: [
          'http://2.realtime.services.box.net/subscribe?channel=cc807c9c4869ffb1c81a&stream_type=all',
        ],
      }),
    ),
    ttl: Type.Optional(
      Type.String({
        description: 'The time in minutes for which this server is available.',
        examples: ['10'],
      }),
    ),
    max_retries: Type.Optional(
      Type.String({
        description:
          'The maximum number of retries this server will\nallow before a new long poll should be started by\ngetting a [new list of server](https://developer.box.com/reference/options-events).',
        examples: ['10'],
      }),
    ),
    retry_timeout: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of seconds without a response\nafter which you should retry the long poll connection.\n\nThis helps to overcome network issues where the long\npoll looks to be working but no packages are coming\nthrough.',
        examples: [610],
      }),
    ),
  },
  {
    ref: 'RealtimeServer',
    description: 'A real-time server that can be used for\nlong polling user events.',
  },
)

export type RealtimeServer = Static<typeof RealtimeServerSchema>

export const RealtimeServersSchema = Type.Object(
  {
    chunk_size: Type.Optional(
      Type.Integer({ description: 'The number of items in this response.', examples: [1] }),
    ),
    entries: Type.Optional(
      Type.Array(RealtimeServerSchema, { description: 'A list of real-time servers.' }),
    ),
  },
  {
    ref: 'RealtimeServers',
    description: 'A list of real-time servers that can\nbe used for long-polling.',
  },
)

export type RealtimeServers = Static<typeof RealtimeServersSchema>

export const RecentItemResourceSchema = Type.Union(
  [FileFullSchema, FolderFullSchema, WebLinkSchema],
  {
    ref: 'RecentItemResource',
    description: 'A recently accessed item resource. This can be a file, folder, or web link.',
  },
)

export type RecentItemResource = Static<typeof RecentItemResourceSchema>

export const RecentItemSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description: 'The value will always be `recent_item`.',
        examples: ['recent_item'],
      }),
    ),
    item: Type.Optional(
      Type.Intersect([
        RecentItemResourceSchema,
        Type.Any({ description: 'The item that was recently accessed.' }),
      ]),
    ),
    interaction_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('item_preview'),
          Type.Literal('item_upload'),
          Type.Literal('item_comment'),
          Type.Literal('item_open'),
          Type.Literal('item_modify'),
        ],
        {
          description: 'The most recent type of access the user performed on\nthe item.',
          examples: ['item_preview'],
        },
      ),
    ),
    interacted_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time of the most recent interaction.',
        examples: ['2018-04-13T13:53:23-07:00'],
      }),
    ),
    interaction_shared_link: Type.Optional(
      Type.String({
        description:
          'If the item was accessed through a shared link it will appear here,\notherwise this will be null.',
        examples: ['https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg'],
      }),
    ),
  },
  { ref: 'RecentItem', description: 'A recent item accessed by a user.' },
)

export type RecentItem = Static<typeof RecentItemSchema>

export const RecentItemsSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
            Type.Null(),
          ]),
        ),
        prev_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the previous page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    Type.Object({
      entries: Type.Optional(
        Type.Array(RecentItemSchema, { description: 'A list of recent items.' }),
      ),
    }),
  ],
  { ref: 'RecentItems', description: 'A list of recent items.' },
)

export type RecentItems = Static<typeof RecentItemsSchema>

export const RetentionPolicySchema = Type.Intersect(
  [
    RetentionPolicyMiniSchema,
    Type.Object({
      description: Type.Optional(
        Type.String({
          description: 'The additional text description of the retention policy.',
          examples: ['Policy to retain all reports for at least one month'],
        }),
      ),
      policy_type: Type.Optional(
        Type.Union([Type.Literal('finite'), Type.Literal('indefinite')], {
          description:
            'The type of the retention policy. A retention\npolicy type can either be `finite`, where a\nspecific amount of time to retain the content is known\nupfront, or `indefinite`, where the amount of time\nto retain the content is still unknown.',
          examples: ['finite'],
        }),
      ),
      retention_type: Type.Optional(
        Type.Union([Type.Literal('modifiable'), Type.Literal('non_modifiable')], {
          description:
            'Specifies the retention type:\n\n* `modifiable`: You can modify the retention policy. For example,\n you can add or remove folders, shorten or lengthen\n the policy duration, or delete the assignment.\n Use this type if your retention policy\n is not related to any regulatory purposes.\n\n* `non-modifiable`: You can modify the retention policy\n only in a limited way: add a folder, lengthen the duration,\n retire the policy, change the disposition action\n or notification settings. You cannot perform other actions,\n such as deleting the assignment or shortening the\n policy duration. Use this type to ensure\n compliance with regulatory retention policies.',
          examples: ['non_modifiable'],
        }),
      ),
      status: Type.Optional(
        Type.Union([Type.Literal('active'), Type.Literal('retired')], {
          description:
            'The status of the retention policy. The status of\na policy will be `active`, unless explicitly retired by an\nadministrator, in which case the status will be `retired`.\nOnce a policy has been retired, it cannot become\nactive again.',
          examples: ['active'],
        }),
      ),
      created_by: Type.Optional(
        Type.Intersect([
          UserMiniSchema,
          Type.Any({
            description:
              'A mini user object representing the user that\ncreated the retention policy.',
          }),
        ]),
      ),
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'When the retention policy object was created.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      modified_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'When the retention policy object was last modified.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      can_owner_extend_retention: Type.Optional(
        Type.Boolean({
          description:
            'Determines if the owner of items under the policy\ncan extend the retention when the original\nretention duration is about to end.',
          examples: [false],
        }),
      ),
      are_owners_notified: Type.Optional(
        Type.Boolean({
          description:
            'Determines if owners and co-owners of items\nunder the policy are notified when\nthe retention duration is about to end.',
          examples: [false],
        }),
      ),
      custom_notification_recipients: Type.Optional(
        Type.Array(UserMiniSchema, {
          description:
            'A list of users notified when the retention policy duration is about to end.',
        }),
      ),
      assignment_counts: Type.Optional(
        Type.Object(
          {
            enterprise: Type.Optional(
              Type.Integer({
                description:
                  'The number of enterprise assignments this policy has. The maximum value is 1.',
                examples: [1],
              }),
            ),
            folder: Type.Optional(
              Type.Integer({
                description: 'The number of folder assignments this policy has.',
                examples: [1],
              }),
            ),
            metadata_template: Type.Optional(
              Type.Integer({
                description: 'The number of metadata template assignments this policy has.',
                examples: [1],
              }),
            ),
          },
          { description: 'Counts the retention policy assignments for each item type.' },
        ),
      ),
    }),
  ],
  {
    ref: 'RetentionPolicy',
    description:
      'A retention policy blocks permanent deletion of content\nfor a specified amount of time. Admins can create retention\npolicies and then later assign them to specific folders, metadata\ntemplates, or their entire enterprise.  To use this feature, you must\nhave the manage retention policies scope enabled\nfor your API key via your application management console.',
  },
)

export type RetentionPolicy = Static<typeof RetentionPolicySchema>

export const RetentionPoliciesSchema = Type.Intersect(
  [
    Type.Object({
      entries: Type.Optional(
        Type.Array(RetentionPolicySchema, {
          description: 'A list in which each entry represents a retention policy object.',
        }),
      ),
    }),
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
  ],
  { ref: 'RetentionPolicies', description: 'A list of retention policies.' },
)

export type RetentionPolicies = Static<typeof RetentionPoliciesSchema>

export const RetentionPolicyAssignmentSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for a retention policy assignment.',
      examples: ['11446498'],
    }),
    type: Type.Literal('retention_policy_assignment', {
      description: 'The value will always be `retention_policy_assignment`.',
      examples: ['retention_policy_assignment'],
    }),
    retention_policy: Type.Optional(
      Type.Intersect([
        RetentionPolicyMiniSchema,
        Type.Any({
          description:
            'A mini representation of a retention policy object\nthat has been assigned to the content.',
        }),
      ]),
    ),
    assigned_to: Type.Optional(
      Type.Object(
        {
          id: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The ID of the folder, enterprise, or metadata template\nthe policy is assigned to.\nSet to null or omit when type is set to enterprise.',
                examples: ['a983f69f-e85f-4ph4-9f46-4afdf9c1af65'],
              }),
              Type.Null(),
            ]),
          ),
          type: Type.Optional(
            Type.Union(
              [
                Type.Literal('folder'),
                Type.Literal('enterprise'),
                Type.Literal('metadata_template'),
              ],
              {
                description: 'The type of resource the policy is assigned to.',
                examples: ['metadata_template'],
              },
            ),
          ),
        },
        {
          description:
            'The `type` and `id` of the content that is under\nretention. The `type` can either be `folder`\n`enterprise`, or `metadata_template`.',
        },
      ),
    ),
    filter_fields: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Union([
            Type.Object({
              field: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'The metadata attribute key id.',
                    examples: ['a0f4ee4e-1dc1-4h90-a8a9-aef55fc681d4'],
                  }),
                  Type.Null(),
                ]),
              ),
              value: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      'The metadata attribute field id. For value, only\nenum and multiselect types are supported.',
                    examples: ['0c27b756-0p87-4fe0-a43a-59fb661ccc4e'],
                  }),
                  Type.Null(),
                ]),
              ),
            }),
            Type.Null(),
          ]),
          {
            description:
              'An array of field objects. Values are only returned if the `assigned_to`\ntype is `metadata_template`. Otherwise, the array is blank.',
          },
        ),
        Type.Null(),
      ]),
    ),
    assigned_by: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({
          description:
            'A mini user object representing the user that\ncreated the retention policy assignment.',
        }),
      ]),
    ),
    assigned_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the retention policy assignment object was\ncreated.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    start_date_field: Type.Optional(
      Type.String({
        description:
          "The date the retention policy assignment begins.\nIf the `assigned_to` type is `metadata_template`,\nthis field can be a date field's metadata attribute key id.",
        examples: ['upload_date'],
      }),
    ),
  },
  {
    ref: 'RetentionPolicyAssignment',
    description:
      'A retention assignment represents a rule specifying\nthe files a retention policy retains.\nAssignments can retain files based on their folder or metadata,\nor hold all files in the enterprise.',
  },
)

export type RetentionPolicyAssignment = Static<typeof RetentionPolicyAssignmentSchema>

export const RetentionPolicyAssignmentsSchema = Type.Intersect(
  [
    Type.Object({
      entries: Type.Optional(
        Type.Array(RetentionPolicyAssignmentSchema, {
          description: 'A list of retention policy assignments.',
        }),
      ),
    }),
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
  ],
  { ref: 'RetentionPolicyAssignments', description: 'A list of retention policy assignments.' },
)

export type RetentionPolicyAssignments = Static<typeof RetentionPolicyAssignmentsSchema>

export const RetentionPolicyMaxExtensionLengthRequestSchema = Type.Union(
  [
    Type.Literal('none'),
    Type.String({ pattern: '^[1-9]\\d*$' }),
    Type.Integer({ minimum: 1, multipleOf: 1 }),
  ],
  {
    ref: 'RetentionPolicyMaxExtensionLengthRequest',
    description:
      "The maximum extension length of the retention date.\nThis value specifies the duration in days for which\nthe retention date of the file under policy can be extended.\nIt can be specified only for the 'finite' policy type\nwhere the disposition action is 'permanently delete',\notherwise the server will return status 400.\nIf this value is 'none', it won't be possible to extend\nthe retention.",
    examples: ['365'],
  },
)

export type RetentionPolicyMaxExtensionLengthRequest = Static<
  typeof RetentionPolicyMaxExtensionLengthRequestSchema
>

export const SearchResultItemSchema = Type.Union(
  [FileFullSchema, FolderFullSchema, WebLinkSchema],
  {
    ref: 'SearchResultItem',
    description: 'An item in search results. This can be a file, folder, or web link.',
  },
)

export type SearchResultItem = Static<typeof SearchResultItemSchema>

export const SearchResultsSchema = Type.Intersect(
  [
    Type.Object({
      total_count: Type.Optional(
        Type.Integer({
          description:
            'One greater than the offset of the last entry in the search results.\nThe total number of entries in the collection may be less than\n`total_count`.',
          examples: [5000],
        }),
      ),
      limit: Type.Optional(
        Type.Integer({
          description:
            'The limit that was used for this search. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
          examples: [1000],
        }),
      ),
      offset: Type.Optional(
        Type.Integer({
          description:
            'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter used.',
          examples: [2000],
        }),
      ),
    }),
    Type.Object({
      type: Type.Optional(
        Type.Literal('search_results_items', {
          description: 'Specifies the response as search result items without shared links.',
          examples: ['search_results_items'],
        }),
      ),
      entries: Type.Optional(
        Type.Array(SearchResultItemSchema, {
          description: 'The search results for the query provided.',
        }),
      ),
    }),
  ],
  {
    ref: 'SearchResults',
    description: 'A list of files, folders and web links that matched the search query.',
  },
)

export type SearchResults = Static<typeof SearchResultsSchema>

export const SearchResultWithSharedLinkItemSchema = Type.Union(
  [FileFullSchema, FolderFullSchema, WebLinkSchema],
  {
    ref: 'SearchResultWithSharedLinkItem',
    description:
      'An item in search results with a shared link. This can be a file, folder, or web link.',
  },
)

export type SearchResultWithSharedLinkItem = Static<typeof SearchResultWithSharedLinkItemSchema>

export const SearchResultWithSharedLinkSchema = Type.Object(
  {
    accessible_via_shared_link: Type.Optional(
      Type.String({
        description:
          'The optional shared link through which the user has access to this\nitem. This value is only returned for items for which the user has\nrecently accessed the file through a shared link. For all other\nitems this value will return `null`.',
        examples: ['https://www.box.com/s/vspke7y05sb214wjokpk'],
      }),
    ),
    item: Type.Optional(
      Type.Intersect([
        SearchResultWithSharedLinkItemSchema,
        Type.Any({ description: 'The file, folder or web link that matched the\nsearch query.' }),
      ]),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The result type. The value is always `search_result`.',
        examples: ['search_result'],
      }),
    ),
  },
  {
    ref: 'SearchResultWithSharedLink',
    description:
      'A single of files, folder or web link that matched the search query,\nincluding the additional information about the shared link through\nwhich the item has been shared with the user.\n\nThis response format is only returned when the\n`include_recent_shared_links` query parameter has been set to `true`.',
  },
)

export type SearchResultWithSharedLink = Static<typeof SearchResultWithSharedLinkSchema>

export const SearchResultsWithSharedLinksSchema = Type.Intersect(
  [
    Type.Object({
      total_count: Type.Optional(
        Type.Integer({
          description:
            'One greater than the offset of the last entry in the search results.\nThe total number of entries in the collection may be less than\n`total_count`.',
          examples: [5000],
        }),
      ),
      limit: Type.Optional(
        Type.Integer({
          description:
            'The limit that was used for this search. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
          examples: [1000],
        }),
      ),
      offset: Type.Optional(
        Type.Integer({
          description:
            'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter used.',
          examples: [2000],
        }),
      ),
    }),
    Type.Object({
      type: Type.Optional(
        Type.Literal('search_results_with_shared_links', {
          description: 'Specifies the response as search result items with shared links.',
          examples: ['search_results_with_shared_links'],
        }),
      ),
      entries: Type.Optional(
        Type.Array(SearchResultWithSharedLinkSchema, {
          description:
            'The search results for the query provided, including the\nadditional information about any shared links through\nwhich the item has been shared with the user.',
        }),
      ),
    }),
  ],
  {
    ref: 'SearchResultsWithSharedLinks',
    description:
      'A list of files, folders and web links that matched the search query,\nincluding the additional information about any shared links through\nwhich the item has been shared with the user.\n\nThis response format is only returned when the `include_recent_shared_links`\nquery parameter has been set to `true`.',
  },
)

export type SearchResultsWithSharedLinks = Static<typeof SearchResultsWithSharedLinksSchema>

export const SearchResultsResponseSchema = Type.Union(
  [SearchResultsSchema, SearchResultsWithSharedLinksSchema],
  { ref: 'SearchResultsResponse', description: 'Search result from the content search endpoint.' },
)

export type SearchResultsResponse = Static<typeof SearchResultsResponseSchema>

export const SessionTerminationMessageSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({
        description: 'The unique identifier for the termination job status.',
        examples: [
          'Request is successful, please check the admin\nevents for the status of the job',
        ],
      }),
    ),
  },
  {
    ref: 'SessionTerminationMessage',
    description: 'A message informing about the\ntermination job status.',
  },
)

export type SessionTerminationMessage = Static<typeof SessionTerminationMessageSchema>

export const SharedLinkOtpAllowlistEntryWritableSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('email'), Type.Literal('domain')], {
      description:
        'The kind of allowlist entry.\n\n* `email` - The entry matches a single email address.\n* `domain` - The entry matches every email address under the\n  given domain.',
      examples: ['email'],
    }),
    value: Type.String({
      description:
        'The value of the allowlist entry.\n\n* For `email` entries, the full email address (must contain `@`).\n* For `domain` entries, the bare domain (e.g. `example.com`).',
      examples: ['alice@example.com'],
    }),
  },
  {
    ref: 'SharedLinkOtpAllowlistEntryWritable',
    description:
      'An entry used to write the OTP allowlist for a shared link. The entry can\nmatch either a specific email address or every email address that\nbelongs to a domain.',
  },
)

export type SharedLinkOtpAllowlistEntryWritable = Static<
  typeof SharedLinkOtpAllowlistEntryWritableSchema
>

export const SharedLinkOtpWritableNoneSchema = Type.Object(
  {
    mode: Type.Literal('none', {
      description: 'Set to `none` to disable OTP enforcement for the shared link.',
      examples: ['none'],
    }),
  },
  {
    ref: 'SharedLinkOtpWritableNone',
    description:
      'One-time-passcode (OTP) enforcement is turned off. The shared link is\naccessible without any one-time-passcode verification.',
  },
)

export type SharedLinkOtpWritableNone = Static<typeof SharedLinkOtpWritableNoneSchema>

export const SharedLinkOtpWritableOpenSchema = Type.Object(
  {
    mode: Type.Literal('open', {
      description:
        'Set to `open` to allow any anonymous recipient to request a\none-time-passcode to any email address.',
      examples: ['open'],
    }),
  },
  {
    ref: 'SharedLinkOtpWritableOpen',
    description:
      'Any anonymous recipient can request a one-time-passcode to any email\naddress and access the shared link after verifying it. Collaborators\nand registered Box users access the link without being prompted.',
  },
)

export type SharedLinkOtpWritableOpen = Static<typeof SharedLinkOtpWritableOpenSchema>

export const SharedLinkOtpWritableAllowlistSchema = Type.Object(
  {
    mode: Type.Literal('allowlist', {
      description:
        'Set to `allowlist` to restrict OTP requests to emails matching an\nentry on the `allowlist`.',
      examples: ['allowlist'],
    }),
    allowlist: Type.Array(SharedLinkOtpAllowlistEntryWritableSchema, {
      maxItems: 1000,
      description:
        'The list of email and domain entries that are permitted to access the\nshared link when `mode` is `allowlist`. Anonymous users whose\nemail matches an entry can request and verify a one-time-passcode.\n\nProviding this field replaces the entire existing allowlist; passing\nan empty array clears all entries. Required when `mode` is `allowlist`.',
      examples: [
        [
          { type: 'email', value: 'user@example.com' },
          { type: 'domain', value: 'example.com' },
        ],
      ],
    }),
  },
  {
    ref: 'SharedLinkOtpWritableAllowlist',
    description:
      'Anonymous recipients can request a one-time-passcode only when they\nenter an email that matches an entry on the `allowlist`.',
  },
)

export type SharedLinkOtpWritableAllowlist = Static<typeof SharedLinkOtpWritableAllowlistSchema>

export const SharedLinkOtpWritableSchema = Type.Union(
  [
    SharedLinkOtpWritableNoneSchema,
    SharedLinkOtpWritableOpenSchema,
    SharedLinkOtpWritableAllowlistSchema,
  ],
  {
    ref: 'SharedLinkOtpWritable',
    description:
      'One-time-passcode (OTP) settings for a shared link. When OTP enforcement\nis enabled, anonymous users must verify their identity via a\none-time-passcode emailed to them before the shared link will grant\naccess.\n\nOTP can only be used with shared links that have an `access` level of\n`open`. Password protection and OTP cannot be enabled at the same time.',
  },
)

export type SharedLinkOtpWritable = Static<typeof SharedLinkOtpWritableSchema>

export const ShieldInformationBarrierSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the shield information barrier.',
        examples: ['11446498'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('shield_information_barrier', {
        description: 'The type of the shield information barrier.',
        examples: ['shield_information_barrier'],
      }),
    ),
    enterprise: Type.Optional(EnterpriseBaseSchema),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('draft'),
          Type.Literal('pending'),
          Type.Literal('disabled'),
          Type.Literal('enabled'),
          Type.Literal('invalid'),
        ],
        { description: 'Status of the shield information barrier.', examples: ['draft'] },
      ),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'ISO date time string when this\nshield information barrier object was created.',
        examples: ['2020-06-26T18:44:45.869Z'],
      }),
    ),
    created_by: Type.Optional(UserBaseSchema),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO date time string when this shield information barrier was updated.',
        examples: ['2020-07-26T18:44:45.869Z'],
      }),
    ),
    updated_by: Type.Optional(UserBaseSchema),
    enabled_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO date time string when this shield information barrier was enabled.',
        examples: ['2020-07-26T18:44:45.869Z'],
      }),
    ),
    enabled_by: Type.Optional(
      Type.Intersect([
        UserBaseSchema,
        Type.Any({ description: 'The user that enabled this shield information barrier.' }),
      ]),
    ),
  },
  {
    ref: 'ShieldInformationBarrier',
    description: 'A standard representation of a\nshield information barrier object.',
  },
)

export type ShieldInformationBarrier = Static<typeof ShieldInformationBarrierSchema>

export const ShieldInformationBarrierBaseSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the shield information barrier.',
        examples: ['11446498'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('shield_information_barrier', {
        description: 'The type of the shield information barrier.',
        examples: ['shield_information_barrier'],
      }),
    ),
  },
  {
    ref: 'ShieldInformationBarrier--Base',
    description: 'A base representation of a\nshield information barrier object.',
  },
)

export type ShieldInformationBarrierBase = Static<typeof ShieldInformationBarrierBaseSchema>

export const ShieldInformationBarrierReferenceSchema = Type.Object(
  { shield_information_barrier: Type.Optional(ShieldInformationBarrierBaseSchema) },
  {
    ref: 'ShieldInformationBarrierReference',
    description: 'A shield information barrier reference for requests and responses.',
  },
)

export type ShieldInformationBarrierReference = Static<
  typeof ShieldInformationBarrierReferenceSchema
>

export const ShieldInformationBarrierReportBaseSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the shield information barrier report.',
        examples: ['11446498'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('shield_information_barrier_report', {
        description: 'The type of the shield information barrier report.',
        examples: ['shield_information_barrier_report'],
      }),
    ),
  },
  {
    ref: 'ShieldInformationBarrierReport--Base',
    description: 'A base representation of a\nshield information barrier report object.',
  },
)

export type ShieldInformationBarrierReportBase = Static<
  typeof ShieldInformationBarrierReportBaseSchema
>

export const ShieldInformationBarrierReportDetailsSchema = Type.Object(
  {
    details: Type.Optional(
      Type.Object({
        folder_id: Type.Optional(
          Type.String({ description: 'Folder ID for locating this report.', examples: ['124235'] }),
        ),
      }),
    ),
  },
  {
    ref: 'ShieldInformationBarrierReportDetails',
    description:
      'Indicates which folder the report\nfile is located and any errors when generating the report.',
  },
)

export type ShieldInformationBarrierReportDetails = Static<
  typeof ShieldInformationBarrierReportDetailsSchema
>

export const ShieldInformationBarrierReportSchema = Type.Intersect(
  [
    ShieldInformationBarrierReportBaseSchema,
    Type.Object({
      shield_information_barrier: Type.Optional(ShieldInformationBarrierReferenceSchema),
      status: Type.Optional(
        Type.Union(
          [
            Type.Literal('pending'),
            Type.Literal('error'),
            Type.Literal('done'),
            Type.Literal('cancelled'),
          ],
          { description: 'Status of the shield information report.', examples: ['pending'] },
        ),
      ),
      details: Type.Optional(ShieldInformationBarrierReportDetailsSchema),
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'ISO date time string when this\nshield information barrier report object was created.',
          examples: ['2020-06-26T18:44:45.869Z'],
        }),
      ),
      created_by: Type.Optional(
        Type.Intersect([
          UserBaseSchema,
          Type.Any({ description: 'The user who created this shield information barrier report.' }),
        ]),
      ),
      updated_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'ISO date time string when this\nshield information barrier report was updated.',
          examples: ['2020-07-26T18:44:45.869Z'],
        }),
      ),
    }),
  ],
  {
    ref: 'ShieldInformationBarrierReport',
    description: 'A standard representation\nof a shield information barrier report object.',
  },
)

export type ShieldInformationBarrierReport = Static<typeof ShieldInformationBarrierReportSchema>

export const ShieldInformationBarrierReportsSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    Type.Object({
      entries: Type.Optional(
        Type.Array(ShieldInformationBarrierReportSchema, {
          description: 'A list of shield information\nbarrier reports.',
        }),
      ),
    }),
  ],
  { ref: 'ShieldInformationBarrierReports', description: 'A list of shield barrier reports.' },
)

export type ShieldInformationBarrierReports = Static<typeof ShieldInformationBarrierReportsSchema>

export const ShieldInformationBarriersSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    Type.Object({
      entries: Type.Optional(
        Type.Array(ShieldInformationBarrierSchema, {
          description: 'A list of shield information barrier objects.',
        }),
      ),
    }),
  ],
  { ref: 'ShieldInformationBarriers', description: 'List of Shield Information Barrier objects.' },
)

export type ShieldInformationBarriers = Static<typeof ShieldInformationBarriersSchema>

export const ShieldInformationBarrierSegmentSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the shield information barrier segment.',
        examples: ['11446498'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('shield_information_barrier_segment', {
        description: 'The type of the shield information barrier segment.',
        examples: ['shield_information_barrier_segment'],
      }),
    ),
    shield_information_barrier: Type.Optional(ShieldInformationBarrierBaseSchema),
    name: Type.Optional(
      Type.String({
        description: 'Name of the shield information barrier segment.',
        examples: ['Investment Banking'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Description of the shield information barrier segment.',
        examples: [
          "'Corporate division that engages in advisory_based financial\n transactions on behalf of individuals, corporations, and governments.'",
        ],
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'ISO date time string when this shield information\nbarrier object was created.',
        examples: ['2020-06-26T18:44:45.869Z'],
      }),
    ),
    created_by: Type.Optional(
      Type.Intersect([
        UserBaseSchema,
        Type.Any({ description: 'The user who created this shield information barrier segment.' }),
      ]),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'ISO date time string when this\nshield information barrier segment was updated.',
        examples: ['2020-07-26T18:44:45.869Z'],
      }),
    ),
    updated_by: Type.Optional(
      Type.Intersect([
        UserBaseSchema,
        Type.Any({ description: 'The user that updated this shield information barrier segment.' }),
      ]),
    ),
  },
  {
    ref: 'ShieldInformationBarrierSegment',
    description: 'A shield information barrier segment object.',
  },
)

export type ShieldInformationBarrierSegment = Static<typeof ShieldInformationBarrierSegmentSchema>

export const ShieldInformationBarrierSegmentMemberBaseSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the\nshield information barrier segment member.',
        examples: ['11446498'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('shield_information_barrier_segment_member', {
        description: 'The type of the shield information barrier segment member.',
        examples: ['shield_information_barrier_segment_member'],
      }),
    ),
  },
  {
    ref: 'ShieldInformationBarrierSegmentMember--Base',
    description: 'A base representation of a\nshield information barrier segment member object.',
  },
)

export type ShieldInformationBarrierSegmentMemberBase = Static<
  typeof ShieldInformationBarrierSegmentMemberBaseSchema
>

export const ShieldInformationBarrierSegmentMemberMiniSchema = Type.Intersect(
  [
    ShieldInformationBarrierSegmentMemberBaseSchema,
    Type.Object({
      user: Type.Optional(
        Type.Intersect([
          UserBaseSchema,
          Type.Any({
            description:
              'The `type` and `id` of the requested shield information barrier segment member.',
          }),
        ]),
      ),
    }),
  ],
  {
    ref: 'ShieldInformationBarrierSegmentMember--Mini',
    description: 'A mini representation of a\nshield information barrier segment member object.',
  },
)

export type ShieldInformationBarrierSegmentMemberMini = Static<
  typeof ShieldInformationBarrierSegmentMemberMiniSchema
>

export const ShieldInformationBarrierSegmentMemberSchema = Type.Intersect(
  [
    ShieldInformationBarrierSegmentMemberMiniSchema,
    Type.Object({
      shield_information_barrier: Type.Optional(ShieldInformationBarrierBaseSchema),
      shield_information_barrier_segment: Type.Optional(
        Type.Object(
          {
            id: Type.Optional(
              Type.String({
                description:
                  'The ID reference of the requesting\nshield information barrier segment.',
                examples: ['432554'],
              }),
            ),
            type: Type.Optional(
              Type.Literal('shield_information_barrier_segment', {
                description: 'The type of the shield information barrier segment.',
                examples: ['shield_information_barrier_segment'],
              }),
            ),
          },
          {
            description:
              'The `type` and `id` of the requested\nshield information barrier segment.',
          },
        ),
      ),
      user: Type.Optional(
        Type.Intersect([
          UserBaseSchema,
          Type.Any({
            description:
              'The `type` and `id` of the requested shield information barrier segment member.',
          }),
        ]),
      ),
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'ISO date time string when this shield\ninformation barrier object was created.',
          examples: ['2020-06-26T18:44:45.869Z'],
        }),
      ),
      created_by: Type.Optional(
        Type.Intersect([
          UserBaseSchema,
          Type.Any({
            description: 'The user who created this shield information barrier segment member.',
          }),
        ]),
      ),
      updated_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'ISO date time string when this\nshield information barrier segment Member was updated.',
          examples: ['2020-07-26T18:44:45.869Z'],
        }),
      ),
      updated_by: Type.Optional(
        Type.Intersect([
          UserBaseSchema,
          Type.Any({
            description: 'The user that updated this shield information barrier segment Member.',
          }),
        ]),
      ),
    }),
  ],
  {
    ref: 'ShieldInformationBarrierSegmentMember',
    description:
      'A standard representation of a\nshield information barrier segment member object.',
  },
)

export type ShieldInformationBarrierSegmentMember = Static<
  typeof ShieldInformationBarrierSegmentMemberSchema
>

export const ShieldInformationBarrierSegmentMembersSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    Type.Object({
      entries: Type.Optional(
        Type.Array(ShieldInformationBarrierSegmentMemberSchema, {
          description: 'A list of shield information\nbarrier segment members.',
        }),
      ),
    }),
  ],
  {
    ref: 'ShieldInformationBarrierSegmentMembers',
    description: 'List of Shield Information Barrier Member objects.',
  },
)

export type ShieldInformationBarrierSegmentMembers = Static<
  typeof ShieldInformationBarrierSegmentMembersSchema
>

export const ShieldInformationBarrierSegmentRestrictionBaseSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('shield_information_barrier_segment_restriction', {
        description: 'Shield information barrier segment restriction.',
        examples: ['shield_information_barrier_segment_restriction'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The unique identifier for the\nshield information barrier segment restriction.',
        examples: ['11446498'],
      }),
    ),
    shield_information_barrier_segment: Type.Unknown(),
    restricted_segment: Type.Unknown(),
  },
  {
    ref: 'ShieldInformationBarrierSegmentRestriction--Base',
    description:
      'A base representation of\na segment restriction object for\nthe shield information barrier.',
  },
)

export type ShieldInformationBarrierSegmentRestrictionBase = Static<
  typeof ShieldInformationBarrierSegmentRestrictionBaseSchema
>

export const ShieldInformationBarrierSegmentRestrictionMiniSchema = Type.Intersect(
  [
    ShieldInformationBarrierSegmentRestrictionBaseSchema,
    Type.Object({
      shield_information_barrier_segment: Type.Optional(
        Type.Object(
          {
            id: Type.Optional(
              Type.String({
                description:
                  'The ID reference of the\nrequesting shield information barrier segment.',
                examples: ['1910967'],
              }),
            ),
            type: Type.Optional(
              Type.Literal('shield_information_barrier_segment', {
                description: 'The type of the shield information barrier segment.',
                examples: ['shield_information_barrier_segment'],
              }),
            ),
          },
          {
            description:
              'The `type` and `id` of the\nrequested shield information barrier segment.',
          },
        ),
      ),
      restricted_segment: Type.Optional(
        Type.Object(
          {
            id: Type.Optional(
              Type.String({
                description:
                  'The ID reference of the\nrestricted shield information barrier segment.',
                examples: ['1910967'],
              }),
            ),
            type: Type.Optional(
              Type.Literal('shield_information_barrier_segment', {
                description: 'The type of the shield information segment.',
                examples: ['shield_information_barrier_segment'],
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
    ref: 'ShieldInformationBarrierSegmentRestriction--Mini',
    description:
      'A mini representation of\na segment restriction object for\nthe shield information barrier.',
  },
)

export type ShieldInformationBarrierSegmentRestrictionMini = Static<
  typeof ShieldInformationBarrierSegmentRestrictionMiniSchema
>

export const ShieldInformationBarrierSegmentRestrictionSchema = Type.Intersect(
  [
    ShieldInformationBarrierSegmentRestrictionMiniSchema,
    Type.Object({
      shield_information_barrier: Type.Optional(ShieldInformationBarrierBaseSchema),
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'ISO date time string when this\nshield information barrier\nSegment Restriction object was created.',
          examples: ['2020-06-26T18:44:45.869Z'],
        }),
      ),
      created_by: Type.Optional(
        Type.Intersect([
          UserBaseSchema,
          Type.Any({
            description:
              'The user who created this shield information barrier segment Restriction.',
          }),
        ]),
      ),
      updated_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'ISO date time string when this\nshield information barrier segment\nRestriction was updated.',
          examples: ['2020-07-26T18:44:45.869Z'],
        }),
      ),
      updated_by: Type.Optional(
        Type.Intersect([
          UserBaseSchema,
          Type.Any({
            description:
              'The user that updated this shield information barrier segment Restriction.',
          }),
        ]),
      ),
    }),
  ],
  {
    ref: 'ShieldInformationBarrierSegmentRestriction',
    description:
      'A standard representation of a\nsegment restriction of a shield information barrier\nobject.',
  },
)

export type ShieldInformationBarrierSegmentRestriction = Static<
  typeof ShieldInformationBarrierSegmentRestrictionSchema
>

export const ShieldInformationBarrierSegmentRestrictionsSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    Type.Object({
      entries: Type.Optional(
        Type.Array(ShieldInformationBarrierSegmentRestrictionSchema, {
          description: 'A list of shield information barrier\nsegment restriction objects.',
        }),
      ),
    }),
  ],
  {
    ref: 'ShieldInformationBarrierSegmentRestrictions',
    description: 'List of shield information barrier segment restriction objects.',
  },
)

export type ShieldInformationBarrierSegmentRestrictions = Static<
  typeof ShieldInformationBarrierSegmentRestrictionsSchema
>

export const ShieldInformationBarrierSegmentsSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    Type.Object({
      entries: Type.Optional(
        Type.Array(ShieldInformationBarrierSegmentSchema, {
          description: 'A list of shield information barrier\nsegments.',
        }),
      ),
    }),
  ],
  {
    ref: 'ShieldInformationBarrierSegments',
    description: 'List of Shield Information Barrier Segment objects.',
  },
)

export type ShieldInformationBarrierSegments = Static<typeof ShieldInformationBarrierSegmentsSchema>

export const SignRequestPrefillTagSchema = Type.Object(
  {
    document_tag_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'This references the ID of a specific tag contained in a file of the signature request.',
          examples: ['1234'],
        }),
        Type.Null(),
      ]),
    ),
    text_value: Type.Optional(
      Type.Union([
        Type.String({ description: 'Text prefill value.', examples: ['text'] }),
        Type.Null(),
      ]),
    ),
    checkbox_value: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Checkbox prefill value.', examples: [true] }),
        Type.Null(),
      ]),
    ),
    date_value: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: 'Date prefill value.',
          examples: ['2021-04-26'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'SignRequestPrefillTag',
    description:
      'Prefill tags are used to prefill placeholders with signer input data. Only\none value field can be included.',
  },
)

export type SignRequestPrefillTag = Static<typeof SignRequestPrefillTagSchema>

export const SignRequestBaseSchema = Type.Object(
  {
    is_document_preparation_needed: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the sender should receive a `prepare_url` in the response to complete document preparation using the UI.',
        examples: [true],
      }),
    ),
    redirect_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'When specified, the signature request will be redirected to this url when a document is signed.',
          examples: ['https://www.example.com'],
        }),
        Type.Null(),
      ]),
    ),
    declined_redirect_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The uri that a signer will be redirected to after declining to sign a document.',
          examples: ['https://declined-redirect.com'],
        }),
        Type.Null(),
      ]),
    ),
    are_text_signatures_enabled: Type.Optional(
      Type.Boolean({
        description: 'Disables the usage of signatures generated by typing (text).',
        examples: [true],
        default: true,
      }),
    ),
    email_subject: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Subject of sign request email. This is cleaned by sign request. If this field is not passed, a default subject will be used.',
          examples: ['Sign Request from Acme'],
        }),
        Type.Null(),
      ]),
    ),
    email_message: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Message to include in sign request email. The field is cleaned through sanitization of specific characters. However, some html tags are allowed. Links included in the message are also converted to hyperlinks in the email. The message may contain the following html tags including `a`, `abbr`, `b`, `blockquote`, `code`, `em`, `i`, `ul`, `li`, `ol`, and `strong`. Be aware that when the text to html ratio is too high, the email may end up in spam filters. Custom styles on these tags are not allowed. If this field is not passed, a default message will be used.',
          examples: ['Hello! Please sign the document below'],
        }),
        Type.Null(),
      ]),
    ),
    are_reminders_enabled: Type.Optional(
      Type.Boolean({
        description:
          'Reminds signers to sign a document on day 3, 8, 13 and 18. Reminders are only sent to outstanding signers.',
        examples: [true],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Name of the signature request.', examples: ['name'] }),
    ),
    prefill_tags: Type.Optional(
      Type.Array(SignRequestPrefillTagSchema, {
        description:
          "When a document contains sign-related tags in the content, you can prefill them using this `prefill_tags` by referencing the 'id' of the tag as the `external_id` field of the prefill tag.",
      }),
    ),
    days_valid: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 730,
          description:
            'Set the number of days after which the created signature request will automatically expire if not completed. By default, we do not apply any expiration date on signature requests, and the signature request does not expire.',
          examples: [2],
        }),
        Type.Null(),
      ]),
    ),
    external_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'This can be used to reference an ID in an external system that the sign request is related to.',
          examples: ['123'],
        }),
        Type.Null(),
      ]),
    ),
    template_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'When a signature request is created from a template this field will indicate the id of that template.',
          examples: ['123075213-af2c8822-3ef2-4952-8557-52d69c2fe9cb'],
        }),
        Type.Null(),
      ]),
    ),
    external_system_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Used as an optional system name to appear in the signature log next to the signers who have been assigned the `embed_url_external_id`.',
          examples: ['Box'],
        }),
        Type.Null(),
      ]),
    ),
    request_flow: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The flow type of the sign request. Values can include `standard` or `cfr11`.\nWhen not specified during creation, a default is chosen based on admin settings.',
          examples: ['standard'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'SignRequest--Base',
    description: 'A standard representation of a signature request object.',
  },
)

export type SignRequestBase = Static<typeof SignRequestBaseSchema>

export const SignRequestSignerVerificationMethodLoginSchema = Type.Object(
  {
    type: Type.Literal('login', {
      description: 'The type of verification method.',
      examples: ['login'],
    }),
  },
  {
    ref: 'SignRequestSignerVerificationMethodLogin',
    description:
      'When used as a verification method the signer will need to \nlog in to a Box account before signing the request. If the \nsigner does not have an existing account, they will have the \noption to create a free Box account.',
  },
)

export type SignRequestSignerVerificationMethodLogin = Static<
  typeof SignRequestSignerVerificationMethodLoginSchema
>

export const SignRequestSignerVerificationMethodPhoneSMSSchema = Type.Object(
  {
    type: Type.Literal('phone', {
      description: 'The type of verification method.',
      examples: ['phone'],
    }),
    phone_number: Type.String({
      description: 'The phone number to where the message will be sent.',
      examples: ['+316314578901'],
    }),
  },
  {
    ref: 'SignRequestSignerVerificationMethodPhoneSMS',
    description:
      'When used as a verification method, prior to signing the document, \nthe signer will have to verify themselves using two-factor \nauthentication by receiving an SMS message on their phone.',
  },
)

export type SignRequestSignerVerificationMethodPhoneSMS = Static<
  typeof SignRequestSignerVerificationMethodPhoneSMSSchema
>

export const SignRequestSignerVerificationMethodCacPivSchema = Type.Object(
  {
    type: Type.Literal('cac_piv', {
      description: 'The type of verification method.',
      examples: ['cac_piv'],
    }),
  },
  {
    ref: 'SignRequestSignerVerificationMethodCacPiv',
    description:
      'The verification method to be used when user has to verify themselves using a CAC/PIV smart-card.',
  },
)

export type SignRequestSignerVerificationMethodCacPiv = Static<
  typeof SignRequestSignerVerificationMethodCacPivSchema
>

export const SignRequestSignerVerificationMethodSchema = Type.Union(
  [
    SignRequestSignerVerificationMethodLoginSchema,
    SignRequestSignerVerificationMethodPhoneSMSSchema,
    SignRequestSignerVerificationMethodCacPivSchema,
  ],
  {
    ref: 'SignRequestSignerVerificationMethod',
    description:
      'A verification method for a signer in a Sign Request. \nThis property can be used instead of the `login_required` and `verification_phone_number` properties.\nIf this property is used, the `login_required` and `verification_phone_number` properties will be ignored.',
  },
)

export type SignRequestSignerVerificationMethod = Static<
  typeof SignRequestSignerVerificationMethodSchema
>

export const SignRequestCreateSignerSchema = Type.Object(
  {
    email: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Email address of the signer.\nThe email address of the signer is required when making signature requests, except when using templates that are configured to include emails.',
          examples: ['example@gmail.com'],
        }),
        Type.Null(),
      ]),
    ),
    role: Type.Optional(
      Type.Union(
        [Type.Literal('signer'), Type.Literal('approver'), Type.Literal('final_copy_reader')],
        {
          description:
            'Defines the role of the signer in the signature request. A `signer`\nmust sign the document and an `approver` must approve the document. A\n`final_copy_reader` only receives the final signed document and signing\nlog.',
          examples: ['signer'],
          default: 'signer',
        },
      ),
    ),
    is_in_person: Type.Optional(
      Type.Boolean({
        description:
          'Used in combination with an embed URL for a sender. After the\nsender signs, they are redirected to the next `in_person` signer.',
        examples: [true],
      }),
    ),
    order: Type.Optional(
      Type.Integer({ minimum: 0, description: 'Order of the signer.', examples: [2] }),
    ),
    embed_url_external_user_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'User ID for the signer in an external application responsible\nfor authentication when accessing the embed URL.',
          examples: ['1234'],
        }),
        Type.Null(),
      ]),
    ),
    redirect_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The URL that a signer will be redirected\nto after signing a document. Defining this URL\noverrides default or global redirect URL\nsettings for a specific signer.\nIf no declined redirect URL is specified,\nthis URL will be used for decline actions as well.',
          examples: ['https://example.com'],
        }),
        Type.Null(),
      ]),
    ),
    declined_redirect_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The URL that a signer will be redirect\nto after declining to sign a document.\nDefining this URL overrides default or global\ndeclined redirect URL settings for a specific signer.',
          examples: ['https://declined-example.com'],
        }),
        Type.Null(),
      ]),
    ),
    login_required: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'If set to true, the signer will need to log in to a Box account\nbefore signing the request. If the signer does not have\nan existing account, they will have the option to create\na free Box account.',
          examples: [true],
        }),
        Type.Null(),
      ]),
    ),
    verification_phone_number: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'If set, this phone number will be used to verify the signer\nvia two-factor authentication before they are able to sign the document.\nCannot be selected in combination with `login_required`.',
          examples: ['6314578901'],
        }),
        Type.Null(),
      ]),
    ),
    password: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'If set, the signer is required to enter the password before they are able\nto sign a document. This field is write only.',
          examples: ['SecretPassword123'],
          writeOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    signer_group_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'If set, signers who have the same value will be assigned to the same input and to the same signer group.\nA signer group is not a Box Group. It is an entity that belongs to a Sign Request and can only be\nused/accessed within this Sign Request. A signer group is expected to have more than one signer.\nIf the provided value is only used for one signer, this value will be ignored and request will be handled\nas it was intended for an individual signer. The value provided can be any string and only used to\ndetermine which signers belongs to same group. A successful response will provide a generated UUID value\ninstead for signers in the same signer group.',
          examples: ['cd4ff89-8fc1-42cf-8b29-1890dedd26d7'],
        }),
        Type.Null(),
      ]),
    ),
    suppress_notifications: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'If true, no emails about the sign request are sent.\nThe `embed_url_external_user_id` parameter is required when using\n`suppress_notifications` for a signer.',
          examples: [false],
        }),
        Type.Null(),
      ]),
    ),
    language: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The language of the user, formatted in modified version of the\n[ISO 639-1](https://developer.box.com/guides/api-calls/language-codes) format.',
          examples: ['en'],
        }),
        Type.Null(),
      ]),
    ),
    verification_method: Type.Optional(
      Type.Union(
        [
          SignRequestSignerVerificationMethodSchema,
          Type.Union([
            Type.Object(
              {},
              {
                additionalProperties: false,
                description: 'The definition for a null schema type in OpenAPI `3.0`.',
              },
            ),
            Type.Null(),
          ]),
        ],
        { description: 'The verification method for the signer.', examples: [{ type: 'login' }] },
      ),
    ),
  },
  {
    ref: 'SignRequestCreateSigner',
    description: 'The schema for a Signer object used in\nfor creating a Box Sign request object.',
  },
)

export type SignRequestCreateSigner = Static<typeof SignRequestCreateSignerSchema>

export const SignRequestSignerInputEmailValidationSchema = Type.Object(
  {
    validation_type: Type.Literal('email', {
      description: 'Validates that the text input is an email address.',
      examples: ['email'],
    }),
  },
  {
    ref: 'SignRequestSignerInputEmailValidation',
    description:
      'Specifies the formatting rules that signers must follow for text field inputs.\nIf set, this validation is mandatory.',
  },
)

export type SignRequestSignerInputEmailValidation = Static<
  typeof SignRequestSignerInputEmailValidationSchema
>

export const SignRequestSignerInputCustomValidationSchema = Type.Object(
  {
    validation_type: Type.Literal('custom', {
      description:
        'Defines the validation format for the text input as custom.\nA custom regular expression is used for validation.',
      examples: ['custom'],
    }),
    custom_regex: Type.Union([
      Type.String({
        description: 'Regular expression used for validation.',
        examples: ['(^[a-zA-Z0-9._%+-]+)'],
      }),
      Type.Null(),
    ]),
    custom_error_message: Type.Union([
      Type.String({
        description: 'Error message shown if input fails custom regular expression validation.',
        examples: ['Please enter a valid value.'],
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'SignRequestSignerInputCustomValidation',
    description:
      'Specifies the custom validation rules for a text field input by the signer.\nIf set, this validation is mandatory.',
  },
)

export type SignRequestSignerInputCustomValidation = Static<
  typeof SignRequestSignerInputCustomValidationSchema
>

export const SignRequestSignerInputZIPValidationSchema = Type.Object(
  {
    validation_type: Type.Literal('zip', {
      description: 'Validates that the text input is a ZIP code.',
      examples: ['zip'],
    }),
  },
  {
    ref: 'SignRequestSignerInputZIPValidation',
    description:
      'Specifies the validation rules for a text field input by the signer.\nIf set, this validation is mandatory.',
  },
)

export type SignRequestSignerInputZIPValidation = Static<
  typeof SignRequestSignerInputZIPValidationSchema
>

export const SignRequestSignerInputZIP4ValidationSchema = Type.Object(
  {
    validation_type: Type.Literal('zip_4', {
      description: 'Validates that the text input is a ZIP+4 code.',
      examples: ['zip_4'],
    }),
  },
  {
    ref: 'SignRequestSignerInputZIP4Validation',
    description:
      'Specifies the validation rules for a text field input by the signer.\nIf set, this validation is mandatory.',
  },
)

export type SignRequestSignerInputZIP4Validation = Static<
  typeof SignRequestSignerInputZIP4ValidationSchema
>

export const SignRequestSignerInputZIPJPValidationSchema = Type.Object(
  {
    validation_type: Type.Literal('zip_jp', {
      description: 'Validates that the text input is a Japanese ZIP code.',
      examples: ['zip_jp'],
    }),
  },
  {
    ref: 'SignRequestSignerInputZIPJPValidation',
    description:
      'Specifies the validation rules for a text field input by the signer.\nIf set, this validation is mandatory.',
  },
)

export type SignRequestSignerInputZIPJPValidation = Static<
  typeof SignRequestSignerInputZIPJPValidationSchema
>

export const SignRequestSignerInputSSNValidationSchema = Type.Object(
  {
    validation_type: Type.Literal('ssn', {
      description: 'Validates that the text input is a Social Security Number (SSN).',
      examples: ['ssn'],
    }),
  },
  {
    ref: 'SignRequestSignerInputSSNValidation',
    description:
      'Specifies the validation rules for a text field input by the signer.\nIf set, this validation is mandatory.',
  },
)

export type SignRequestSignerInputSSNValidation = Static<
  typeof SignRequestSignerInputSSNValidationSchema
>

export const SignRequestSignerInputNumberWithPeriodValidationSchema = Type.Object(
  {
    validation_type: Type.Optional(
      Type.Literal('number_with_period', {
        description:
          'Validates that the text input uses a number format with a period as the decimal separator (for example, 1.23).',
        examples: ['number_with_period'],
      }),
    ),
  },
  {
    ref: 'SignRequestSignerInputNumberWithPeriodValidation',
    description:
      'Specifies the number with period formatting rules for a text field input by the signer.\nIf set, this validation is mandatory.',
  },
)

export type SignRequestSignerInputNumberWithPeriodValidation = Static<
  typeof SignRequestSignerInputNumberWithPeriodValidationSchema
>

export const SignRequestSignerInputNumberWithCommaValidationSchema = Type.Object(
  {
    validation_type: Type.Optional(
      Type.Literal('number_with_comma', {
        description:
          'Validates that the text input uses a number format with a comma as the decimal separator (for example, 1,23).',
        examples: ['number_with_comma'],
      }),
    ),
  },
  {
    ref: 'SignRequestSignerInputNumberWithCommaValidation',
    description:
      'Specifies the number with comma formatting rules for a text field input by the signer.\nIf set, this validation is mandatory.',
  },
)

export type SignRequestSignerInputNumberWithCommaValidation = Static<
  typeof SignRequestSignerInputNumberWithCommaValidationSchema
>

export const SignRequestSignerInputDateISOValidationSchema = Type.Object(
  {
    validation_type: Type.Optional(
      Type.Literal('date_iso', {
        description: 'Validates that the text input uses the ISO date format `YYYY-MM-DD`.',
        examples: ['date_iso'],
      }),
    ),
  },
  {
    ref: 'SignRequestSignerInputDateISOValidation',
    description:
      'Specifies the ISO date formatting rules for a text field input by the signer. \nIf set, this validation is mandatory. \nThe date format follows `YYYY-MM-DD` pattern.',
  },
)

export type SignRequestSignerInputDateISOValidation = Static<
  typeof SignRequestSignerInputDateISOValidationSchema
>

export const SignRequestSignerInputDateUSValidationSchema = Type.Object(
  {
    validation_type: Type.Optional(
      Type.Literal('date_us', {
        description: 'Validates that the text input uses the US date format `MM/DD/YYYY`.',
        examples: ['date_us'],
      }),
    ),
  },
  {
    ref: 'SignRequestSignerInputDateUSValidation',
    description:
      'Specifies the US date formatting rules for a text field input by the signer. \nIf set, this validation is mandatory. \nThe date format follows `MM/DD/YYYY` pattern.',
  },
)

export type SignRequestSignerInputDateUSValidation = Static<
  typeof SignRequestSignerInputDateUSValidationSchema
>

export const SignRequestSignerInputDateEUValidationSchema = Type.Object(
  {
    validation_type: Type.Optional(
      Type.Literal('date_eu', {
        description: 'Validates that the text input uses the European date format `DD/MM/YYYY`.',
        examples: ['date_eu'],
      }),
    ),
  },
  {
    ref: 'SignRequestSignerInputDateEUValidation',
    description:
      'Specifies the date formatting rules used in Europe for a text field input by the signer. \nIf set, this validation is mandatory. \nThe date format follows `DD/MM/YYYY` pattern.',
  },
)

export type SignRequestSignerInputDateEUValidation = Static<
  typeof SignRequestSignerInputDateEUValidationSchema
>

export const SignRequestSignerInputDateAsiaValidationSchema = Type.Object(
  {
    validation_type: Type.Optional(
      Type.Literal('date_asia', {
        description: 'Validates that the text input uses the Asian date format `YYYY/MM/DD`.',
        examples: ['date_asia'],
      }),
    ),
  },
  {
    ref: 'SignRequestSignerInputDateAsiaValidation',
    description:
      'Specifies the date formatting rules used in Asia for a text field input by the signer. \nIf set, this validation is mandatory. \nThe date format follows `YYYY/MM/DD` pattern.',
  },
)

export type SignRequestSignerInputDateAsiaValidation = Static<
  typeof SignRequestSignerInputDateAsiaValidationSchema
>

export const SignRequestSignerInputValidationSchema = Type.Union(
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
    ref: 'SignRequestSignerInputValidation',
    description:
      'Specifies the formatting rules that signers must follow for text field inputs.\nIf set, this validation is mandatory. \nThe format can be selected from a predefined list of options (e.g., email, phone number, date) or\ndefined using a custom regular expression.',
  },
)

export type SignRequestSignerInputValidation = Static<typeof SignRequestSignerInputValidationSchema>

export const SignRequestSignerInputSchema = Type.Intersect(
  [
    SignRequestPrefillTagSchema,
    Type.Object({
      type: Type.Optional(
        Type.Union(
          [
            Type.Literal('signature'),
            Type.Literal('date'),
            Type.Literal('text'),
            Type.Literal('checkbox'),
            Type.Literal('radio'),
            Type.Literal('dropdown'),
          ],
          { description: 'Type of input.', examples: ['text'] },
        ),
      ),
      content_type: Type.Optional(
        Type.Union(
          [
            Type.Literal('signature'),
            Type.Literal('initial'),
            Type.Literal('stamp'),
            Type.Literal('date'),
            Type.Literal('checkbox'),
            Type.Literal('text'),
            Type.Literal('full_name'),
            Type.Literal('first_name'),
            Type.Literal('last_name'),
            Type.Literal('company'),
            Type.Literal('title'),
            Type.Literal('email'),
            Type.Literal('attachment'),
            Type.Literal('radio'),
            Type.Literal('dropdown'),
          ],
          { description: 'Content type of input.', examples: ['signature'] },
        ),
      ),
      page_index: Type.Optional(
        Type.Integer({ description: 'Index of page that the input is on.', examples: [4] }),
      ),
      read_only: Type.Optional(
        Type.Boolean({
          description: 'Indicates whether this input is read-only (cannot be modified by signers).',
          examples: [true],
        }),
      ),
      validation: Type.Optional(
        Type.Union(
          [
            SignRequestSignerInputValidationSchema,
            Type.Union([
              Type.Object(
                {},
                {
                  additionalProperties: false,
                  description: 'The definition for a null schema type in OpenAPI `3.0`.',
                },
              ),
              Type.Null(),
            ]),
          ],
          {
            description:
              'Specifies the formatting rules that signers must follow for text field inputs.\nIf set, this validation is mandatory.',
            examples: [{ validation_type: 'email' }],
          },
        ),
      ),
      reason: Type.Optional(
        Type.Union([
          Type.String({
            description:
              "The reason for the signer's input, applicable to signature or initial content types\nin a `cfr11` request flow. The value is `null` when not applicable.",
            examples: ['I read and approve this document'],
          }),
          Type.Null(),
        ]),
      ),
      is_validated: Type.Optional(
        Type.Union([
          Type.Boolean({
            description:
              "Indicates whether the signer's input has been validated through re-authentication.\nApplicable only for signature or initial content types in a `cfr11` request flow.\nThe value is `null` for standard request flows or non-applicable input types.",
            examples: [true],
          }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  { ref: 'SignRequestSignerInput', description: 'Input created by a Signer on a Sign Request.' },
)

export type SignRequestSignerInput = Static<typeof SignRequestSignerInputSchema>

export const SignRequestSignerAttachmentSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Union([
        Type.String({ description: 'Identifier of the attachment file.', examples: ['12345'] }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Display name of the attachment file.',
          examples: ['proof_of_identity.pdf'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'SignRequestSignerAttachment',
    description: 'Metadata describing a file uploaded by a signer as an attachment.',
  },
)

export type SignRequestSignerAttachment = Static<typeof SignRequestSignerAttachmentSchema>

export const SignRequestSignerSchema = Type.Intersect(
  [
    SignRequestCreateSignerSchema,
    Type.Object({
      has_viewed_document: Type.Optional(
        Type.Boolean({
          description: 'Set to `true` if the signer views the document.',
          examples: [true],
          readOnly: true,
        }),
      ),
      signer_decision: Type.Optional(
        Type.Union([
          Type.Object(
            {
              type: Type.Optional(
                Type.Union([Type.Literal('signed'), Type.Literal('declined')], {
                  description: 'Type of decision made by the signer.',
                  examples: ['signed'],
                }),
              ),
              finalized_at: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description: 'Date and Time that the decision was made.',
                  examples: ['2021-04-26T08:12:13.982Z'],
                }),
              ),
              additional_info: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      'Additional info about the decision, such as the decline reason from the signer.',
                    examples: ['Requesting changes before signing.'],
                  }),
                  Type.Null(),
                ]),
              ),
            },
            { description: 'Final decision made by the signer.' },
          ),
          Type.Null(),
        ]),
      ),
      inputs: Type.Optional(Type.Array(SignRequestSignerInputSchema, { readOnly: true })),
      embed_url: Type.Optional(
        Type.Union([
          Type.String({
            description: 'URL to direct a signer to for signing.',
            examples: ['https://example.com'],
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
      iframeable_embed_url: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'This URL is specifically designed for\nsigning documents within an HTML `iframe` tag.\nIt will be returned in the response\nonly if the `embed_url_external_user_id`\nparameter was passed in the\n`create Box Sign request` call.',
            examples: [
              'https://app.box.com/embed/sign/document/gfhr4222-a331-494b-808b-79bc7f3992a3/f14d7098-a331-494b-808b-79bc7f3992a4',
            ],
          }),
          Type.Null(),
        ]),
      ),
      attachments: Type.Optional(
        Type.Union([
          Type.Array(SignRequestSignerAttachmentSchema, {
            description: 'Attachments that the signer uploaded.',
          }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  {
    ref: 'SignRequestSigner',
    description: 'The schema for a Signer object used\non the body of a Box Sign request object.',
  },
)

export type SignRequestSigner = Static<typeof SignRequestSignerSchema>

export const SignRequestSchema = Type.Intersect(
  [
    SignRequestBaseSchema,
    Type.Object({
      type: Type.Optional(
        Type.Literal('sign-request', {
          description: 'The value will always be `sign-request`.',
          examples: ['sign-request'],
        }),
      ),
      source_files: Type.Optional(
        Type.Array(FileBaseSchema, {
          description:
            'List of files to create a signing document from. This is currently limited to ten files. Only the ID and type fields are required for each file.',
        }),
      ),
      signers: Type.Optional(
        Type.Array(SignRequestSignerSchema, {
          description: 'Array of signers for the signature request.',
        }),
      ),
      signature_color: Type.Optional(
        Type.Union([
          Type.String({
            description: 'Force a specific color for the signature (blue, black, or red).',
            examples: ['blue'],
          }),
          Type.Null(),
        ]),
      ),
      id: Type.Optional(Type.String({ description: 'Box Sign request ID.', examples: ['12345'] })),
      prepare_url: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'This URL is returned if `is_document_preparation_needed` is\nset to `true` in the request. The parameter is used to prepare\nthe signature request\nusing the UI. The signature request is not\nsent until the preparation\nphase is complete.',
            examples: ['https://prepareurl.com'],
          }),
          Type.Null(),
        ]),
      ),
      signing_log: Type.Optional(
        Type.Intersect([
          FileMiniSchema,
          Type.Any({
            description:
              'Reference to a file that holds a log of all signer activity for\nthe request.',
          }),
        ]),
      ),
      status: Type.Optional(
        Type.Union(
          [
            Type.Literal('converting'),
            Type.Literal('created'),
            Type.Literal('sent'),
            Type.Literal('viewed'),
            Type.Literal('signed'),
            Type.Literal('cancelled'),
            Type.Literal('declined'),
            Type.Literal('error'),
            Type.Literal('error_converting'),
            Type.Literal('error_sending'),
            Type.Literal('expired'),
            Type.Literal('finalizing'),
            Type.Literal('error_finalizing'),
          ],
          {
            description: 'Describes the status of the signature request.',
            examples: ['converting'],
          },
        ),
      ),
      sign_files: Type.Optional(
        Type.Object(
          {
            files: Type.Optional(Type.Array(FileMiniSchema)),
            is_ready_for_download: Type.Optional(
              Type.Boolean({
                description:
                  'Indicates whether the `sign_files` documents are processing\nand the PDFs may be out of date. A change to any document\nrequires processing on all `sign_files`. We\nrecommended waiting until processing is finished\n(and this value is true) before downloading the PDFs.',
                examples: [true],
              }),
            ),
          },
          {
            description:
              'List of files that will be signed, which are copies of the original\nsource files. A new version of these files are created as signers sign\nand can be downloaded at any point in the signing process.',
          },
        ),
      ),
      auto_expire_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description:
              'Uses `days_valid` to calculate the date and time, in GMT, the sign request will expire if unsigned.',
            examples: ['2021-04-26T08:12:13.982Z'],
          }),
          Type.Null(),
        ]),
      ),
      parent_folder: Type.Optional(
        Type.Intersect([
          FolderMiniSchema,
          Type.Any({
            description:
              'The destination folder to place final, signed document and signing\nlog.\n\nWhen this value was not passed in when the signature request was\ncreated, then we will use a default folder which is either the parent\nfolder of the first source file in the payload if we have the permission\nto upload to that folder or a folder called "My Sign Requests".',
          }),
        ]),
      ),
      collaborator_level: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The collaborator level of the user to the sign request. Values can include "owner", "editor", and "viewer".',
            examples: ['owner'],
          }),
          Type.Null(),
        ]),
      ),
      short_id: Type.Optional(
        Type.String({
          description: 'Short identifier for the sign request.',
          examples: ['SR-12345'],
        }),
      ),
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'Timestamp marking when the sign request was created.',
          examples: ['2025-02-01T12:00:00Z'],
        }),
      ),
      finished_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description: 'Timestamp indicating when all signing actions completed.',
            examples: ['2025-02-02T12:00:00Z'],
          }),
          Type.Null(),
        ]),
      ),
      error_code: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'When the sign request is in an error state, identifies the specific\nreason. Null when no error code applies.',
            examples: ['cfr11_validation_failed'],
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
      sender_email: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The email address of the sender of the sign request.',
            examples: ['sender@box.com'],
          }),
          Type.Null(),
        ]),
      ),
      sender_id: Type.Optional(
        Type.Union([
          Type.Integer({
            description: 'The user ID of the sender of the sign request.',
            examples: [12345],
          }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  { ref: 'SignRequest', description: 'A Box Sign request object.' },
)

export type SignRequest = Static<typeof SignRequestSchema>

export const SignRequestCancelRequestSchema = Type.Object(
  {
    reason: Type.Optional(
      Type.String({
        description: 'An optional reason for cancelling the sign request.',
        examples: ['Project cancelled'],
      }),
    ),
  },
  { ref: 'SignRequestCancelRequest', description: 'Request body for cancelling a sign request.' },
)

export type SignRequestCancelRequest = Static<typeof SignRequestCancelRequestSchema>

export const SignRequestCreateRequestSchema = Type.Intersect(
  [
    SignRequestBaseSchema,
    Type.Object({
      source_files: Type.Optional(
        Type.Union([
          Type.Array(FileBaseSchema, {
            maxItems: 10,
            description:
              'List of files to create a signing document from. This is currently limited to ten files. Only the ID and type fields are required for each file.',
          }),
          Type.Null(),
        ]),
      ),
      signature_color: Type.Optional(
        Type.Union([
          Type.Union([Type.Literal('blue'), Type.Literal('black'), Type.Literal('red')], {
            description: 'Force a specific color for the signature (blue, black, or red).',
            examples: ['blue'],
          }),
          Type.Null(),
        ]),
      ),
      signers: Type.Optional(
        Type.Array(SignRequestCreateSignerSchema, {
          description:
            'Array of signers for the signature request. 35 is the\nmax number of signers permitted.\n\n**Note**: It may happen that some signers belong to conflicting [segments](https://developer.box.com/reference/resources/shield-information-barrier-segment-member) (user groups).\nThis means that due to the security policies, users are assigned to segments to prevent exchanges or communication that could lead to ethical conflicts.\nIn such a case, an attempt to send the sign request will result in an error.\n\nRead more about [segments and ethical walls](https://support.box.com/hc/en-us/articles/9920431507603-Understanding-Information-Barriers#h_01GFVJEHQA06N7XEZ4GCZ9GFAQ).',
        }),
      ),
      parent_folder: Type.Optional(
        Type.Intersect([
          FolderMiniSchema,
          Type.Any({
            description:
              'The destination folder to place final, signed document and signing\nlog. Only `ID` and `type` fields are required. The root folder,\nfolder ID `0`, cannot be used and can also not be null.\n\nWhen this value is not passed in when the signature request, then\nwe will use a default folder which is either the parent folder of\nthe first source file in the payload if we have the permission to\nupload to that folder or a folder called "My Sign Requests".',
          }),
        ]),
      ),
    }),
  ],
  { ref: 'SignRequestCreateRequest', description: 'Creates a Box Sign request object.' },
)

export type SignRequestCreateRequest = Static<typeof SignRequestCreateRequestSchema>

export const SignRequestsSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    Type.Object({
      entries: Type.Optional(
        Type.Array(SignRequestSchema, { description: 'A list of Box Sign requests.' }),
      ),
    }),
  ],
  {
    ref: 'SignRequests',
    description:
      'A standard representation of a signature request, as returned from any Box Sign\nAPI endpoints by default.',
  },
)

export type SignRequests = Static<typeof SignRequestsSchema>

export const TemplateSignerInputSchema = Type.Intersect(
  [
    SignRequestPrefillTagSchema,
    Type.Object({
      type: Type.Optional(
        Type.Union(
          [
            Type.Literal('signature'),
            Type.Literal('date'),
            Type.Literal('text'),
            Type.Literal('checkbox'),
            Type.Literal('attachment'),
            Type.Literal('radio'),
            Type.Literal('dropdown'),
          ],
          { description: 'Type of input.', examples: ['text'] },
        ),
      ),
      content_type: Type.Optional(
        Type.Union(
          [
            Type.Literal('signature'),
            Type.Literal('initial'),
            Type.Literal('stamp'),
            Type.Literal('date'),
            Type.Literal('checkbox'),
            Type.Literal('text'),
            Type.Literal('full_name'),
            Type.Literal('first_name'),
            Type.Literal('last_name'),
            Type.Literal('company'),
            Type.Literal('title'),
            Type.Literal('email'),
            Type.Literal('attachment'),
            Type.Literal('radio'),
            Type.Literal('dropdown'),
          ],
          { description: 'Content type of input.', examples: ['text'] },
        ),
      ),
      is_required: Type.Optional(
        Type.Boolean({ description: 'Whether or not the input is required.', examples: [true] }),
      ),
      page_index: Type.Optional(
        Type.Integer({ description: 'Index of page that the input is on.', examples: [4] }),
      ),
      document_id: Type.Optional(
        Type.Union([
          Type.String({
            description: 'Document identifier.',
            examples: ['123075213-eb54b537-8b25-445e-87c1-5a1c67d8cbd7'],
          }),
          Type.Null(),
        ]),
      ),
      dropdown_choices: Type.Optional(
        Type.Union([
          Type.Array(Type.String(), {
            description:
              'When the input is of the type `dropdown` this\nvalues will be filled with all the\ndropdown options.',
            examples: [['Yes', 'No', 'Maybe']],
          }),
          Type.Null(),
        ]),
      ),
      group_id: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'When the input is of type `radio` they can be\ngrouped to gather with this identifier.',
            examples: ['da317330-225a-4c72-89ad-0d6dcaaf4df6'],
          }),
          Type.Null(),
        ]),
      ),
      coordinates: Type.Optional(
        Type.Object(
          {
            x: Type.Optional(
              Type.Number({
                description:
                  'Relative x coordinate to the page the input is on, ranging from 0 to 1.',
                examples: [0.672258592471358],
              }),
            ),
            y: Type.Optional(
              Type.Number({
                description:
                  'Relative y coordinate to the page the input is on, ranging from 0 to 1.',
                examples: [0.18654283173599448],
              }),
            ),
          },
          { description: 'Where the input is located on a page.' },
        ),
      ),
      dimensions: Type.Optional(
        Type.Object(
          {
            width: Type.Optional(
              Type.Number({
                description: 'Relative width to the page the input is on, ranging from 0 to 1.',
                examples: [0.2618657937806874],
              }),
            ),
            height: Type.Optional(
              Type.Number({
                description: 'Relative height to the page the input is on, ranging from 0 to 1.',
                examples: [0.05311728090109673],
              }),
            ),
          },
          { description: 'The size of the input.' },
        ),
      ),
      label: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The label field is used especially for text, attachment, radio, and checkbox type inputs.',
            examples: ['Legal name'],
          }),
          Type.Null(),
        ]),
      ),
      read_only: Type.Optional(
        Type.Boolean({
          description: 'Indicates whether this input is read-only (cannot be modified by signers).',
          examples: [true],
        }),
      ),
      validation: Type.Optional(
        Type.Union(
          [
            SignRequestSignerInputValidationSchema,
            Type.Union([
              Type.Object(
                {},
                {
                  additionalProperties: false,
                  description: 'The definition for a null schema type in OpenAPI `3.0`.',
                },
              ),
              Type.Null(),
            ]),
          ],
          {
            description:
              'Specifies the formatting rules that signers must follow for text field inputs.\nIf set, this validation is mandatory.',
            examples: [{ validation_type: 'email' }],
          },
        ),
      ),
    }),
  ],
  { ref: 'TemplateSignerInput', description: 'Input created by a Signer on a Template.' },
)

export type TemplateSignerInput = Static<typeof TemplateSignerInputSchema>

export const TemplateSignerVerificationMethodLoginSchema = Type.Object(
  {
    type: Type.Literal('login', {
      description: 'The type of verification method.',
      examples: ['login'],
    }),
  },
  {
    ref: 'TemplateSignerVerificationMethodLogin',
    description:
      'When used as a verification method the signer will need to \nlog in to a Box account before signing the request. If the \nsigner does not have an existing account, they will have the \noption to create a free Box account.',
  },
)

export type TemplateSignerVerificationMethodLogin = Static<
  typeof TemplateSignerVerificationMethodLoginSchema
>

export const TemplateSignerVerificationMethodPhoneSMSSchema = Type.Object(
  {
    type: Type.Literal('phone', {
      description: 'The type of verification method.',
      examples: ['phone'],
    }),
  },
  {
    ref: 'TemplateSignerVerificationMethodPhoneSMS',
    description:
      'When used as a verification method, prior to signing the document, \nthe signer will have to verify themselves using two-factor \nauthentication by receiving an SMS message on their phone.',
  },
)

export type TemplateSignerVerificationMethodPhoneSMS = Static<
  typeof TemplateSignerVerificationMethodPhoneSMSSchema
>

export const TemplateSignerVerificationMethodCacPivSchema = Type.Object(
  {
    type: Type.Literal('cac_piv', {
      description: 'The type of verification method.',
      examples: ['cac_piv'],
    }),
  },
  {
    ref: 'TemplateSignerVerificationMethodCacPiv',
    description:
      'The verification method to be used when user has to verify themselves using a CAC/PIV smart-card.',
  },
)

export type TemplateSignerVerificationMethodCacPiv = Static<
  typeof TemplateSignerVerificationMethodCacPivSchema
>

export const TemplateSignerVerificationMethodSchema = Type.Union(
  [
    TemplateSignerVerificationMethodLoginSchema,
    TemplateSignerVerificationMethodPhoneSMSSchema,
    TemplateSignerVerificationMethodCacPivSchema,
  ],
  {
    ref: 'TemplateSignerVerificationMethod',
    description:
      'A verification method for a signer in a Sign Request Template.\nThis property can be used instead of the `login_required`, `is_phone_number_required` properties.\nIf this property is used, the `login_required` and `is_phone_number_required` properties will be ignored.',
  },
)

export type TemplateSignerVerificationMethod = Static<typeof TemplateSignerVerificationMethodSchema>

export const TemplateSignerSchema = Type.Object(
  {
    inputs: Type.Optional(Type.Array(TemplateSignerInputSchema, { readOnly: true })),
    email: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Email address of the signer.',
          examples: ['example@mail.com'],
        }),
        Type.Null(),
      ]),
    ),
    role: Type.Optional(
      Type.Union(
        [Type.Literal('signer'), Type.Literal('approver'), Type.Literal('final_copy_reader')],
        {
          description:
            'Defines the role of the signer in the signature request. A role of\n`signer` needs to sign the document, a role `approver`\napproves the document and\na `final_copy_reader` role only\nreceives the final signed document and signing log.',
          examples: ['signer'],
          default: 'signer',
        },
      ),
    ),
    is_in_person: Type.Optional(
      Type.Boolean({
        description:
          'Used in combination with an embed URL for a sender.\nAfter the sender signs, they will be\nredirected to the next `in_person` signer.',
        examples: [true],
      }),
    ),
    order: Type.Optional(
      Type.Integer({ minimum: 0, description: 'Order of the signer.', examples: [2] }),
    ),
    signer_group_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'If provided, this value points signers that are assigned the same inputs and belongs to same signer group.\nA signer group is not a Box Group. It is an entity that belongs to the template itself and can only be used\nwithin Box Sign requests created from it.',
          examples: ['cd4ff89-8fc1-42cf-8b29-1890dedd26d7'],
        }),
        Type.Null(),
      ]),
    ),
    label: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A placeholder label for the signer set by the template creator to differentiate between signers.',
          examples: ['Jane Doe'],
        }),
        Type.Null(),
      ]),
    ),
    public_id: Type.Optional(
      Type.String({
        description:
          'An identifier for the signer. This can be used to identify a signer within the template.',
        examples: ['RJZYYVPR'],
      }),
    ),
    is_password_required: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'If true for signers with a defined email, the password provided when the template was created is used by default. \nIf true for signers without a specified / defined email, the creator needs to provide a password when using the template.',
          examples: [true],
        }),
        Type.Null(),
      ]),
    ),
    is_phone_number_required: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'If true for signers with a defined email, the phone number provided when the template was created is used by default. \nIf true for signers without a specified / defined email, the template creator needs to provide a phone number when creating a request.',
          examples: [true],
        }),
        Type.Null(),
      ]),
    ),
    login_required: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'If true, the signer is required to login to access the document.',
          examples: [true],
        }),
        Type.Null(),
      ]),
    ),
    verification_method: Type.Optional(
      Type.Union(
        [
          TemplateSignerVerificationMethodSchema,
          Type.Union([
            Type.Object(
              {},
              {
                additionalProperties: false,
                description: 'The definition for a null schema type in OpenAPI `3.0`.',
              },
            ),
            Type.Null(),
          ]),
        ],
        { description: 'The verification method for the signer.', examples: [{ type: 'login' }] },
      ),
    ),
  },
  { ref: 'TemplateSigner', description: 'The schema for a Signer for Templates.' },
)

export type TemplateSigner = Static<typeof TemplateSignerSchema>

export const SignTemplateSchema = Type.Object({
  type: Type.Optional(
    Type.Literal('sign-template', {
      description: 'The value will always be `sign-template`.',
      examples: ['sign-template'],
    }),
  ),
  id: Type.Optional(
    Type.String({
      description: 'Template identifier.',
      examples: ['4206996024-14944f75-c34b-478a-95a1-264b1ff80d35'],
    }),
  ),
  name: Type.Optional(
    Type.Union([
      Type.String({ description: 'The name of the template.', examples: ['Official contract'] }),
      Type.Null(),
    ]),
  ),
  email_subject: Type.Optional(
    Type.Union([
      Type.String({
        description:
          'Subject of signature request email. This is cleaned by sign\nrequest. If this field is not passed, a default subject will be used.',
        examples: ['Sign Request from Acme'],
      }),
      Type.Null(),
    ]),
  ),
  email_message: Type.Optional(
    Type.Union([
      Type.String({
        description:
          'Message to include in signature request email. The field\nis cleaned through sanitization of specific characters. However,\nsome html tags are allowed. Links included in the\nmessage are also converted to hyperlinks in the email. The\nmessage may contain the following html tags including `a`, `abbr`,\n`acronym`, `b`, `blockquote`, `code`, `em`, `i`, `ul`, `li`, `ol`, and\n`strong`. Be aware that when the text\nto html ratio is too high, the email\nmay end up in spam filters. Custom styles on\nthese tags are not allowed.\nIf this field is not passed, a default message will be used.',
        examples: ['Hello! Please sign the document below'],
      }),
      Type.Null(),
    ]),
  ),
  days_valid: Type.Optional(
    Type.Union([
      Type.Integer({
        minimum: 0,
        maximum: 730,
        description:
          'Set the number of days after which the\ncreated signature request will automatically\nexpire if not completed. By default, we do\nnot apply any expiration date on signature\nrequests, and the signature request does not expire.',
        examples: [2],
      }),
      Type.Null(),
    ]),
  ),
  parent_folder: Type.Optional(
    Type.Intersect([
      FolderMiniSchema,
      Type.Any({
        description:
          'The destination folder to place final, signed document and signing\nlog. Only `ID` and `type` fields are required. The root folder,\nfolder ID `0`, cannot be used.',
      }),
    ]),
  ),
  source_files: Type.Optional(
    Type.Array(FileMiniSchema, {
      description:
        'List of files to create a signing document from.\nOnly the ID and type fields are required\nfor each file.',
    }),
  ),
  are_fields_locked: Type.Optional(
    Type.Boolean({
      description: 'Indicates if the template input\nfields are editable or not.',
      examples: [false],
    }),
  ),
  are_options_locked: Type.Optional(
    Type.Boolean({
      description:
        'Indicates if the template document options\nare editable or not,\nfor example renaming the document.',
      examples: [true],
    }),
  ),
  are_recipients_locked: Type.Optional(
    Type.Boolean({
      description: 'Indicates if the template signers are editable or not.',
      examples: [false],
    }),
  ),
  are_email_settings_locked: Type.Optional(
    Type.Boolean({
      description: 'Indicates if the template email settings are editable or not.',
      examples: [true],
    }),
  ),
  are_files_locked: Type.Optional(
    Type.Boolean({
      description:
        'Indicates if the template files are editable or not.\nThis includes deleting or renaming template files.',
      examples: [true],
    }),
  ),
  signers: Type.Optional(
    Type.Array(TemplateSignerSchema, {
      description:
        'Array of signers for the template.\n\n**Note**: It may happen that some signers specified in the template belong to conflicting [segments](https://developer.box.com/reference/resources/shield-information-barrier-segment-member) (user groups).\nThis means that due to the security policies, users are assigned to segments to prevent exchanges or communication that could lead to ethical conflicts.\nIn such a case, an attempt to send a sign request based on a template that lists signers in conflicting segments will result in an error.\n\nRead more about [segments and ethical walls](https://support.box.com/hc/en-us/articles/9920431507603-Understanding-Information-Barriers#h_01GFVJEHQA06N7XEZ4GCZ9GFAQ).',
    }),
  ),
  additional_info: Type.Optional(
    Type.Object(
      {
        non_editable: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('email_subject'),
              Type.Literal('email_message'),
              Type.Literal('name'),
              Type.Literal('days_valid'),
              Type.Literal('signers'),
              Type.Literal('source_files'),
            ]),
            { description: 'Non editable fields.', examples: [['email_subject', 'name']] },
          ),
        ),
        required: Type.Optional(
          Type.Object(
            {
              signers: Type.Optional(
                Type.Array(Type.Array(Type.Literal('email'), { examples: [['email']] }), {
                  description: 'Required signer fields.',
                  examples: [[['email'], ['email']]],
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
  ready_sign_link: Type.Optional(
    Type.Union([
      Type.Object(
        {
          url: Type.Optional(
            Type.String({
              description: 'The URL that can be sent to signers.',
              examples: [
                '"https://app.box.com/sign/\nready-sign-link/a1cdf2c7-fa81-4a67-8163-1e5f4dbe5178"',
              ],
            }),
          ),
          name: Type.Optional(
            Type.Union([
              Type.String({ description: 'Request name.', examples: ['Official contract'] }),
              Type.Null(),
            ]),
          ),
          instructions: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Extra instructions for all signers.',
                examples: ['Hello! Please sign the document below'],
              }),
              Type.Null(),
            ]),
          ),
          folder_id: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The destination folder to place final,\nsigned document and signing\nlog. Only `ID` and `type` fields are required.\nThe root folder,\nfolder ID `0`, cannot be used.',
                examples: ['12345'],
              }),
              Type.Null(),
            ]),
          ),
          is_notification_disabled: Type.Optional(
            Type.Boolean({
              description: 'Whether to disable notifications when\na signer has signed.',
              examples: [true],
            }),
          ),
          is_active: Type.Optional(
            Type.Boolean({
              description: 'Whether the ready sign link is enabled or not.',
              examples: [false],
            }),
          ),
        },
        {
          description:
            "Box's ready-sign link feature enables you to create a\nlink to a signature request that\nyou've created from a template. Use this link\nwhen you want to post a signature request\non a public form — such as an email, social media post,\nor web page — without knowing who the signers will be.\nNote: The ready-sign link feature is\nlimited to Enterprise Plus customers and not\navailable to Box Verified Enterprises.",
        },
      ),
      Type.Null(),
    ]),
  ),
  custom_branding: Type.Optional(
    Type.Union([
      Type.Object(
        {
          company_name: Type.Optional(
            Type.Union([
              Type.String({ description: 'Name of the company.', examples: ['Corporation inc.'] }),
              Type.Null(),
            ]),
          ),
          logo_uri: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Custom branding logo URI in the form of a base64 image.',
                examples: [
                  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA\nAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A\n8AAQUBAScY42YAAAAASUVORK5CYII=',
                ],
              }),
              Type.Null(),
            ]),
          ),
          branding_color: Type.Optional(
            Type.Union([
              Type.String({ description: 'Custom branding color in hex.', examples: ['9E5E6F'] }),
              Type.Null(),
            ]),
          ),
          email_footer_text: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Content of the email footer.',
                examples: ['Contact email email@mail.com'],
              }),
              Type.Null(),
            ]),
          ),
        },
        { description: 'Custom branding applied to notifications\nand signature requests.' },
      ),
      Type.Null(),
    ]),
  ),
  request_flow: Type.Optional(
    Type.Union([
      Type.String({
        description:
          'The sign flow of sign requests created from the template. Values can include `standard` or `cfr11`.',
        examples: ['standard'],
      }),
      Type.Null(),
    ]),
  ),
})

export type SignTemplate = Static<typeof SignTemplateSchema>

export const SignTemplatesSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
            Type.Null(),
          ]),
        ),
        prev_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the previous page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    Type.Object({
      entries: Type.Optional(
        Type.Array(SignTemplateSchema, { description: 'A list of templates.' }),
      ),
    }),
  ],
  {
    ref: 'SignTemplates',
    description: 'A list of templates, as returned from any Box Sign\nAPI endpoints by default.',
  },
)

export type SignTemplates = Static<typeof SignTemplatesSchema>

export const TimelineSkillCardSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The optional date and time this card was created at.',
        examples: ['2018-04-13T13:53:23-07:00'],
      }),
    ),
    type: Type.Literal('skill_card', {
      description: 'The value will always be `skill_card`.',
      examples: ['skill_card'],
    }),
    skill_card_type: Type.Literal('timeline', {
      description: 'The value will always be `timeline`.',
      examples: ['timeline'],
    }),
    skill_card_title: Type.Optional(
      Type.Object(
        {
          code: Type.Optional(
            Type.String({
              description: 'An optional identifier for the title.',
              examples: ['Faces'],
            }),
          ),
          message: Type.String({
            description: 'The actual title to show in the UI.',
            examples: ['Faces'],
          }),
        },
        { description: 'The title of the card.' },
      ),
    ),
    skill: Type.Object(
      {
        type: Type.Literal('service', {
          description: 'The value will always be `service`.',
          examples: ['service'],
        }),
        id: Type.String({
          description:
            'A custom identifier that represent the service that\napplied this metadata.',
          examples: ['image-recognition-service'],
        }),
      },
      { description: 'The service that applied this metadata.' },
    ),
    invocation: Type.Object(
      {
        type: Type.Literal('skill_invocation', {
          description: 'The value will always be `skill_invocation`.',
          examples: ['skill_invocation'],
        }),
        id: Type.String({
          description:
            'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
          examples: ['image-recognition-service-123'],
        }),
      },
      {
        description:
          'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
      },
    ),
    duration: Type.Optional(
      Type.Integer({
        description: 'An total duration in seconds of the timeline.',
        examples: [1000],
      }),
    ),
    entries: Type.Array(
      Type.Object(
        {
          text: Type.Optional(
            Type.String({
              description:
                'The text of the entry. This would be the display\nname for an item being placed on the timeline, for example the name\nof the person who was detected in a video.',
              examples: ['John'],
            }),
          ),
          appears: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  start: Type.Optional(
                    Type.Integer({
                      description:
                        'The time in seconds when an\nentry should start appearing on a timeline.',
                      examples: [1],
                    }),
                  ),
                  end: Type.Optional(
                    Type.Integer({
                      description:
                        'The time in seconds when an\nentry should stop appearing on a timeline.',
                      examples: [20],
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
          image_url: Type.Optional(
            Type.String({
              description:
                'The image to show on a for an entry that appears\non a timeline. This image URL is required for every entry.\n\nThe image will be shown in a\nlist of items (for example faces), and clicking\nthe image will show the user where that entry\nappears during the duration of this entry.',
              examples: ['https://example.com/image1.jpg'],
            }),
          ),
        },
        { description: "An single item that's placed on multiple items on the timeline." },
      ),
      { description: 'A list of entries on the timeline.' },
    ),
  },
  {
    ref: 'TimelineSkillCard',
    description: 'A Box Skill metadata card that places a list of images on a\ntimeline.',
  },
)

export type TimelineSkillCard = Static<typeof TimelineSkillCardSchema>

export const TranscriptSkillCardSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The optional date and time this card was created at.',
        examples: ['2018-04-13T13:53:23-07:00'],
      }),
    ),
    type: Type.Literal('skill_card', {
      description: 'The value will always be `skill_card`.',
      examples: ['skill_card'],
    }),
    skill_card_type: Type.Literal('transcript', {
      description: 'The value will always be `transcript`.',
      examples: ['transcript'],
    }),
    skill_card_title: Type.Optional(
      Type.Object(
        {
          code: Type.Optional(
            Type.String({
              description: 'An optional identifier for the title.',
              examples: ['my_transcripts'],
            }),
          ),
          message: Type.String({
            description: 'The actual title to show in the UI.',
            examples: ['My Transcripts'],
          }),
        },
        { description: 'The title of the card.' },
      ),
    ),
    skill: Type.Object(
      {
        type: Type.Literal('service', {
          description: 'The value will always be `service`.',
          examples: ['service'],
        }),
        id: Type.String({
          description:
            'A custom identifier that represent the service that\napplied this metadata.',
          examples: ['transciption-service'],
        }),
      },
      { description: 'The service that applied this metadata.' },
    ),
    invocation: Type.Object(
      {
        type: Type.Literal('skill_invocation', {
          description: 'The value will always be `skill_invocation`.',
          examples: ['skill_invocation'],
        }),
        id: Type.String({
          description:
            'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
          examples: ['transciption-service-123'],
        }),
      },
      {
        description:
          'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
      },
    ),
    duration: Type.Optional(
      Type.Integer({
        description:
          'An optional total duration in seconds.\n\nUsed with a `skill_card_type` of `transcript` or\n`timeline`.',
        examples: [1000],
      }),
    ),
    entries: Type.Array(
      Type.Object(
        {
          text: Type.Optional(
            Type.String({
              description:
                'The text of the entry. This would be the transcribed text assigned\nto the entry on the timeline.',
              examples: ['Hi, and welcome to this video...'],
            }),
          ),
          appears: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  start: Type.Optional(
                    Type.Integer({
                      description:
                        'The time in seconds when an\nentry should start appearing on a timeline.',
                      examples: [1],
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
    ref: 'TranscriptSkillCard',
    description: 'A Box Skill metadata card that adds a transcript to a file.',
  },
)

export type TranscriptSkillCard = Static<typeof TranscriptSkillCardSchema>

export const StatusSkillCardSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The optional date and time this card was created at.',
        examples: ['2018-04-13T13:53:23-07:00'],
      }),
    ),
    type: Type.Literal('skill_card', {
      description: 'The value will always be `skill_card`.',
      examples: ['skill_card'],
    }),
    skill_card_type: Type.Literal('status', {
      description: 'The value will always be `status`.',
      examples: ['status'],
    }),
    skill_card_title: Type.Optional(
      Type.Object(
        {
          code: Type.Optional(
            Type.String({
              description: 'An optional identifier for the title.',
              examples: ['status'],
            }),
          ),
          message: Type.String({
            description: 'The actual title to show in the UI.',
            examples: ['Status'],
          }),
        },
        { description: 'The title of the card.' },
      ),
    ),
    status: Type.Object(
      {
        code: Type.Union(
          [
            Type.Literal('invoked'),
            Type.Literal('processing'),
            Type.Literal('success'),
            Type.Literal('transient_failure'),
            Type.Literal('permanent_failure'),
          ],
          {
            description:
              'A code for the status of this Skill invocation. By\ndefault each of these will have their own accompanied\nmessages. These can be adjusted by setting the `message`\nvalue on this object.',
            examples: ['success'],
          },
        ),
        message: Type.Optional(
          Type.String({
            description:
              'A custom message that can be provided with this status.\nThis will be shown in the web app to the end user.',
            examples: ["We're preparing to process your file. Please hold on!"],
          }),
        ),
      },
      {
        description:
          'Sets the status of the skill. This can be used to show a message to the user while the Skill is processing the data, or if it was not able to process the file.',
      },
    ),
    skill: Type.Object(
      {
        type: Type.Literal('service', {
          description: 'The value will always be `service`.',
          examples: ['service'],
        }),
        id: Type.String({
          description:
            'A custom identifier that represent the service that\napplied this metadata.',
          examples: ['image-recognition-service'],
        }),
      },
      { description: 'The service that applied this metadata.' },
    ),
    invocation: Type.Object(
      {
        type: Type.Literal('skill_invocation', {
          description: 'The value will always be `skill_invocation`.',
          examples: ['skill_invocation'],
        }),
        id: Type.String({
          description:
            'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
          examples: ['image-recognition-service-123'],
        }),
      },
      {
        description:
          'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
      },
    ),
  },
  {
    ref: 'StatusSkillCard',
    description: 'A Box Skill metadata card that puts a status message in the metadata sidebar.',
  },
)

export type StatusSkillCard = Static<typeof StatusSkillCardSchema>

export const SkillCardSchema = Type.Union(
  [
    KeywordSkillCardSchema,
    TimelineSkillCardSchema,
    TranscriptSkillCardSchema,
    StatusSkillCardSchema,
  ],
  { ref: 'SkillCard', description: 'Box Skill card.' },
)

export type SkillCard = Static<typeof SkillCardSchema>

export const SkillCardsMetadataSchema = Type.Object(
  {
    $canEdit: Type.Optional(
      Type.Boolean({ description: 'Whether the user can edit this metadata.', examples: [true] }),
    ),
    $id: Type.Optional(
      Type.String({
        format: 'uuid',
        maxLength: 36,
        description: 'A UUID to identify the metadata object.',
        examples: ['01234500-12f1-1234-aa12-b1d234cb567e'],
      }),
    ),
    $parent: Type.Optional(
      Type.String({
        description: 'An ID for the parent folder.',
        examples: ['folder_59449484661,'],
      }),
    ),
    $scope: Type.Optional(
      Type.String({
        description: 'An ID for the scope in which this template\nhas been applied.',
        examples: ['enterprise_27335'],
      }),
    ),
    $template: Type.Optional(
      Type.String({ description: 'The name of the template.', examples: ['properties'] }),
    ),
    $type: Type.Optional(
      Type.String({
        description:
          'A unique identifier for the "type" of this instance. This is an internal\nsystem property and should not be used by a client application.',
        examples: ['properties-6bcba49f-ca6d-4d2a-a758-57fe6edf44d0'],
      }),
    ),
    $typeVersion: Type.Optional(
      Type.Integer({
        description:
          'The last-known version of the template of the object. This is an internal\nsystem property and should not be used by a client application.',
        examples: [2],
      }),
    ),
    $version: Type.Optional(
      Type.Integer({
        description:
          'The version of the metadata object. Starts at 0 and increases every time\na user-defined property is modified.',
        examples: [1],
      }),
    ),
    cards: Type.Optional(
      Type.Array(SkillCardSchema, {
        description: 'A list of Box Skill cards that have been applied to this file.',
      }),
    ),
  },
  { ref: 'SkillCardsMetadata', description: 'The metadata assigned to a using for Box skills.' },
)

export type SkillCardsMetadata = Static<typeof SkillCardsMetadataSchema>

export const StoragePolicyMiniSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for this storage policy.',
      examples: ['11446498'],
    }),
    type: Type.Literal('storage_policy', {
      description: 'The value will always be `storage_policy`.',
      examples: ['storage_policy'],
    }),
  },
  { ref: 'StoragePolicy--Mini', description: 'A mini description of a Storage Policy object.' },
)

export type StoragePolicyMini = Static<typeof StoragePolicyMiniSchema>

export const StoragePolicySchema = Type.Intersect(
  [
    StoragePolicyMiniSchema,
    Type.Object({
      name: Type.Optional(
        Type.String({
          description: 'A descriptive name of the region.',
          examples: ['Montreal / Dublin'],
        }),
      ),
    }),
  ],
  { ref: 'StoragePolicy', description: 'The Storage Policy object describes the storage zone.' },
)

export type StoragePolicy = Static<typeof StoragePolicySchema>

export const StoragePoliciesSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
            Type.Null(),
          ]),
        ),
        prev_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the previous page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    Type.Object({
      entries: Type.Optional(
        Type.Array(StoragePolicySchema, { description: 'A list of storage policies.' }),
      ),
    }),
  ],
  { ref: 'StoragePolicies', description: 'A list of storage policies.' },
)

export type StoragePolicies = Static<typeof StoragePoliciesSchema>

export const StoragePolicyAssignmentSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for a storage policy assignment.',
      examples: ['ZW50ZXJwcmlzZV8xMjM0NTY3ODkw'],
    }),
    type: Type.Literal('storage_policy_assignment', {
      description: 'The value will always be `storage_policy_assignment`.',
      examples: ['storage_policy_assignment'],
    }),
    storage_policy: Type.Optional(
      Type.Intersect([
        StoragePolicyMiniSchema,
        Type.Any({ description: 'The assigned storage policy.' }),
      ]),
    ),
    assigned_to: Type.Optional(
      Type.Intersect([
        Type.Object(
          {
            id: Type.Optional(
              Type.String({
                description: 'The unique identifier for this object.',
                examples: ['11446498'],
              }),
            ),
            type: Type.Optional(
              Type.String({ description: 'The type for this object.', examples: ['file'] }),
            ),
          },
          { description: 'The bare basic reference for an object.' },
        ),
        Type.Any({ description: 'The enterprise or use the policy is assigned to.' }),
      ]),
    ),
  },
  {
    ref: 'StoragePolicyAssignment',
    description: 'The assignment of a storage policy to a user or enterprise.',
  },
)

export type StoragePolicyAssignment = Static<typeof StoragePolicyAssignmentSchema>

export const StoragePolicyAssignmentsSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
            Type.Null(),
          ]),
        ),
        prev_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the previous page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    Type.Object({
      entries: Type.Optional(
        Type.Array(StoragePolicyAssignmentSchema, {
          description: 'A list of storage policy assignments.',
        }),
      ),
    }),
  ],
  { ref: 'StoragePolicyAssignments', description: 'A list of storage policy assignments.' },
)

export type StoragePolicyAssignments = Static<typeof StoragePolicyAssignmentsSchema>

export const TaskAssignmentSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for this task assignment.',
        examples: ['11446498'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('task_assignment', {
        description: 'The value will always be `task_assignment`.',
        examples: ['task_assignment'],
      }),
    ),
    item: Type.Optional(
      Type.Intersect([
        FileMiniSchema,
        Type.Any({ description: 'The file that the task has been assigned to.' }),
      ]),
    ),
    assigned_to: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({ description: 'The user that the task has been assigned to.' }),
      ]),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A message that will is included with the task\nassignment. This is visible to the assigned user in the web and mobile\nUI.',
        examples: ['Please review'],
      }),
    ),
    completed_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date at which this task assignment was\ncompleted. This will be `null` if the task is not completed yet.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    assigned_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date at which this task was assigned to the user.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    reminded_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date at which the assigned user was reminded of this task\nassignment.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    resolution_state: Type.Optional(
      Type.Union(
        [
          Type.Literal('completed'),
          Type.Literal('incomplete'),
          Type.Literal('approved'),
          Type.Literal('rejected'),
        ],
        {
          description:
            'The current state of the assignment. The available states depend on\nthe `action` value of the task object.',
          examples: ['incomplete'],
        },
      ),
    ),
    assigned_by: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({ description: 'The user who assigned this task.' }),
      ]),
    ),
  },
  {
    ref: 'TaskAssignment',
    description: 'A task assignment defines which task is assigned to which user to complete.',
  },
)

export type TaskAssignment = Static<typeof TaskAssignmentSchema>

export const TaskAssignmentsSchema = Type.Object(
  {
    total_count: Type.Optional(
      Type.Integer({
        description: 'The total number of items in this collection.',
        examples: [100],
      }),
    ),
    entries: Type.Optional(
      Type.Array(TaskAssignmentSchema, { description: 'A list of task assignments.' }),
    ),
  },
  { ref: 'TaskAssignments', description: 'A list of task assignments.' },
)

export type TaskAssignments = Static<typeof TaskAssignmentsSchema>

export const TaskSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'The unique identifier for this task.', examples: ['11446498'] }),
    ),
    type: Type.Optional(
      Type.Literal('task', { description: 'The value will always be `task`.', examples: ['task'] }),
    ),
    item: Type.Optional(
      Type.Intersect([
        FileMiniSchema,
        Type.Any({ description: 'The file associated with the task.' }),
      ]),
    ),
    due_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the task is due.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    action: Type.Optional(
      Type.Union([Type.Literal('review'), Type.Literal('complete')], {
        description: 'The type of task the task assignee will be prompted to\nperform.',
        examples: ['review'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A message that will be included with the task.',
        examples: ['Legal review'],
      }),
    ),
    task_assignment_collection: Type.Optional(
      Type.Intersect([
        TaskAssignmentsSchema,
        Type.Any({
          description: 'A collection of task assignment objects\nassociated with the task.',
        }),
      ]),
    ),
    is_completed: Type.Optional(
      Type.Boolean({ description: 'Whether the task has been completed.', examples: [true] }),
    ),
    created_by: Type.Optional(
      Type.Intersect([UserMiniSchema, Type.Any({ description: 'The user who created the task.' })]),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the task object was created.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    completion_rule: Type.Optional(
      Type.Union([Type.Literal('all_assignees'), Type.Literal('any_assignee')], {
        description:
          'Defines which assignees need to complete this task before the task\nis considered completed.\n\n* `all_assignees` requires all assignees to review or\napprove the task in order for it to be considered completed.\n* `any_assignee` accepts any one assignee to review or\napprove the task in order for it to be considered completed.',
        examples: ['all_assignees'],
      }),
    ),
  },
  {
    ref: 'Task',
    description:
      'A task allows for file-centric workflows within Box. Users can\ncreate tasks on files and assign them to other users for them to complete the\ntasks.',
  },
)

export type Task = Static<typeof TaskSchema>

export const TasksSchema = Type.Object(
  {
    total_count: Type.Optional(
      Type.Integer({
        description:
          'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.',
        examples: [5000],
      }),
    ),
    entries: Type.Optional(Type.Array(TaskSchema, { description: 'A list of tasks.' })),
  },
  { ref: 'Tasks', description: 'A list of tasks.' },
)

export type Tasks = Static<typeof TasksSchema>

export const TermsOfServiceSchema = Type.Intersect(
  [
    TermsOfServiceBaseSchema,
    Type.Object({
      status: Type.Optional(
        Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
          description: 'Whether these terms are enabled or not.',
          examples: ['enabled'],
        }),
      ),
      enterprise: Type.Optional(
        Type.Intersect([
          Type.Object(
            {
              id: Type.Optional(
                Type.String({
                  description: 'The unique identifier for this enterprise.',
                  examples: ['11446498'],
                }),
              ),
              type: Type.Optional(
                Type.Literal('enterprise', {
                  description: 'The value will always be `enterprise`.',
                  examples: ['enterprise'],
                }),
              ),
              name: Type.Optional(
                Type.String({
                  description: 'The name of the enterprise.',
                  examples: ['Acme Inc.'],
                }),
              ),
            },
            { description: 'A representation of a Box enterprise.' },
          ),
          Type.Any({ description: 'The enterprise these terms apply to.' }),
        ]),
      ),
      tos_type: Type.Optional(
        Type.Union([Type.Literal('managed'), Type.Literal('external')], {
          description: 'Whether to apply these terms to managed users or external users.',
          examples: ['managed'],
        }),
      ),
      text: Type.Optional(
        Type.String({
          description:
            'The text for your terms and conditions. This text could be\nempty if the `status` is set to `disabled`.',
          examples: ['By using this service, you agree to ...'],
        }),
      ),
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'When the legal item was created.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      modified_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'When the legal item was modified.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
    }),
  ],
  {
    ref: 'TermsOfService',
    description: 'The root-level record that is supposed to represent a\nsingle Terms of Service.',
  },
)

export type TermsOfService = Static<typeof TermsOfServiceSchema>

export const TermsOfServicesSchema = Type.Object(
  {
    total_count: Type.Optional(
      Type.Integer({ description: 'The total number of objects.', examples: [2] }),
    ),
    entries: Type.Optional(
      Type.Array(TermsOfServiceSchema, { description: 'A list of terms of service objects.' }),
    ),
  },
  { ref: 'TermsOfServices', description: 'A list of terms of services.' },
)

export type TermsOfServices = Static<typeof TermsOfServicesSchema>

export const TermsOfServiceUserStatusSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for this terms of service user status.',
      examples: ['11446498'],
    }),
    type: Type.Literal('terms_of_service_user_status', {
      description: 'The value will always be `terms_of_service_user_status`.',
      examples: ['terms_of_service_user_status'],
    }),
    tos: Type.Optional(
      Type.Intersect([
        TermsOfServiceBaseSchema,
        Type.Any({ description: 'The terms of service.' }),
      ]),
    ),
    user: Type.Optional(Type.Intersect([UserMiniSchema, Type.Any({ description: 'The user.' })])),
    is_accepted: Type.Optional(
      Type.Boolean({
        description: 'If the user has accepted the terms of services.',
        examples: [true],
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the legal item was created.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    modified_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the legal item was modified.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
  },
  {
    ref: 'TermsOfServiceUserStatus',
    description: 'The association between a Terms of Service and a user.',
  },
)

export type TermsOfServiceUserStatus = Static<typeof TermsOfServiceUserStatusSchema>

export const TermsOfServiceUserStatusesSchema = Type.Object(
  {
    total_count: Type.Optional(
      Type.Integer({ description: 'The total number of objects.', examples: [2] }),
    ),
    entries: Type.Optional(
      Type.Array(TermsOfServiceUserStatusSchema, {
        description: 'A list of terms of service user statuses.',
      }),
    ),
  },
  { ref: 'TermsOfServiceUserStatuses', description: 'A list of terms of service user statuses.' },
)

export type TermsOfServiceUserStatuses = Static<typeof TermsOfServiceUserStatusesSchema>

export const TrackingCodeSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('tracking_code', {
        description: 'The value will always be `tracking_code`.',
        examples: ['tracking_code'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the tracking code, which must be preconfigured in\nthe Admin Console.',
        examples: ['department'],
      }),
    ),
    value: Type.Optional(
      Type.String({ description: 'The value of the tracking code.', examples: ['Sales'] }),
    ),
  },
  {
    ref: 'TrackingCode',
    description:
      'Tracking codes allow an admin to generate reports from the admin console\nand assign an attribute to a specific group of users.\nThis setting must be enabled for an enterprise before it can be used.',
  },
)

export type TrackingCode = Static<typeof TrackingCodeSchema>

export const TrashFileSchema = Type.Object(
  {
    id: Type.String({
      description:
        'The unique identifier that represent a file.\n\nThe ID for any file can be determined\nby visiting a file in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/files/123`\nthe `file_id` is `123`.',
      examples: ['123456789'],
    }),
    etag: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The HTTP `etag` of this file. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the file if (no) changes have happened.',
          examples: ['1'],
        }),
        Type.Null(),
      ]),
    ),
    type: Type.Literal('file', {
      description: 'The value will always be `file`.',
      examples: ['file'],
    }),
    sequence_id: Type.Intersect([
      Type.Union([
        Type.String({
          description:
            'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
          examples: ['3'],
        }),
        Type.Null(),
      ]),
      Type.Any(),
    ]),
    name: Type.Optional(
      Type.String({ description: 'The name of the file.', examples: ['Contract.pdf'] }),
    ),
    sha1: Type.String({
      description:
        'The SHA1 hash of the file. This can be used to compare the contents\nof a file on Box with a local file.',
      examples: ['85136C79CBF9FE36BB9D05D0639C70C265C18D37'],
    }),
    file_version: Type.Optional(
      Type.Intersect([
        FileVersionMiniSchema,
        Type.Any({ description: 'The information about the current version of the file.' }),
      ]),
    ),
    description: Type.String({
      maxLength: 256,
      description: 'The optional description of this file.',
      examples: ['Contract for Q1 renewal'],
    }),
    size: Type.Integer({
      description:
        'The file size in bytes. Be careful parsing this integer as it can\nget very large and cause an integer overflow.',
      examples: [629644],
    }),
    path_collection: Type.Intersect([
      Type.Object(
        {
          total_count: Type.Integer({
            description: 'The number of folders in this list.',
            examples: [1],
          }),
          entries: Type.Array(
            Type.Object(
              {
                type: Type.Optional(
                  Type.Literal('folder', {
                    description: 'The value will always be `folder`.',
                    examples: ['folder'],
                  }),
                ),
                id: Type.Optional(
                  Type.String({
                    description: 'The unique identifier that represent a folder.',
                    examples: ['123456789'],
                  }),
                ),
                sequence_id: Type.Optional(
                  Type.Union([
                    Type.String({
                      description: 'This field is null for the Trash folder.',
                      examples: [null],
                    }),
                    Type.Null(),
                  ]),
                ),
                etag: Type.Optional(
                  Type.Union([
                    Type.String({
                      description: 'This field is null for the Trash folder.',
                      examples: [null],
                    }),
                    Type.Null(),
                  ]),
                ),
                name: Type.Optional(
                  Type.String({
                    description: 'The name of the Trash folder.',
                    examples: ['Trash'],
                  }),
                ),
              },
              { description: 'The parent folder for this item.' },
            ),
            { description: "Array of folders for this item's path collection." },
          ),
        },
        { description: 'A list of parent folders for an item in the trash.' },
      ),
      Type.Any({
        description: 'The tree of folders that this file is contained in,\nstarting at the root.',
      }),
      Type.Any(),
    ]),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date and time when the file was created on Box.',
      examples: ['2012-12-12T10:53:43-08:00'],
    }),
    modified_at: Type.String({
      format: 'date-time',
      description: 'The date and time when the file was last updated on Box.',
      examples: ['2012-12-12T10:53:43-08:00'],
    }),
    trashed_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The time at which this file was put in the trash.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
        Type.Null(),
      ]),
    ),
    purged_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The time at which this file is expected to be purged\nfrom the trash.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
        Type.Null(),
      ]),
    ),
    content_created_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The date and time at which this file was originally\ncreated, which might be before it was uploaded to Box.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
        Type.Null(),
      ]),
    ),
    content_modified_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The date and time at which this file was last updated,\nwhich might be before it was uploaded to Box.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
        Type.Null(),
      ]),
    ),
    created_by: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({ description: 'The user who created this file.' }),
      ]),
    ),
    modified_by: Type.Intersect([
      UserMiniSchema,
      Type.Any({ description: 'The user who last modified this file.' }),
      Type.Any(),
    ]),
    owned_by: Type.Intersect([
      UserMiniSchema,
      Type.Any({ description: 'The user who owns this file.' }),
      Type.Any(),
    ]),
    shared_link: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The shared link for this file. This will\nbe `null` if a file has been trashed, since the link will no longer\nbe active.',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    parent: Type.Optional(
      Type.Union([
        Type.Intersect([
          FolderMiniSchema,
          Type.Any({ description: 'The folder that this file is located within.' }),
        ]),
        Type.Null(),
      ]),
    ),
    item_status: Type.Union(
      [Type.Literal('active'), Type.Literal('trashed'), Type.Literal('deleted')],
      {
        description:
          'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
        examples: ['trashed'],
      },
    ),
  },
  { ref: 'TrashFile', description: 'Represents a trashed file.' },
)

export type TrashFile = Static<typeof TrashFileSchema>

export const TrashFileRestoredSchema = Type.Object(
  {
    id: Type.String({
      description:
        'The unique identifier that represent a file.\n\nThe ID for any file can be determined\nby visiting a file in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/files/123`\nthe `file_id` is `123`.',
      examples: ['123456789'],
    }),
    etag: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The HTTP `etag` of this file. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the file if (no) changes have happened.',
          examples: ['1'],
        }),
        Type.Null(),
      ]),
    ),
    type: Type.Literal('file', {
      description: 'The value will always be `file`.',
      examples: ['file'],
    }),
    sequence_id: Type.Intersect([
      Type.Union([
        Type.String({
          description:
            'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
          examples: ['3'],
        }),
        Type.Null(),
      ]),
      Type.Any(),
    ]),
    name: Type.Optional(
      Type.String({ description: 'The name of the file.', examples: ['Contract.pdf'] }),
    ),
    sha1: Type.String({
      description:
        'The SHA1 hash of the file. This can be used to compare the contents\nof a file on Box with a local file.',
      examples: ['85136C79CBF9FE36BB9D05D0639C70C265C18D37'],
    }),
    file_version: Type.Optional(
      Type.Intersect([
        FileVersionMiniSchema,
        Type.Any({ description: 'The information about the current version of the file.' }),
      ]),
    ),
    description: Type.String({
      maxLength: 256,
      description: 'The optional description of this file.',
      examples: ['Contract for Q1 renewal'],
    }),
    size: Type.Integer({
      description:
        'The file size in bytes. Be careful parsing this integer as it can\nget very large and cause an integer overflow.',
      examples: [629644],
    }),
    path_collection: Type.Intersect([
      Type.Object(
        {
          total_count: Type.Integer({
            description: 'The number of folders in this list.',
            examples: [1],
          }),
          entries: Type.Array(FolderMiniSchema, {
            description: 'The parent folders for this item.',
          }),
        },
        { description: 'A list of parent folders for an item.' },
      ),
      Type.Any({
        description: 'The tree of folders that this file is contained in,\nstarting at the root.',
      }),
      Type.Any(),
    ]),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date and time when the file was created on Box.',
      examples: ['2012-12-12T10:53:43-08:00'],
    }),
    modified_at: Type.String({
      format: 'date-time',
      description: 'The date and time when the file was last updated on Box.',
      examples: ['2012-12-12T10:53:43-08:00'],
    }),
    trashed_at: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The time at which this file was put in the\ntrash - becomes `null` after restore.',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    purged_at: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The time at which this file is expected to be purged\nfrom the trash  - becomes `null` after restore.',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    content_created_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The date and time at which this file was originally\ncreated, which might be before it was uploaded to Box.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
        Type.Null(),
      ]),
    ),
    content_modified_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The date and time at which this file was last updated,\nwhich might be before it was uploaded to Box.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
        Type.Null(),
      ]),
    ),
    created_by: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({ description: 'The user who created this file.' }),
      ]),
    ),
    modified_by: Type.Intersect([
      UserMiniSchema,
      Type.Any({ description: 'The user who last modified this file.' }),
      Type.Any(),
    ]),
    owned_by: Type.Intersect([
      UserMiniSchema,
      Type.Any({ description: 'The user who owns this file.' }),
      Type.Any(),
    ]),
    shared_link: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The shared link for this file. This will\nbe `null` if a file had been trashed, even though the original shared\nlink does become active again.',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    parent: Type.Optional(
      Type.Union([
        Type.Intersect([
          FolderMiniSchema,
          Type.Any({ description: 'The folder that this file is located within.' }),
        ]),
        Type.Null(),
      ]),
    ),
    item_status: Type.Union(
      [Type.Literal('active'), Type.Literal('trashed'), Type.Literal('deleted')],
      {
        description:
          'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
        examples: ['active'],
      },
    ),
  },
  { ref: 'TrashFileRestored', description: 'Represents a file restored from the trash.' },
)

export type TrashFileRestored = Static<typeof TrashFileRestoredSchema>

export const TrashFolderSchema = Type.Object(
  {
    id: Type.String({
      description:
        'The unique identifier that represent a folder.\n\nThe ID for any folder can be determined\nby visiting a folder in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/folders/123`\nthe `folder_id` is `123`.',
      examples: ['123456789'],
    }),
    etag: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The HTTP `etag` of this folder. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the folder if (no) changes have happened.',
          examples: ['1'],
        }),
        Type.Null(),
      ]),
    ),
    type: Type.Literal('folder', {
      description: 'The value will always be `folder`.',
      examples: ['folder'],
    }),
    sequence_id: Type.Optional(
      Type.Intersect([
        Type.Union([
          Type.String({
            description:
              'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
            examples: ['3'],
          }),
          Type.Null(),
        ]),
        Type.Any(),
      ]),
    ),
    name: Type.String({ description: 'The name of the folder.', examples: ['Contracts'] }),
    created_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The date and time when the folder was created. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
        Type.Null(),
      ]),
    ),
    modified_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The date and time when the folder was last updated. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
        Type.Null(),
      ]),
    ),
    description: Type.Intersect([
      Type.String({
        maxLength: 256,
        description: 'The optional description of this folder.',
        examples: ['Legal contracts for the new ACME deal'],
      }),
      Type.Any(),
    ]),
    size: Type.Integer({
      description:
        'The folder size in bytes.\n\nBe careful parsing this integer as its\nvalue can get very large.',
      examples: [629644],
    }),
    path_collection: Type.Intersect([
      Type.Object(
        {
          total_count: Type.Integer({
            description: 'The number of folders in this list.',
            examples: [1],
          }),
          entries: Type.Array(
            Type.Object(
              {
                type: Type.Optional(
                  Type.Literal('folder', {
                    description: 'The value will always be `folder`.',
                    examples: ['folder'],
                  }),
                ),
                id: Type.Optional(
                  Type.String({
                    description: 'The unique identifier that represent a folder.',
                    examples: ['123456789'],
                  }),
                ),
                sequence_id: Type.Optional(
                  Type.Union([
                    Type.String({
                      description: 'This field is null for the Trash folder.',
                      examples: [null],
                    }),
                    Type.Null(),
                  ]),
                ),
                etag: Type.Optional(
                  Type.Union([
                    Type.String({
                      description: 'This field is null for the Trash folder.',
                      examples: [null],
                    }),
                    Type.Null(),
                  ]),
                ),
                name: Type.Optional(
                  Type.String({
                    description: 'The name of the Trash folder.',
                    examples: ['Trash'],
                  }),
                ),
              },
              { description: 'The parent folder for this item.' },
            ),
            { description: "Array of folders for this item's path collection." },
          ),
        },
        { description: 'A list of parent folders for an item in the trash.' },
      ),
      Type.Any({
        description: 'The tree of folders that this file is contained in,\nstarting at the root.',
      }),
      Type.Any(),
    ]),
    created_by: Type.Intersect([
      UserMiniSchema,
      Type.Any({ description: 'The user who created this folder.' }),
      Type.Any(),
    ]),
    modified_by: Type.Intersect([
      UserMiniSchema,
      Type.Any({ description: 'The user who last modified this folder.' }),
      Type.Any(),
    ]),
    trashed_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The time at which this folder was put in the trash.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
        Type.Null(),
      ]),
    ),
    purged_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The time at which this folder is expected to be purged\nfrom the trash.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
        Type.Null(),
      ]),
    ),
    content_created_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date and time at which this folder was originally\ncreated.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
        Type.Null(),
      ]),
    ),
    content_modified_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date and time at which this folder was last updated.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
        Type.Null(),
      ]),
    ),
    owned_by: Type.Intersect([
      UserMiniSchema,
      Type.Any({ description: 'The user who owns this folder.' }),
      Type.Any(),
    ]),
    shared_link: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The shared link for this folder. This will\nbe `null` if a folder has been trashed, since the link will no longer\nbe active.',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    folder_upload_email: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The folder upload email for this folder. This will\nbe `null` if a folder has been trashed, since the upload will no longer\nwork.',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    parent: Type.Optional(
      Type.Union([
        Type.Intersect([
          FolderMiniSchema,
          Type.Any({
            description:
              'The optional folder that this folder is located within.\n\nThis value may be `null` for some folders such as the\nroot folder or the trash folder.',
          }),
        ]),
        Type.Null(),
      ]),
    ),
    item_status: Type.Union(
      [Type.Literal('active'), Type.Literal('trashed'), Type.Literal('deleted')],
      {
        description:
          'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
        examples: ['trashed'],
      },
    ),
  },
  { ref: 'TrashFolder', description: 'Represents a trashed folder.' },
)

export type TrashFolder = Static<typeof TrashFolderSchema>

export const TrashFolderRestoredSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'The unique identifier that represent a folder.\n\nThe ID for any folder can be determined\nby visiting a folder in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/folders/123`\nthe `folder_id` is `123`.',
        examples: ['123456789'],
      }),
    ),
    etag: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The HTTP `etag` of this folder. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the folder if (no) changes have happened.',
          examples: ['1'],
        }),
        Type.Null(),
      ]),
    ),
    type: Type.Optional(
      Type.Literal('folder', {
        description: 'The value will always be `folder`.',
        examples: ['folder'],
      }),
    ),
    sequence_id: Type.Optional(
      Type.Intersect([
        Type.Union([
          Type.String({
            description:
              'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
            examples: ['3'],
          }),
          Type.Null(),
        ]),
        Type.Any(),
      ]),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the folder.', examples: ['Contracts'] }),
    ),
    created_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The date and time when the folder was created. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
        Type.Null(),
      ]),
    ),
    modified_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The date and time when the folder was last updated. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        Type.String({
          maxLength: 256,
          description: 'The optional description of this folder.',
          examples: ['Legal contracts for the new ACME deal'],
        }),
        Type.Any(),
      ]),
    ),
    size: Type.Optional(
      Type.Integer({
        description:
          'The folder size in bytes.\n\nBe careful parsing this integer as its\nvalue can get very large.',
        examples: [629644],
      }),
    ),
    path_collection: Type.Optional(
      Type.Intersect([
        Type.Object(
          {
            total_count: Type.Integer({
              description: 'The number of folders in this list.',
              examples: [1],
            }),
            entries: Type.Array(FolderMiniSchema, {
              description: 'The parent folders for this item.',
            }),
          },
          { description: 'A list of parent folders for an item.' },
        ),
        Type.Any({
          description: 'The tree of folders that this file is contained in,\nstarting at the root.',
        }),
        Type.Any(),
      ]),
    ),
    created_by: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({ description: 'The user who created this folder.' }),
        Type.Any(),
      ]),
    ),
    modified_by: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({ description: 'The user who last modified this folder.' }),
        Type.Any(),
      ]),
    ),
    trashed_at: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The time at which this folder was put in the\ntrash - becomes `null` after restore.',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    purged_at: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The time at which this folder is expected to be purged\nfrom the trash  - becomes `null` after restore.',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    content_created_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date and time at which this folder was originally\ncreated.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
        Type.Null(),
      ]),
    ),
    content_modified_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date and time at which this folder was last updated.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
        Type.Null(),
      ]),
    ),
    owned_by: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({ description: 'The user who owns this folder.' }),
        Type.Any(),
      ]),
    ),
    shared_link: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The shared link for this file. This will\nbe `null` if a folder had been trashed, even though the original shared\nlink does become active again.',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    folder_upload_email: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The folder upload email for this folder. This will\nbe `null` if a folder has been trashed, even though the original upload\nemail does become active again.',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    parent: Type.Optional(
      Type.Union([
        Type.Intersect([
          FolderMiniSchema,
          Type.Any({
            description:
              'The optional folder that this folder is located within.\n\nThis value may be `null` for some folders such as the\nroot folder or the trash folder.',
          }),
        ]),
        Type.Null(),
      ]),
    ),
    item_status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('trashed'), Type.Literal('deleted')], {
        description:
          'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash,\n* `trashed` when the item has been moved to the trash but not deleted,\n* `deleted` when the item has been permanently deleted.',
        examples: ['active'],
      }),
    ),
  },
  { ref: 'TrashFolderRestored', description: 'Represents a folder restored from the trash.' },
)

export type TrashFolderRestored = Static<typeof TrashFolderRestoredSchema>

export const TrashWebLinkSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('web_link', {
        description: 'The value will always be `web_link`.',
        examples: ['web_link'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for this web link.',
        examples: ['11446498'],
      }),
    ),
    sequence_id: Type.Optional(
      Type.Intersect([
        Type.Union([
          Type.String({
            description:
              'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
            examples: ['3'],
          }),
          Type.Null(),
        ]),
        Type.Any(),
      ]),
    ),
    etag: Type.Optional(
      Type.String({
        description: 'The entity tag of this web link. Used with `If-Match`\nheaders.',
        examples: ['1'],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the web link.', examples: ['My Bookmark'] }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'The URL this web link points to.',
        examples: ['https://www.example.com/example/1234'],
      }),
    ),
    parent: Type.Optional(
      Type.Intersect([
        FolderMiniSchema,
        Type.Any({ description: 'The parent object the web link belongs to.' }),
      ]),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'The description accompanying the web link. This is\nvisible within the Box web application.',
        examples: ['Example page'],
      }),
    ),
    path_collection: Type.Optional(
      Type.Intersect([
        Type.Object(
          {
            total_count: Type.Integer({
              description: 'The number of folders in this list.',
              examples: [1],
            }),
            entries: Type.Array(
              Type.Object(
                {
                  type: Type.Optional(
                    Type.Literal('folder', {
                      description: 'The value will always be `folder`.',
                      examples: ['folder'],
                    }),
                  ),
                  id: Type.Optional(
                    Type.String({
                      description: 'The unique identifier that represent a folder.',
                      examples: ['123456789'],
                    }),
                  ),
                  sequence_id: Type.Optional(
                    Type.Union([
                      Type.String({
                        description: 'This field is null for the Trash folder.',
                        examples: [null],
                      }),
                      Type.Null(),
                    ]),
                  ),
                  etag: Type.Optional(
                    Type.Union([
                      Type.String({
                        description: 'This field is null for the Trash folder.',
                        examples: [null],
                      }),
                      Type.Null(),
                    ]),
                  ),
                  name: Type.Optional(
                    Type.String({
                      description: 'The name of the Trash folder.',
                      examples: ['Trash'],
                    }),
                  ),
                },
                { description: 'The parent folder for this item.' },
              ),
              { description: "Array of folders for this item's path collection." },
            ),
          },
          { description: 'A list of parent folders for an item in the trash.' },
        ),
        Type.Any({
          description:
            'The tree of folders that this web link is contained in,\nstarting at the root.',
        }),
        Type.Any(),
      ]),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When this file was created on Box’s servers.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    modified_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When this file was last updated on the Box\nservers.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    trashed_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'When this file was last moved to the trash.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
        Type.Null(),
      ]),
    ),
    purged_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'When this file will be permanently deleted.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
        Type.Null(),
      ]),
    ),
    created_by: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({ description: 'The user who created this web link.' }),
      ]),
    ),
    modified_by: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({ description: 'The user who last modified this web link.' }),
      ]),
    ),
    owned_by: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({ description: 'The user who owns this web link.' }),
      ]),
    ),
    shared_link: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The shared link for this bookmark. This will\nbe `null` if a bookmark has been trashed, since the link will no longer\nbe active.',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    item_status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('trashed'), Type.Literal('deleted')], {
        description:
          'Whether this item is deleted or not. Values include `active`,\n`trashed` if the file has been moved to the trash, and `deleted` if\nthe file has been permanently deleted.',
        examples: ['trashed'],
      }),
    ),
  },
  { ref: 'TrashWebLink', description: 'Represents a trashed web link.' },
)

export type TrashWebLink = Static<typeof TrashWebLinkSchema>

export const TrashWebLinkRestoredSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('web_link', {
        description: 'The value will always be `web_link`.',
        examples: ['web_link'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for this web link.',
        examples: ['11446498'],
      }),
    ),
    sequence_id: Type.Intersect([
      Type.Union([
        Type.String({
          description:
            'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
          examples: ['3'],
        }),
        Type.Null(),
      ]),
      Type.Any(),
    ]),
    etag: Type.Optional(
      Type.String({
        description: 'The entity tag of this web link. Used with `If-Match`\nheaders.',
        examples: ['1'],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the web link.', examples: ['My Bookmark'] }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'The URL this web link points to.',
        examples: ['https://www.example.com/example/1234'],
      }),
    ),
    parent: Type.Optional(
      Type.Intersect([
        FolderMiniSchema,
        Type.Any({ description: 'The parent object the web link belongs to.' }),
      ]),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'The description accompanying the web link. This is\nvisible within the Box web application.',
        examples: ['Example page'],
      }),
    ),
    path_collection: Type.Intersect([
      Type.Object(
        {
          total_count: Type.Integer({
            description: 'The number of folders in this list.',
            examples: [1],
          }),
          entries: Type.Array(FolderMiniSchema, {
            description: 'The parent folders for this item.',
          }),
        },
        { description: 'A list of parent folders for an item.' },
      ),
      Type.Any({
        description:
          'The tree of folders that this web link is contained in,\nstarting at the root.',
      }),
      Type.Any(),
    ]),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When this file was created on Box’s servers.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    modified_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When this file was last updated on the Box\nservers.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    trashed_at: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The time at which this bookmark was put in the\ntrash - becomes `null` after restore.',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    purged_at: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The time at which this bookmark will be permanently\ndeleted - becomes `null` after restore.',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    created_by: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({ description: 'The user who created this web link.' }),
      ]),
    ),
    modified_by: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({ description: 'The user who last modified this web link.' }),
      ]),
    ),
    owned_by: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({ description: 'The user who owns this web link.' }),
      ]),
    ),
    shared_link: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The shared link for this bookmark. This will\nbe `null` if a bookmark had been trashed, even though the original shared\nlink does become active again.',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    item_status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('trashed'), Type.Literal('deleted')], {
        description:
          'Whether this item is deleted or not. Values include `active`,\n`trashed` if the file has been moved to the trash, and `deleted` if\nthe file has been permanently deleted.',
        examples: ['trashed'],
      }),
    ),
  },
  { ref: 'TrashWebLinkRestored', description: 'Represents a web link restored from the trash.' },
)

export type TrashWebLinkRestored = Static<typeof TrashWebLinkRestoredSchema>

export const UploadPartMiniSchema = Type.Object(
  {
    part_id: Type.Optional(
      Type.String({ description: 'The unique ID of the chunk.', examples: ['6F2D3486'] }),
    ),
    offset: Type.Optional(
      Type.Integer({
        description:
          'The offset of the chunk within the file\nin bytes. The lower bound of the position\nof the chunk within the file.',
        examples: [16777216],
      }),
    ),
    size: Type.Optional(
      Type.Integer({ description: 'The size of the chunk in bytes.', examples: [3222784] }),
    ),
  },
  { ref: 'UploadPart--Mini', description: 'The basic representation of an upload\nsession chunk.' },
)

export type UploadPartMini = Static<typeof UploadPartMiniSchema>

export const UploadPartSchema = Type.Intersect(
  [
    UploadPartMiniSchema,
    Type.Object({
      sha1: Type.Optional(
        Type.String({
          description: 'The SHA1 hash of the chunk.',
          examples: ['134b65991ed521fcfe4724b7d814ab8ded5185dc'],
        }),
      ),
      sha512: Type.Optional(
        Type.String({
          description:
            'The `SHA-512` hash of the chunk, as a hex string\nof 128 lower case characters.',
          examples: [
            'ae78a0ca28abffe70ac9aba830556cd6eb3fcf1501dbd9b2d7a5f45992c00812cb07b51bbd0a9174e2295671c0e86f30354afa91d281d4fbee6a323a483d6383',
          ],
        }),
      ),
    }),
  ],
  { ref: 'UploadPart', description: 'The representation of an upload\nsession chunk.' },
)

export type UploadPart = Static<typeof UploadPartSchema>

export const UploadedPartSchema = Type.Object(
  { part: Type.Optional(UploadPartSchema) },
  {
    ref: 'UploadedPart',
    description:
      'A chunk of a file uploaded as part of\nan upload session, as returned by some endpoints.',
  },
)

export type UploadedPart = Static<typeof UploadedPartSchema>

export const UploadPartPlanSchema = Type.Object(
  {
    offset: Type.Integer({
      description:
        'The offset of the chunk within the file\nin bytes. The lower bound of the position\nof the chunk within the file.',
      examples: [0],
    }),
    size: Type.Integer({ description: 'The size of the chunk in bytes.', examples: [8388608] }),
    sha512: Type.String({
      description:
        'The `SHA-512` hash of the chunk, as a hex string\nof 128 lower case characters.',
      examples: [
        'ae78a0ca28abffe70ac9aba830556cd6eb3fcf1501dbd9b2d7a5f45992c00812cb07b51bbd0a9174e2295671c0e86f30354afa91d281d4fbee6a323a483d6383',
      ],
    }),
  },
  {
    ref: 'UploadPartPlan',
    description:
      'Represents a planned upload part with `SHA-512` hash\nfor upload session planning.',
  },
)

export type UploadPartPlan = Static<typeof UploadPartPlanSchema>

export const UploadPartPlanHitSchema = Type.Object(
  {
    offset: Type.Integer({
      description:
        'The offset of the chunk within the file\nin bytes. The lower bound of the position\nof the chunk within the file.',
      examples: [0],
    }),
    size: Type.Integer({ description: 'The size of the chunk in bytes.', examples: [8388608] }),
    sha512: Type.String({
      description:
        'The `SHA-512` hash of the chunk, as a hex string\nof 128 lower case characters.',
      examples: [
        'ae78a0ca28abffe70ac9aba830556cd6eb3fcf1501dbd9b2d7a5f45992c00812cb07b51bbd0a9174e2295671c0e86f30354afa91d281d4fbee6a323a483d6383',
      ],
    }),
    part_id: Type.String({ description: 'The unique ID of the chunk.', examples: ['BFDF5379'] }),
  },
  {
    ref: 'UploadPartPlanHit',
    description: 'Represents a planned upload part that already exists\non the server (cache hit).',
  },
)

export type UploadPartPlanHit = Static<typeof UploadPartPlanHitSchema>

export const UploadPartsSchema = Type.Intersect(
  [
    Type.Object(
      {
        total_count: Type.Optional(
          Type.Integer({
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [5000],
          }),
        ),
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        offset: Type.Optional(
          Type.Integer({
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [2000],
          }),
        ),
        order: Type.Optional(
          Type.Array(
            Type.Object(
              {
                by: Type.Optional(
                  Type.String({ description: 'The field to order by.', examples: ['type'] }),
                ),
                direction: Type.Optional(
                  Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
                    description: 'The direction to order by, either ascending or descending.',
                    examples: ['ASC'],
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
    Type.Object({
      entries: Type.Optional(
        Type.Array(UploadPartSchema, {
          description: 'A list of uploaded chunks for an upload\nsession.',
        }),
      ),
    }),
  ],
  { ref: 'UploadParts', description: 'A list of uploaded chunks for an upload\nsession.' },
)

export type UploadParts = Static<typeof UploadPartsSchema>

export const UploadSessionSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for this session.',
        examples: ['F971964745A5CD0C001BBE4E58196BFD'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('upload_session', {
        description: 'The value will always be `upload_session`.',
        examples: ['upload_session'],
      }),
    ),
    session_expires_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when this session expires.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    part_size: Type.Optional(
      Type.Integer({
        description:
          'The size in bytes that must be used for all parts of the\nupload.\n\nOnly the last part is allowed to be of a smaller size.',
        examples: [1024],
      }),
    ),
    total_parts: Type.Optional(
      Type.Integer({
        description:
          'The total number of parts expected in this upload session,\nas determined by the file size and part size.',
        examples: [1000],
      }),
    ),
    num_parts_processed: Type.Optional(
      Type.Integer({
        description:
          'The number of parts that have been uploaded and processed\nby the server. This starts at `0`.\n\nWhen committing a file, inspecting this property can\nprovide insight if all parts have been uploaded correctly.',
        examples: [455],
      }),
    ),
    session_endpoints: Type.Optional(
      Type.Intersect([
        Type.Object(
          {
            plan: Type.Optional(
              Type.String({
                description:
                  'The URL used to plan the upload session by checking which parts\nalready exist on the server.',
                examples: [
                  'https://{box-upload-server}/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD/plan',
                ],
              }),
            ),
            upload_part: Type.Optional(
              Type.String({
                description: 'The URL to upload parts to.',
                examples: [
                  'https://{box-upload-server}/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD',
                ],
              }),
            ),
            commit: Type.Optional(
              Type.String({
                description: 'The URL used to commit the file.',
                examples: [
                  'https://{box-upload-server}/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD/commit',
                ],
              }),
            ),
            abort: Type.Optional(
              Type.String({
                description: 'The URL for used to abort the session.',
                examples: [
                  'https://{box-upload-server}/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD',
                ],
              }),
            ),
            list_parts: Type.Optional(
              Type.String({
                description: 'The URL users to list all parts.',
                examples: [
                  'https://{box-upload-server}/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD/parts',
                ],
              }),
            ),
            status: Type.Optional(
              Type.String({
                description: 'The URL used to get the status of the upload.',
                examples: [
                  'https://{box-upload-server}/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD',
                ],
              }),
            ),
            log_event: Type.Optional(
              Type.String({
                description: 'The URL used to get the upload log from.',
                examples: [
                  'https://{box-upload-server}/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD/log',
                ],
              }),
            ),
          },
          { description: 'A list of endpoints for a chunked upload session.' },
        ),
        Type.Any({ description: 'A list of endpoints for this session.' }),
      ]),
    ),
  },
  { ref: 'UploadSession', description: 'An upload session for chunk uploading a file.' },
)

export type UploadSession = Static<typeof UploadSessionSchema>

export const UploadSessionPlanRequestSchema = Type.Object(
  {
    parts: Type.Array(UploadPartPlanSchema, {
      minItems: 1,
      description: 'The list of parts to check for existence.',
      examples: [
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
  },
  {
    ref: 'UploadSessionPlanRequest',
    description:
      'Request body for planning an upload session.\nThis allows checking which parts already exist\non the server before uploading.',
  },
)

export type UploadSessionPlanRequest = Static<typeof UploadSessionPlanRequestSchema>

export const UploadSessionPlanResponseSchema = Type.Object(
  {
    upload_session_id: Type.String({
      description: 'The unique identifier for this upload session.',
      examples: ['F971964745A5CD0C001BBE4E58196BFD'],
    }),
    hits: Type.Array(UploadPartPlanHitSchema, {
      description: 'Parts that already exist on the server and\ndo not need to be uploaded again.',
      examples: [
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
    misses: Type.Array(UploadPartPlanSchema, {
      description: 'Parts that do not exist on the server and\nneed to be uploaded.',
      examples: [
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
  },
  {
    ref: 'UploadSessionPlanResponse',
    description:
      'Response from planning an upload session.\nContains information about which parts already\nexist (hits) and which need to be uploaded (misses).',
  },
)

export type UploadSessionPlanResponse = Static<typeof UploadSessionPlanResponseSchema>

export const UploadUrlSchema = Type.Object(
  {
    upload_url: Type.Optional(
      Type.String({
        description: 'A URL for an upload session that can be used to upload\nthe file.',
        examples: ['https://upload-las.app.box.com/api/2.0/files/content?upload_session_id=1234'],
      }),
    ),
    upload_token: Type.Optional(
      Type.String({
        description: 'An optional access token to use to upload the file.',
        examples: ['Pc3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQP'],
      }),
    ),
  },
  { ref: 'UploadUrl', description: 'The details for the upload session for the file.' },
)

export type UploadUrl = Static<typeof UploadUrlSchema>

export const UserFullSchema = Type.Intersect(
  [
    UserSchema,
    Type.Object({
      role: Type.Optional(
        Type.Union([Type.Literal('admin'), Type.Literal('coadmin'), Type.Literal('user')], {
          description: 'The user’s enterprise role.',
          examples: ['admin'],
        }),
      ),
      tracking_codes: Type.Optional(
        Type.Array(TrackingCodeSchema, {
          description:
            'Tracking codes allow an admin to generate reports from the\nadmin console and assign an attribute to a specific group\nof users. This setting must be enabled for an enterprise\nbefore it can be used.',
        }),
      ),
      can_see_managed_users: Type.Optional(
        Type.Boolean({
          description: 'Whether the user can see other enterprise users in their contact list.',
          examples: [true],
        }),
      ),
      is_sync_enabled: Type.Optional(
        Type.Boolean({ description: 'Whether the user can use Box Sync.', examples: [true] }),
      ),
      is_external_collab_restricted: Type.Optional(
        Type.Boolean({
          description:
            'Whether the user is allowed to collaborate with users outside their\nenterprise.',
          examples: [true],
        }),
      ),
      is_exempt_from_device_limits: Type.Optional(
        Type.Boolean({
          description: 'Whether to exempt the user from Enterprise device limits.',
          examples: [true],
        }),
      ),
      is_exempt_from_login_verification: Type.Optional(
        Type.Boolean({
          description: 'Whether the user must use two-factor authentication.',
          examples: [true],
        }),
      ),
      is_collaborated_content_available_when_owner_inactive: Type.Optional(
        Type.Boolean({
          description:
            'Whether collaborators can access content owned by the user when the\nuser is inactive. This setting preserves existing collaborator access\nand does not grant new permissions.',
          examples: [true],
        }),
      ),
      enterprise: Type.Optional(
        Type.Intersect([
          Type.Object(
            {
              id: Type.Optional(
                Type.String({
                  description: 'The unique identifier for this enterprise.',
                  examples: ['11446498'],
                }),
              ),
              type: Type.Optional(
                Type.Literal('enterprise', {
                  description: 'The value will always be `enterprise`.',
                  examples: ['enterprise'],
                }),
              ),
              name: Type.Optional(
                Type.String({
                  description: 'The name of the enterprise.',
                  examples: ['Acme Inc.'],
                }),
              ),
            },
            { description: 'A representation of a Box enterprise.' },
          ),
          Type.Any({ description: 'Representation of the user’s enterprise.' }),
        ]),
      ),
      my_tags: Type.Optional(
        Type.Array(Type.String(), {
          description:
            'Tags for all files and folders owned by the user. Values returned\nwill only contain tags that were set by the requester.',
          examples: [['important']],
        }),
      ),
      hostname: Type.Optional(
        Type.String({
          description:
            'The root (protocol, subdomain, domain) of any links that need to be\ngenerated for the user.',
          examples: ['https://example.app.box.com/'],
        }),
      ),
      is_platform_access_only: Type.Optional(
        Type.Boolean({ description: 'Whether the user is an App User.', examples: [true] }),
      ),
      external_app_user_id: Type.Optional(
        Type.String({
          description:
            'An external identifier for an app user, which can be used to look up\nthe user. This can be used to tie user IDs from external identity\nproviders to Box users.',
          examples: ['my-user-1234'],
        }),
      ),
    }),
  ],
  {
    ref: 'User--Full',
    description: 'A full representation of a user, as can be returned from any\nuser API endpoint.',
  },
)

export type UserFull = Static<typeof UserFullSchema>

export const UserAvatarSchema = Type.Object(
  {
    pic_urls: Type.Optional(
      Type.Object(
        {
          small: Type.Optional(
            Type.String({
              description: 'The location of a small-sized avatar.',
              examples: [
                'https://app.box.com/index.php?rm=pic_storage_auth&pic=euks! pac3kv01!7B6R5cZLmurEV_xB-KkycPk8Oi7oENUX2O_qUtIuO4342CG IldyCto9hqiQP7uxqYU5V2w63Ft4ln4UVVLDtDZu903OqzkflY2O-Lq00 ubA29xU-RJ6b_KzJEWRYgUhX1zEl3dzWo12g8eWRE2rStf123DF7AYahNqM 1BmLmviL_nODc7SDQHedTXPAjxURUAra5BvtLe7B05AizbNXdPlCNp-LNh _S-eZ_RjDXcGO-MkRWd_3BOMHnvjf450t5BfKoJ15WhEfiMlfXH1tmouHXrsC 66cT6-pzF9E40Iir_zThqSlrFxzP_xcmXzHapr_k-0E2qr2TXp4iC396TSlEw\n',
              ],
            }),
          ),
          large: Type.Optional(
            Type.String({
              description: 'The location of a large-sized avatar.',
              examples: [
                'https://app.box.com/index.php?rm=pic_storage_auth&pic=euks\npac3kv01!lipGQlQQOtCTCoB6zCOArUjVWLFJtLr5tn6aOZMCybhRx0NNuFQbVI36nw\njtEk5YjUUz1KVdVuvU2yDhu_ftK_bvxeKP1Ffrx9vKGVvJ-UJc1z32p6n2CmFzzpc\ngSoX4pnPhFgydAL-u9jDspXUGElr-htDG_HPMiE9DZjqDueOxXHy8xe22wbaPAheC\nao1emv8r_fmufaUgSndeMYmyZj-KqOYsLBrBNgdeiK5tZmPOQggAEUmyQPkrd8W92TQ6sSlIp0r',
              ],
            }),
          ),
          preview: Type.Optional(
            Type.String({
              description: 'The location of the avatar preview.',
              examples: [
                'https://app.box.com/index.php?rm=pic_storage_auth&pic=euks!\npac3kv01!8UcNPweOOAWj2DtHk_dCQB4wJpzyPkl7mT5nHj5ZdjY92ejYCBBZc95--403b29CW\nk-8hSo_uBjh5h9QG42Ihu-cOZ-816sej1kof3SOm5gjn7qjMAx89cHjUaNK-6XasRqSNboenjZ\n04laZuV9vSH12BZGAYycIZvvQ5R66Go8xG5GTMARf2nBU84c4H_SL5iws-HeBS4oQJWOJh6FBl\nsSJDSTI74LGXqeZb3EY_As34VFC95F10uozoTOSubZmPYylPlaKXoKWk2f9wYQso1ZTN7sh-Gc\n9Kp43zMLhArIWhok0Im6FlRAuWOQ03KYgL-k4L5EZp4Gw6B7uqVRwcBbsTwMIorWq1g',
              ],
            }),
          ),
        },
        { description: 'Represents an object with user avatar URLs.' },
      ),
    ),
  },
  {
    ref: 'UserAvatar',
    description: 'A resource holding URLs to the\navatar uploaded to a Box application.',
  },
)

export type UserAvatar = Static<typeof UserAvatarSchema>

export const UsersSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
            Type.Null(),
          ]),
        ),
        prev_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the previous page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    Type.Object(
      {
        total_count: Type.Optional(
          Type.Integer({
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [5000],
          }),
        ),
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        offset: Type.Optional(
          Type.Integer({
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [2000],
          }),
        ),
        order: Type.Optional(
          Type.Array(
            Type.Object(
              {
                by: Type.Optional(
                  Type.String({ description: 'The field to order by.', examples: ['type'] }),
                ),
                direction: Type.Optional(
                  Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
                    description: 'The direction to order by, either ascending or descending.',
                    examples: ['ASC'],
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
    Type.Object({
      entries: Type.Optional(Type.Array(UserFullSchema, { description: 'A list of users.' })),
    }),
  ],
  { ref: 'Users', description: 'A list of users.' },
)

export type Users = Static<typeof UsersSchema>

export const WatermarkSchema = Type.Object(
  {
    watermark: Type.Optional(
      Type.Object({
        created_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'When this watermark was created.',
            examples: ['2012-12-12T10:53:43-08:00'],
          }),
        ),
        modified_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'When this task was modified.',
            examples: ['2012-12-12T10:53:43-08:00'],
          }),
        ),
      }),
    ),
  },
  {
    ref: 'Watermark',
    description:
      "A watermark is a semi-transparent overlay on an embedded file\npreview that displays a viewer's email address or user ID\nand the time of access over a file's content.",
  },
)

export type Watermark = Static<typeof WatermarkSchema>

export const WebhookMiniSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for this webhook.',
        examples: ['11446498'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('webhook', {
        description: 'The value will always be `webhook`.',
        examples: ['webhook'],
      }),
    ),
    target: Type.Optional(
      Type.Object(
        {
          id: Type.Optional(
            Type.String({
              description: 'The ID of the item to trigger a webhook.',
              examples: ['1231232'],
            }),
          ),
          type: Type.Optional(
            Type.Union([Type.Literal('file'), Type.Literal('folder')], {
              description: 'The type of item to trigger a webhook.',
              examples: ['file'],
            }),
          ),
        },
        { description: 'The item that will trigger the webhook.' },
      ),
    ),
  },
  { ref: 'Webhook--Mini', description: 'Represents a configured webhook.' },
)

export type WebhookMini = Static<typeof WebhookMiniSchema>

export const WebhookSchema = Type.Intersect(
  [
    WebhookMiniSchema,
    Type.Object({
      created_by: Type.Optional(
        Type.Intersect([
          UserMiniSchema,
          Type.Any({ description: 'The user who created the webhook.' }),
        ]),
      ),
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'A timestamp identifying the time that\nthe webhook was created.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
      ),
      address: Type.Optional(
        Type.String({
          description: 'The URL that is notified by this webhook.',
          examples: ['https://example.com/webhooks'],
        }),
      ),
      triggers: Type.Optional(
        Type.Array(
          Type.Union(
            [
              Type.Literal('FILE.UPLOADED'),
              Type.Literal('FILE.PREVIEWED'),
              Type.Literal('FILE.DOWNLOADED'),
              Type.Literal('FILE.TRASHED'),
              Type.Literal('FILE.DELETED'),
              Type.Literal('FILE.RESTORED'),
              Type.Literal('FILE.COPIED'),
              Type.Literal('FILE.MOVED'),
              Type.Literal('FILE.LOCKED'),
              Type.Literal('FILE.UNLOCKED'),
              Type.Literal('FILE.RENAMED'),
              Type.Literal('COMMENT.CREATED'),
              Type.Literal('COMMENT.UPDATED'),
              Type.Literal('COMMENT.DELETED'),
              Type.Literal('TASK_ASSIGNMENT.CREATED'),
              Type.Literal('TASK_ASSIGNMENT.UPDATED'),
              Type.Literal('METADATA_INSTANCE.CREATED'),
              Type.Literal('METADATA_INSTANCE.UPDATED'),
              Type.Literal('METADATA_INSTANCE.DELETED'),
              Type.Literal('FOLDER.CREATED'),
              Type.Literal('FOLDER.RENAMED'),
              Type.Literal('FOLDER.DOWNLOADED'),
              Type.Literal('FOLDER.RESTORED'),
              Type.Literal('FOLDER.DELETED'),
              Type.Literal('FOLDER.COPIED'),
              Type.Literal('FOLDER.MOVED'),
              Type.Literal('FOLDER.TRASHED'),
              Type.Literal('WEBHOOK.DELETED'),
              Type.Literal('COLLABORATION.CREATED'),
              Type.Literal('COLLABORATION.ACCEPTED'),
              Type.Literal('COLLABORATION.REJECTED'),
              Type.Literal('COLLABORATION.REMOVED'),
              Type.Literal('COLLABORATION.UPDATED'),
              Type.Literal('SHARED_LINK.DELETED'),
              Type.Literal('SHARED_LINK.CREATED'),
              Type.Literal('SHARED_LINK.UPDATED'),
              Type.Literal('SIGN_REQUEST.COMPLETED'),
              Type.Literal('SIGN_REQUEST.DECLINED'),
              Type.Literal('SIGN_REQUEST.EXPIRED'),
              Type.Literal('SIGN_REQUEST.SIGNER_EMAIL_BOUNCED'),
              Type.Literal('SIGN_REQUEST.SIGN_SIGNER_SIGNED'),
              Type.Literal('SIGN_REQUEST.SIGN_DOCUMENT_CREATED'),
              Type.Literal('SIGN_REQUEST.SIGN_ERROR_FINALIZING'),
            ],
            {
              description: 'The event name that triggered this webhook.',
              examples: ['FILE.UPLOADED'],
            },
          ),
          {
            description: 'An array of event names that this webhook is\nto be triggered for.',
            examples: [['FILE.UPLOADED']],
          },
        ),
      ),
    }),
  ],
  { ref: 'Webhook', description: 'Represents a configured webhook.' },
)

export type Webhook = Static<typeof WebhookSchema>

export const WebhooksSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
            Type.Null(),
          ]),
        ),
        prev_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the previous page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    Type.Object({
      entries: Type.Optional(Type.Array(WebhookMiniSchema, { description: 'A list of webhooks.' })),
    }),
  ],
  { ref: 'Webhooks', description: 'A list of webhooks.' },
)

export type Webhooks = Static<typeof WebhooksSchema>

export const WorkflowMiniSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the workflow.',
        examples: ['11446498'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('workflow', {
        description: 'The value will always be `workflow`.',
        examples: ['workflow'],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the workflow.', examples: ['New Hire Workflow'] }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'The description for a workflow.',
        examples: ['This workflow sets off a new hire approval flow'],
      }),
    ),
    is_enabled: Type.Optional(
      Type.Boolean({ description: 'Specifies if this workflow is enabled.', examples: [true] }),
    ),
  },
  {
    ref: 'Workflow--Mini',
    description:
      'Box Relay Workflows are objects that represent a named collection of flows.\n\nYou application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in order to use this resource.',
  },
)

export type WorkflowMini = Static<typeof WorkflowMiniSchema>

export const WorkflowSchema = Type.Intersect(
  [
    WorkflowMiniSchema,
    Type.Object({
      flows: Type.Optional(
        Type.Array(
          Type.Object(
            {
              id: Type.Optional(
                Type.String({ description: 'The identifier of the flow.', examples: ['12345'] }),
              ),
              type: Type.Optional(
                Type.Literal('flow', {
                  description: "The flow's resource type.",
                  examples: ['flow'],
                }),
              ),
              trigger: Type.Optional(
                Type.Intersect([
                  Type.Object({
                    type: Type.Optional(
                      Type.Literal('trigger', {
                        description: "The trigger's resource type.",
                        examples: ['trigger'],
                      }),
                    ),
                    trigger_type: Type.Optional(
                      Type.Literal('WORKFLOW_MANUAL_START', {
                        description: 'The type of trigger selected for this flow.',
                        examples: ['WORKFLOW_MANUAL_START'],
                      }),
                    ),
                    scope: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            type: Type.Optional(
                              Type.Literal('trigger_scope', {
                                description: "The trigger scope's resource type.",
                                examples: ['trigger_scope'],
                              }),
                            ),
                            ref: Type.Optional(
                              Type.String({
                                description: 'Indicates the path of the condition value to check.',
                                examples: ['/event/source/parameters/folder'],
                              }),
                            ),
                            object: Type.Optional(
                              Type.Object(
                                {
                                  type: Type.Optional(
                                    Type.Literal('folder', {
                                      description: 'The type of the object.',
                                      examples: ['folder'],
                                    }),
                                  ),
                                  id: Type.Optional(
                                    Type.String({
                                      description: 'The id of the object.',
                                      examples: ['12345'],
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
                  Type.Any({ description: 'Trigger that initiates flow.' }),
                ]),
              ),
              outcomes: Type.Optional(
                Type.Intersect([
                  Type.Array(
                    Type.Object(
                      {
                        id: Type.Optional(
                          Type.String({
                            description: 'The identifier of the outcome.',
                            examples: ['12345'],
                          }),
                        ),
                        type: Type.Optional(
                          Type.Literal('outcome', {
                            description: 'The outcomes resource type.',
                            examples: ['outcome'],
                          }),
                        ),
                        name: Type.Optional(
                          Type.String({
                            description: 'The name of the outcome.',
                            examples: ['Task Approval Outcome'],
                          }),
                        ),
                        action_type: Type.Optional(
                          Type.Intersect([
                            Type.Union(
                              [
                                Type.Literal('add_metadata'),
                                Type.Literal('assign_task'),
                                Type.Literal('copy_file'),
                                Type.Literal('copy_folder'),
                                Type.Literal('create_folder'),
                                Type.Literal('delete_file'),
                                Type.Literal('delete_folder'),
                                Type.Literal('lock_file'),
                                Type.Literal('move_file'),
                                Type.Literal('move_folder'),
                                Type.Literal('remove_watermark_file'),
                                Type.Literal('rename_folder'),
                                Type.Literal('restore_folder'),
                                Type.Literal('share_file'),
                                Type.Literal('share_folder'),
                                Type.Literal('unlock_file'),
                                Type.Literal('upload_file'),
                                Type.Literal('wait_for_task'),
                                Type.Literal('watermark_file'),
                                Type.Literal('go_back_to_step'),
                                Type.Literal('apply_file_classification'),
                                Type.Literal('apply_folder_classification'),
                                Type.Literal('send_notification'),
                              ],
                              { description: 'The type of outcome.', examples: ['assign_task'] },
                            ),
                            Type.Any({ description: 'The type of outcome.' }),
                          ]),
                        ),
                        if_rejected: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(
                                Type.String({
                                  description: 'The identifier of the outcome.',
                                  examples: ['12345'],
                                }),
                              ),
                              type: Type.Optional(
                                Type.Literal('outcome', {
                                  description: 'The outcomes resource type.',
                                  examples: ['outcome'],
                                }),
                              ),
                              name: Type.Optional(
                                Type.String({
                                  description: 'The name of the outcome.',
                                  examples: ['Approval Rejection Outcome'],
                                }),
                              ),
                              action_type: Type.Optional(
                                Type.Intersect([
                                  Type.Union(
                                    [
                                      Type.Literal('add_metadata'),
                                      Type.Literal('assign_task'),
                                      Type.Literal('copy_file'),
                                      Type.Literal('copy_folder'),
                                      Type.Literal('create_folder'),
                                      Type.Literal('delete_file'),
                                      Type.Literal('delete_folder'),
                                      Type.Literal('lock_file'),
                                      Type.Literal('move_file'),
                                      Type.Literal('move_folder'),
                                      Type.Literal('remove_watermark_file'),
                                      Type.Literal('rename_folder'),
                                      Type.Literal('restore_folder'),
                                      Type.Literal('share_file'),
                                      Type.Literal('share_folder'),
                                      Type.Literal('unlock_file'),
                                      Type.Literal('upload_file'),
                                      Type.Literal('wait_for_task'),
                                      Type.Literal('watermark_file'),
                                      Type.Literal('go_back_to_step'),
                                      Type.Literal('apply_file_classification'),
                                      Type.Literal('apply_folder_classification'),
                                      Type.Literal('send_notification'),
                                    ],
                                    {
                                      description: 'The type of outcome.',
                                      examples: ['assign_task'],
                                    },
                                  ),
                                  Type.Any({ description: 'The type of outcome.' }),
                                ]),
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
                  Type.Any({
                    description: 'Actions that are completed once the flow is triggered.',
                  }),
                ]),
              ),
              created_at: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description: 'When this flow was created.',
                  examples: ['2012-12-12T10:53:43-08:00'],
                }),
              ),
              created_by: Type.Optional(
                Type.Intersect([
                  UserBaseSchema,
                  Type.Any({ description: 'The user who created this flow.' }),
                ]),
              ),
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
    ref: 'Workflow',
    description:
      'Box Relay Workflows are objects that represent a named collection of flows.\n\nYour application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in order to use this resource.',
  },
)

export type Workflow = Static<typeof WorkflowSchema>

export const WorkflowsSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
            Type.Null(),
          ]),
        ),
        prev_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the previous page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    Type.Object({
      entries: Type.Optional(Type.Array(WorkflowSchema, { description: 'A list of workflows.' })),
    }),
  ],
  {
    ref: 'Workflows',
    description:
      'A list of workflows.\n\nYou application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in order to use this resource.',
  },
)

export type Workflows = Static<typeof WorkflowsSchema>

export const ZipDownloadSchema = Type.Object(
  {
    download_url: Type.Optional(
      Type.String({
        description:
          "The URL that can be used to download the `zip` archive. A `Get` request to\nthis URL will start streaming the items requested. By default, this URL\nis only valid for a few seconds, until the `expires_at` time, unless a\ndownload is started after which it is valid for the duration of the\ndownload.\n\nIt is important to note that the domain and path of this URL might change\nbetween API calls, and therefore it's important to use this URL as-is.",
        examples: [
          'https://dl.boxcloud.com/2.0/zip_downloads/Lu6fA9Ob-jyysp3AAvMF4AkLEwZwAYbL=tgj2zIC=eK9RvJnJbjJl9rNh2qBgHDpyOCAOhpM=vajg2mKq8Mdd/content',
        ],
      }),
    ),
    status_url: Type.Optional(
      Type.String({
        description:
          "The URL that can be used to get the status of the `zip` archive being\ndownloaded. A `Get` request to this URL will return the number of files\nin the archive as well as the number of items already downloaded or\nskipped. By default, this URL is only valid for a few seconds, until the\n`expires_at` time, unless a download is started after which the URL is\nvalid for 12 hours from the start of the download.\n\nIt is important to note that the domain and path of this URL might change\nbetween API calls, and therefore it's important to use this URL as-is.",
        examples: [
          'https://api.box.com/2.0/zip_downloads/Lu6fA9Ob-jyysp3AAvMF4AkLEwZwAYbL=tgj2zIC=eK9RvJnJbjJl9rNh2qBgHDpyOCAOhpM=vajg2mKq8Mdd/status',
        ],
      }),
    ),
    expires_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The time and date when this archive will expire. After this time the\n`status_url` and `download_url` will return an error.\n\nBy default, these URLs are only valid for a few seconds, unless a download\nis started after which the `download_url` is valid for the duration of the\ndownload, and the `status_url` is valid for 12 hours from the start of the\ndownload.',
        examples: ['2019-08-29T23:59:00-07:00'],
      }),
    ),
    name_conflicts: Type.Optional(
      Type.Array(
        Type.Array(
          Type.Object(
            {
              id: Type.Optional(
                Type.String({ description: 'The identifier of the item.', examples: ['12345'] }),
              ),
              type: Type.Optional(
                Type.Union([Type.Literal('file'), Type.Literal('folder')], {
                  description: 'The type of this item.',
                  examples: ['file'],
                }),
              ),
              original_name: Type.Optional(
                Type.String({
                  description: 'Box Developer Documentation.',
                  examples: ['Report.pdf'],
                }),
              ),
              download_name: Type.Optional(
                Type.String({
                  description:
                    'The new name of this item as it will appear in the\ndownloaded `zip` archive.',
                  examples: ['3aa6a7.pdf'],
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
    ref: 'ZipDownload',
    description:
      'Represents a successful request to create a `zip` archive of a list of files\nand folders.',
    examples: [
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
  },
)

export type ZipDownload = Static<typeof ZipDownloadSchema>

export const ZipDownloadRequestSchema = Type.Object(
  {
    items: Type.Array(
      Type.Object(
        {
          type: Type.Union([Type.Literal('file'), Type.Literal('folder')], {
            description: 'The type of the item to add to the archive.',
            examples: ['file'],
          }),
          id: Type.String({
            description:
              'The identifier of the item to add to the archive. When this item is\na folder then this can not be the root folder with ID `0`.',
            examples: ['12345'],
          }),
        },
        { description: 'An item to add to the `zip` archive. This can be a file or a folder.' },
      ),
      {
        description: 'A list of items to add to the `zip` archive. These can\nbe folders or files.',
      },
    ),
    download_file_name: Type.Optional(
      Type.String({
        description:
          'The optional name of the `zip` archive. This name will be appended by the\n`.zip` file extension, for example `January Financials.zip`.',
        examples: ['January Financials'],
      }),
    ),
  },
  { ref: 'ZipDownloadRequest', description: 'A request to create a `zip` archive to download.' },
)

export type ZipDownloadRequest = Static<typeof ZipDownloadRequestSchema>

export const ZipDownloadStatusSchema = Type.Object(
  {
    total_file_count: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 10000,
        description: 'The total number of files in the archive.',
        examples: [20],
      }),
    ),
    downloaded_file_count: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'The number of files that have already been downloaded.',
        examples: [10],
      }),
    ),
    skipped_file_count: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'The number of files that have been skipped as they could not be\ndownloaded. In many cases this is due to permission issues that have\nsurfaced between the creation of the request for the archive and the\narchive being downloaded.',
        examples: [5],
      }),
    ),
    skipped_folder_count: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'The number of folders that have been skipped as they could not be\ndownloaded. In many cases this is due to permission issues that have\nsurfaced between the creation of the request for the archive and the\narchive being downloaded.',
        examples: [5],
      }),
    ),
    state: Type.Optional(
      Type.Union([Type.Literal('in_progress'), Type.Literal('failed'), Type.Literal('succeeded')], {
        description: 'The state of the archive being downloaded.',
        examples: ['succeeded'],
        default: 'in_progress',
      }),
    ),
  },
  { ref: 'ZipDownloadStatus', description: 'The status of a `zip` archive being downloaded.' },
)

export type ZipDownloadStatus = Static<typeof ZipDownloadStatusSchema>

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
