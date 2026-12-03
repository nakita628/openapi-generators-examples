import * as v from 'valibot'

export const FolderBaseSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'The unique identifier that represent a folder.\n\nThe ID for any folder can be determined\nby visiting a folder in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/folders/123`\nthe `folder_id` is `123`.',
        ),
        v.metadata({ examples: ['12345'] }),
      ),
      etag: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The HTTP `etag` of this folder. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the folder if (no) changes have happened.',
          ),
          v.metadata({ examples: ['1'] }),
        ),
      ),
      type: v.pipe(
        v.literal('folder'),
        v.description('The value will always be `folder`.'),
        v.metadata({ examples: ['folder'] }),
      ),
    }),
    v.description(
      'The bare basic representation of a folder, the minimal\namount of fields returned when using the `fields` query\nparameter.',
    ),
  ),
  v.metadata({ ref: 'Folder--Base' }),
)

export type FolderBase = v.InferOutput<typeof FolderBaseSchema>

export const FolderMiniSchema = v.pipe(
  v.pipe(
    v.intersect([
      FolderBaseSchema,
      v.partial(
        v.object({
          sequence_id: v.intersect([
            v.pipe(
              v.nullable(v.string()),
              v.description(
                'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
              ),
              v.metadata({ examples: ['3'] }),
            ),
            v.any(),
          ]),
          name: v.pipe(
            v.string(),
            v.description('The name of the folder.'),
            v.metadata({ examples: ['Contracts'] }),
          ),
        }),
      ),
    ]),
    v.description(
      'A mini representation of a file version, used when\nnested under another resource.',
    ),
  ),
  v.metadata({ ref: 'Folder--Mini' }),
)

export type FolderMini = v.InferOutput<typeof FolderMiniSchema>

export const FileBaseSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'The unique identifier that represent a file.\n\nThe ID for any file can be determined\nby visiting a file in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/files/123`\nthe `file_id` is `123`.',
          ),
          v.metadata({ examples: ['12345'] }),
        ),
        etag: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The HTTP `etag` of this file. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the file if (no) changes have happened.',
            ),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        type: v.pipe(
          v.literal('file'),
          v.description('The value will always be `file`.'),
          v.metadata({ examples: ['file'] }),
        ),
      }),
    ),
    v.description(
      'The bare basic representation of a file, the minimal\namount of fields returned when using the `fields` query\nparameter.',
    ),
  ),
  v.metadata({ ref: 'File--Base' }),
)

export type FileBase = v.InferOutput<typeof FileBaseSchema>

export const FileVersionBaseSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier that represent a file version.'),
        v.metadata({ examples: ['12345'] }),
      ),
      type: v.pipe(
        v.literal('file_version'),
        v.description('The value will always be `file_version`.'),
        v.metadata({ examples: ['file_version'] }),
      ),
    }),
    v.description(
      'The bare basic representation of a file version, the minimal\namount of fields returned when using the `fields` query\nparameter.',
    ),
  ),
  v.metadata({ ref: 'FileVersion--Base' }),
)

export type FileVersionBase = v.InferOutput<typeof FileVersionBaseSchema>

export const FileVersionMiniSchema = v.pipe(
  v.pipe(
    v.intersect([
      FileVersionBaseSchema,
      v.partial(
        v.object({
          sha1: v.pipe(
            v.string(),
            v.description('The SHA1 hash of this version of the file.'),
            v.metadata({ examples: ['134b65991ed521fcfe4724b7d814ab8ded5185dc'] }),
          ),
        }),
      ),
    ]),
    v.description(
      'A mini representation of a file version, used when\nnested within another resource.',
    ),
  ),
  v.metadata({ ref: 'FileVersion--Mini' }),
)

export type FileVersionMini = v.InferOutput<typeof FileVersionMiniSchema>

export const FileMiniSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.intersect([
        FileBaseSchema,
        v.partial(
          v.object({
            sequence_id: v.intersect([
              v.pipe(
                v.nullable(v.string()),
                v.description(
                  'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
                ),
                v.metadata({ examples: ['3'] }),
              ),
              v.any(),
            ]),
            name: v.pipe(
              v.string(),
              v.description('The name of the file.'),
              v.metadata({ examples: ['Contract.pdf'] }),
            ),
            sha1: v.pipe(
              v.string(),
              v.description(
                'The SHA1 hash of the file. This can be used to compare the contents\nof a file on Box with a local file.',
              ),
              v.metadata({ examples: ['85136C79CBF9FE36BB9D05D0639C70C265C18D37'] }),
            ),
            file_version: v.intersect([
              FileVersionMiniSchema,
              v.pipe(
                v.any(),
                v.description('The information about the current version of the file.'),
              ),
            ]),
          }),
        ),
      ]),
    ),
    v.description('A mini representation of a file, used when\nnested under another resource.'),
  ),
  v.metadata({ ref: 'File--Mini' }),
)

export type FileMini = v.InferOutput<typeof FileMiniSchema>

export const ResourceSchema = v.pipe(
  v.pipe(
    v.union([FolderMiniSchema, FileMiniSchema]),
    v.description('The file or folder resource.'),
  ),
  v.metadata({ ref: 'Resource' }),
)

export type Resource = v.InferOutput<typeof ResourceSchema>

export const ResourceScopeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        scope: v.pipe(
          v.picklist([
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
          ]),
          v.description('The scopes for the resource access.'),
          v.metadata({ examples: ['item_download'] }),
        ),
        object: ResourceSchema,
      }),
    ),
    v.description(
      'A relation between a resource (file or folder) and the scopes for which the resource can be accessed.',
    ),
  ),
  v.metadata({ ref: 'ResourceScope' }),
)

export type ResourceScope = v.InferOutput<typeof ResourceScopeSchema>

export const AccessTokenSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        access_token: v.pipe(
          v.string(),
          v.description('The requested access token.'),
          v.metadata({
            examples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
          }),
        ),
        expires_in: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The time in seconds by which this token will expire.'),
          v.metadata({ examples: [3600] }),
        ),
        token_type: v.pipe(
          v.literal('bearer'),
          v.description('The type of access token returned.'),
          v.metadata({ examples: ['bearer'] }),
        ),
        restricted_to: v.pipe(
          v.array(ResourceScopeSchema),
          v.description(
            'The permissions that this access token permits,\nproviding a list of resources (files, folders, etc)\nand the scopes permitted for each of those resources.',
          ),
        ),
        refresh_token: v.pipe(
          v.string(),
          v.description(
            'The refresh token for this access token, which can be used\nto request a new access token when the current one expires.',
          ),
          v.metadata({
            examples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
          }),
        ),
        issued_token_type: v.pipe(
          v.literal('urn:ietf:params:oauth:token-type:access_token'),
          v.description(
            'The type of downscoped access token returned. This is only\nreturned if an access token has been downscoped.',
          ),
          v.metadata({ examples: ['urn:ietf:params:oauth:token-type:access_token'] }),
        ),
      }),
    ),
    v.description('A token that can be used to make authenticated API calls.'),
  ),
  v.metadata({ ref: 'AccessToken' }),
)

export type AccessToken = v.InferOutput<typeof AccessTokenSchema>

export const AiLlmEndpointParamsOpenAiSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('openai_params'),
        v.description(
          'The type of the AI LLM endpoint params object for OpenAI.\nThis parameter is **required**.',
        ),
        v.metadata({ examples: ['openai_params'] }),
      ),
      temperature: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(2))),
          v.description(
            'What sampling temperature to use, between 0 and 2. Higher values like 0.8 will make the output more random, \nwhile lower values like 0.2 will make it more focused and deterministic. \nWe generally recommend altering this or `top_p` but not both.',
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      top_p: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.minValue(0.1), v.maxValue(1))),
          v.description(
            'An alternative to sampling with temperature, called nucleus sampling, where the model considers the results \nof the tokens with `top_p` probability mass. So 0.1 means only the tokens comprising the top 10% probability \nmass are considered. We generally recommend altering this or temperature but not both.',
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      frequency_penalty: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.minValue(-2), v.maxValue(2))),
          v.description(
            "A number between -2.0 and 2.0. Positive values penalize new tokens based on their existing frequency in the \ntext so far, decreasing the model's likelihood to repeat the same line verbatim.",
          ),
          v.metadata({ examples: [1.5] }),
        ),
      ),
      presence_penalty: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.minValue(-2), v.maxValue(2))),
          v.description(
            "A number between -2.0 and 2.0. Positive values penalize new tokens based on whether they appear in the text so far, increasing the model's likelihood to talk about new topics.",
          ),
          v.metadata({ examples: [1.5] }),
        ),
      ),
      stop: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Up to 4 sequences where the API will stop generating further tokens.'),
          v.metadata({ examples: ['<|im_end|>'] }),
        ),
      ),
    }),
    v.description('AI LLM endpoint params OpenAI object.'),
  ),
  v.metadata({ ref: 'AiLlmEndpointParamsOpenAi' }),
)

export type AiLlmEndpointParamsOpenAi = v.InferOutput<typeof AiLlmEndpointParamsOpenAiSchema>

export const AiLlmEndpointParamsGoogleSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('google_params'),
        v.description(
          'The type of the AI LLM endpoint params object for Google.\nThis parameter is **required**.',
        ),
        v.metadata({ examples: ['google_params'] }),
      ),
      temperature: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(2))),
          v.description(
            'The temperature is used for sampling during response generation, which occurs when `top-P` and `top-K` are applied. Temperature controls the degree of randomness in the token selection.',
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      top_p: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.minValue(0.1), v.maxValue(2))),
          v.description(
            '`Top-P` changes how the model selects tokens for output. Tokens are selected from the most (see `top-K`) to least probable until the sum of their probabilities equals the `top-P` value.',
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      top_k: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.minValue(0.1), v.maxValue(2))),
          v.description(
            "`Top-K` changes how the model selects tokens for output. A low `top-K` means the next selected token is\nthe most probable among all tokens in the model's vocabulary (also called greedy decoding),\nwhile a high `top-K` means that the next token is selected from among the three most probable tokens by using temperature.",
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
    }),
    v.description('AI LLM endpoint params Google object.'),
  ),
  v.metadata({ ref: 'AiLlmEndpointParamsGoogle' }),
)

export type AiLlmEndpointParamsGoogle = v.InferOutput<typeof AiLlmEndpointParamsGoogleSchema>

export const AiLlmEndpointParamsAWSSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('aws_params'),
        v.description(
          'The type of the AI LLM endpoint params object for AWS.\nThis parameter is **required**.',
        ),
        v.metadata({ examples: ['aws_params'] }),
      ),
      temperature: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
          v.description(
            'What sampling temperature to use, between 0 and 1. Higher values like 0.8 will make the output more random, \nwhile lower values like 0.2 will make it more focused and deterministic. \nWe generally recommend altering this or `top_p` but not both.',
          ),
          v.metadata({ examples: [0.5] }),
        ),
      ),
      top_p: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
          v.description(
            'An alternative to sampling with temperature, called nucleus sampling, where the model considers the results \nof the tokens with `top_p` probability mass. So 0.1 means only the tokens comprising the top 10% probability \nmass are considered. We generally recommend altering this or temperature but not both.',
          ),
          v.metadata({ examples: [0.5] }),
        ),
      ),
    }),
    v.description('AI LLM endpoint params AWS object.'),
  ),
  v.metadata({ ref: 'AiLlmEndpointParamsAWS' }),
)

export type AiLlmEndpointParamsAWS = v.InferOutput<typeof AiLlmEndpointParamsAWSSchema>

export const AiLlmEndpointParamsIBMSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('ibm_params'),
        v.description(
          'The type of the AI LLM endpoint params object for IBM.\nThis parameter is **required**.',
        ),
        v.metadata({ examples: ['ibm_params'] }),
      ),
      temperature: v.optional(
        v.pipe(
          v.nullable(v.number()),
          v.description(
            'What sampling temperature to use, between 0 and 1. Higher values like 0.8 will make the output more random, \nwhile lower values like 0.2 will make it more focused and deterministic. \nWe generally recommend altering this or `top_p` but not both.',
          ),
          v.metadata({ examples: [0.5] }),
        ),
      ),
      top_p: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.minValue(0.1), v.maxValue(1))),
          v.description(
            'An alternative to sampling with temperature, called nucleus sampling, where the model considers the results \nof the tokens with `top_p` probability mass. So 0.1 means only the tokens comprising the top 10% probability \nmass are considered. We generally recommend altering this or temperature but not both.',
          ),
          v.metadata({ examples: [0.5] }),
        ),
      ),
      top_k: v.optional(
        v.pipe(
          v.nullable(v.number()),
          v.description(
            "`Top-K` changes how the model selects tokens for output. A low `top-K` means the next selected token is\nthe most probable among all tokens in the model's vocabulary (also called greedy decoding),\nwhile a high `top-K` means that the next token is selected from among the three most probable tokens by using temperature.",
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
    }),
    v.description('AI LLM endpoint params IBM object.'),
  ),
  v.metadata({ ref: 'AiLlmEndpointParamsIBM' }),
)

export type AiLlmEndpointParamsIBM = v.InferOutput<typeof AiLlmEndpointParamsIBMSchema>

export const AiLlmEndpointParamsSchema = v.pipe(
  v.pipe(
    v.union([
      AiLlmEndpointParamsOpenAiSchema,
      AiLlmEndpointParamsGoogleSchema,
      AiLlmEndpointParamsAWSSchema,
      AiLlmEndpointParamsIBMSchema,
    ]),
    v.description('The parameters for the LLM endpoint specific to a model.'),
  ),
  v.metadata({ ref: 'AiLlmEndpointParams' }),
)

export type AiLlmEndpointParams = v.InferOutput<typeof AiLlmEndpointParamsSchema>

export const AiAgentBasicTextToolBaseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        model: v.pipe(
          v.string(),
          v.description(
            'The model used for the AI agent for basic text. For specific model values, see the [available models list](https://developer.box.com/guides/box-ai/ai-models).',
          ),
          v.metadata({ examples: ['azure__openai__gpt_4o_mini'] }),
        ),
        num_tokens_for_completion: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description('The number of tokens for completion.'),
          v.metadata({ examples: [8400] }),
        ),
        llm_endpoint_params: AiLlmEndpointParamsSchema,
      }),
    ),
    v.description('AI agent processor used to handle basic text.'),
  ),
  v.metadata({ ref: 'AiAgentBasicTextToolBase' }),
)

export type AiAgentBasicTextToolBase = v.InferOutput<typeof AiAgentBasicTextToolBaseSchema>

export const AiAgentBasicTextToolSchema = v.pipe(
  v.pipe(
    v.intersect([
      AiAgentBasicTextToolBaseSchema,
      v.partial(
        v.object({
          system_message: v.pipe(
            v.string(),
            v.description(
              'System messages try to help the LLM "understand" its role and what it is supposed to do.',
            ),
            v.metadata({
              examples: ['You are a helpful travel assistant specialized in budget travel'],
            }),
          ),
          prompt_template: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /(\{user_question\}[\s\S]*?\{content\}|\{content\}[\s\S]*?\{user_question\})/,
              ),
              v.maxCodePoints(10000),
            ),
            v.description(
              'The prompt template contains contextual information of the request and the user prompt.\nWhen passing `prompt_template` parameters, you **must include** inputs for `{user_question}` and `{content}`.\n`{current_date}` is optional, depending on the use.',
            ),
            v.metadata({
              examples: [
                'It is `{current_date}`, consider these travel options `{content}` and answer the `{user_question}`.',
              ],
            }),
          ),
        }),
      ),
    ]),
    v.description('AI agent processor used to handle basic text.'),
  ),
  v.metadata({ ref: 'AiAgentBasicTextTool' }),
)

export type AiAgentBasicTextTool = v.InferOutput<typeof AiAgentBasicTextToolSchema>

export const AiAgentLongTextToolSchema = v.pipe(
  v.pipe(
    v.intersect([
      AiAgentBasicTextToolSchema,
      v.partial(
        v.object({
          embeddings: v.partial(
            v.object({
              model: v.pipe(
                v.string(),
                v.description('The model used for the AI agent for calculating embeddings.'),
                v.metadata({ examples: ['azure__openai__text_embedding_ada_002'] }),
              ),
              strategy: v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('The strategy used for the AI agent for calculating embeddings.'),
                    v.metadata({ examples: ['basic'] }),
                  ),
                  num_tokens_per_chunk: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(512)),
                    v.description('The number of tokens per chunk.'),
                    v.metadata({ examples: [64] }),
                  ),
                }),
              ),
            }),
          ),
        }),
      ),
    ]),
    v.description('AI agent processor used to to handle longer text.'),
  ),
  v.metadata({ ref: 'AiAgentLongTextTool' }),
)

export type AiAgentLongTextTool = v.InferOutput<typeof AiAgentLongTextToolSchema>

export const AiAgentSpreadsheetToolSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        model: v.pipe(
          v.string(),
          v.description(
            'The model used for the AI agent for spreadsheets. For specific model values, see the [available models list](https://developer.box.com/guides/box-ai/ai-models).',
          ),
          v.metadata({ examples: ['azure__openai__gpt_4o_mini'] }),
        ),
        num_tokens_for_completion: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description('The number of tokens for completion.'),
          v.metadata({ examples: [8400] }),
        ),
        llm_endpoint_params: AiLlmEndpointParamsSchema,
      }),
    ),
    v.description('The AI agent tool used to handle spreadsheets and tabular data.'),
  ),
  v.metadata({ ref: 'AiAgentSpreadsheetTool' }),
)

export type AiAgentSpreadsheetTool = v.InferOutput<typeof AiAgentSpreadsheetToolSchema>

export const AiAgentAskSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('ai_agent_ask'),
        v.description('The type of AI agent used to handle queries.'),
        v.metadata({ examples: ['ai_agent_ask'] }),
      ),
      long_text: v.optional(AiAgentLongTextToolSchema),
      basic_text: v.optional(AiAgentBasicTextToolSchema),
      spreadsheet: v.optional(AiAgentSpreadsheetToolSchema),
      long_text_multi: v.optional(AiAgentLongTextToolSchema),
      basic_text_multi: v.optional(AiAgentBasicTextToolSchema),
      basic_image: v.optional(AiAgentBasicTextToolSchema),
      basic_image_multi: v.optional(AiAgentBasicTextToolSchema),
    }),
    v.description('The AI agent used to handle queries.'),
  ),
  v.metadata({ ref: 'AiAgentAsk' }),
)

export type AiAgentAsk = v.InferOutput<typeof AiAgentAskSchema>

export const AiAgentBasicTextToolTextGenSchema = v.pipe(
  v.pipe(
    v.intersect([
      AiAgentBasicTextToolBaseSchema,
      v.partial(
        v.object({
          system_message: v.pipe(
            v.string(),
            v.description(
              'System messages aim at helping the LLM understand its role and what it is supposed to do.\nThe input for `{current_date}` is optional, depending on the use.',
            ),
            v.metadata({
              examples: ['You are a helpful travel assistant specialized in budget travel'],
            }),
          ),
          prompt_template: v.pipe(
            v.pipe(v.string(), v.regex(/\{user_question\}/), v.maxCodePoints(10000)),
            v.description(
              'The prompt template contains contextual information of the request and the user prompt.\n\nWhen using the `prompt_template` parameter, you **must include** input for `{user_question}`.\nInputs for `{current_date}` and `{content}` are optional, depending on the use.',
            ),
            v.metadata({
              examples: [
                'It is `{current_date}`, and I have $8000 and want to spend a week in the Azores. `{user_question}`',
              ],
            }),
          ),
        }),
      ),
    ]),
    v.description('AI agent processor used to handle basic text.'),
  ),
  v.metadata({ ref: 'AiAgentBasicTextToolTextGen' }),
)

export type AiAgentBasicTextToolTextGen = v.InferOutput<typeof AiAgentBasicTextToolTextGenSchema>

export const AiAgentLongTextToolTextGenSchema = v.pipe(
  v.pipe(
    v.intersect([
      AiAgentBasicTextToolTextGenSchema,
      v.partial(
        v.object({
          embeddings: v.partial(
            v.object({
              model: v.pipe(
                v.string(),
                v.description('The model used for the AI agent for calculating embeddings.'),
                v.metadata({ examples: ['azure__openai__text_embedding_ada_002'] }),
              ),
              strategy: v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('The strategy used for the AI agent for calculating embeddings.'),
                    v.metadata({ examples: ['basic'] }),
                  ),
                  num_tokens_per_chunk: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(512)),
                    v.description('The number of tokens per chunk.'),
                    v.metadata({ examples: [64] }),
                  ),
                }),
              ),
            }),
          ),
        }),
      ),
    ]),
    v.description('AI agent processor used to to handle longer text.'),
  ),
  v.metadata({ ref: 'AiAgentLongTextToolTextGen' }),
)

export type AiAgentLongTextToolTextGen = v.InferOutput<typeof AiAgentLongTextToolTextGenSchema>

export const AiAgentBasicGenToolSchema = v.pipe(
  v.pipe(
    v.intersect([
      AiAgentLongTextToolTextGenSchema,
      v.partial(
        v.object({
          content_template: v.pipe(
            v.string(),
            v.description(
              'How the content should be included in a request to the LLM.\nInput for `{content}` is optional, depending on the use.',
            ),
            v.metadata({ examples: ['---{content}---'] }),
          ),
        }),
      ),
    ]),
    v.description('AI agent basic tool used to generate text.'),
  ),
  v.metadata({ ref: 'AiAgentBasicGenTool' }),
)

export type AiAgentBasicGenTool = v.InferOutput<typeof AiAgentBasicGenToolSchema>

export const AiAgentTextGenSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('ai_agent_text_gen'),
        v.description('The type of AI agent used for generating text.'),
        v.metadata({ examples: ['ai_agent_text_gen'] }),
      ),
      basic_gen: v.optional(AiAgentBasicGenToolSchema),
    }),
    v.description('The AI agent used for generating text.'),
  ),
  v.metadata({ ref: 'AiAgentTextGen' }),
)

export type AiAgentTextGen = v.InferOutput<typeof AiAgentTextGenSchema>

export const AiAgentExtractSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('ai_agent_extract'),
        v.description('The type of AI agent to be used for extraction.'),
        v.metadata({ examples: ['ai_agent_extract'] }),
      ),
      long_text: v.optional(AiAgentLongTextToolSchema),
      basic_text: v.optional(AiAgentBasicTextToolSchema),
      basic_image: v.optional(AiAgentBasicTextToolSchema),
    }),
    v.description('The AI agent to be used for extraction.'),
  ),
  v.metadata({ ref: 'AiAgentExtract' }),
)

export type AiAgentExtract = v.InferOutput<typeof AiAgentExtractSchema>

export const AiAgentExtractStructuredSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('ai_agent_extract_structured'),
        v.description('The type of AI agent to be used for extraction.'),
        v.metadata({ examples: ['ai_agent_extract_structured'] }),
      ),
      long_text: v.optional(AiAgentLongTextToolSchema),
      basic_text: v.optional(AiAgentBasicTextToolSchema),
      basic_image: v.optional(AiAgentBasicTextToolSchema),
    }),
    v.description('The AI agent to be used for structured extraction.'),
  ),
  v.metadata({ ref: 'AiAgentExtractStructured' }),
)

export type AiAgentExtractStructured = v.InferOutput<typeof AiAgentExtractStructuredSchema>

export const AiAgentSchema = v.pipe(
  v.pipe(
    v.union([
      AiAgentAskSchema,
      AiAgentTextGenSchema,
      AiAgentExtractSchema,
      AiAgentExtractStructuredSchema,
    ]),
    v.description(
      'Can be one of the following objects:\n  * AI agent for questions\n  * AI agent for text generation\n  * AI agent for freeform metadata extraction\n  * AI agent for structured metadata extraction.',
    ),
  ),
  v.metadata({ ref: 'AiAgent' }),
)

export type AiAgent = v.InferOutput<typeof AiAgentSchema>

export const UserBaseSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this user.'),
        v.metadata({ examples: ['11446498'] }),
      ),
      type: v.pipe(
        v.literal('user'),
        v.description('The value will always be `user`.'),
        v.metadata({ examples: ['user'] }),
      ),
    }),
    v.description('A mini representation of a user, used when\nnested within another resource.'),
  ),
  v.metadata({ ref: 'User--Base' }),
)

export type UserBase = v.InferOutput<typeof UserBaseSchema>

export const GroupBaseSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this object.'),
        v.metadata({ examples: ['11446498'] }),
      ),
      type: v.pipe(
        v.literal('group'),
        v.description('The value will always be `group`.'),
        v.metadata({ examples: ['group'] }),
      ),
    }),
    v.description('A base representation of a group.'),
  ),
  v.metadata({ ref: 'Group--Base' }),
)

export type GroupBase = v.InferOutput<typeof GroupBaseSchema>

export const AiAgentAllowedEntitySchema = v.pipe(
  v.pipe(v.union([UserBaseSchema, GroupBaseSchema]), v.description('The entity with type and ID.')),
  v.metadata({ ref: 'AiAgentAllowedEntity' }),
)

export type AiAgentAllowedEntity = v.InferOutput<typeof AiAgentAllowedEntitySchema>

export const AiAgentInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        models: v.pipe(
          v.array(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The name of the model used for the request.'),
                  v.metadata({ examples: ['azure__openai__text_embedding_ada_002'] }),
                ),
                provider: v.pipe(
                  v.string(),
                  v.description('The provider that owns the model used for the request.'),
                  v.metadata({ examples: ['azure'] }),
                ),
                supported_purpose: v.pipe(
                  v.string(),
                  v.description(
                    'The supported purpose utilized by the model used for the request.',
                  ),
                  v.metadata({ examples: ['embedding'] }),
                ),
              }),
            ),
          ),
          v.description('The models used for the request.'),
        ),
        processor: v.pipe(
          v.string(),
          v.description('The processor used for the request.'),
          v.metadata({ examples: ['basic_text'] }),
        ),
      }),
    ),
    v.description('The information on the models and processors used in the request.'),
  ),
  v.metadata({ ref: 'AiAgentInfo' }),
)

export type AiAgentInfo = v.InferOutput<typeof AiAgentInfoSchema>

export const AiAgentReferenceSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('ai_agent_id'),
        v.description('The type of AI agent used to handle queries.'),
        v.metadata({ examples: ['ai_agent_id'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'The ID of an Agent. This can be a numeric ID for custom agents (for example, `14031`)\nor a unique identifier for pre-built agents (for example, `enhanced_extract_agent`\nfor the [Enhanced Extract Agent](https://developer.box.com/guides/box-ai/ai-tutorials/extract-metadata-structured#enhanced-extract-agent)).',
        ),
        v.metadata({ examples: ['14031'] }),
      ),
    }),
    v.description('The AI agent used to handle queries.'),
  ),
  v.metadata({ ref: 'AiAgentReference' }),
)

export type AiAgentReference = v.InferOutput<typeof AiAgentReferenceSchema>

export const AiItemAskSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The ID of the file, or the ID of the Box Hub when `type` is `hubs`.'),
        v.metadata({ examples: ['123'] }),
      ),
      type: v.pipe(
        v.picklist(['file', 'hubs']),
        v.description(
          'The type of the item. Use `file` to ask a question about a file, or `hubs` to\nsearch across and ask a question about the entire contents of a Box Hub.\nA `hubs` item must be the only item in the request.',
        ),
        v.metadata({ examples: ['file'] }),
      ),
      content: v.optional(
        v.pipe(
          v.string(),
          v.description('The content of the item, often the text representation.'),
          v.metadata({ examples: ['This is file content.'] }),
        ),
      ),
    }),
    v.description('The item to be processed by the LLM for ask requests.'),
  ),
  v.metadata({ ref: 'AiItemAsk' }),
)

export type AiItemAsk = v.InferOutput<typeof AiItemAskSchema>

export const AiDialogueHistorySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        prompt: v.pipe(
          v.string(),
          v.description('The prompt previously provided by the client and answered by the LLM.'),
          v.metadata({ examples: ['Make my email about public APIs sound more professional.'] }),
        ),
        answer: v.pipe(
          v.string(),
          v.description('The answer previously provided by the LLM.'),
          v.metadata({
            examples: ['Here is the first draft of your professional email about public APIs.'],
          }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The ISO date formatted timestamp of when the previous answer to the prompt was created.',
          ),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
      }),
    ),
    v.description('A context object that can hold prior prompts and answers.'),
  ),
  v.metadata({ ref: 'AiDialogueHistory' }),
)

export type AiDialogueHistory = v.InferOutput<typeof AiDialogueHistorySchema>

export const AiAskAgentSchema = v.pipe(
  v.pipe(
    v.union([AiAgentReferenceSchema, AiAgentAskSchema]),
    v.description('The AI agent to be used to handle the AI ask request.'),
  ),
  v.metadata({ ref: 'AiAskAgent' }),
)

export type AiAskAgent = v.InferOutput<typeof AiAskAgentSchema>

export const AiAskSchema = v.pipe(
  v.pipe(
    v.object({
      mode: v.pipe(
        v.picklist(['multiple_item_qa', 'single_item_qa']),
        v.description(
          'Box AI handles text documents with text representations up to 2MB in size, or a maximum of 25 files,\nwhichever comes first. If the text file size exceeds 2MB, the first 2MB of text representation will be processed.\nBox AI handles image documents with a resolution of 1024 x 1024 pixels, with a maximum of 5 images or 5 pages\nfor multi-page images. If the number of image or image pages exceeds 5, the first 5 images or pages will\nbe processed. If you set mode parameter to `single_item_qa`, the items array can have one element only.\nCurrently Box AI does not support multi-modal requests. If both images and text are sent Box AI will only\nprocess the text.',
        ),
        v.metadata({ examples: ['multiple_item_qa'] }),
      ),
      prompt: v.pipe(
        v.string(),
        v.description(
          "The prompt provided by the client to be answered by the LLM.\nThe prompt's length is limited to 10000 characters.",
        ),
        v.metadata({
          examples: ['What is the value provided by public APIs based on this document?'],
        }),
      ),
      items: v.pipe(
        v.pipe(
          v.array(AiItemAskSchema),
          v.minLength(1),
          v.maxLength(25),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The items to be processed by the LLM, often files.\nTo search across and ask questions about the contents of a Box Hub,\npass a single item with `type` set to `hubs`. See the item `type`\nproperty for details.',
        ),
      ),
      dialogue_history: v.optional(
        v.pipe(
          v.array(AiDialogueHistorySchema),
          v.description(
            'The history of prompts and answers previously passed to the LLM. This provides additional context to the LLM in generating the response.',
          ),
        ),
      ),
      include_citations: v.optional(
        v.pipe(
          v.boolean(),
          v.description('A flag to indicate whether citations should be returned.'),
          v.metadata({ examples: [true] }),
        ),
      ),
      ai_agent: v.optional(
        v.intersect([
          AiAskAgentSchema,
          v.pipe(v.any(), v.description('The AI agent to be used to handle the request.')),
        ]),
      ),
    }),
    v.description('AI ask request object.'),
  ),
  v.metadata({ ref: 'AiAsk' }),
)

export type AiAsk = v.InferOutput<typeof AiAskSchema>

export const AiCitationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        content: v.pipe(
          v.string(),
          v.description('The specific content from where the answer was referenced.'),
          v.metadata({ examples: ['Public APIs are key drivers of innovation and growth.'] }),
        ),
        id: v.pipe(
          v.string(),
          v.description('The id of the item.'),
          v.metadata({ examples: ['123'] }),
        ),
        type: v.pipe(
          v.literal('file'),
          v.description('The type of the item.'),
          v.metadata({ examples: ['file'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the item.'),
          v.metadata({ examples: ['The importance of public APIs.pdf'] }),
        ),
      }),
    ),
    v.description("The citation of the LLM's answer reference."),
  ),
  v.metadata({ ref: 'AiCitation' }),
)

export type AiCitation = v.InferOutput<typeof AiCitationSchema>

export const AiItemBaseSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The ID of the file.'),
        v.metadata({ examples: ['123'] }),
      ),
      type: v.pipe(
        v.literal('file'),
        v.description('The type of the item. Currently the value can be `file` only.'),
        v.metadata({ examples: ['file'] }),
      ),
      content: v.optional(
        v.pipe(
          v.string(),
          v.description('The content of the item, often the text representation.'),
          v.metadata({ examples: ['This is file content.'] }),
        ),
      ),
    }),
    v.description('The item to be processed by the LLM.'),
  ),
  v.metadata({ ref: 'AiItem--Base' }),
)

export type AiItemBase = v.InferOutput<typeof AiItemBaseSchema>

export const AiExtractAgentSchema = v.pipe(
  v.pipe(
    v.union([AiAgentReferenceSchema, AiAgentExtractSchema]),
    v.description('The AI agent to be used to handle the AI metadata freeform extraction request.'),
  ),
  v.metadata({ ref: 'AiExtractAgent' }),
)

export type AiExtractAgent = v.InferOutput<typeof AiExtractAgentSchema>

export const AiExtractSchema = v.pipe(
  v.pipe(
    v.object({
      prompt: v.pipe(
        v.string(),
        v.description(
          'The prompt provided to a Large Language Model (LLM) in the request. The prompt can be up to 10000 characters long and it can be an XML or a JSON schema.',
        ),
        v.metadata({
          examples: [
            '\\"fields\\":[{\\"type\\":\\"string\\",\\"key\\":\\"name\\",\\"displayName\\":\\"Name\\",\\"description\\":\\"The customer name\\",\\"prompt\\":\\"Name is always the first word in the document\\"},{\\"type\\":\\"date\\",\\"key\\":\\"last_contacted_at\\",\\"displayName\\":\\"Last Contacted At\\",\\"description\\":\\"When this customer was last contacted at\\"}]',
          ],
        }),
      ),
      items: v.pipe(
        v.pipe(
          v.array(AiItemBaseSchema),
          v.minLength(1),
          v.maxLength(25),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The items that LLM will process. Currently, you can use files only.'),
      ),
      ai_agent: v.optional(
        v.intersect([
          AiExtractAgentSchema,
          v.pipe(v.any(), v.description('The AI agent to be used for the extraction.')),
        ]),
      ),
    }),
    v.description('AI metadata freeform extraction request object.'),
  ),
  v.metadata({ ref: 'AiExtract' }),
)

export type AiExtract = v.InferOutput<typeof AiExtractSchema>

export const AiExtractFieldOptionSchema = v.pipe(
  v.pipe(
    v.object({
      key: v.pipe(
        v.string(),
        v.description('A unique identifier for the option.'),
        v.metadata({ examples: ['First Name'] }),
      ),
    }),
    v.description('An option for an AI extract field.'),
  ),
  v.metadata({ ref: 'AiExtractFieldOption' }),
)

export type AiExtractFieldOption = v.InferOutput<typeof AiExtractFieldOptionSchema>

export const AiExtractResponseSchema = v.pipe(
  v.pipe(
    v.record(v.string(), v.any()),
    v.description(
      'AI extract response.\nThe content of this response may vary depending on\nthe requested configuration.',
    ),
  ),
  v.metadata({ ref: 'AiExtractResponse' }),
)

export type AiExtractResponse = v.InferOutput<typeof AiExtractResponseSchema>

export const AiExtractSubFieldSchema = v.pipe(
  v.pipe(
    v.object({
      key: v.pipe(
        v.string(),
        v.description('A unique identifier for the nested field.'),
        v.metadata({ examples: ['street_name'] }),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('A description of the nested field.'),
          v.metadata({ examples: ['The street name of the address.'] }),
        ),
      ),
      displayName: v.optional(
        v.pipe(
          v.string(),
          v.description('The display name of the nested field.'),
          v.metadata({ examples: ['Street Name'] }),
        ),
      ),
      prompt: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Context about the nested field that may include how to find and how to format it.',
          ),
          v.metadata({ examples: ['The street name from the address section'] }),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The type of the nested field. Allowed types include `string`, `float`, `date`, `number`, `text`, `boolean`, `enum` and `multiSelect`.',
          ),
          v.metadata({ examples: ['string'] }),
        ),
      ),
      options: v.optional(
        v.pipe(
          v.array(AiExtractFieldOptionSchema),
          v.description(
            'A list of options for this nested field. Used with `enum` and `multiSelect` types.',
          ),
        ),
      ),
    }),
    v.description(
      'A nested field definition for structured and table field types used in AI extraction.',
    ),
  ),
  v.metadata({ ref: 'AiExtractSubField' }),
)

export type AiExtractSubField = v.InferOutput<typeof AiExtractSubFieldSchema>

export const AiOptionsRulesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        multi_select: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether the field is a multi-select field.\nIf true, the field can have multiple values.',
          ),
          v.metadata({ examples: [true] }),
        ),
        selectable_levels: v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The level of the taxonomy that can be selected.'),
              v.metadata({ examples: [1] }),
            ),
          ),
          v.description(
            'The selectable levels for the field.\nThis is used to limit the levels of the taxonomy that can be selected.',
          ),
        ),
      }),
    ),
    v.description(
      'An object for a `taxonomy` type template field containing configuration for taxonomy options. Required if using `taxonomy` type field.',
    ),
  ),
  v.metadata({ ref: 'AiOptionsRules' }),
)

export type AiOptionsRules = v.InferOutput<typeof AiOptionsRulesSchema>

export const AiExtractStructuredAgentSchema = v.pipe(
  v.pipe(
    v.union([AiAgentReferenceSchema, AiAgentExtractStructuredSchema]),
    v.description('The AI agent to be used to handle the AI extract structured request.'),
  ),
  v.metadata({ ref: 'AiExtractStructuredAgent' }),
)

export type AiExtractStructuredAgent = v.InferOutput<typeof AiExtractStructuredAgentSchema>

export const AiTaxonomyReferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.pipe(
          v.literal('taxonomy'),
          v.description('The type of the taxonomy source.'),
          v.metadata({ examples: ['taxonomy'] }),
        ),
        taxonomy_key: v.pipe(
          v.string(),
          v.description(
            'The identifier for a taxonomy, which corresponds to the `taxonomy_key` of the taxonomy source.',
          ),
          v.metadata({ examples: ['certification_taxonomy'] }),
        ),
        namespace: v.pipe(
          v.string(),
          v.description('The namespace of the taxonomy source.'),
          v.metadata({ examples: ['enterprise_123'] }),
        ),
      }),
    ),
    v.description(
      'A taxonomy source to be used for the structured extraction. For your request to work, `fields` must also be provided.',
    ),
  ),
  v.metadata({ ref: 'AiTaxonomyReference' }),
)

export type AiTaxonomyReference = v.InferOutput<typeof AiTaxonomyReferenceSchema>

export const AiTaxonomyFileReferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.pipe(
          v.literal('file'),
          v.description('The type of the taxonomy source.'),
          v.metadata({ examples: ['file'] }),
        ),
        taxonomy_key: v.pipe(
          v.string(),
          v.description(
            'The identifier for a taxonomy, which corresponds to the `taxonomy_key` of the taxonomy source.',
          ),
          v.metadata({ examples: ['certification_taxonomy'] }),
        ),
        id: v.pipe(
          v.string(),
          v.description(
            'The ID of the taxonomy source. Required if the type is `file` and unsupported if the type is `taxonomy`.',
          ),
          v.metadata({ examples: ['1234567890'] }),
        ),
      }),
    ),
    v.description(
      'A taxonomy `.csv` file to be used for the structured extraction. For your request to work, `fields` must also be provided.',
    ),
  ),
  v.metadata({ ref: 'AiTaxonomyFileReference' }),
)

export type AiTaxonomyFileReference = v.InferOutput<typeof AiTaxonomyFileReferenceSchema>

export const AiTaxonomySourceSchema = v.pipe(
  v.pipe(
    v.union([AiTaxonomyReferenceSchema, AiTaxonomyFileReferenceSchema]),
    v.description(
      'A taxonomy source to be used for the structured extraction. It can either be an existing CSV file or a taxonomy.',
    ),
  ),
  v.metadata({ ref: 'AiTaxonomySource' }),
)

export type AiTaxonomySource = v.InferOutput<typeof AiTaxonomySourceSchema>

export const AiExtractStructuredSchema = v.pipe(
  v.pipe(
    v.object({
      items: v.pipe(
        v.pipe(
          v.array(AiItemBaseSchema),
          v.minLength(1),
          v.maxLength(25),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The items to be processed by the LLM. Currently you can use files only.'),
      ),
      metadata_template: v.optional(
        v.pipe(
          v.partial(
            v.object({
              template_key: v.pipe(
                v.string(),
                v.description('The name of the metadata template.'),
                v.metadata({ examples: ['invoiceTemplate'] }),
              ),
              type: v.pipe(
                v.literal('metadata_template'),
                v.description('Value is always `metadata_template`.'),
                v.metadata({ examples: ['metadata_template'] }),
              ),
              scope: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(40)),
                v.description(
                  'The scope of the metadata template that can either be global or\nenterprise.\n* The **global** scope is used for templates that are\navailable to any Box enterprise.\n* The **enterprise** scope represents templates created within a specific enterprise,\n  containing the ID of that enterprise.',
                ),
                v.metadata({ examples: ['enterprise_12345'] }),
              ),
            }),
          ),
          v.description(
            'The metadata template containing the fields to extract.\nFor your request to work, you must provide either `metadata_template` or `fields`, but not both.',
          ),
        ),
      ),
      fields: v.optional(
        v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.object({
                  key: v.pipe(
                    v.string(),
                    v.description('A unique identifier for the field.'),
                    v.metadata({ examples: ['name'] }),
                  ),
                  description: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('A description of the field.'),
                      v.metadata({ examples: ['The name of the person.'] }),
                    ),
                  ),
                  displayName: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('The display name of the field.'),
                      v.metadata({ examples: ['Name'] }),
                    ),
                  ),
                  prompt: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The context about the key that may include how to find and format it.',
                      ),
                      v.metadata({
                        examples: ['Name is the first and last name from the email address'],
                      }),
                    ),
                  ),
                  type: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The type of the field. It can include but is not limited to `string`, `float`, `date`, `enum`, `multiSelect`,`taxonomy`, `struct`, and `table`.',
                      ),
                      v.metadata({ examples: ['enum'] }),
                    ),
                  ),
                  options: v.optional(
                    v.pipe(
                      v.array(
                        v.object({
                          key: v.pipe(
                            v.string(),
                            v.description('A unique identifier for the option.'),
                            v.metadata({ examples: ['First Name'] }),
                          ),
                        }),
                      ),
                      v.description(
                        'A list of options for this field. This is most often used in combination with the `enum` and `multiSelect` field types.',
                      ),
                      v.metadata({ examples: [[{ key: 'First Name' }, { key: 'Last Name' }]] }),
                    ),
                  ),
                  fields: v.optional(
                    v.pipe(
                      v.array(AiExtractSubFieldSchema),
                      v.description(
                        'The nested fields for this field. Used with `struct` and `table` field types to define the nested structure.',
                      ),
                    ),
                  ),
                  taxonomy_key: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The identifier for a taxonomy, which corresponds to the `key` of the taxonomy source. Required if using `taxonomy` type field.',
                      ),
                      v.metadata({ examples: ['certification_taxonomy'] }),
                    ),
                  ),
                  namespace: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The namespace of the taxonomy source. Required if using `taxonomy` type field from an existing taxonomy.',
                      ),
                      v.metadata({ examples: ['enterprise_123'] }),
                    ),
                  ),
                  options_rules: v.optional(
                    v.pipe(
                      AiOptionsRulesSchema,
                      v.metadata({ examples: [{ multiSelect: false, selectableLevels: [1, 2] }] }),
                    ),
                  ),
                }),
                v.description('The fields to be extracted from the provided items.'),
              ),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description(
            'The fields to be extracted from the provided items.\nFor your request to work, you must provide either `metadata_template` or `fields`, but not both.',
          ),
        ),
      ),
      ai_agent: v.optional(
        v.intersect([
          AiExtractStructuredAgentSchema,
          v.pipe(
            v.any(),
            v.description(
              'The AI agent to be used for the structured extraction. Defaults to the Standard Agent if not specified. If you want to use Enhanced Extract Agent, see [Enhanced Extract Agent](https://developer.box.com/guides/box-ai/ai-tutorials/extract-metadata-structured#enhanced-extract-agent) for details.',
            ),
          ),
        ]),
      ),
      include_confidence_score: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'A flag to indicate whether confidence scores for every extracted field should be returned. Estimates the likelihood that an extracted metadata field value is accurate and correct. Displays a numerical and categorical confidence score to help users and automated systems quickly determine extraction reliability.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      include_reference: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'A flag to indicate whether references for every extracted field should be returned. References and bounding boxes show where the agent extracted the metadata from. They help you check for accuracy and fix any mistakes. References are short, exact quotes from the original document used to verify results. Bounding boxes highlight the specific areas on the page where that text is found.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      taxonomy_sources: v.optional(
        v.pipe(
          v.pipe(
            v.array(AiTaxonomySourceSchema),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description(
            'The taxonomy sources to be used for the structured extraction. They can either be an existing file or a taxonomy.\nFor your request to work, `fields` must also be provided. `taxonomy_sources` is not supported with `metadata_template`.',
          ),
          v.metadata({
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
      ),
    }),
    v.description('AI Extract Structured Request object.'),
  ),
  v.metadata({ ref: 'AiExtractStructured' }),
)

export type AiExtractStructured = v.InferOutput<typeof AiExtractStructuredSchema>

export const AiExtractStructuredResponseSchema = v.pipe(
  v.pipe(
    v.object({
      answer: AiExtractResponseSchema,
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The ISO date formatted timestamp of when the answer to the prompt was created.',
        ),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
      completion_reason: v.optional(
        v.pipe(
          v.string(),
          v.description('The reason the response finishes.'),
          v.metadata({ examples: ['done'] }),
        ),
      ),
      confidence_score: v.optional(
        v.pipe(
          v.record(v.string(), v.any()),
          v.description(
            'The confidence score levels and numeric values for each extracted field as a JSON dictionary. This can be empty if no field could be extracted.',
          ),
        ),
      ),
      reference: v.optional(
        v.pipe(
          v.record(v.string(), v.any()),
          v.description(
            'The reference for each extracted field as a JSON dictionary. This can be empty if no field could be extracted.',
          ),
        ),
      ),
      ai_agent_info: v.optional(AiAgentInfoSchema),
    }),
    v.description('AI extract structured response.'),
  ),
  v.metadata({ ref: 'AiExtractStructuredResponse' }),
)

export type AiExtractStructuredResponse = v.InferOutput<typeof AiExtractStructuredResponseSchema>

export const AiSingleAgentResponseSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier of the AI Agent.'),
        v.metadata({ examples: ['1234567890'] }),
      ),
      type: v.optional(
        v.pipe(
          v.literal('ai_agent'),
          v.description('The type of agent used to handle queries.'),
          v.metadata({ examples: ['ai_agent'] }),
        ),
      ),
      origin: v.pipe(
        v.string(),
        v.description('The provider of the AI Agent.'),
        v.metadata({ examples: ['CUSTOM'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the AI Agent.'),
        v.metadata({ examples: ['This is my Agent'] }),
      ),
      access_state: v.pipe(
        v.string(),
        v.description(
          'The state of the AI Agent. Possible values are: `enabled`, `disabled`, and `enabled_for_selected_users`.',
        ),
        v.metadata({ examples: ['enabled'] }),
      ),
      created_by: v.optional(
        v.pipe(UserBaseSchema, v.description('The user who created this agent.')),
      ),
      created_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The ISO date-time formatted timestamp of when this AI agent was created.'),
          v.metadata({ examples: ['2022-01-01T00:00:00Z'] }),
        ),
      ),
      modified_by: v.optional(
        v.pipe(UserBaseSchema, v.description('The user who most recently modified this agent.')),
      ),
      modified_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The ISO date-time formatted timestamp of when this AI agent was recently modified.',
          ),
          v.metadata({ examples: ['2022-01-01T00:00:00Z'] }),
        ),
      ),
      icon_reference: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The icon reference of the AI Agent.'),
          v.metadata({
            examples: ['https://cdn01.boxcdn.net/app-assets/aistudio/avatars/logo_analytics.svg'],
          }),
        ),
      ),
      allowed_entities: v.optional(
        v.pipe(
          v.array(AiAgentAllowedEntitySchema),
          v.description('List of allowed users or groups.'),
        ),
      ),
    }),
    v.description('Standard representation of an AI Agent instance.'),
  ),
  v.metadata({ ref: 'AiSingleAgentResponse' }),
)

export type AiSingleAgentResponse = v.InferOutput<typeof AiSingleAgentResponseSchema>

export const AiStudioAgentLongTextToolSchema = v.pipe(
  v.pipe(
    v.intersect([
      AiAgentLongTextToolSchema,
      v.partial(
        v.object({
          is_custom_instructions_included: v.pipe(
            v.boolean(),
            v.description(
              'True if system message contains custom instructions placeholder, false otherwise.',
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ]),
    v.description('AI agent processor used to to handle longer text.'),
  ),
  v.metadata({ ref: 'AiStudioAgentLongTextTool' }),
)

export type AiStudioAgentLongTextTool = v.InferOutput<typeof AiStudioAgentLongTextToolSchema>

export const AiStudioAgentLongTextToolResponseSchema = v.pipe(
  v.pipe(
    v.intersect([
      AiStudioAgentLongTextToolSchema,
      v.partial(
        v.object({
          warnings: v.pipe(
            v.array(v.string()),
            v.description('Warnings concerning tool.'),
            v.metadata({ examples: [['MODEL_INACTIVE']] }),
          ),
        }),
      ),
    ]),
    v.description('AI agent processor used to to handle longer text.'),
  ),
  v.metadata({ ref: 'AiStudioAgentLongTextToolResponse' }),
)

export type AiStudioAgentLongTextToolResponse = v.InferOutput<
  typeof AiStudioAgentLongTextToolResponseSchema
>

export const AiStudioAgentBasicTextToolSchema = v.pipe(
  v.pipe(
    v.intersect([
      AiAgentBasicTextToolSchema,
      v.partial(
        v.object({
          is_custom_instructions_included: v.pipe(
            v.boolean(),
            v.description(
              'True if system message contains custom instructions placeholder, false otherwise.',
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ]),
    v.description('AI agent processor used to handle basic text.'),
  ),
  v.metadata({ ref: 'AiStudioAgentBasicTextTool' }),
)

export type AiStudioAgentBasicTextTool = v.InferOutput<typeof AiStudioAgentBasicTextToolSchema>

export const AiStudioAgentBasicTextToolResponseSchema = v.pipe(
  v.pipe(
    v.intersect([
      AiStudioAgentBasicTextToolSchema,
      v.partial(
        v.object({
          warnings: v.pipe(
            v.array(v.string()),
            v.description('Warnings concerning tool.'),
            v.metadata({ examples: [['MODEL_INACTIVE']] }),
          ),
        }),
      ),
    ]),
    v.description('AI agent processor used to handle basic text.'),
  ),
  v.metadata({ ref: 'AiStudioAgentBasicTextToolResponse' }),
)

export type AiStudioAgentBasicTextToolResponse = v.InferOutput<
  typeof AiStudioAgentBasicTextToolResponseSchema
>

export const AiStudioAgentSpreadsheetToolSchema = v.pipe(
  v.pipe(
    v.intersect([AiAgentSpreadsheetToolSchema, v.partial(v.object({}))]),
    v.description('The AI agent tool used to handle spreadsheets and tabular data.'),
  ),
  v.metadata({ ref: 'AiStudioAgentSpreadsheetTool' }),
)

export type AiStudioAgentSpreadsheetTool = v.InferOutput<typeof AiStudioAgentSpreadsheetToolSchema>

export const AiStudioAgentSpreadsheetToolResponseSchema = v.pipe(
  v.pipe(
    v.intersect([
      AiStudioAgentSpreadsheetToolSchema,
      v.partial(
        v.object({
          warnings: v.pipe(
            v.array(v.string()),
            v.description('Warnings concerning tool.'),
            v.metadata({ examples: [['MODEL_INACTIVE']] }),
          ),
        }),
      ),
    ]),
    v.description('The AI agent tool used to handle spreadsheets and tabular data.'),
  ),
  v.metadata({ ref: 'AiStudioAgentSpreadsheetToolResponse' }),
)

export type AiStudioAgentSpreadsheetToolResponse = v.InferOutput<
  typeof AiStudioAgentSpreadsheetToolResponseSchema
>

export const AiStudioAgentAskResponseSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('ai_agent_ask'),
        v.description('The type of AI agent used to ask questions.'),
        v.metadata({ examples: ['ai_agent_ask'] }),
      ),
      access_state: v.pipe(
        v.string(),
        v.description(
          'The state of the AI Agent capability. Possible values are: `enabled` and `disabled`.',
        ),
        v.metadata({ examples: ['enabled'] }),
      ),
      description: v.pipe(
        v.string(),
        v.description('The description of the AI agent.'),
        v.metadata({ examples: ['This is ASK Agent'] }),
      ),
      custom_instructions: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Custom instructions for the AI agent.'),
          v.metadata({ examples: ['This is a custom instruction'] }),
        ),
      ),
      suggested_questions: v.optional(
        v.pipe(
          v.pipe(v.array(v.string()), v.maxLength(4)),
          v.description(
            'Suggested questions for the AI agent. If null, suggested question will be generated. If empty, no suggested questions will be displayed.',
          ),
          v.metadata({
            examples: [['What is in this file?', 'What are the main highlights of this document?']],
          }),
        ),
      ),
      long_text: v.optional(AiStudioAgentLongTextToolResponseSchema),
      basic_text: v.optional(AiStudioAgentBasicTextToolResponseSchema),
      basic_image: v.optional(AiStudioAgentBasicTextToolResponseSchema),
      spreadsheet: v.optional(AiStudioAgentSpreadsheetToolResponseSchema),
      long_text_multi: v.optional(AiStudioAgentLongTextToolResponseSchema),
      basic_text_multi: v.optional(AiStudioAgentBasicTextToolResponseSchema),
      basic_image_multi: v.optional(AiStudioAgentBasicTextToolResponseSchema),
    }),
    v.description('The AI agent to be used to ask questions.'),
  ),
  v.metadata({ ref: 'AiStudioAgentAskResponse' }),
)

export type AiStudioAgentAskResponse = v.InferOutput<typeof AiStudioAgentAskResponseSchema>

export const AiStudioAgentBasicGenToolSchema = v.pipe(
  v.pipe(
    v.intersect([
      AiAgentBasicGenToolSchema,
      v.partial(
        v.object({
          is_custom_instructions_included: v.pipe(
            v.boolean(),
            v.description(
              'True if system message contains custom instructions placeholder, false otherwise.',
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ]),
    v.description('AI agent basic tool used to generate text.'),
  ),
  v.metadata({ ref: 'AiStudioAgentBasicGenTool' }),
)

export type AiStudioAgentBasicGenTool = v.InferOutput<typeof AiStudioAgentBasicGenToolSchema>

export const AiStudioAgentBasicGenToolResponseSchema = v.pipe(
  v.pipe(
    v.intersect([
      AiStudioAgentBasicGenToolSchema,
      v.partial(
        v.object({
          warnings: v.pipe(
            v.array(v.string()),
            v.description('Warnings concerning tool.'),
            v.metadata({ examples: [['MODEL_INACTIVE']] }),
          ),
        }),
      ),
    ]),
    v.description('AI agent basic tool used to generate text.'),
  ),
  v.metadata({ ref: 'AiStudioAgentBasicGenToolResponse' }),
)

export type AiStudioAgentBasicGenToolResponse = v.InferOutput<
  typeof AiStudioAgentBasicGenToolResponseSchema
>

export const AiStudioAgentTextGenResponseSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('ai_agent_text_gen'),
        v.description('The type of AI agent used for generating text.'),
        v.metadata({ examples: ['ai_agent_text_gen'] }),
      ),
      access_state: v.pipe(
        v.string(),
        v.description(
          'The state of the AI Agent capability. Possible values are: `enabled` and `disabled`.',
        ),
        v.metadata({ examples: ['enabled'] }),
      ),
      description: v.pipe(
        v.string(),
        v.description('The description of the AI agent.'),
        v.metadata({ examples: ['This is ASK Agent'] }),
      ),
      custom_instructions: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Custom instructions for the AI agent.'),
          v.metadata({ examples: ['This is a custom instruction'] }),
        ),
      ),
      suggested_questions: v.optional(
        v.pipe(
          v.pipe(v.array(v.string()), v.maxLength(4)),
          v.description(
            'Suggested questions for the AI agent. If null, suggested question will be generated. If empty, no suggested questions will be displayed.',
          ),
          v.metadata({
            examples: [['What is in this file?', 'What are the main highlights of this document?']],
          }),
        ),
      ),
      basic_gen: v.optional(AiStudioAgentBasicGenToolResponseSchema),
    }),
    v.description('The AI agent to be used to generate text.'),
  ),
  v.metadata({ ref: 'AiStudioAgentTextGenResponse' }),
)

export type AiStudioAgentTextGenResponse = v.InferOutput<typeof AiStudioAgentTextGenResponseSchema>

export const AiStudioAgentExtractResponseSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('ai_agent_extract'),
        v.description('The type of AI agent to be used for metadata extraction.'),
        v.metadata({ examples: ['ai_agent_extract'] }),
      ),
      access_state: v.pipe(
        v.string(),
        v.description(
          'The state of the AI Agent capability. Possible values are: `enabled` and `disabled`.',
        ),
        v.metadata({ examples: ['enabled'] }),
      ),
      description: v.pipe(
        v.string(),
        v.description('The description of the AI agent.'),
        v.metadata({ examples: ['This is ASK Agent'] }),
      ),
      custom_instructions: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Custom instructions for the AI agent.'),
          v.metadata({ examples: ['This is a custom instruction'] }),
        ),
      ),
      long_text: v.optional(AiStudioAgentLongTextToolResponseSchema),
      basic_text: v.optional(AiStudioAgentBasicTextToolResponseSchema),
      basic_image: v.optional(AiStudioAgentBasicTextToolResponseSchema),
    }),
    v.description('The AI agent to be used for metadata extraction.'),
  ),
  v.metadata({ ref: 'AiStudioAgentExtractResponse' }),
)

export type AiStudioAgentExtractResponse = v.InferOutput<typeof AiStudioAgentExtractResponseSchema>

export const AiSingleAgentResponseFullSchema = v.pipe(
  v.pipe(
    v.intersect([
      AiSingleAgentResponseSchema,
      v.partial(
        v.object({
          ask: AiStudioAgentAskResponseSchema,
          text_gen: AiStudioAgentTextGenResponseSchema,
          extract: AiStudioAgentExtractResponseSchema,
        }),
      ),
    ]),
    v.description('Full representation of an AI Agent instance.'),
  ),
  v.metadata({ ref: 'AiSingleAgentResponse--Full' }),
)

export type AiSingleAgentResponseFull = v.InferOutput<typeof AiSingleAgentResponseFullSchema>

export const AiMultipleAgentResponseSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
            limit: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              ),
              v.metadata({ examples: [1000] }),
            ),
            next_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the next page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
            ),
            prev_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the previous page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'] }),
            ),
          }),
        ),
        v.description('The part of an API response that describes marker\nbased pagination.'),
      ),
      v.partial(
        v.object({
          entries: v.pipe(
            v.array(AiSingleAgentResponseFullSchema),
            v.description('The list of AI Agents.'),
          ),
        }),
      ),
    ]),
    v.description('List of AI Agents with pagination.'),
  ),
  v.metadata({ ref: 'AiMultipleAgentResponse' }),
)

export type AiMultipleAgentResponse = v.InferOutput<typeof AiMultipleAgentResponseSchema>

export const AiResponseSchema = v.pipe(
  v.pipe(
    v.object({
      answer: v.pipe(
        v.string(),
        v.description('The answer provided by the LLM.'),
        v.metadata({
          examples: ['Public APIs are important because of key and important reasons.'],
        }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The ISO date formatted timestamp of when the answer to the prompt was created.',
        ),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
      completion_reason: v.optional(
        v.pipe(
          v.string(),
          v.description('The reason the response finishes.'),
          v.metadata({ examples: ['done'] }),
        ),
      ),
      ai_agent_info: v.optional(AiAgentInfoSchema),
    }),
    v.description('AI response.'),
  ),
  v.metadata({ ref: 'AiResponse' }),
)

export type AiResponse = v.InferOutput<typeof AiResponseSchema>

export const AiResponseFullSchema = v.pipe(
  v.pipe(
    v.intersect([
      AiResponseSchema,
      v.partial(
        v.object({
          citations: v.pipe(
            v.array(AiCitationSchema),
            v.description("The citations of the LLM's answer reference."),
          ),
        }),
      ),
    ]),
    v.description('AI ask response.'),
  ),
  v.metadata({ ref: 'AiResponse--Full' }),
)

export type AiResponseFull = v.InferOutput<typeof AiResponseFullSchema>

export const AiStudioAgentAskSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('ai_agent_ask'),
        v.description('The type of AI agent used to handle queries.'),
        v.metadata({ examples: ['ai_agent_ask'] }),
      ),
      access_state: v.pipe(
        v.string(),
        v.description(
          'The state of the AI Agent capability. Possible values are: `enabled` and `disabled`.',
        ),
        v.metadata({ examples: ['enabled'] }),
      ),
      description: v.pipe(
        v.string(),
        v.description('The description of the AI agent.'),
        v.metadata({ examples: ['This is ASK Agent'] }),
      ),
      custom_instructions: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Custom instructions for the AI agent.'),
          v.metadata({ examples: ['This is a custom instruction'] }),
        ),
      ),
      suggested_questions: v.optional(
        v.pipe(
          v.pipe(v.array(v.string()), v.maxLength(4)),
          v.description(
            'Suggested questions for the AI agent. If null, suggested question will be generated. If empty, no suggested questions will be displayed.',
          ),
          v.metadata({
            examples: [['What is in this file?', 'What are the main highlights of this document?']],
          }),
        ),
      ),
      long_text: v.optional(AiStudioAgentLongTextToolSchema),
      basic_text: v.optional(AiStudioAgentBasicTextToolSchema),
      basic_image: v.optional(AiStudioAgentBasicTextToolSchema),
      spreadsheet: v.optional(AiStudioAgentSpreadsheetToolSchema),
      long_text_multi: v.optional(AiStudioAgentLongTextToolSchema),
      basic_text_multi: v.optional(AiStudioAgentBasicTextToolSchema),
      basic_image_multi: v.optional(AiStudioAgentBasicTextToolSchema),
    }),
    v.description('The AI agent to be used to handle queries.'),
  ),
  v.metadata({ ref: 'AiStudioAgentAsk' }),
)

export type AiStudioAgentAsk = v.InferOutput<typeof AiStudioAgentAskSchema>

export const AiStudioAgentExtractSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('ai_agent_extract'),
        v.description('The type of AI agent to be used for metadata extraction.'),
        v.metadata({ examples: ['ai_agent_extract'] }),
      ),
      access_state: v.pipe(
        v.string(),
        v.description(
          'The state of the AI Agent capability. Possible values are: `enabled` and `disabled`.',
        ),
        v.metadata({ examples: ['enabled'] }),
      ),
      description: v.pipe(
        v.string(),
        v.description('The description of the AI agent.'),
        v.metadata({ examples: ['This is ASK Agent'] }),
      ),
      custom_instructions: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Custom instructions for the AI agent.'),
          v.metadata({ examples: ['This is a custom instruction'] }),
        ),
      ),
      long_text: v.optional(AiStudioAgentLongTextToolSchema),
      basic_text: v.optional(AiStudioAgentBasicTextToolSchema),
      basic_image: v.optional(AiStudioAgentBasicTextToolSchema),
    }),
    v.description('The AI agent to be used for metadata extraction.'),
  ),
  v.metadata({ ref: 'AiStudioAgentExtract' }),
)

export type AiStudioAgentExtract = v.InferOutput<typeof AiStudioAgentExtractSchema>

export const AiStudioAgentTextGenSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('ai_agent_text_gen'),
        v.description('The type of AI agent used for generating text.'),
        v.metadata({ examples: ['ai_agent_text_gen'] }),
      ),
      access_state: v.pipe(
        v.string(),
        v.description(
          'The state of the AI Agent capability. Possible values are: `enabled` and `disabled`.',
        ),
        v.metadata({ examples: ['enabled'] }),
      ),
      description: v.pipe(
        v.string(),
        v.description('The description of the AI agent.'),
        v.metadata({ examples: ['This is ASK Agent'] }),
      ),
      custom_instructions: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Custom instructions for the AI agent.'),
          v.metadata({ examples: ['This is a custom instruction'] }),
        ),
      ),
      suggested_questions: v.optional(
        v.pipe(
          v.pipe(v.array(v.string()), v.maxLength(4)),
          v.description(
            'Suggested questions for the AI agent. If null, suggested question will be generated. If empty, no suggested questions will be displayed.',
          ),
          v.metadata({
            examples: [['What is in this file?', 'What are the main highlights of this document?']],
          }),
        ),
      ),
      basic_gen: v.optional(AiStudioAgentBasicGenToolSchema),
    }),
    v.description('The AI agent to be used to generate text.'),
  ),
  v.metadata({ ref: 'AiStudioAgentTextGen' }),
)

export type AiStudioAgentTextGen = v.InferOutput<typeof AiStudioAgentTextGenSchema>

export const AiTextGenAgentSchema = v.pipe(
  v.pipe(
    v.union([AiAgentReferenceSchema, AiAgentTextGenSchema]),
    v.description('The AI agent to be used to handle the AI text generation request.'),
  ),
  v.metadata({ ref: 'AiTextGenAgent' }),
)

export type AiTextGenAgent = v.InferOutput<typeof AiTextGenAgentSchema>

export const AiTextGenSchema = v.pipe(
  v.pipe(
    v.object({
      prompt: v.pipe(
        v.string(),
        v.description(
          "The prompt provided by the client to be answered by the LLM. The prompt's length is limited to 10000 characters.",
        ),
        v.metadata({
          examples: ['Write an email to a client about the importance of public APIs.'],
        }),
      ),
      items: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description('The ID of the item.'),
                  v.metadata({ examples: ['123'] }),
                ),
                type: v.pipe(
                  v.literal('file'),
                  v.description('The type of the item.'),
                  v.metadata({ examples: ['file'] }),
                ),
                content: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'The content to use as context for generating new text or editing existing text.',
                    ),
                    v.metadata({
                      examples: ['This is file content that is relevant to the text gen request.'],
                    }),
                  ),
                ),
              }),
              v.description('The item to be processed by the LLM.'),
            ),
          ),
          v.length(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The items to be processed by the LLM, often files.\nThe array can include **exactly one** element.\n\n**Note**: Box AI handles documents with text representations up to 2MB in size.\nIf the file size exceeds 2MB, the first 2MB of text representation will be processed.',
        ),
      ),
      dialogue_history: v.optional(
        v.pipe(
          v.array(AiDialogueHistorySchema),
          v.description(
            'The history of prompts and answers previously passed to the LLM. This parameter provides the additional context to the LLM when generating the response.',
          ),
        ),
      ),
      ai_agent: v.optional(
        v.intersect([
          AiTextGenAgentSchema,
          v.pipe(v.any(), v.description('The AI agent to be used for generating text.')),
        ]),
      ),
    }),
    v.description('AI text gen request object.'),
  ),
  v.metadata({ ref: 'AiTextGen' }),
)

export type AiTextGen = v.InferOutput<typeof AiTextGenSchema>

export const AppItemSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this app item.'),
        v.metadata({ examples: ['12345678'] }),
      ),
      type: v.pipe(
        v.literal('app_item'),
        v.description('The value will always be `app_item`.'),
        v.metadata({ examples: ['app_item'] }),
      ),
      application_type: v.pipe(
        v.string(),
        v.description('The type of the app that owns this app item.'),
        v.metadata({ examples: ['hubs'] }),
      ),
    }),
    v.description(
      'An app item represents an content object owned by an application. It can\ngroup files and folders together from different paths. That set can be shared\nvia a collaboration.',
    ),
  ),
  v.metadata({ ref: 'AppItem' }),
)

export type AppItem = v.InferOutput<typeof AppItemSchema>

export const WebLinkBaseSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this web link.'),
        v.metadata({ examples: ['11446498'] }),
      ),
      type: v.pipe(
        v.literal('web_link'),
        v.description('The value will always be `web_link`.'),
        v.metadata({ examples: ['web_link'] }),
      ),
      etag: v.optional(
        v.pipe(
          v.string(),
          v.description('The entity tag of this web link. Used with `If-Match`\nheaders.'),
          v.metadata({ examples: ['1'] }),
        ),
      ),
    }),
    v.description(
      'Web links are objects that point to URLs. These objects\nare also known as bookmarks within the Box web application.\n\nWeb link objects are treated similarly to file objects,\nthey will also support most actions that apply to regular files.',
    ),
  ),
  v.metadata({ ref: 'WebLink--Base' }),
)

export type WebLinkBase = v.InferOutput<typeof WebLinkBaseSchema>

export const AppItemAssociatedItemSchema = v.pipe(
  v.pipe(
    v.union([FileBaseSchema, FolderBaseSchema, WebLinkBaseSchema]),
    v.description('The file, folder or web link which is associated with the app item.'),
  ),
  v.metadata({ ref: 'AppItemAssociatedItem' }),
)

export type AppItemAssociatedItem = v.InferOutput<typeof AppItemAssociatedItemSchema>

export const AppItemAssociationSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this app item association.'),
        v.metadata({ examples: ['12345678'] }),
      ),
      type: v.pipe(
        v.literal('app_item_association'),
        v.description('The value will always be `app_item_association`.'),
        v.metadata({ examples: ['app_item_association'] }),
      ),
      app_item: v.intersect([
        AppItemSchema,
        v.pipe(v.any(), v.description('The app item which is associated with the file or folder.')),
      ]),
      item: AppItemAssociatedItemSchema,
    }),
    v.description(
      'An app item association represents an association between a file or\nfolder and an app item. Associations between a folder and an app item\ncascade down to all descendants of the folder.',
    ),
  ),
  v.metadata({ ref: 'AppItemAssociation' }),
)

export type AppItemAssociation = v.InferOutput<typeof AppItemAssociationSchema>

export const AppItemAssociationsSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
            limit: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              ),
              v.metadata({ examples: [1000] }),
            ),
            next_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the next page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
            ),
            prev_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the previous page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'] }),
            ),
          }),
        ),
        v.description('The part of an API response that describes marker\nbased pagination.'),
      ),
      v.partial(v.object({ entries: v.array(AppItemAssociationSchema) })),
    ]),
    v.description('A list of app item associations.'),
  ),
  v.metadata({ ref: 'AppItemAssociations' }),
)

export type AppItemAssociations = v.InferOutput<typeof AppItemAssociationsSchema>

export const UserMiniSchema = v.pipe(
  v.pipe(
    v.intersect([
      UserBaseSchema,
      v.partial(
        v.object({
          name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('The display name of this user.'),
            v.metadata({ examples: ['Aaron Levie'] }),
          ),
          login: v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('The primary email address of this user.'),
            v.metadata({ examples: ['ceo@example.com'] }),
          ),
        }),
      ),
    ]),
    v.description(
      'A mini representation of a user, as can be returned when nested within other\nresources.',
    ),
  ),
  v.metadata({ ref: 'User--Mini' }),
)

export type UserMini = v.InferOutput<typeof UserMiniSchema>

export const GroupMiniSchema = v.pipe(
  v.pipe(
    v.intersect([
      GroupBaseSchema,
      v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('The name of the group.'),
            v.metadata({ examples: ['Support'] }),
          ),
          group_type: v.pipe(
            v.picklist(['managed_group', 'all_users_group']),
            v.description('The type of the group.'),
            v.metadata({ examples: ['managed_group'] }),
          ),
        }),
      ),
    ]),
    v.description('Mini representation of a group, including id and name of\ngroup.'),
  ),
  v.metadata({ ref: 'Group--Mini' }),
)

export type GroupMini = v.InferOutput<typeof GroupMiniSchema>

export const AppItemEventSourceSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The id of the `AppItem`.'),
        v.metadata({ examples: ['6374669741'] }),
      ),
      type: v.pipe(
        v.literal('app_item'),
        v.description('The type of the source that this event represents. Can only be `app_item`.'),
        v.metadata({ examples: ['app_item'] }),
      ),
      app_item_type: v.pipe(
        v.string(),
        v.description('The type of the `AppItem`.'),
        v.metadata({ examples: ['hubs'] }),
      ),
      user: v.optional(
        v.intersect([
          UserMiniSchema,
          v.pipe(v.any(), v.description('The user that triggered the event.')),
        ]),
      ),
      group: v.optional(
        v.intersect([
          GroupMiniSchema,
          v.pipe(v.any(), v.description('The group that triggered the event.')),
        ]),
      ),
    }),
    v.description('The AppItem that triggered an event in the event stream.'),
  ),
  v.metadata({ ref: 'AppItemEventSource' }),
)

export type AppItemEventSource = v.InferOutput<typeof AppItemEventSourceSchema>

export const ClassificationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Box__Security__Classification__Key: v.pipe(
          v.string(),
          v.description('The name of the classification applied to the item.'),
          v.metadata({ examples: ['Sensitive'] }),
        ),
        $parent: v.pipe(
          v.string(),
          v.description(
            'The identifier of the item that this metadata instance\nhas been attached to. This combines the `type` and the `id`\nof the parent in the form `{type}_{id}`.',
          ),
          v.metadata({ examples: ['folder_59449484661,'] }),
        ),
        $template: v.pipe(
          v.literal('securityClassification-6VMVochwUWo'),
          v.description('The value will always be `securityClassification-6VMVochwUWo`.'),
          v.metadata({ examples: ['securityClassification-6VMVochwUWo'] }),
        ),
        $scope: v.pipe(
          v.string(),
          v.description(
            'The scope of the enterprise that this classification has been\napplied for.\n\nThis will be in the format `enterprise_{enterprise_id}`.',
          ),
          v.metadata({ examples: ['enterprise_27335'] }),
        ),
        $version: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The version of the metadata instance. This version starts at 0 and\nincreases every time a classification is updated.',
          ),
          v.metadata({ examples: [1] }),
        ),
        $type: v.pipe(
          v.string(),
          v.description(
            'The unique ID of this classification instance. This will be include\nthe name of the classification template and a unique ID.',
          ),
          v.metadata({
            examples: ['securityClassification-6VMVochwUWo-fd31537a-0f95-4d86-9f2b-5974a29978f8'],
          }),
        ),
        $typeVersion: v.pipe(
          v.number(),
          v.description(
            'The version of the metadata template. This version starts at 0 and\nincreases every time the template is updated. This is mostly for internal\nuse.',
          ),
          v.metadata({ examples: [5] }),
        ),
        $canEdit: v.pipe(
          v.boolean(),
          v.description('Whether an end user can change the classification.'),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
    v.description(
      'An instance of the classification metadata template, containing\nthe classification applied to the file or folder.\n\nTo get more details about the classification applied to an item,\nrequest the classification metadata template.',
    ),
  ),
  v.metadata({ ref: 'Classification' }),
)

export type Classification = v.InferOutput<typeof ClassificationSchema>

export const ClassificationTemplateSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The ID of the classification template.'),
        v.metadata({ examples: ['58063d82-4128-7b43-bba9-92f706befcdf'] }),
      ),
      type: v.pipe(
        v.literal('metadata_template'),
        v.description('The value will always be `metadata_template`.'),
        v.metadata({ examples: ['metadata_template'] }),
      ),
      scope: v.pipe(
        v.string(),
        v.description(
          'The scope of the classification template. This is in the format\n`enterprise_{id}` where the `id` is the enterprise ID.',
        ),
        v.metadata({ examples: ['enterprise_123456'] }),
      ),
      templateKey: v.pipe(
        v.literal('securityClassification-6VMVochwUWo'),
        v.description('The value will always be `securityClassification-6VMVochwUWo`.'),
        v.metadata({ examples: ['securityClassification-6VMVochwUWo'] }),
      ),
      displayName: v.pipe(
        v.literal('Classification'),
        v.description('The name of this template as shown in web and mobile interfaces.'),
        v.metadata({ examples: ['Classification'] }),
      ),
      hidden: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Determines if the\ntemplate is always available in web and mobile interfaces.',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      copyInstanceOnItemCopy: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Determines if \nclassifications are\ncopied along when the file or folder is\ncopied.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      fields: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description('The unique ID of the field.'),
                  v.metadata({ examples: ['822227e0-47a5-921b-88a8-494760b2e6d2'] }),
                ),
                type: v.pipe(
                  v.literal('enum'),
                  v.description('The array item type.'),
                  v.metadata({ examples: ['enum'] }),
                ),
                key: v.pipe(
                  v.literal('Box__Security__Classification__Key'),
                  v.description('Defines classifications \navailable in the enterprise.'),
                  v.metadata({ examples: ['Box__Security__Classification__Key'] }),
                ),
                displayName: v.pipe(
                  v.literal('Classification'),
                  v.description('The value will always be `Classification`.'),
                  v.metadata({ examples: ['Classification'] }),
                ),
                hidden: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description('Classifications are always visible to web and mobile users.'),
                    v.metadata({ examples: [false] }),
                  ),
                ),
                options: v.pipe(
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.description('The unique ID of this classification.'),
                            v.metadata({ examples: ['46aea176-3483-4431-856c-6b5b13d1cc50'] }),
                          ),
                          key: v.pipe(
                            v.string(),
                            v.description('The display name and key for this classification.'),
                            v.metadata({ examples: ['Sensitive'] }),
                          ),
                          staticConfig: v.optional(
                            v.pipe(
                              v.partial(
                                v.object({
                                  classification: v.pipe(
                                    v.partial(
                                      v.object({
                                        classificationDefinition: v.pipe(
                                          v.string(),
                                          v.description(
                                            'A longer description of the classification.',
                                          ),
                                          v.metadata({ examples: ['Sensitive information'] }),
                                        ),
                                        colorID: v.pipe(
                                          v.pipe(
                                            v.union([
                                              v.bigint(),
                                              v.pipe(v.number(), v.integer()),
                                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                            ]),
                                            v.transform((input) => BigInt(input)),
                                            v.minValue(-9223372036854775808n),
                                            v.maxValue(9223372036854775807n),
                                          ),
                                          v.description(
                                            'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow.\n* `1`: Orange.\n* `2`: Watermelon red.\n* `3`: Purple rain.\n* `4`: Light blue.\n* `5`: Dark blue.\n* `6`: Light green.\n* `7`: Gray.',
                                          ),
                                          v.metadata({ examples: [4] }),
                                        ),
                                      }),
                                    ),
                                    v.description(
                                      'Additional information about the classification.\n\nThis is not an exclusive list of properties, and\nmore object fields might be returned. These fields\nare used for internal Box Shield and Box Governance\npurposes and no additional value must be derived from\nthese fields.',
                                    ),
                                  ),
                                }),
                              ),
                              v.description('Additional information about the classification.'),
                            ),
                          ),
                        }),
                        v.description('A single classification available in this enterprise.'),
                      ),
                    ),
                    v.minLength(1),
                  ),
                  v.description('A list of classifications available in this enterprise.'),
                ),
              }),
              v.description(
                'The metadata template field that represents the available\nclassifications.',
              ),
            ),
          ),
          v.length(1),
        ),
        v.description(
          'A list of fields for this classification template. This includes\nonly one field, the `Box__Security__Classification__Key`, which defines\nthe different classifications available in this enterprise.',
        ),
      ),
    }),
    v.description(
      'A metadata template that holds the security classifications\ndefined by an enterprise.',
    ),
  ),
  v.metadata({ ref: 'ClassificationTemplate' }),
)

export type ClassificationTemplate = v.InferOutput<typeof ClassificationTemplateSchema>

export const ClientErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.pipe(
          v.literal('error'),
          v.description('The value will always be `error`.'),
          v.metadata({ examples: ['error'] }),
        ),
        status: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The HTTP status of the response.'),
          v.metadata({ examples: [400] }),
        ),
        code: v.pipe(
          v.picklist([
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
          ]),
          v.description('A Box-specific error code.'),
          v.metadata({ examples: ['item_name_invalid'] }),
        ),
        message: v.pipe(
          v.string(),
          v.description('A short message describing the error.'),
          v.metadata({ examples: ['Method Not Allowed'] }),
        ),
        context_info: v.pipe(
          v.nullable(v.record(v.string(), v.any())),
          v.description(
            'A free-form object that contains additional context\nabout the error. The possible fields are defined on\na per-endpoint basis. `message` is only one example.',
          ),
          v.metadata({ examples: [{ message: 'Something went wrong' }] }),
        ),
        help_url: v.pipe(
          v.string(),
          v.description('A URL that links to more information about why this error occurred.'),
          v.metadata({
            examples: [
              'https://developer.box.com/guides/api-calls/permissions-and-errors/common-errors/',
            ],
          }),
        ),
        request_id: v.pipe(
          v.string(),
          v.description(
            'A unique identifier for this response, which can be used\nwhen contacting Box support.',
          ),
          v.metadata({ examples: ['abcdef123456'] }),
        ),
      }),
    ),
    v.description('A generic error.'),
  ),
  v.metadata({ ref: 'ClientError' }),
)

export type ClientError = v.InferOutput<typeof ClientErrorSchema>

export const WebLinkMiniSchema = v.pipe(
  v.pipe(
    v.intersect([
      WebLinkBaseSchema,
      v.partial(
        v.object({
          url: v.pipe(
            v.string(),
            v.description('The URL this web link points to.'),
            v.metadata({ examples: ['https://www.example.com/example/1234'] }),
          ),
          sequence_id: v.intersect([
            v.pipe(
              v.nullable(v.string()),
              v.description(
                'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
              ),
              v.metadata({ examples: ['3'] }),
            ),
            v.any(),
          ]),
          name: v.pipe(
            v.string(),
            v.description('The name of the web link.'),
            v.metadata({ examples: ['My Bookmark'] }),
          ),
        }),
      ),
    ]),
    v.description(
      'Web links are objects that point to URLs. These objects\nare also known as bookmarks within the Box web application.\n\nWeb link objects are treated similarly to file objects,\nthey will also support most actions that apply to regular files.',
    ),
  ),
  v.metadata({ ref: 'WebLink--Mini' }),
)

export type WebLinkMini = v.InferOutput<typeof WebLinkMiniSchema>

export const CollaborationItemSchema = v.pipe(
  v.pipe(
    v.union([FileMiniSchema, FolderMiniSchema, WebLinkMiniSchema]),
    v.description(
      'A mini representation of the file, folder, or web link that a\ncollaboration is granted on.',
    ),
  ),
  v.metadata({ ref: 'CollaborationItem' }),
)

export type CollaborationItem = v.InferOutput<typeof CollaborationItemSchema>

export const UserCollaborationsSchema = v.pipe(
  v.pipe(
    v.intersect([
      UserBaseSchema,
      v.partial(
        v.object({
          name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description(
              'The display name of this user. If the collaboration status is `pending`, an empty string is returned.',
            ),
            v.metadata({ examples: ['Aaron Levie'] }),
          ),
          login: v.pipe(
            v.pipe(v.string(), v.email()),
            v.description(
              'The primary email address of this user. If the collaboration status is `pending`, a login value is returned.',
            ),
            v.metadata({ examples: ['ceo@example.com'] }),
          ),
          is_active: v.pipe(
            v.boolean(),
            v.description('If set to `false`, the user is either deactivated or deleted.'),
            v.metadata({ examples: [true] }),
          ),
        }),
      ),
    ]),
    v.description(
      'A mini representation of a user, can be returned only when\nthe status is `pending`.',
    ),
  ),
  v.metadata({ ref: 'User--Collaborations' }),
)

export type UserCollaborations = v.InferOutput<typeof UserCollaborationsSchema>

export const CollaborationAccessGranteeSchema = v.pipe(
  v.pipe(
    v.union([UserCollaborationsSchema, GroupMiniSchema]),
    v.description('The user or group that is granted access.'),
  ),
  v.metadata({ ref: 'CollaborationAccessGrantee' }),
)

export type CollaborationAccessGrantee = v.InferOutput<typeof CollaborationAccessGranteeSchema>

export const TermsOfServiceBaseSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this terms of service.'),
        v.metadata({ examples: ['11446498'] }),
      ),
      type: v.pipe(
        v.literal('terms_of_service'),
        v.description('The value will always be `terms_of_service`.'),
        v.metadata({ examples: ['terms_of_service'] }),
      ),
    }),
    v.description(
      'The root-level record that is supposed to represent a\nsingle Terms of Service.',
    ),
  ),
  v.metadata({ ref: 'TermsOfService--Base' }),
)

export type TermsOfServiceBase = v.InferOutput<typeof TermsOfServiceBaseSchema>

export const CollaborationSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this collaboration.'),
        v.metadata({ examples: ['12345678'] }),
      ),
      type: v.pipe(
        v.literal('collaboration'),
        v.description('The value will always be `collaboration`.'),
        v.metadata({ examples: ['collaboration'] }),
      ),
      item: v.optional(
        v.nullable(
          v.intersect([
            CollaborationItemSchema,
            v.pipe(
              v.any(),
              v.description(
                'The file or folder to which access is granted. The field is\n`null` when the collaboration `status` is `pending` or the\ncollaboration is created on an app item (see `app_item` field).',
              ),
            ),
          ]),
        ),
      ),
      app_item: v.optional(
        v.nullable(
          v.intersect([
            AppItemSchema,
            v.pipe(
              v.any(),
              v.description(
                'An `app_item` to which access is granted. The field is `null`\nwhen the collaboration is created on an item (see `item`\nfield), or the `app_item` is inaccessible. The role cascades\nto all items associated with the `app_item`.',
              ),
            ),
          ]),
        ),
      ),
      accessible_by: v.optional(CollaborationAccessGranteeSchema),
      invite_email: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The email address used to invite an unregistered collaborator, if\nthey are not a registered user.',
          ),
          v.metadata({ examples: ['john@example.com'] }),
        ),
      ),
      role: v.optional(
        v.pipe(
          v.picklist([
            'editor',
            'viewer',
            'previewer',
            'uploader',
            'previewer uploader',
            'viewer uploader',
            'co-owner',
            'owner',
          ]),
          v.description('The level of access granted.'),
          v.metadata({ examples: ['editor'] }),
        ),
      ),
      expires_at: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'When the collaboration will expire, or `null` if no expiration\ndate is set.',
          ),
          v.metadata({ examples: ['2012-12-26T10:53:43-08:00'] }),
        ),
      ),
      is_access_only: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "If set to `true`, collaborators have access to\nshared items, but such items won't be visible in the\nAll Files list. Additionally, collaborators won't\nsee the path to the root folder for the\nshared item.",
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.picklist(['accepted', 'pending', 'rejected']),
          v.description(
            'The status of the collaboration invitation. If the status\nis `pending`, `name` returns an empty string.',
          ),
          v.metadata({ examples: ['accepted'] }),
        ),
      ),
      acknowledged_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'When the `status` of the collaboration object changed to\n`accepted` or `rejected`.',
          ),
          v.metadata({ examples: ['2012-12-12T10:55:20-08:00'] }),
        ),
      ),
      created_by: v.optional(
        v.intersect([
          UserCollaborationsSchema,
          v.pipe(v.any(), v.description('The user who created the collaboration object.')),
          v.pipe(
            v.any(),
            v.metadata({
              examples: [
                [
                  { id: 33224412 },
                  { type: 'user' },
                  { login: 'dylan@example.com' },
                  { name: 'Dylan Smith' },
                ],
              ],
            }),
          ),
        ]),
      ),
      created_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the collaboration object was created.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
      ),
      modified_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the collaboration object was last modified.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
      ),
      acceptance_requirements_status: v.optional(
        v.partial(
          v.object({
            terms_of_service_requirement: v.partial(
              v.object({
                is_accepted: v.pipe(
                  v.nullable(v.boolean()),
                  v.description(
                    'Whether or not the terms of service have been accepted.  The\nfield is `null` when there is no terms of service required.',
                  ),
                  v.metadata({ examples: [true] }),
                ),
                terms_of_service: v.intersect([
                  TermsOfServiceBaseSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The terms of service that must be accepted before the\ncollaboration can be accepted. The field is `null` when\nthere is no terms of service required.',
                    ),
                  ),
                ]),
              }),
            ),
            strong_password_requirement: v.partial(
              v.object({
                enterprise_has_strong_password_required_for_external_users: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether or not the enterprise that owns the content requires\na strong password to collaborate on the content, or enforces\nan exposed password detection for the external collaborators.',
                  ),
                  v.metadata({ examples: [true] }),
                ),
                user_has_strong_password: v.pipe(
                  v.nullable(v.boolean()),
                  v.description(
                    'Whether or not the user has a strong and not exposed password set\nfor their account. The field is `null` when a strong password is\nnot required.',
                  ),
                  v.metadata({ examples: [true] }),
                ),
              }),
            ),
            two_factor_authentication_requirement: v.partial(
              v.object({
                enterprise_has_two_factor_auth_enabled: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether or not the enterprise that owns the content requires\ntwo-factor authentication to be enabled in order to\ncollaborate on the content.',
                  ),
                  v.metadata({ examples: [true] }),
                ),
                user_has_two_factor_authentication_enabled: v.pipe(
                  v.nullable(v.boolean()),
                  v.description(
                    'Whether or not the user has two-factor authentication\nenabled. The field is `null` when two-factor\nauthentication is not required.',
                  ),
                  v.metadata({ examples: [true] }),
                ),
              }),
            ),
          }),
        ),
      ),
    }),
    v.description(
      'Collaborations define access permissions for users and groups to files and\nfolders, similar to access control lists. A collaboration object grants a\nuser or group access to a file or folder with permissions defined by a\nspecific role.',
    ),
  ),
  v.metadata({ ref: 'Collaboration' }),
)

export type Collaboration = v.InferOutput<typeof CollaborationSchema>

export const CollaborationAllowlistEntrySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for this entry.'),
          v.metadata({ examples: ['11446498'] }),
        ),
        type: v.pipe(
          v.literal('collaboration_whitelist_entry'),
          v.description('The value will always be `collaboration_whitelist_entry`.'),
          v.metadata({ examples: ['collaboration_whitelist_entry'] }),
        ),
        domain: v.pipe(
          v.string(),
          v.description('The whitelisted domain.'),
          v.metadata({ examples: ['example.com'] }),
        ),
        direction: v.pipe(
          v.picklist(['inbound', 'outbound', 'both']),
          v.description('The direction of the collaborations to allow.'),
          v.metadata({ examples: ['both'] }),
        ),
        enterprise: v.intersect([
          v.pipe(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description('The unique identifier for this enterprise.'),
                  v.metadata({ examples: ['11446498'] }),
                ),
                type: v.pipe(
                  v.literal('enterprise'),
                  v.description('The value will always be `enterprise`.'),
                  v.metadata({ examples: ['enterprise'] }),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('The name of the enterprise.'),
                  v.metadata({ examples: ['Acme Inc.'] }),
                ),
              }),
            ),
            v.description('A representation of a Box enterprise.'),
          ),
          v.pipe(v.any(), v.description('The enterprise this list is applied to.')),
        ]),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time the entry was created at.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
      }),
    ),
    v.description(
      'An entry that describes an approved domain for which users can collaborate\nwith files and folders in your enterprise or vice versa.',
    ),
  ),
  v.metadata({ ref: 'CollaborationAllowlistEntry' }),
)

export type CollaborationAllowlistEntry = v.InferOutput<typeof CollaborationAllowlistEntrySchema>

export const CollaborationAllowlistEntriesSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
            limit: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              ),
              v.metadata({ examples: [1000] }),
            ),
            next_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the next page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
            ),
            prev_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the previous page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'] }),
            ),
          }),
        ),
        v.description('The part of an API response that describes marker\nbased pagination.'),
      ),
      v.partial(
        v.object({
          entries: v.pipe(
            v.array(CollaborationAllowlistEntrySchema),
            v.description('A list of allowed collaboration domains.'),
          ),
        }),
      ),
    ]),
    v.description('A list of allowed domains for collaboration.'),
  ),
  v.metadata({ ref: 'CollaborationAllowlistEntries' }),
)

export type CollaborationAllowlistEntries = v.InferOutput<
  typeof CollaborationAllowlistEntriesSchema
>

export const CollaborationAllowlistExemptTargetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for this exemption.'),
          v.metadata({ examples: ['11446498'] }),
        ),
        type: v.pipe(
          v.literal('collaboration_whitelist_exempt_target'),
          v.description('The value will always be `collaboration_whitelist_exempt_target`.'),
          v.metadata({ examples: ['collaboration_whitelist_exempt_target'] }),
        ),
        enterprise: v.intersect([
          v.pipe(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description('The unique identifier for this enterprise.'),
                  v.metadata({ examples: ['11446498'] }),
                ),
                type: v.pipe(
                  v.literal('enterprise'),
                  v.description('The value will always be `enterprise`.'),
                  v.metadata({ examples: ['enterprise'] }),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('The name of the enterprise.'),
                  v.metadata({ examples: ['Acme Inc.'] }),
                ),
              }),
            ),
            v.description('A representation of a Box enterprise.'),
          ),
          v.pipe(v.any(), v.description('The enterprise this entry belongs to.')),
        ]),
        user: v.intersect([
          UserMiniSchema,
          v.pipe(v.any(), v.description('The user that has been exempt.')),
        ]),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time the entry was created.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        modified_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time the entry was modified.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
      }),
    ),
    v.description(
      'The user that is exempt from any of the restrictions\nimposed by the list of allowed collaboration domains for this enterprise.',
    ),
  ),
  v.metadata({ ref: 'CollaborationAllowlistExemptTarget' }),
)

export type CollaborationAllowlistExemptTarget = v.InferOutput<
  typeof CollaborationAllowlistExemptTargetSchema
>

export const CollaborationAllowlistExemptTargetsSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
            limit: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              ),
              v.metadata({ examples: [1000] }),
            ),
            next_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the next page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
            ),
            prev_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the previous page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'] }),
            ),
          }),
        ),
        v.description('The part of an API response that describes marker\nbased pagination.'),
      ),
      v.partial(
        v.object({
          entries: v.pipe(
            v.array(CollaborationAllowlistExemptTargetSchema),
            v.description(
              'A list of users exempt from any of the restrictions\nimposed by the list of allowed collaboration domains\nfor this enterprise.',
            ),
          ),
        }),
      ),
    ]),
    v.description(
      'A list of users exempt from any of the restrictions\nimposed by the list of allowed collaboration domains for this enterprise.',
    ),
  ),
  v.metadata({ ref: 'CollaborationAllowlistExemptTargets' }),
)

export type CollaborationAllowlistExemptTargets = v.InferOutput<
  typeof CollaborationAllowlistExemptTargetsSchema
>

export const CollaborationsSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
            limit: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              ),
              v.metadata({ examples: [1000] }),
            ),
            next_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the next page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
            ),
            prev_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the previous page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'] }),
            ),
          }),
        ),
        v.description('The part of an API response that describes marker\nbased pagination.'),
      ),
      v.partial(
        v.object({
          entries: v.pipe(v.array(CollaborationSchema), v.description('A list of collaborations.')),
        }),
      ),
    ]),
    v.description('A list of collaborations.'),
  ),
  v.metadata({ ref: 'Collaborations' }),
)

export type Collaborations = v.InferOutput<typeof CollaborationsSchema>

export const CollaborationsOffsetPaginatedSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
            total_count: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
              ),
              v.metadata({ examples: [5000] }),
            ),
            limit: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              ),
              v.metadata({ examples: [1000] }),
            ),
            offset: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
              ),
              v.metadata({ examples: [2000] }),
            ),
          }),
        ),
        v.description('The part of an API response that describes pagination.'),
      ),
      v.partial(
        v.object({
          entries: v.pipe(v.array(CollaborationSchema), v.description('A list of collaborations.')),
        }),
      ),
    ]),
    v.description('A list of collaborations.'),
  ),
  v.metadata({ ref: 'CollaborationsOffsetPaginated' }),
)

export type CollaborationsOffsetPaginated = v.InferOutput<
  typeof CollaborationsOffsetPaginatedSchema
>

export const CollaboratorVariableSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('variable'),
        v.description('Collaborator\nobject type.'),
        v.metadata({ examples: ['variable'] }),
      ),
      variable_type: v.pipe(
        v.literal('user_list'),
        v.description('Variable type \nfor the Collaborator\nobject.'),
        v.metadata({ examples: ['user_list'] }),
      ),
      variable_value: v.pipe(
        v.array(
          v.pipe(
            v.object({
              type: v.pipe(
                v.literal('user'),
                v.description('The object type.'),
                v.metadata({ examples: ['user'] }),
              ),
              id: v.pipe(
                v.string(),
                v.description("User's ID."),
                v.metadata({ examples: ['636281'] }),
              ),
            }),
            v.description('User variable used\nin workflow outcomes.'),
          ),
        ),
        v.description('A list of user IDs.'),
      ),
    }),
    v.description(
      "A collaborator\nobject. Allows to\nspecify a list of user\nID's that are affected\nby the workflow result.",
    ),
  ),
  v.metadata({ ref: 'CollaboratorVariable' }),
)

export type CollaboratorVariable = v.InferOutput<typeof CollaboratorVariableSchema>

export const CollectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for this collection.'),
          v.metadata({ examples: ['11446498'] }),
        ),
        type: v.pipe(
          v.literal('collection'),
          v.description('The value will always be `collection`.'),
          v.metadata({ examples: ['collection'] }),
        ),
        name: v.pipe(
          v.literal('Favorites'),
          v.description('The name of the collection.'),
          v.metadata({ examples: ['Favorites'] }),
        ),
        collection_type: v.pipe(
          v.literal('favorites'),
          v.description(
            'The type of the collection. This is used to\ndetermine the proper visual treatment for\ncollections.',
          ),
          v.metadata({ examples: ['favorites'] }),
        ),
      }),
    ),
    v.description(
      'A collection of items, including files and folders.\n\nCurrently, the only collection available\nis the `favorites` collection.\n\nThe contents of a collection can be explored in a\nsimilar way to which the contents of a folder is\nexplored.',
    ),
  ),
  v.metadata({ ref: 'Collection' }),
)

export type Collection = v.InferOutput<typeof CollectionSchema>

export const CollectionsSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
            total_count: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
              ),
              v.metadata({ examples: [5000] }),
            ),
            limit: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              ),
              v.metadata({ examples: [1000] }),
            ),
            offset: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
              ),
              v.metadata({ examples: [2000] }),
            ),
            order: v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.object({
                      by: v.pipe(
                        v.string(),
                        v.description('The field to order by.'),
                        v.metadata({ examples: ['type'] }),
                      ),
                      direction: v.pipe(
                        v.picklist(['ASC', 'DESC']),
                        v.description('The direction to order by, either ascending or descending.'),
                        v.metadata({ examples: ['ASC'] }),
                      ),
                    }),
                  ),
                  v.description('The order in which a pagination is ordered.'),
                ),
              ),
              v.description(
                'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
              ),
            ),
          }),
        ),
        v.description('The part of an API response that describes pagination.'),
      ),
      v.partial(
        v.object({
          entries: v.pipe(v.array(CollectionSchema), v.description('A list of collections.')),
        }),
      ),
    ]),
    v.description('A list of collections.'),
  ),
  v.metadata({ ref: 'Collections' }),
)

export type Collections = v.InferOutput<typeof CollectionsSchema>

export const CommentBaseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for this comment.'),
          v.metadata({ examples: ['11446498'] }),
        ),
        type: v.pipe(
          v.literal('comment'),
          v.description('The value will always be `comment`.'),
          v.metadata({ examples: ['comment'] }),
        ),
      }),
    ),
    v.description('Base representation of a comment.'),
  ),
  v.metadata({ ref: 'Comment--Base' }),
)

export type CommentBase = v.InferOutput<typeof CommentBaseSchema>

export const CommentSchema = v.pipe(
  v.pipe(
    v.intersect([
      CommentBaseSchema,
      v.partial(
        v.object({
          is_reply_comment: v.pipe(
            v.boolean(),
            v.description('Whether or not this comment is a reply to another\ncomment.'),
            v.metadata({ examples: [true] }),
          ),
          message: v.pipe(
            v.string(),
            v.description('The text of the comment, as provided by the user.'),
            v.metadata({ examples: ['@Aaron Levie these tigers are cool!'] }),
          ),
          created_by: v.intersect([
            UserMiniSchema,
            v.pipe(
              v.any(),
              v.description('A mini user object representing the author of the\ncomment.'),
            ),
          ]),
          created_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The time this comment was created.'),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
          modified_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The time this comment was last modified.'),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
          item: v.intersect([
            v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('The unique identifier for this object.'),
                    v.metadata({ examples: ['11446498'] }),
                  ),
                  type: v.pipe(
                    v.string(),
                    v.description('The type for this object.'),
                    v.metadata({ examples: ['file'] }),
                  ),
                }),
              ),
              v.description('The bare basic reference for an object.'),
            ),
            v.pipe(v.any(), v.description('The file this comment was placed on.')),
          ]),
        }),
      ),
    ]),
    v.description('Standard representation of a comment.'),
  ),
  v.metadata({ ref: 'Comment' }),
)

export type Comment = v.InferOutput<typeof CommentSchema>

export const CommentFullSchema = v.pipe(
  v.pipe(
    v.intersect([
      CommentSchema,
      v.partial(
        v.object({
          tagged_message: v.pipe(
            v.string(),
            v.description(
              "The string representing the comment text with\n@mentions included. @mention format is @[id:username]\nwhere `id` is user's Box ID and `username` is\ntheir display name.",
            ),
            v.metadata({ examples: ['@[1234567:Aaron Levie] these tigers are cool!'] }),
          ),
        }),
      ),
    ]),
    v.description(
      'Comments are messages created on files. Comments\ncan be made independently or created as responses to other\ncomments.',
    ),
  ),
  v.metadata({ ref: 'Comment--Full' }),
)

export type CommentFull = v.InferOutput<typeof CommentFullSchema>

export const CommentsSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
            total_count: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
              ),
              v.metadata({ examples: [5000] }),
            ),
            limit: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              ),
              v.metadata({ examples: [1000] }),
            ),
            offset: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
              ),
              v.metadata({ examples: [2000] }),
            ),
            order: v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.object({
                      by: v.pipe(
                        v.string(),
                        v.description('The field to order by.'),
                        v.metadata({ examples: ['type'] }),
                      ),
                      direction: v.pipe(
                        v.picklist(['ASC', 'DESC']),
                        v.description('The direction to order by, either ascending or descending.'),
                        v.metadata({ examples: ['ASC'] }),
                      ),
                    }),
                  ),
                  v.description('The order in which a pagination is ordered.'),
                ),
              ),
              v.description(
                'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
              ),
            ),
          }),
        ),
        v.description('The part of an API response that describes pagination.'),
      ),
      v.partial(
        v.object({
          entries: v.pipe(v.array(CommentFullSchema), v.description('A list of comments.')),
        }),
      ),
    ]),
    v.description('A list of comments.'),
  ),
  v.metadata({ ref: 'Comments' }),
)

export type Comments = v.InferOutput<typeof CommentsSchema>

export const CompletionRuleVariableSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('variable'),
        v.description('Completion\nRule object type.'),
        v.metadata({ examples: ['variable'] }),
      ),
      variable_type: v.pipe(
        v.literal('task_completion_rule'),
        v.description('Variable type\nfor the Completion\nRule object.'),
        v.metadata({ examples: ['task_completion_rule'] }),
      ),
      variable_value: v.pipe(
        v.picklist(['all_assignees', 'any_assignees']),
        v.description('Variable\nvalues for a completion\nrule.'),
        v.metadata({ examples: ['all_assignees'] }),
      ),
    }),
    v.description(
      'A completion\nrule object. Determines\nif an action should be completed\nby all or any assignees.',
    ),
  ),
  v.metadata({ ref: 'CompletionRuleVariable' }),
)

export type CompletionRuleVariable = v.InferOutput<typeof CompletionRuleVariableSchema>

export const FileConflictSchema = v.pipe(
  v.pipe(
    v.intersect([
      FileMiniSchema,
      v.partial(
        v.object({
          sha1: v.pipe(
            v.string(),
            v.description('The SHA1 hash of the file.'),
            v.metadata({ examples: ['85136C79CBF9FE36BB9D05D0639C70C265C18D37'] }),
          ),
          file_version: FileVersionMiniSchema,
        }),
      ),
    ]),
    v.description('A representation of a file that is used to show.'),
  ),
  v.metadata({ ref: 'FileConflict' }),
)

export type FileConflict = v.InferOutput<typeof FileConflictSchema>

export const ConflictErrorSchema = v.pipe(
  v.pipe(
    v.intersect([
      ClientErrorSchema,
      v.partial(
        v.object({
          context_info: v.partial(
            v.object({
              conflicts: v.pipe(
                v.array(FileConflictSchema),
                v.description('A list of the file conflicts that caused this error.'),
              ),
            }),
          ),
        }),
      ),
    ]),
    v.description('The error that occurs when a file can not be created due\nto a conflict.'),
  ),
  v.metadata({ ref: 'ConflictError' }),
)

export type ConflictError = v.InferOutput<typeof ConflictErrorSchema>

export const CreateAiAgentSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('ai_agent'),
        v.description('The type of agent used to handle queries.'),
        v.metadata({ examples: ['ai_agent'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the AI Agent.'),
        v.metadata({ examples: ['My AI Agent'] }),
      ),
      access_state: v.pipe(
        v.string(),
        v.description(
          'The state of the AI Agent. Possible values are: `enabled`, `disabled`, and `enabled_for_selected_users`.',
        ),
        v.metadata({ examples: ['enabled'] }),
      ),
      icon_reference: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'The icon reference of the AI Agent. It should have format of the URL `https://cdn01.boxcdn.net/app-assets/aistudio/avatars/<file_name>`\nwhere possible values of `file_name` are: `logo_boxAi.png`,`logo_stamp.png`,`logo_legal.png`,`logo_finance.png`,`logo_config.png`,`logo_handshake.png`,`logo_analytics.png`,`logo_classification.png`.',
          ),
          v.metadata({
            examples: ['https://cdn01.boxcdn.net/app-assets/aistudio/avatars/logo_analytics.svg'],
          }),
        ),
      ),
      allowed_entities: v.optional(
        v.pipe(
          v.array(AiAgentAllowedEntitySchema),
          v.description('List of allowed users or groups.'),
        ),
      ),
      ask: v.optional(AiStudioAgentAskSchema),
      text_gen: v.optional(AiStudioAgentTextGenSchema),
      extract: v.optional(AiStudioAgentExtractSchema),
    }),
    v.description('The schema for AI agent create request.'),
  ),
  v.metadata({ ref: 'CreateAiAgent' }),
)

export type CreateAiAgent = v.InferOutput<typeof CreateAiAgentSchema>

export const DevicePinnerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for this device pin.'),
          v.metadata({ examples: ['11446498'] }),
        ),
        type: v.pipe(
          v.literal('device_pinner'),
          v.description('The value will always be `device_pinner`.'),
          v.metadata({ examples: ['device_pinner'] }),
        ),
        owned_by: v.intersect([
          UserMiniSchema,
          v.pipe(v.any(), v.description('The user that the device pin belongs to.')),
        ]),
        product_name: v.pipe(
          v.string(),
          v.description('The type of device being pinned.'),
          v.metadata({ examples: ['iPad'] }),
        ),
      }),
    ),
    v.description(
      'Device pins allow enterprises to control what devices can\nuse native Box applications.',
    ),
  ),
  v.metadata({ ref: 'DevicePinner' }),
)

export type DevicePinner = v.InferOutput<typeof DevicePinnerSchema>

export const DevicePinnersSchema = v.pipe(
  v.pipe(
    v.object({
      entries: v.optional(
        v.pipe(v.array(DevicePinnerSchema), v.description('A list of device pins.')),
      ),
      limit: v.pipe(
        v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          100n,
        ),
        v.description(
          'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
        ),
        v.metadata({ examples: [200] }),
      ),
      next_marker: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The marker for the start of the next page of results.'),
          v.metadata({ examples: [3000] }),
        ),
      ),
      order: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  by: v.pipe(
                    v.literal('id'),
                    v.description('The field that is ordered by.'),
                    v.metadata({ examples: ['id'] }),
                  ),
                  direction: v.pipe(
                    v.picklist(['asc', 'desc']),
                    v.description('The direction to order by, either ascending or descending.'),
                    v.metadata({ examples: ['asc'] }),
                  ),
                }),
              ),
              v.description('The order in which a pagination is ordered.'),
            ),
          ),
          v.description('The order by which items are returned.'),
        ),
      ),
    }),
    v.description('A list of device pins.'),
  ),
  v.metadata({ ref: 'DevicePinners' }),
)

export type DevicePinners = v.InferOutput<typeof DevicePinnersSchema>

export const EmailAliasSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for this object.'),
          v.metadata({ examples: ['11446498'] }),
        ),
        type: v.pipe(
          v.literal('email_alias'),
          v.description('The value will always be `email_alias`.'),
          v.metadata({ examples: ['email_alias'] }),
        ),
        email: v.pipe(
          v.string(),
          v.description('The email address.'),
          v.metadata({ examples: ['alias@example.com'] }),
        ),
        is_confirmed: v.pipe(
          v.boolean(),
          v.description('Whether the email address has been confirmed.'),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
    v.description('An email alias for a user.'),
  ),
  v.metadata({ ref: 'EmailAlias' }),
)

export type EmailAlias = v.InferOutput<typeof EmailAliasSchema>

export const EmailAliasesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        total_count: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The number of email aliases.'),
          v.metadata({ examples: [5000] }),
        ),
        entries: v.pipe(v.array(EmailAliasSchema), v.description('A list of email aliases.')),
      }),
    ),
    v.description('A list of email aliases.'),
  ),
  v.metadata({ ref: 'EmailAliases' }),
)

export type EmailAliases = v.InferOutput<typeof EmailAliasesSchema>

export const EnterpriseBaseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for this enterprise.'),
          v.metadata({ examples: ['1910967'] }),
        ),
        type: v.pipe(
          v.literal('enterprise'),
          v.description('The value will always be `enterprise`.'),
          v.metadata({ examples: ['enterprise'] }),
        ),
      }),
    ),
    v.description('A representation of a enterprise, used when\nnested within another resource.'),
  ),
  v.metadata({ ref: 'Enterprise--Base' }),
)

export type EnterpriseBase = v.InferOutput<typeof EnterpriseBaseSchema>

export const UserSchema = v.pipe(
  v.pipe(
    v.intersect([
      UserMiniSchema,
      v.partial(
        v.object({
          created_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When the user object was created.'),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
          modified_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When the user object was last modified.'),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
          language: v.pipe(
            v.string(),
            v.description(
              'The language of the user, formatted in modified version of the\n[ISO 639-1](https://developer.box.com/guides/api-calls/language-codes) format.',
            ),
            v.metadata({ examples: ['en'] }),
          ),
          timezone: v.pipe(
            v.string(),
            v.description("The user's timezone."),
            v.metadata({ examples: ['Africa/Bujumbura'] }),
          ),
          space_amount: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The user’s total available space amount in bytes.'),
            v.metadata({ examples: [11345156112] }),
          ),
          space_used: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The amount of space in use by the user.'),
            v.metadata({ examples: [1237009912] }),
          ),
          max_upload_size: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The maximum individual file size in bytes the user can have.'),
            v.metadata({ examples: [2147483648] }),
          ),
          status: v.pipe(
            v.picklist(['active', 'inactive', 'cannot_delete_edit', 'cannot_delete_edit_upload']),
            v.description("The user's account status."),
            v.metadata({ examples: ['active'] }),
          ),
          job_title: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description('The user’s job title.'),
            v.metadata({ examples: ['CEO'] }),
          ),
          phone: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description('The user’s phone number.'),
            v.metadata({ examples: ['6509241374'] }),
          ),
          address: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The user’s address.'),
            v.metadata({ examples: ['900 Jefferson Ave, Redwood City, CA 94063'] }),
          ),
          avatar_url: v.pipe(
            v.string(),
            v.description('URL of the user’s avatar image.'),
            v.metadata({ examples: ['https://www.box.com/api/avatar/large/181216415'] }),
          ),
          notification_email: v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  email: v.pipe(
                    v.string(),
                    v.description('The email address to send the notifications to.'),
                    v.metadata({ examples: ['notifications@example.com'] }),
                  ),
                  is_confirmed: v.pipe(
                    v.boolean(),
                    v.description('Specifies if this email address has been confirmed.'),
                    v.metadata({ examples: [true] }),
                  ),
                }),
              ),
            ),
            v.description(
              "An alternate notification email address to which email\nnotifications are sent. When it's confirmed, this will be\nthe email address to which notifications are sent instead of\nto the primary email address.",
            ),
          ),
        }),
      ),
    ]),
    v.description(
      'A standard representation of a user, as returned from any\nuser API endpoints by default.',
    ),
  ),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const EventSourceSchema = v.pipe(
  v.pipe(
    v.object({
      item_type: v.pipe(
        v.picklist(['file', 'folder']),
        v.description(
          'The type of the item that the event\nrepresents. Can be `file` or `folder`.',
        ),
        v.metadata({ examples: ['file'] }),
      ),
      item_id: v.pipe(
        v.string(),
        v.description('The unique identifier that represents the\nitem.'),
        v.metadata({ examples: ['560284318361'] }),
      ),
      item_name: v.pipe(
        v.string(),
        v.description('The name of the item.'),
        v.metadata({ examples: ['report.pdf'] }),
      ),
      classification: v.optional(
        v.pipe(
          v.partial(
            v.object({
              name: v.pipe(
                v.string(),
                v.description("The classification's name."),
                v.metadata({ examples: ['Top Secret'] }),
              ),
            }),
          ),
          v.description(
            'The object containing classification information for the item that\ntriggered the event. This field will not appear if the item does not\nhave a classification set.',
          ),
        ),
      ),
      parent: v.optional(
        v.nullable(
          v.intersect([
            FolderMiniSchema,
            v.pipe(
              v.any(),
              v.description(
                'The optional folder that this folder is located within.\n\nThis value may be `null` for some folders such as the\nroot folder or the trash folder.',
              ),
            ),
          ]),
        ),
      ),
      owned_by: v.optional(
        v.intersect([
          UserMiniSchema,
          v.pipe(v.any(), v.description('The user who owns this item.')),
          v.any(),
        ]),
      ),
    }),
    v.description('The source file or folder that triggered an event in\nthe event stream.'),
  ),
  v.metadata({ ref: 'EventSource' }),
)

export type EventSource = v.InferOutput<typeof EventSourceSchema>

export const SharedLinkOtpAllowlistEntrySchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.picklist(['email', 'domain']),
        v.description(
          'The kind of allowlist entry.\n\n* `email` - The entry matches a single email address.\n* `domain` - The entry matches every email address under the\n  given domain.',
        ),
        v.metadata({ examples: ['email'] }),
      ),
      value: v.pipe(
        v.string(),
        v.description(
          'The value of the allowlist entry.\n\n* For `email` entries, the full email address (must contain `@`).\n* For `domain` entries, the bare domain (e.g. `example.com`).',
        ),
        v.metadata({ examples: ['alice@example.com'] }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the allowlist entry was added.'),
        v.metadata({ examples: ['2026-05-19T12:00:00Z'] }),
      ),
      created_by: v.intersect([
        UserBaseSchema,
        v.pipe(v.any(), v.description('User who added this entry.')),
      ]),
    }),
    v.description(
      'An entry on the OTP allowlist for a shared link. The entry can match\neither a specific email address or every email address that belongs to\na domain.',
    ),
  ),
  v.metadata({ ref: 'SharedLinkOtpAllowlistEntry' }),
)

export type SharedLinkOtpAllowlistEntry = v.InferOutput<typeof SharedLinkOtpAllowlistEntrySchema>

export const FileSchema = v.pipe(
  v.pipe(
    v.intersect([
      FileMiniSchema,
      v.partial(
        v.object({
          description: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description(
              'The optional description of this file.\nIf the description exceeds 255 characters, the first 255 characters\nare set as a file description and the rest of it is ignored.',
            ),
            v.metadata({ examples: ['Contract for Q1 renewal'] }),
          ),
          size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The file size in bytes. Be careful parsing this integer as it can\nget very large and cause an integer overflow.',
            ),
            v.metadata({ examples: [629644] }),
          ),
          path_collection: v.intersect([
            v.pipe(
              v.object({
                total_count: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('The number of folders in this list.'),
                  v.metadata({ examples: [1] }),
                ),
                entries: v.pipe(
                  v.array(FolderMiniSchema),
                  v.description('The parent folders for this item.'),
                ),
              }),
              v.description('A list of parent folders for an item.'),
            ),
            v.pipe(
              v.any(),
              v.description(
                'The tree of folders that this file is contained in,\nstarting at the root.',
              ),
            ),
            v.any(),
          ]),
          created_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date and time when the file was created on Box.'),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
          modified_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date and time when the file was last updated on Box.'),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
          trashed_at: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('The time at which this file was put in the trash.'),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
          purged_at: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('The time at which this file is expected to be purged\nfrom the trash.'),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
          content_created_at: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'The date and time at which this file was originally\ncreated, which might be before it was uploaded to Box.',
            ),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
          content_modified_at: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'The date and time at which this file was last updated,\nwhich might be before it was uploaded to Box.',
            ),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
          created_by: v.intersect([
            UserMiniSchema,
            v.pipe(v.any(), v.description('The user who created this file.')),
          ]),
          modified_by: v.intersect([
            UserMiniSchema,
            v.pipe(v.any(), v.description('The user who last modified this file.')),
            v.any(),
          ]),
          owned_by: v.intersect([
            UserMiniSchema,
            v.pipe(v.any(), v.description('The user who owns this file.')),
            v.any(),
          ]),
          shared_link: v.nullable(
            v.intersect([
              v.pipe(
                v.pipe(
                  v.looseObject({
                    url: v.pipe(
                      v.pipe(v.string(), v.url()),
                      v.description(
                        "The URL that can be used to access the item on Box.\n\nThis URL will display the item in Box's preview UI where the file\ncan be downloaded if allowed.\n\nThis URL will continue to work even when a custom `vanity_url`\nhas been set for this shared link.",
                      ),
                      v.metadata({ examples: ['https://www.box.com/s/vspke7y05sb214wjokpk'] }),
                    ),
                    download_url: v.optional(
                      v.pipe(
                        v.nullable(v.pipe(v.string(), v.url())),
                        v.description(
                          'A URL that can be used to download the file. This URL can be used in\na browser to download the file. This URL includes the file\nextension so that the file will be saved with the right file type.\n\nThis property will be `null` for folders.',
                        ),
                        v.metadata({
                          examples: ['https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg'],
                        }),
                      ),
                    ),
                    vanity_url: v.optional(
                      v.pipe(
                        v.nullable(v.pipe(v.string(), v.url())),
                        v.description(
                          'The "Custom URL" that can also be used to preview the item on Box.  Custom\nURLs can only be created or modified in the Box Web application.',
                        ),
                        v.metadata({ examples: ['https://acme.app.box.com/v/my_url/'] }),
                      ),
                    ),
                    vanity_name: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'The custom name of a shared link, as used in the `vanity_url` field.',
                        ),
                        v.metadata({ examples: ['my_url'] }),
                      ),
                    ),
                    access: v.optional(
                      v.pipe(
                        v.picklist(['open', 'company', 'collaborators']),
                        v.description(
                          'The access level for this shared link.\n\n* `open` - provides access to this item to anyone with this link\n* `company` - only provides access to this item to people the same company\n* `collaborators` - only provides access to this item to people who are\n   collaborators on this item\n\nIf this field is omitted when creating the shared link, the access level\nwill be set to the default access level specified by the enterprise admin.',
                        ),
                        v.metadata({ examples: ['open'] }),
                      ),
                    ),
                    effective_access: v.pipe(
                      v.picklist(['open', 'company', 'collaborators']),
                      v.description(
                        'The effective access level for the shared link. This can be a more\nrestrictive access level than the value in the `access` field when the\nenterprise settings restrict the allowed access levels.',
                      ),
                      v.metadata({ examples: ['company'] }),
                    ),
                    effective_permission: v.pipe(
                      v.picklist(['can_edit', 'can_download', 'can_preview', 'no_access']),
                      v.description(
                        'The effective permissions for this shared link.\nThese result in the more restrictive combination of\nthe share link permissions and the item permissions set\nby the administrator, the owner, and any ancestor item\nsuch as a folder.',
                      ),
                      v.metadata({ examples: ['can_download'] }),
                    ),
                    unshared_at: v.optional(
                      v.pipe(
                        v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                        v.description(
                          'The date and time when this link will be unshared. This field can only be\nset by users with paid accounts.',
                        ),
                        v.metadata({ examples: ['2018-04-13T13:53:23-07:00'] }),
                      ),
                    ),
                    is_password_enabled: v.pipe(
                      v.boolean(),
                      v.description(
                        'Defines if the shared link requires a password to access the item.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                    permissions: v.optional(
                      v.pipe(
                        v.object({
                          can_download: v.pipe(
                            v.boolean(),
                            v.description(
                              'Defines if the shared link allows for the item to be downloaded. For\nshared links on folders, this also applies to any items in the folder.\n\nThis value can be set to `true` when the effective access level is\nset to `open` or `company`, not `collaborators`.',
                            ),
                            v.metadata({ examples: [true] }),
                          ),
                          can_preview: v.pipe(
                            v.boolean(),
                            v.description(
                              'Defines if the shared link allows for the item to be previewed.\n\nThis value is always `true`. For shared links on folders this also\napplies to any items in the folder.',
                            ),
                            v.metadata({ examples: [true] }),
                          ),
                          can_edit: v.pipe(
                            v.boolean(),
                            v.description(
                              'Defines if the shared link allows for the item to be edited.\n\nThis value can only be `true` if `can_download` is also `true` and if\nthe item has a type of `file`.',
                            ),
                            v.metadata({ examples: [false] }),
                          ),
                        }),
                        v.description(
                          'Defines if this link allows a user to preview, edit, and download an item.\nThese permissions refer to the shared link only and\ndo not supersede permissions applied to the item itself.',
                        ),
                      ),
                    ),
                    download_count: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The number of times this item has been downloaded.'),
                      v.metadata({ examples: [3] }),
                    ),
                    preview_count: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The number of times this item has been previewed.'),
                      v.metadata({ examples: [3] }),
                    ),
                    one_time_passcode: v.intersect([
                      v.pipe(
                        v.object({
                          mode: v.pipe(
                            v.string(),
                            v.description(
                              'The current OTP enforcement mode for the shared link.\n\n* `none` - OTP enforcement is turned off. The shared link is accessible\n  without any one-time-passcode verification.\n* `open` - Any anonymous recipient can request a one-time-passcode to\n  any email address and access the shared link after verifying it.\n  Collaborators and registered Box users access the link without\n  being prompted.\n* `allowlist` - Anonymous recipients can request a one-time-passcode\n  only when they enter an email that matches an entry on the\n  `allowlist`.',
                            ),
                            v.metadata({ examples: ['allowlist'] }),
                          ),
                          allowlist: v.optional(
                            v.pipe(
                              v.pipe(v.array(SharedLinkOtpAllowlistEntrySchema), v.maxLength(1000)),
                              v.description(
                                'The list of email and domain entries that are permitted to access the\nshared link when `mode` is `allowlist`. Anonymous users whose\nemail matches an entry can request and verify a one-time-passcode.\n\nBecause the entries carry recipient email addresses and the identity\nof the user who added them, this field is only returned to users\nwith owner, co-owner, or editor access on the item. For viewer\ncollaborators and below the field is omitted.\n\nAn allowlist contains at most 1000 entries, matching the limit\nenforced when setting the allowlist on a shared link.',
                              ),
                              v.metadata({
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
                          ),
                        }),
                        v.description(
                          'One-time-passcode (OTP) settings for a shared link. When OTP enforcement\nis enabled, anonymous users must verify their identity via a\none-time-passcode emailed to them before the shared link will grant\naccess.\n\nOTP can only be used with shared links that have an `access` level of\n`open`. Password protection and OTP cannot be enabled at the same time.',
                        ),
                      ),
                      v.pipe(
                        v.any(),
                        v.description(
                          'The one-time-passcode (OTP) settings for this shared link.\n\nThis field is always present. For links where OTP does not\napply (for example, shared links whose `access` is not `open`),\nthe object is returned with `mode` set to `none`.',
                        ),
                      ),
                    ]),
                  }),
                  v.check((input) => ['accessed'].every((key) => key in input)),
                ),
                v.description(
                  'Shared links provide direct, read-only access to files or folder on Box.\n\nShared links with open access level allow anyone with the URL\nto access the item, while shared links with company or collaborators access\nlevels can only be accessed by appropriately authenticated Box users.',
                ),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'The shared link for this file. This value will be\n`null` if no shared link has been created for this\nfile.',
                ),
              ),
            ]),
          ),
          parent: v.nullable(
            v.intersect([
              FolderMiniSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The folder that this file is located within.\nThis value may be `null` for some folders such as\nthe root folder or the trash folder.',
                ),
              ),
            ]),
          ),
          item_status: v.pipe(
            v.picklist(['active', 'trashed', 'deleted']),
            v.description(
              'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
            ),
            v.metadata({ examples: ['active'] }),
          ),
        }),
      ),
    ]),
    v.description(
      'A standard representation of a file, as returned from any\nfile API endpoints by default.',
    ),
  ),
  v.metadata({ ref: 'File' }),
)

export type File = v.InferOutput<typeof FileSchema>

export const MetadataBaseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        $parent: v.pipe(
          v.string(),
          v.description(
            'The identifier of the item that this metadata instance\nhas been attached to. This combines the `type` and the `id`\nof the parent in the form `{type}_{id}`.',
          ),
          v.metadata({ examples: ['folder_59449484661,'] }),
        ),
        $template: v.pipe(
          v.string(),
          v.description('The name of the template.'),
          v.metadata({ examples: ['marketingCollateral'] }),
        ),
        $scope: v.pipe(
          v.string(),
          v.description(
            'An ID for the scope in which this template\nhas been applied. This will be `enterprise_{enterprise_id}` for templates\ndefined for use in this enterprise, and `global` for general templates\nthat are available to all enterprises using Box.',
          ),
          v.metadata({ examples: ['enterprise_27335'] }),
        ),
        $version: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The version of the metadata instance. This version starts at 0 and\nincreases every time a user-defined property is modified.',
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    v.description('The base representation of a metadata instance.'),
  ),
  v.metadata({ ref: 'Metadata--Base' }),
)

export type MetadataBase = v.InferOutput<typeof MetadataBaseSchema>

export const MetadataSchema = v.pipe(
  v.pipe(
    MetadataBaseSchema,
    v.description(
      'An instance of a metadata template, which has been applied to a file or\nfolder.',
    ),
  ),
  v.metadata({ ref: 'Metadata' }),
)

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const MetadataFullSchema = v.pipe(
  v.pipe(
    v.intersect([
      MetadataSchema,
      v.partial(
        v.object({
          $canEdit: v.pipe(
            v.boolean(),
            v.description('Whether the user can edit this metadata instance.'),
            v.metadata({ examples: [true] }),
          ),
          $id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
              v.maxCodePoints(36),
            ),
            v.description('A UUID to identify the metadata instance.'),
            v.metadata({ examples: ['01234500-12f1-1234-aa12-b1d234cb567e'] }),
          ),
          $type: v.pipe(
            v.string(),
            v.description(
              'A unique identifier for the "type" of this instance. This is an\ninternal system property and should not be used by a client\napplication.',
            ),
            v.metadata({ examples: ['properties-6bcba49f-ca6d-4d2a-a758-57fe6edf44d0'] }),
          ),
          $typeVersion: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The last-known version of the template of the object. This is an\ninternal system property and should not be used by a client\napplication.',
            ),
            v.metadata({ examples: [2] }),
          ),
        }),
      ),
      v.record(
        v.string(),
        v.intersect([
          v.any(),
          v.pipe(v.any(), v.metadata({ examples: ['Aaron Levie'] })),
          v.pipe(
            v.any(),
            v.description(
              'A value for each of the fields that are present\non the metadata template.\nFor the `global.properties` template this can be\na list of zero or more fields,\nas this template allows for any generic key-value pairs\nto be stored stored in the template.',
            ),
          ),
        ]),
      ),
    ]),
    v.description(
      'An instance of a metadata template, which has been applied to a file or\nfolder.',
    ),
  ),
  v.metadata({ ref: 'Metadata--Full' }),
)

export type MetadataFull = v.InferOutput<typeof MetadataFullSchema>

export const FileFullSchema = v.pipe(
  v.pipe(
    v.intersect([
      FileSchema,
      v.partial(
        v.object({
          version_number: v.pipe(
            v.string(),
            v.description('The version number of this file.'),
            v.metadata({ examples: ['1'] }),
          ),
          comment_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of comments on this file.'),
            v.metadata({ examples: [10] }),
          ),
          permissions: v.intersect([
            v.pipe(
              v.intersect([
                v.pipe(
                  v.object({
                    can_delete: v.pipe(
                      v.boolean(),
                      v.description('Specifies if the current user can delete this item.'),
                      v.metadata({ examples: [true] }),
                    ),
                    can_download: v.pipe(
                      v.boolean(),
                      v.description('Specifies if the current user can download this item.'),
                      v.metadata({ examples: [true] }),
                    ),
                    can_invite_collaborator: v.pipe(
                      v.boolean(),
                      v.description(
                        'Specifies if the current user can invite new\nusers to collaborate on this item, and if the user can\nupdate the role of a user already collaborated on this\nitem.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                    can_rename: v.pipe(
                      v.boolean(),
                      v.description('Specifies if the user can rename this item.'),
                      v.metadata({ examples: [true] }),
                    ),
                    can_set_share_access: v.pipe(
                      v.boolean(),
                      v.description(
                        'Specifies if the user can change the access level of an\nexisting shared link on this item.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                    can_share: v.pipe(
                      v.boolean(),
                      v.description(
                        'Specifies if the user can create a shared link for this item.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                  }),
                  v.description('The permissions that the authenticated user has for an item.'),
                ),
                v.partial(
                  v.object({
                    can_annotate: v.pipe(
                      v.boolean(),
                      v.description('Specifies if the user can place annotations on this file.'),
                      v.metadata({ examples: [true] }),
                    ),
                    can_comment: v.pipe(
                      v.boolean(),
                      v.description('Specifies if the user can place comments on this file.'),
                      v.metadata({ examples: [true] }),
                    ),
                    can_preview: v.pipe(
                      v.boolean(),
                      v.description('Specifies if the user can preview this file.'),
                      v.metadata({ examples: [true] }),
                    ),
                    can_upload: v.pipe(
                      v.boolean(),
                      v.description('Specifies if the user can upload a new version of this file.'),
                      v.metadata({ examples: [true] }),
                    ),
                    can_view_annotations_all: v.pipe(
                      v.boolean(),
                      v.description(
                        'Specifies if the user view all annotations placed on this file.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                    can_view_annotations_self: v.pipe(
                      v.boolean(),
                      v.description(
                        'Specifies if the user view annotations placed by themselves\non this file.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                    can_apply_watermark: v.pipe(
                      v.boolean(),
                      v.description('Specifies if the user can apply a watermark to this file.'),
                      v.metadata({ examples: [true] }),
                    ),
                  }),
                ),
              ]),
              v.description('The permissions that the authenticated user has for a file.'),
            ),
            v.pipe(
              v.any(),
              v.description('Describes the permissions that the current user has\nfor this file.'),
            ),
            v.any(),
          ]),
          tags: v.intersect([
            v.pipe(
              v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(100)),
              v.description(
                "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
              ),
              v.metadata({ examples: [['approved']] }),
            ),
            v.any(),
          ]),
          lock: v.nullable(
            v.intersect([
              v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description('The unique identifier for this lock.'),
                      v.metadata({ examples: ['11446498'] }),
                    ),
                    type: v.pipe(
                      v.literal('lock'),
                      v.description('The value will always be `lock`.'),
                      v.metadata({ examples: ['lock'] }),
                    ),
                    created_by: v.intersect([
                      UserMiniSchema,
                      v.pipe(v.any(), v.description('The user who created the lock.')),
                    ]),
                    created_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('The time this lock was created at.'),
                      v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
                    ),
                    expired_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'The time this lock is to expire at, which might be in the past.',
                      ),
                      v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
                    ),
                    is_download_prevented: v.pipe(
                      v.boolean(),
                      v.description('Whether or not the file can be downloaded while locked.'),
                      v.metadata({ examples: [true] }),
                    ),
                    app_type: v.pipe(
                      v.nullable(v.picklist(['gsuite', 'office_wopi', 'office_wopiplus', 'other'])),
                      v.description(
                        'If the lock is managed by an application rather than a user, this\nfield identifies the type of the application that holds the lock.\nThis is an open enum and may be extended with additional values in\nthe future.',
                      ),
                      v.metadata({ examples: ['office_wopiplus'] }),
                    ),
                  }),
                ),
                v.description(
                  'The lock held on a file. A lock prevents a file from being moved,\nrenamed, or otherwise changed by anyone else than the user who created the\nlock.',
                ),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'The lock held on this file. If there is no lock, this can either\nbe `null` or have a timestamp in the past.',
                ),
              ),
            ]),
          ),
          extension: v.pipe(
            v.string(),
            v.description(
              'Indicates the (optional) file extension for this file. By default,\nthis is set to an empty string.',
            ),
            v.metadata({ examples: ['pdf'] }),
          ),
          is_package: v.pipe(
            v.boolean(),
            v.description(
              'Indicates if the file is a package. Packages are commonly used\nby Mac Applications and can include iWork files.',
            ),
            v.metadata({ examples: [true] }),
          ),
          expiring_embed_link: v.intersect([
            v.pipe(
              v.intersect([
                v.pipe(
                  v.partial(
                    v.object({
                      access_token: v.pipe(
                        v.string(),
                        v.description('The requested access token.'),
                        v.metadata({
                          examples: [
                            'c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ',
                          ],
                        }),
                      ),
                      expires_in: v.pipe(
                        v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        v.description('The time in seconds by which this token will expire.'),
                        v.metadata({ examples: [3600] }),
                      ),
                      token_type: v.pipe(
                        v.literal('bearer'),
                        v.description('The type of access token returned.'),
                        v.metadata({ examples: ['bearer'] }),
                      ),
                      restricted_to: v.pipe(
                        v.array(ResourceScopeSchema),
                        v.description(
                          'The permissions that this access token permits,\nproviding a list of resources (files, folders, etc)\nand the scopes permitted for each of those resources.',
                        ),
                      ),
                    }),
                  ),
                  v.description('The basics of an access token.'),
                ),
                v.partial(
                  v.object({
                    url: v.pipe(
                      v.pipe(v.string(), v.url()),
                      v.description(
                        'The actual expiring embed URL for this file, constructed\nfrom the file ID and access tokens specified in this object.',
                      ),
                      v.metadata({
                        examples: ['https://cloud.app.box.com/preview/expiring_embed/...'],
                      }),
                    ),
                  }),
                ),
              ]),
              v.description('An expiring Box Embed Link.'),
            ),
            v.pipe(
              v.any(),
              v.description(
                'Requesting this field creates an expiring Box Embed URL for an\nembedded preview session in an `iframe`.\n\nThis URL will expire after 60 seconds and the session will\nexpire after 60 minutes.\n\nNot all file types are supported for these embed URLs. Box Embed\nis not optimized for mobile browsers and should not be used in web\nexperiences designed for mobile devices. Many UI elements, like\nthe **download** and **print** options might not show in mobile\nbrowsers.',
              ),
            ),
          ]),
          watermark_info: v.intersect([
            v.pipe(
              v.partial(
                v.object({
                  is_watermarked: v.pipe(
                    v.boolean(),
                    v.description('Specifies if this item has a watermark applied.'),
                    v.metadata({ examples: [true] }),
                  ),
                  is_watermark_inherited: v.pipe(
                    v.boolean(),
                    v.description(
                      'Specifies if the watermark is inherited from any parent folder in the hierarchy.',
                    ),
                    v.metadata({ examples: [false] }),
                  ),
                  is_watermarked_by_access_policy: v.pipe(
                    v.boolean(),
                    v.description('Specifies if the watermark is enforced by an access policy.'),
                    v.metadata({ examples: [false] }),
                  ),
                }),
              ),
              v.description('Details about the watermark applied to this item.'),
            ),
            v.pipe(v.any(), v.description('Details about the watermark applied to this file.')),
          ]),
          is_accessible_via_shared_link: v.pipe(
            v.boolean(),
            v.description(
              'Specifies if the file can be accessed\nvia the direct shared link or a shared link\nto a parent folder.',
            ),
            v.metadata({ examples: [true] }),
          ),
          allowed_invitee_roles: v.pipe(
            v.array(
              v.picklist([
                'editor',
                'viewer',
                'previewer',
                'uploader',
                'previewer uploader',
                'viewer uploader',
                'co-owner',
              ]),
            ),
            v.description(
              'A list of the types of roles that user can be invited at\nwhen sharing this file.',
            ),
            v.metadata({ examples: [['editor']] }),
          ),
          is_externally_owned: v.pipe(
            v.boolean(),
            v.description(
              'Specifies if this file is owned by a user outside of the\nauthenticated enterprise.',
            ),
            v.metadata({ examples: [true] }),
          ),
          has_collaborations: v.pipe(
            v.boolean(),
            v.description('Specifies if this file has any other collaborators.'),
            v.metadata({ examples: [true] }),
          ),
          metadata: v.intersect([
            v.pipe(
              v.record(
                v.string(),
                v.pipe(
                  v.record(v.string(), MetadataFullSchema),
                  v.description(
                    'A list of metadata instances, nested within key-value pairs of their `scope`\nand `templateKey`.',
                  ),
                  v.metadata({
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
                ),
              ),
              v.description(
                'A list of metadata instances, nested within key-value pairs of their `scope`\nand `templateKey`.\n\nTo access the metadata for a file or folder, first use the\nmetadata endpoints to determine the metadata templates available to your\nenterprise.\n\nThen use the `GET /files/:id` or `GET /folder/:id`\nendpoint with the `fields` query parameter to get\nthe metadata by ID.\n\nTo request a metadata instance for a particular `scope` and `templateKey`\nuse the following format for the `fields` parameter:\n`metadata.<scope>.<templateKey>`\n\nFor example, `?fields=metadata.enterprise_27335.marketingCollateral`.',
              ),
              v.metadata({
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
              }),
            ),
            v.pipe(
              v.any(),
              v.description(
                'An object containing the metadata instances that have been\nattached to this file.\n\nEach metadata instance is uniquely identified by its `scope` and\n`templateKey`. There can only be one instance of any metadata\ntemplate attached to each file. Each metadata instance is nested\nwithin an object with the `templateKey` as the key, which again\nitself is nested in an object with the `scope` as the key.',
              ),
            ),
          ]),
          expires_at: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('When the file will automatically be deleted.'),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
          representations: v.intersect([
            v.pipe(
              v.partial(
                v.object({
                  entries: v.pipe(
                    v.array(
                      v.pipe(
                        v.partial(
                          v.object({
                            content: v.pipe(
                              v.partial(
                                v.object({
                                  url_template: v.pipe(
                                    v.string(),
                                    v.description(
                                      "The download URL that can be used to fetch the representation.\nMake sure to make an authenticated API call to this endpoint.\n\nThis URL is a template and will require the `{+asset_path}` to\nbe replaced by a path. In general, for unpaged representations\nit can be replaced by an empty string.\n\nFor paged representations, replace the `{+asset_path}` with the\npage to request plus the extension for the file, for example\n`1.pdf`.\n\nWhen requesting the download URL the following additional\nquery params can be passed along.\n\n* `set_content_disposition_type` - Sets the\n`Content-Disposition` header in the API response with the\nspecified disposition type of either `inline` or `attachment`.\nIf not supplied, the `Content-Disposition` header is not\nincluded in the response.\n\n* `set_content_disposition_filename` - Allows the application to\n  define the representation's file name used in the\n  `Content-Disposition` header.  If not defined, the filename\n  is derived from the source file name in Box combined with the\n  extension of the representation.",
                                    ),
                                    v.metadata({
                                      examples: [
                                        'https://dl.boxcloud.com/api/2.0/internal_files/123/versions/345/representations/png_paged_2048x2048/content/{+asset_path}?watermark_content=4567',
                                      ],
                                    }),
                                  ),
                                }),
                              ),
                              v.description(
                                'An object containing the URL that can be used to actually fetch\nthe representation.',
                              ),
                            ),
                            info: v.pipe(
                              v.partial(
                                v.object({
                                  url: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The API URL that can be used to get more info on this file\nrepresentation. Make sure to make an authenticated API call\nto this endpoint.',
                                    ),
                                    v.metadata({
                                      examples: [
                                        'https://api.box.com/2.0/internal_files/123/versions/345/representations/png_paged_2048x2048',
                                      ],
                                    }),
                                  ),
                                }),
                              ),
                              v.description(
                                'An object containing the URL that can be used to fetch more info\non this representation.',
                              ),
                            ),
                            properties: v.pipe(
                              v.partial(
                                v.object({
                                  dimensions: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The width by height size of this representation in pixels.',
                                    ),
                                    v.metadata({ examples: ['2048x2048'] }),
                                  ),
                                  paged: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Indicates if the representation is build up out of multiple\npages.',
                                    ),
                                    v.metadata({ examples: ['true'] }),
                                  ),
                                  thumb: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Indicates if the representation can be used as a thumbnail of\nthe file.',
                                    ),
                                    v.metadata({ examples: ['true'] }),
                                  ),
                                }),
                              ),
                              v.description(
                                'An object containing the size and type of this presentation.',
                              ),
                            ),
                            representation: v.pipe(
                              v.string(),
                              v.description(
                                'Indicates the file type of the returned representation.',
                              ),
                              v.metadata({ examples: ['png'] }),
                            ),
                            status: v.pipe(
                              v.partial(
                                v.object({
                                  state: v.pipe(
                                    v.picklist(['success', 'viewable', 'pending', 'none']),
                                    v.description(
                                      'The status of the representation.\n\n* `success` defines the representation as ready to be viewed.\n* `viewable` defines a video to be ready for viewing.\n* `pending` defines the representation as to be generated. Retry\n  this endpoint to re-check the status.\n* `none` defines that the representation will be created when\n  requested. Request the URL defined in the `info` object to\n  trigger this generation.',
                                    ),
                                    v.metadata({ examples: ['success'] }),
                                  ),
                                }),
                              ),
                              v.description(
                                'An object containing the status of this representation.',
                              ),
                            ),
                          }),
                        ),
                        v.description('A file representation.'),
                      ),
                    ),
                    v.description('A list of files.'),
                  ),
                }),
              ),
              v.description('A list of file representations.'),
            ),
            v.pipe(
              v.any(),
              v.description(
                'A list of representations for a file that can be used to\ndisplay a placeholder of the file in your application. By default\nthis returns all representations and we recommend using the\n`x-rep-hints` header to further customize the desired\nrepresentations.',
              ),
            ),
          ]),
          classification: v.nullable(
            v.intersect([
              v.pipe(
                v.partial(
                  v.object({
                    name: v.pipe(
                      v.string(),
                      v.description('The name of the classification.'),
                      v.metadata({ examples: ['Top Secret'] }),
                    ),
                    definition: v.pipe(
                      v.string(),
                      v.description('An explanation of the meaning of this classification.'),
                      v.metadata({
                        examples: ['Content that should not be shared outside the company.'],
                      }),
                    ),
                    color: v.pipe(
                      v.string(),
                      v.description(
                        'The color that is used to display the\nclassification label in a user-interface. Colors are defined by the admin\nor co-admin who created the classification in the Box web app.',
                      ),
                      v.metadata({ examples: ['#FF0000'] }),
                    ),
                  }),
                ),
                v.description('The classification applied to an item.'),
              ),
              v.pipe(
                v.any(),
                v.description('Details about the classification applied to this file.'),
              ),
            ]),
          ),
          uploader_display_name: v.pipe(
            v.string(),
            v.description(
              'The display name of the user that uploaded the file. In most cases this is the\nname of the user logged in at the time of the upload.\n\nIf the file was uploaded using a File Request form that requires the user to\nprovide an email address, this field is populated with that email address. If\nan email address was not required in the File Request form, this field is set\nto return a value of `File Request`.\n\nIn all other anonymous cases where no email was provided this field\nwill default to a value of `Someone`.',
            ),
            v.metadata({ examples: ['Ellis Wiggins'] }),
          ),
          disposition_at: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('The retention expiration timestamp for the given file.'),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
          shared_link_permission_options: v.pipe(
            v.nullable(v.array(v.picklist(['can_preview', 'can_download', 'can_edit']))),
            v.description(
              'A list of the types of roles that user can be invited at\nwhen sharing this file.',
            ),
            v.metadata({ examples: [['can_preview']] }),
          ),
          is_associated_with_app_item: v.pipe(
            v.boolean(),
            v.description(
              'This field will return true if the file or any ancestor of the file\nis associated with at least one app item. Note that this will return\ntrue even if the context user does not have access to the app item(s)\nassociated with the file.',
            ),
            v.metadata({ examples: [true] }),
          ),
          collections: v.pipe(
            v.array(CollectionSchema),
            v.description(
              'The collections that this file belongs to.\n\nFor more information, see the\n[collections guide](https://developer.box.com/guides/collections).',
            ),
          ),
          is_download_available: v.pipe(
            v.boolean(),
            v.description(
              "Whether the file's binary content is eligible to be downloaded.\n\nThis is a content-level flag and does not reflect whether the\ncurrent user is authorized to download the file. Use\n`permissions.can_download`, when available, for that.",
            ),
            v.metadata({ examples: [true] }),
          ),
          download_url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              "A pre-authorized, expiring URL for directly downloading the file's\ncontent. Requires authentication and is valid only for the current\nsession.\n\nThis field is only returned for files, not folders or web links.",
            ),
            v.metadata({ examples: ['https://dl.boxcloud.com/d/1/example_token/download'] }),
          ),
          authenticated_download_url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'A stable API URL for the file content endpoint,\n`/2.0/files/{id}/content`. Unlike `download_url`, authorization is\nevaluated when the URL is requested with a valid access token.\n\nThis field is only returned for files, not folders or web links.',
            ),
            v.metadata({ examples: ['https://api.box.com/2.0/files/12345/content'] }),
          ),
          allowed_shared_link_access_levels: v.pipe(
            v.array(
              v.pipe(
                v.picklist(['open', 'company', 'collaborators']),
                v.description('The access level for a shared link.'),
                v.metadata({ examples: ['open'] }),
              ),
            ),
            v.description(
              'The shared link access levels the authenticated user is allowed to\nuse when creating or updating a shared link for this file.\n\nThe list depends on item policy and user authorization, so it may be\nnarrower than the levels available to the owner. An empty array means\nno access level is available to this user.',
            ),
            v.metadata({ examples: [['open']] }),
          ),
        }),
      ),
    ]),
    v.description(
      'A full representation of a file, as can be returned from any\nfile API endpoints by default.',
    ),
  ),
  v.metadata({ ref: 'File--Full' }),
)

export type FileFull = v.InferOutput<typeof FileFullSchema>

export const WebLinkSchema = v.pipe(
  v.pipe(
    v.intersect([
      WebLinkMiniSchema,
      v.partial(
        v.object({
          parent: v.intersect([
            FolderMiniSchema,
            v.pipe(v.any(), v.description('The parent object the web link belongs to.')),
          ]),
          description: v.pipe(
            v.string(),
            v.description(
              'The description accompanying the web link. This is\nvisible within the Box web application.',
            ),
            v.metadata({ examples: ['Example page'] }),
          ),
          path_collection: v.intersect([
            v.pipe(
              v.object({
                total_count: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('The number of folders in this list.'),
                  v.metadata({ examples: [1] }),
                ),
                entries: v.pipe(
                  v.array(FolderMiniSchema),
                  v.description('The parent folders for this item.'),
                ),
              }),
              v.description('A list of parent folders for an item.'),
            ),
            v.pipe(
              v.any(),
              v.description(
                'The tree of folders that this web link is contained in,\nstarting at the root.',
              ),
            ),
            v.any(),
          ]),
          created_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When this file was created on Box’s servers.'),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
          modified_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When this file was last updated on the Box\nservers.'),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
          trashed_at: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('When this file was moved to the trash.'),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
          purged_at: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('When this file will be permanently deleted.'),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
          created_by: v.intersect([
            UserMiniSchema,
            v.pipe(v.any(), v.description('The user who created this web link.')),
          ]),
          modified_by: v.intersect([
            UserMiniSchema,
            v.pipe(v.any(), v.description('The user who last modified this web link.')),
          ]),
          owned_by: v.intersect([
            UserMiniSchema,
            v.pipe(v.any(), v.description('The user who owns this web link.')),
          ]),
          shared_link: v.nullable(
            v.intersect([
              v.pipe(
                v.pipe(
                  v.looseObject({
                    url: v.pipe(
                      v.pipe(v.string(), v.url()),
                      v.description(
                        "The URL that can be used to access the item on Box.\n\nThis URL will display the item in Box's preview UI where the file\ncan be downloaded if allowed.\n\nThis URL will continue to work even when a custom `vanity_url`\nhas been set for this shared link.",
                      ),
                      v.metadata({ examples: ['https://www.box.com/s/vspke7y05sb214wjokpk'] }),
                    ),
                    download_url: v.optional(
                      v.pipe(
                        v.nullable(v.pipe(v.string(), v.url())),
                        v.description(
                          'A URL that can be used to download the file. This URL can be used in\na browser to download the file. This URL includes the file\nextension so that the file will be saved with the right file type.\n\nThis property will be `null` for folders.',
                        ),
                        v.metadata({
                          examples: ['https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg'],
                        }),
                      ),
                    ),
                    vanity_url: v.optional(
                      v.pipe(
                        v.nullable(v.pipe(v.string(), v.url())),
                        v.description(
                          'The "Custom URL" that can also be used to preview the item on Box.  Custom\nURLs can only be created or modified in the Box Web application.',
                        ),
                        v.metadata({ examples: ['https://acme.app.box.com/v/my_url/'] }),
                      ),
                    ),
                    vanity_name: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'The custom name of a shared link, as used in the `vanity_url` field.',
                        ),
                        v.metadata({ examples: ['my_url'] }),
                      ),
                    ),
                    access: v.optional(
                      v.pipe(
                        v.picklist(['open', 'company', 'collaborators']),
                        v.description(
                          'The access level for this shared link.\n\n* `open` - provides access to this item to anyone with this link\n* `company` - only provides access to this item to people the same company\n* `collaborators` - only provides access to this item to people who are\n   collaborators on this item\n\nIf this field is omitted when creating the shared link, the access level\nwill be set to the default access level specified by the enterprise admin.',
                        ),
                        v.metadata({ examples: ['open'] }),
                      ),
                    ),
                    effective_access: v.pipe(
                      v.picklist(['open', 'company', 'collaborators']),
                      v.description(
                        'The effective access level for the shared link. This can be a more\nrestrictive access level than the value in the `access` field when the\nenterprise settings restrict the allowed access levels.',
                      ),
                      v.metadata({ examples: ['company'] }),
                    ),
                    effective_permission: v.pipe(
                      v.picklist(['can_edit', 'can_download', 'can_preview', 'no_access']),
                      v.description(
                        'The effective permissions for this shared link.\nThese result in the more restrictive combination of\nthe share link permissions and the item permissions set\nby the administrator, the owner, and any ancestor item\nsuch as a folder.',
                      ),
                      v.metadata({ examples: ['can_download'] }),
                    ),
                    unshared_at: v.optional(
                      v.pipe(
                        v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                        v.description(
                          'The date and time when this link will be unshared. This field can only be\nset by users with paid accounts.',
                        ),
                        v.metadata({ examples: ['2018-04-13T13:53:23-07:00'] }),
                      ),
                    ),
                    is_password_enabled: v.pipe(
                      v.boolean(),
                      v.description(
                        'Defines if the shared link requires a password to access the item.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                    permissions: v.optional(
                      v.pipe(
                        v.object({
                          can_download: v.pipe(
                            v.boolean(),
                            v.description(
                              'Defines if the shared link allows for the item to be downloaded. For\nshared links on folders, this also applies to any items in the folder.\n\nThis value can be set to `true` when the effective access level is\nset to `open` or `company`, not `collaborators`.',
                            ),
                            v.metadata({ examples: [true] }),
                          ),
                          can_preview: v.pipe(
                            v.boolean(),
                            v.description(
                              'Defines if the shared link allows for the item to be previewed.\n\nThis value is always `true`. For shared links on folders this also\napplies to any items in the folder.',
                            ),
                            v.metadata({ examples: [true] }),
                          ),
                          can_edit: v.pipe(
                            v.boolean(),
                            v.description(
                              'Defines if the shared link allows for the item to be edited.\n\nThis value can only be `true` if `can_download` is also `true` and if\nthe item has a type of `file`.',
                            ),
                            v.metadata({ examples: [false] }),
                          ),
                        }),
                        v.description(
                          'Defines if this link allows a user to preview, edit, and download an item.\nThese permissions refer to the shared link only and\ndo not supersede permissions applied to the item itself.',
                        ),
                      ),
                    ),
                    download_count: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The number of times this item has been downloaded.'),
                      v.metadata({ examples: [3] }),
                    ),
                    preview_count: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The number of times this item has been previewed.'),
                      v.metadata({ examples: [3] }),
                    ),
                    one_time_passcode: v.intersect([
                      v.pipe(
                        v.object({
                          mode: v.pipe(
                            v.string(),
                            v.description(
                              'The current OTP enforcement mode for the shared link.\n\n* `none` - OTP enforcement is turned off. The shared link is accessible\n  without any one-time-passcode verification.\n* `open` - Any anonymous recipient can request a one-time-passcode to\n  any email address and access the shared link after verifying it.\n  Collaborators and registered Box users access the link without\n  being prompted.\n* `allowlist` - Anonymous recipients can request a one-time-passcode\n  only when they enter an email that matches an entry on the\n  `allowlist`.',
                            ),
                            v.metadata({ examples: ['allowlist'] }),
                          ),
                          allowlist: v.optional(
                            v.pipe(
                              v.pipe(v.array(SharedLinkOtpAllowlistEntrySchema), v.maxLength(1000)),
                              v.description(
                                'The list of email and domain entries that are permitted to access the\nshared link when `mode` is `allowlist`. Anonymous users whose\nemail matches an entry can request and verify a one-time-passcode.\n\nBecause the entries carry recipient email addresses and the identity\nof the user who added them, this field is only returned to users\nwith owner, co-owner, or editor access on the item. For viewer\ncollaborators and below the field is omitted.\n\nAn allowlist contains at most 1000 entries, matching the limit\nenforced when setting the allowlist on a shared link.',
                              ),
                              v.metadata({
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
                          ),
                        }),
                        v.description(
                          'One-time-passcode (OTP) settings for a shared link. When OTP enforcement\nis enabled, anonymous users must verify their identity via a\none-time-passcode emailed to them before the shared link will grant\naccess.\n\nOTP can only be used with shared links that have an `access` level of\n`open`. Password protection and OTP cannot be enabled at the same time.',
                        ),
                      ),
                      v.pipe(
                        v.any(),
                        v.description(
                          'The one-time-passcode (OTP) settings for this shared link.\n\nThis field is always present. For links where OTP does not\napply (for example, shared links whose `access` is not `open`),\nthe object is returned with `mode` set to `none`.',
                        ),
                      ),
                    ]),
                  }),
                  v.check((input) => ['accessed'].every((key) => key in input)),
                ),
                v.description(
                  'Shared links provide direct, read-only access to files or folder on Box.\n\nShared links with open access level allow anyone with the URL\nto access the item, while shared links with company or collaborators access\nlevels can only be accessed by appropriately authenticated Box users.',
                ),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'The shared link object for this item. Will be\n`null` if no shared link has been created.',
                ),
              ),
            ]),
          ),
          item_status: v.pipe(
            v.picklist(['active', 'trashed', 'deleted']),
            v.description(
              'Whether this item is deleted or not. Values include `active`,\n`trashed` if the file has been moved to the trash, and `deleted` if\nthe file has been permanently deleted.',
            ),
            v.metadata({ examples: ['active'] }),
          ),
          collections: v.pipe(
            v.array(CollectionSchema),
            v.description(
              'The collections that this web link belongs to.\n\nFor more information, see the\n[collections guide](https://developer.box.com/guides/collections).',
            ),
          ),
          allowed_shared_link_access_levels: v.pipe(
            v.array(
              v.pipe(
                v.picklist(['open', 'company', 'collaborators']),
                v.description('The access level for a shared link.'),
                v.metadata({ examples: ['open'] }),
              ),
            ),
            v.description(
              'The shared link access levels the authenticated user is allowed to\nuse when creating or updating a shared link for this web link.\n\nThe list depends on item policy and user authorization, so it may be\nnarrower than the levels available to the owner. An empty array means\nno access level is available to this user.',
            ),
            v.metadata({ examples: [['open']] }),
          ),
        }),
      ),
    ]),
    v.description(
      'Web links are objects that point to URLs. These objects\nare also known as bookmarks within the Box web application.\n\nWeb link objects are treated similarly to file objects,\nthey will also support most actions that apply to regular files.',
    ),
  ),
  v.metadata({ ref: 'WebLink' }),
)

export type WebLink = v.InferOutput<typeof WebLinkSchema>

export const ItemSchema = v.pipe(
  v.pipe(
    v.union([FileFullSchema, FolderMiniSchema, WebLinkSchema]),
    v.description('An item represents a file, folder, or web link.'),
  ),
  v.metadata({ ref: 'Item' }),
)

export type Item = v.InferOutput<typeof ItemSchema>

export const ItemsSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
            limit: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              ),
              v.metadata({ examples: [1000] }),
            ),
            next_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the next page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
            ),
            prev_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the previous page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'] }),
            ),
          }),
        ),
        v.description('The part of an API response that describes marker\nbased pagination.'),
      ),
      v.pipe(
        v.partial(
          v.object({
            total_count: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
              ),
              v.metadata({ examples: [5000] }),
            ),
            limit: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              ),
              v.metadata({ examples: [1000] }),
            ),
            offset: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
              ),
              v.metadata({ examples: [2000] }),
            ),
            order: v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.object({
                      by: v.pipe(
                        v.string(),
                        v.description('The field to order by.'),
                        v.metadata({ examples: ['type'] }),
                      ),
                      direction: v.pipe(
                        v.picklist(['ASC', 'DESC']),
                        v.description('The direction to order by, either ascending or descending.'),
                        v.metadata({ examples: ['ASC'] }),
                      ),
                    }),
                  ),
                  v.description('The order in which a pagination is ordered.'),
                ),
              ),
              v.description(
                'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
              ),
            ),
          }),
        ),
        v.description('The part of an API response that describes pagination.'),
      ),
      v.partial(
        v.object({
          entries: v.pipe(v.array(ItemSchema), v.description('The items in this collection.')),
        }),
      ),
    ]),
    v.description('A list of files, folders, and web links in\ntheir mini representation.'),
  ),
  v.metadata({ ref: 'Items' }),
)

export type Items = v.InferOutput<typeof ItemsSchema>

export const FolderSchema = v.pipe(
  v.pipe(
    v.intersect([
      FolderMiniSchema,
      v.partial(
        v.object({
          created_at: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'The date and time when the folder was created. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
            ),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
          modified_at: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'The date and time when the folder was last updated. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
            ),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
          description: v.intersect([
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(256)),
              v.description('The optional description of this folder.'),
              v.metadata({ examples: ['Legal contracts for the new ACME deal'] }),
            ),
            v.any(),
          ]),
          size: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The folder size in bytes.\n\nThis includes the files in the folder and its subfolders, along with\ntheir previous versions. Files in Trash are not included. After a file\nwith many versions is moved to Trash, the value can take several days\nto reflect the change.\n\nBe careful parsing this integer as its\nvalue can get very large.',
            ),
            v.metadata({ examples: [629644] }),
          ),
          path_collection: v.intersect([
            v.pipe(
              v.object({
                total_count: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('The number of folders in this list.'),
                  v.metadata({ examples: [1] }),
                ),
                entries: v.pipe(
                  v.array(FolderMiniSchema),
                  v.description('The parent folders for this item.'),
                ),
              }),
              v.description('A list of parent folders for an item.'),
            ),
            v.pipe(
              v.any(),
              v.description(
                'The tree of folders that this folder is contained in,\nstarting at the root.',
              ),
            ),
            v.any(),
          ]),
          created_by: v.intersect([
            UserMiniSchema,
            v.pipe(v.any(), v.description('The user who created this folder.')),
            v.any(),
          ]),
          modified_by: v.intersect([
            UserMiniSchema,
            v.pipe(v.any(), v.description('The user who last modified this folder.')),
            v.any(),
          ]),
          trashed_at: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('The time at which this folder was put in the trash.'),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
          purged_at: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'The time at which this folder is expected to be purged\nfrom the trash.',
            ),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
          content_created_at: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('The date and time at which this folder was originally\ncreated.'),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
          content_modified_at: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('The date and time at which this folder was last updated.'),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
          owned_by: v.intersect([
            UserMiniSchema,
            v.pipe(v.any(), v.description('The user who owns this folder.')),
            v.any(),
          ]),
          shared_link: v.nullable(
            v.intersect([
              v.pipe(
                v.pipe(
                  v.looseObject({
                    url: v.pipe(
                      v.pipe(v.string(), v.url()),
                      v.description(
                        "The URL that can be used to access the item on Box.\n\nThis URL will display the item in Box's preview UI where the file\ncan be downloaded if allowed.\n\nThis URL will continue to work even when a custom `vanity_url`\nhas been set for this shared link.",
                      ),
                      v.metadata({ examples: ['https://www.box.com/s/vspke7y05sb214wjokpk'] }),
                    ),
                    download_url: v.optional(
                      v.pipe(
                        v.nullable(v.pipe(v.string(), v.url())),
                        v.description(
                          'A URL that can be used to download the file. This URL can be used in\na browser to download the file. This URL includes the file\nextension so that the file will be saved with the right file type.\n\nThis property will be `null` for folders.',
                        ),
                        v.metadata({
                          examples: ['https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg'],
                        }),
                      ),
                    ),
                    vanity_url: v.optional(
                      v.pipe(
                        v.nullable(v.pipe(v.string(), v.url())),
                        v.description(
                          'The "Custom URL" that can also be used to preview the item on Box.  Custom\nURLs can only be created or modified in the Box Web application.',
                        ),
                        v.metadata({ examples: ['https://acme.app.box.com/v/my_url/'] }),
                      ),
                    ),
                    vanity_name: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'The custom name of a shared link, as used in the `vanity_url` field.',
                        ),
                        v.metadata({ examples: ['my_url'] }),
                      ),
                    ),
                    access: v.optional(
                      v.pipe(
                        v.picklist(['open', 'company', 'collaborators']),
                        v.description(
                          'The access level for this shared link.\n\n* `open` - provides access to this item to anyone with this link\n* `company` - only provides access to this item to people the same company\n* `collaborators` - only provides access to this item to people who are\n   collaborators on this item\n\nIf this field is omitted when creating the shared link, the access level\nwill be set to the default access level specified by the enterprise admin.',
                        ),
                        v.metadata({ examples: ['open'] }),
                      ),
                    ),
                    effective_access: v.pipe(
                      v.picklist(['open', 'company', 'collaborators']),
                      v.description(
                        'The effective access level for the shared link. This can be a more\nrestrictive access level than the value in the `access` field when the\nenterprise settings restrict the allowed access levels.',
                      ),
                      v.metadata({ examples: ['company'] }),
                    ),
                    effective_permission: v.pipe(
                      v.picklist(['can_edit', 'can_download', 'can_preview', 'no_access']),
                      v.description(
                        'The effective permissions for this shared link.\nThese result in the more restrictive combination of\nthe share link permissions and the item permissions set\nby the administrator, the owner, and any ancestor item\nsuch as a folder.',
                      ),
                      v.metadata({ examples: ['can_download'] }),
                    ),
                    unshared_at: v.optional(
                      v.pipe(
                        v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                        v.description(
                          'The date and time when this link will be unshared. This field can only be\nset by users with paid accounts.',
                        ),
                        v.metadata({ examples: ['2018-04-13T13:53:23-07:00'] }),
                      ),
                    ),
                    is_password_enabled: v.pipe(
                      v.boolean(),
                      v.description(
                        'Defines if the shared link requires a password to access the item.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                    permissions: v.optional(
                      v.pipe(
                        v.object({
                          can_download: v.pipe(
                            v.boolean(),
                            v.description(
                              'Defines if the shared link allows for the item to be downloaded. For\nshared links on folders, this also applies to any items in the folder.\n\nThis value can be set to `true` when the effective access level is\nset to `open` or `company`, not `collaborators`.',
                            ),
                            v.metadata({ examples: [true] }),
                          ),
                          can_preview: v.pipe(
                            v.boolean(),
                            v.description(
                              'Defines if the shared link allows for the item to be previewed.\n\nThis value is always `true`. For shared links on folders this also\napplies to any items in the folder.',
                            ),
                            v.metadata({ examples: [true] }),
                          ),
                          can_edit: v.pipe(
                            v.boolean(),
                            v.description(
                              'Defines if the shared link allows for the item to be edited.\n\nThis value can only be `true` if `can_download` is also `true` and if\nthe item has a type of `file`.',
                            ),
                            v.metadata({ examples: [false] }),
                          ),
                        }),
                        v.description(
                          'Defines if this link allows a user to preview, edit, and download an item.\nThese permissions refer to the shared link only and\ndo not supersede permissions applied to the item itself.',
                        ),
                      ),
                    ),
                    download_count: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The number of times this item has been downloaded.'),
                      v.metadata({ examples: [3] }),
                    ),
                    preview_count: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The number of times this item has been previewed.'),
                      v.metadata({ examples: [3] }),
                    ),
                    one_time_passcode: v.intersect([
                      v.pipe(
                        v.object({
                          mode: v.pipe(
                            v.string(),
                            v.description(
                              'The current OTP enforcement mode for the shared link.\n\n* `none` - OTP enforcement is turned off. The shared link is accessible\n  without any one-time-passcode verification.\n* `open` - Any anonymous recipient can request a one-time-passcode to\n  any email address and access the shared link after verifying it.\n  Collaborators and registered Box users access the link without\n  being prompted.\n* `allowlist` - Anonymous recipients can request a one-time-passcode\n  only when they enter an email that matches an entry on the\n  `allowlist`.',
                            ),
                            v.metadata({ examples: ['allowlist'] }),
                          ),
                          allowlist: v.optional(
                            v.pipe(
                              v.pipe(v.array(SharedLinkOtpAllowlistEntrySchema), v.maxLength(1000)),
                              v.description(
                                'The list of email and domain entries that are permitted to access the\nshared link when `mode` is `allowlist`. Anonymous users whose\nemail matches an entry can request and verify a one-time-passcode.\n\nBecause the entries carry recipient email addresses and the identity\nof the user who added them, this field is only returned to users\nwith owner, co-owner, or editor access on the item. For viewer\ncollaborators and below the field is omitted.\n\nAn allowlist contains at most 1000 entries, matching the limit\nenforced when setting the allowlist on a shared link.',
                              ),
                              v.metadata({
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
                          ),
                        }),
                        v.description(
                          'One-time-passcode (OTP) settings for a shared link. When OTP enforcement\nis enabled, anonymous users must verify their identity via a\none-time-passcode emailed to them before the shared link will grant\naccess.\n\nOTP can only be used with shared links that have an `access` level of\n`open`. Password protection and OTP cannot be enabled at the same time.',
                        ),
                      ),
                      v.pipe(
                        v.any(),
                        v.description(
                          'The one-time-passcode (OTP) settings for this shared link.\n\nThis field is always present. For links where OTP does not\napply (for example, shared links whose `access` is not `open`),\nthe object is returned with `mode` set to `none`.',
                        ),
                      ),
                    ]),
                  }),
                  v.check((input) => ['accessed'].every((key) => key in input)),
                ),
                v.description(
                  'Shared links provide direct, read-only access to files or folder on Box.\n\nShared links with open access level allow anyone with the URL\nto access the item, while shared links with company or collaborators access\nlevels can only be accessed by appropriately authenticated Box users.',
                ),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'The shared link for this folder. This will be\n`null` if no shared link has been created for this\nfolder.',
                ),
              ),
            ]),
          ),
          folder_upload_email: v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  access: v.pipe(
                    v.picklist(['open', 'collaborators']),
                    v.description(
                      'When this parameter has been set, users can email files\nto the email address that has been automatically\ncreated for this folder.\n\nTo create an email address, set this property either when\ncreating or updating the folder.\n\nWhen set to `collaborators`, only emails from registered email\naddresses for collaborators will be accepted. This includes\nany email aliases a user might have registered.\n\nWhen set to `open` it will accept emails from any email\naddress.',
                    ),
                    v.metadata({ examples: ['open'] }),
                  ),
                  email: v.pipe(
                    v.pipe(v.string(), v.email()),
                    v.description('The optional upload email address for this folder.'),
                    v.metadata({ examples: ['upload.Contracts.asd7asd@u.box.com'] }),
                  ),
                }),
              ),
            ),
            v.description(
              'The `folder_upload_email` parameter is not `null` if one of the following options is **true**:\n\n  * The **Allow uploads to this folder via email** and the **Only allow email uploads from collaborators in this folder** are [enabled for a folder in the Admin Console](https://support.box.com/hc/en-us/articles/360043697534-Upload-to-Box-Through-Email), and the user has at least **Upload** permissions granted.\n\n  * The **Allow uploads to this folder via email** setting is enabled for a folder in the Admin Console, and the **Only allow email uploads from collaborators in this folder** setting is deactivated (unchecked).\n\nIf the conditions are not met, the parameter will have the following value: `folder_upload_email: null`.',
            ),
          ),
          parent: v.nullable(
            v.intersect([
              FolderMiniSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The optional folder that this folder is located within.\n\nThis value may be `null` for some folders such as the\nroot folder or the trash folder.',
                ),
              ),
            ]),
          ),
          item_status: v.pipe(
            v.picklist(['active', 'trashed', 'deleted']),
            v.description(
              'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
            ),
            v.metadata({ examples: ['active'] }),
          ),
          item_collection: v.intersect([
            ItemsSchema,
            v.pipe(
              v.any(),
              v.description(
                "A page of the items that are in the folder.\n\nThis field can only be requested when querying a folder's\ninformation, not when querying a folder's items.",
              ),
            ),
            v.any(),
          ]),
        }),
      ),
    ]),
    v.description(
      'A standard representation of a folder, as returned from any\nfolder API endpoints by default.',
    ),
  ),
  v.metadata({ ref: 'Folder' }),
)

export type Folder = v.InferOutput<typeof FolderSchema>

export const GenericSourceSchema = v.pipe(
  v.pipe(
    v.record(
      v.string(),
      v.intersect([
        v.any(),
        v.pipe(
          v.any(),
          v.description(
            'A definition of a generic\nevent source object. The set of\nparameters depends on the\nobject type. For example, a Box Shield\nevent source would have the following\nset of parameters:\n```yaml\n{\n"barrier_id": 123456,\n"barrier_status": "ENABLED",\n"barrier_segments": [\n  {\n      "name": "8",\n      "member_count": 1\n    },\n  {\n      "name": "9",\n      "member_count": 1\n           }\n       ]\n}   \n```.',
          ),
        ),
      ]),
    ),
    v.description('A generic event source type.'),
  ),
  v.metadata({ ref: 'GenericSource' }),
)

export type GenericSource = v.InferOutput<typeof GenericSourceSchema>

export const EventSourceResourceSchema = v.pipe(
  v.pipe(
    v.union([
      UserSchema,
      EventSourceSchema,
      FileSchema,
      FolderSchema,
      GenericSourceSchema,
      AppItemEventSourceSchema,
    ]),
    v.description('The resource that triggered an event.'),
  ),
  v.metadata({ ref: 'EventSourceResource' }),
)

export type EventSourceResource = v.InferOutput<typeof EventSourceResourceSchema>

export const EventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.pipe(
          v.string(),
          v.description('The value will always be `event`.'),
          v.metadata({ examples: ['event'] }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the event object was created.'),
          v.metadata({ examples: ['2022-12-12T10:53:43-08:00'] }),
        ),
        recorded_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the event object was recorded in database.'),
          v.metadata({ examples: ['2022-12-12T10:54:43-08:00'] }),
        ),
        event_id: v.pipe(
          v.string(),
          v.description('The ID of the event object. You can use this to detect duplicate events.'),
          v.metadata({ examples: ['f82c3ba03e41f7e8a7608363cc6c0390183c3f83'] }),
        ),
        created_by: v.intersect([
          UserMiniSchema,
          v.pipe(
            v.any(),
            v.description(
              'The user that performed the action represented by the event.\nSome events may be performed by users not logged into Box.\nIn that case, not all attributes of the object are populated and the\nevent is attributed to a unknown user (`user_id = 2`).',
            ),
          ),
        ]),
        event_type: v.intersect([
          v.pipe(
            v.picklist([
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
            ]),
            v.description('An event type that can trigger an event.'),
            v.metadata({ examples: ['FILE_MARKED_MALICIOUS'] }),
          ),
          v.pipe(v.any(), v.description('The event type that triggered this event.')),
        ]),
        session_id: v.pipe(
          v.string(),
          v.description(
            'The session of the user that performed the action. Not all events will\npopulate this attribute.',
          ),
          v.metadata({ examples: ['70090280850c8d2a1933c1'] }),
        ),
        source: v.intersect([
          EventSourceResourceSchema,
          v.pipe(
            v.any(),
            v.description(
              'The resource that triggered this event. For more information,\ncheck out the guide on event triggers.',
            ),
          ),
        ]),
        additional_details: v.pipe(
          v.record(v.string(), v.any()),
          v.description(
            'This object provides additional information about the event if available.\n\nThis can include how a user performed an event as well as additional\ninformation to correlate an event to external KeySafe logs. Not all events\nhave an `additional_details` object.  This object is only available in the\nEnterprise Events.',
          ),
          v.metadata({ examples: [{ key: 'value' }] }),
        ),
      }),
    ),
    v.description('The description of an event that happened within Box.'),
  ),
  v.metadata({ ref: 'Event' }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const EventsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        chunk_size: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The number of events returned in this response.'),
          v.metadata({ examples: [2] }),
        ),
        next_stream_position: v.pipe(
          v.union([
            v.string(),
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ]),
          v.description('The stream position of the start of the next page (chunk)\nof events.'),
          v.metadata({ examples: ['1152922976252290886'] }),
        ),
        entries: v.pipe(v.array(EventSchema), v.description('A list of events.')),
      }),
    ),
    v.description('A list of event objects.'),
  ),
  v.metadata({ ref: 'Events' }),
)

export type Events = v.InferOutput<typeof EventsSchema>

export const FileRequestSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this file request.'),
        v.metadata({ examples: ['42037322'], readOnly: true }),
      ),
      type: v.pipe(
        v.literal('file_request'),
        v.description('The value will always be `file_request`.'),
        v.metadata({ examples: ['file_request'], readOnly: true }),
      ),
      title: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The title of file request. This is shown\nin the Box UI to users uploading files.\n\nThis defaults to title of the file request that was\ncopied to create this file request.',
          ),
          v.metadata({ examples: ['Please upload documents'] }),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The optional description of this file request. This is\nshown in the Box UI to users uploading files.\n\nThis defaults to description of the file request that was\ncopied to create this file request.',
          ),
          v.metadata({ examples: ['Following documents are requested for your process'] }),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.picklist(['active', 'inactive']),
          v.description(
            'The status of the file request. This defaults\nto `active`.\n\nWhen the status is set to `inactive`, the file request\nwill no longer accept new submissions, and any visitor\nto the file request URL will receive a `HTTP 404` status\ncode.\n\nThis defaults to status of file request that was\ncopied to create this file request.',
          ),
          v.metadata({ examples: ['active'] }),
        ),
      ),
      is_email_required: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether a file request submitter is required to provide\ntheir email address.\n\nWhen this setting is set to true, the Box UI will show\nan email field on the file request form.\n\nThis defaults to setting of file request that was\ncopied to create this file request.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      is_description_required: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether a file request submitter is required to provide\na description of the files they are submitting.\n\nWhen this setting is set to true, the Box UI will show\na description field on the file request form.\n\nThis defaults to setting of file request that was\ncopied to create this file request.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      expires_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The date after which a file request will no longer accept new\nsubmissions.\n\nAfter this date, the `status` will automatically be set to\n`inactive`.',
          ),
          v.metadata({ examples: ['2020-09-28T10:53:43-08:00'] }),
        ),
      ),
      folder: v.intersect([
        FolderMiniSchema,
        v.pipe(
          v.any(),
          v.description(
            'The folder that this file request is associated with.\n\nFiles submitted through the file request form will be\nuploaded to this folder.',
          ),
        ),
      ]),
      url: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The generated URL for this file request. This URL can be shared\nwith users to let them upload files to the associated folder.',
          ),
          v.metadata({ examples: ['/f/19e57f40ace247278a8e3d336678c64a'], readOnly: true }),
        ),
      ),
      etag: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The HTTP `etag` of this file. This can be used in combination with\nthe `If-Match` header when updating a file request. By providing that\nheader, a change will only be performed on the  file request if the `etag`\non the file request still matches the `etag` provided in the `If-Match`\nheader.',
          ),
          v.metadata({ examples: ['1'] }),
        ),
      ),
      created_by: v.optional(
        v.intersect([
          UserMiniSchema,
          v.pipe(v.any(), v.description('The user who created this file request.')),
        ]),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the file request was created.'),
        v.metadata({ examples: ['2020-09-28T10:53:43-08:00'] }),
      ),
      updated_by: v.optional(
        v.intersect([
          UserMiniSchema,
          v.pipe(v.any(), v.description('The user who last modified this file request.')),
          v.any(),
        ]),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the file request was last updated.'),
        v.metadata({ examples: ['2020-09-28T10:53:43-08:00'] }),
      ),
    }),
    v.description(
      'A standard representation of a file request, as returned\nfrom any file request API endpoints by default.',
    ),
  ),
  v.metadata({ ref: 'FileRequest' }),
)

export type FileRequest = v.InferOutput<typeof FileRequestSchema>

export const FileRequestUpdateRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        title: v.pipe(
          v.string(),
          v.description(
            'An optional new title for the file request. This can be\nused to change the title of the file request.\n\nThis will default to the value on the existing file request.',
          ),
          v.metadata({ examples: ['Please upload required documents'] }),
        ),
        description: v.pipe(
          v.string(),
          v.description(
            'An optional new description for the file request. This can be\nused to change the description of the file request.\n\nThis will default to the value on the existing file request.',
          ),
          v.metadata({ examples: ['Please upload required documents'] }),
        ),
        status: v.pipe(
          v.picklist(['active', 'inactive']),
          v.description(
            'An optional new status of the file request.\n\nWhen the status is set to `inactive`, the file request\nwill no longer accept new submissions, and any visitor\nto the file request URL will receive a `HTTP 404` status\ncode.\n\nThis will default to the value on the existing file request.',
          ),
          v.metadata({ examples: ['active'] }),
        ),
        is_email_required: v.pipe(
          v.boolean(),
          v.description(
            'Whether a file request submitter is required to provide\ntheir email address.\n\nWhen this setting is set to true, the Box UI will show\nan email field on the file request form.\n\nThis will default to the value on the existing file request.',
          ),
          v.metadata({ examples: [true] }),
        ),
        is_description_required: v.pipe(
          v.boolean(),
          v.description(
            'Whether a file request submitter is required to provide\na description of the files they are submitting.\n\nWhen this setting is set to true, the Box UI will show\na description field on the file request form.\n\nThis will default to the value on the existing file request.',
          ),
          v.metadata({ examples: [true] }),
        ),
        expires_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The date after which a file request will no longer accept new\nsubmissions.\n\nAfter this date, the `status` will automatically be set to\n`inactive`.\n\nThis will default to the value on the existing file request.',
          ),
          v.metadata({ examples: ['2020-09-28T10:53:43-08:00'] }),
        ),
      }),
    ),
    v.description('The request body to update a file request.'),
  ),
  v.metadata({ ref: 'FileRequestUpdateRequest' }),
)

export type FileRequestUpdateRequest = v.InferOutput<typeof FileRequestUpdateRequestSchema>

export const FileRequestCopyRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      FileRequestUpdateRequestSchema,
      v.partial(
        v.object({
          folder: v.pipe(
            v.object({
              type: v.optional(
                v.pipe(
                  v.literal('folder'),
                  v.description('The value will always be `folder`.'),
                  v.metadata({ examples: ['folder'] }),
                ),
              ),
              id: v.pipe(
                v.string(),
                v.description('The ID of the folder to associate the new\nfile request to.'),
                v.metadata({ examples: ['42037322'] }),
              ),
            }),
            v.description('The folder to associate the new file request to.'),
          ),
        }),
      ),
    ]),
    v.description('The request body to copy a file request.'),
  ),
  v.metadata({ ref: 'FileRequestCopyRequest' }),
)

export type FileRequestCopyRequest = v.InferOutput<typeof FileRequestCopyRequestSchema>

export const FilesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        total_count: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The number of files.'),
          v.metadata({ examples: [1] }),
        ),
        entries: v.pipe(v.array(FileFullSchema), v.description('A list of files.')),
      }),
    ),
    v.description('A list of files.'),
  ),
  v.metadata({ ref: 'Files' }),
)

export type Files = v.InferOutput<typeof FilesSchema>

export const FilesOnHoldSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
            limit: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              ),
              v.metadata({ examples: [1000] }),
            ),
            next_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the next page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
            ),
            prev_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the previous page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'] }),
            ),
          }),
        ),
        v.description('The part of an API response that describes marker\nbased pagination.'),
      ),
      v.partial(
        v.object({ entries: v.pipe(v.array(FileMiniSchema), v.description('A list of files.')) }),
      ),
    ]),
    v.description('A list of files on hold for legal policy assignment.'),
  ),
  v.metadata({ ref: 'FilesOnHold' }),
)

export type FilesOnHold = v.InferOutput<typeof FilesOnHoldSchema>

export const FilesUnderRetentionSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
            limit: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              ),
              v.metadata({ examples: [1000] }),
            ),
            next_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the next page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
            ),
            prev_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the previous page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'] }),
            ),
          }),
        ),
        v.description('The part of an API response that describes marker\nbased pagination.'),
      ),
      v.partial(
        v.object({ entries: v.pipe(v.array(FileMiniSchema), v.description('A list of files.')) }),
      ),
    ]),
    v.description('A list of files under retention.'),
  ),
  v.metadata({ ref: 'FilesUnderRetention' }),
)

export type FilesUnderRetention = v.InferOutput<typeof FilesUnderRetentionSchema>

export const FileVersionSchema = v.pipe(
  v.pipe(
    v.intersect([
      FileVersionMiniSchema,
      v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('The name of the file version.'),
            v.metadata({ examples: ['tigers.jpeg'] }),
          ),
          size: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Size of the file version in bytes.'),
            v.metadata({ examples: [629644] }),
          ),
          created_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When the file version object was created.'),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
          modified_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When the file version object was last updated.'),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
          modified_by: v.intersect([
            UserMiniSchema,
            v.pipe(v.any(), v.description('The user who last updated the file version.')),
          ]),
          trashed_at: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('When the file version object was trashed.'),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
          trashed_by: v.intersect([
            UserMiniSchema,
            v.pipe(v.any(), v.description('The user who trashed the file version.')),
          ]),
          restored_at: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('When the file version was restored from the trash.'),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
          restored_by: v.intersect([
            UserMiniSchema,
            v.pipe(
              v.any(),
              v.description('The user who restored the file version from the trash.'),
            ),
          ]),
          purged_at: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('When the file version object will be permanently deleted.'),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
          uploader_display_name: v.pipe(
            v.string(),
            v.description(
              'The display name of the user that uploaded the file. In most cases this is the\nname of the user logged in at the time of the upload.\n\nIf the file was uploaded using a File Request form that requires the user to\nprovide an email address, this field is populated with that email address. If\nan email address was not required in the File Request form, this field is set\nto return a value of `File Request`.\n\nIn all other anonymous cases where no email was provided this field\nwill default to a value of `Someone`.',
            ),
            v.metadata({ examples: ['Ellis Wiggins'] }),
          ),
        }),
      ),
    ]),
    v.description('A standard representation of a file version.'),
  ),
  v.metadata({ ref: 'FileVersion' }),
)

export type FileVersion = v.InferOutput<typeof FileVersionSchema>

export const FileVersionFullSchema = v.pipe(
  v.pipe(
    v.intersect([
      FileVersionSchema,
      v.partial(
        v.object({
          version_number: v.pipe(
            v.string(),
            v.description('The version number of this file version.'),
            v.metadata({ examples: ['1'] }),
          ),
        }),
      ),
    ]),
    v.description(
      'A full representation of a file version, as can be returned from any\nfile version API endpoints by default.',
    ),
  ),
  v.metadata({ ref: 'FileVersion--Full' }),
)

export type FileVersionFull = v.InferOutput<typeof FileVersionFullSchema>

export const LegalHoldPolicyAssignmentBaseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for this legal hold assignment.'),
          v.metadata({ examples: ['11446498'] }),
        ),
        type: v.pipe(
          v.literal('legal_hold_policy_assignment'),
          v.description('The value will always be `legal_hold_policy_assignment`.'),
          v.metadata({ examples: ['legal_hold_policy_assignment'] }),
        ),
      }),
    ),
    v.description(
      "Legal Hold Assignments are used to assign Legal Hold\nPolicies to Users, Folders, Files, or File Versions.\n\nCreating a Legal Hold Assignment puts a hold\non the File-Versions that belong to the Assignment's\n'apply-to' entity.",
    ),
  ),
  v.metadata({ ref: 'LegalHoldPolicyAssignment--Base' }),
)

export type LegalHoldPolicyAssignmentBase = v.InferOutput<
  typeof LegalHoldPolicyAssignmentBaseSchema
>

export const LegalHoldPolicyMiniSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this legal hold policy.'),
        v.metadata({ examples: ['11446498'] }),
      ),
      type: v.pipe(
        v.literal('legal_hold_policy'),
        v.description('The value will always be `legal_hold_policy`.'),
        v.metadata({ examples: ['legal_hold_policy'] }),
      ),
    }),
    v.description('A mini legal hold policy.'),
  ),
  v.metadata({ ref: 'LegalHoldPolicy--Mini' }),
)

export type LegalHoldPolicyMini = v.InferOutput<typeof LegalHoldPolicyMiniSchema>

export const LegalHoldPolicyAssignedItemSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.picklist([
          'file',
          'file_version',
          'folder',
          'user',
          'ownership',
          'interactions',
          'metadata_template',
        ]),
        v.description('The type of item the policy is assigned to.'),
        v.metadata({ examples: ['folder'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The ID of the item the policy is assigned to.'),
        v.metadata({ examples: ['6564564'] }),
      ),
    }),
    v.description('The item that the legal hold policy is assigned to. Includes type and ID.'),
  ),
  v.metadata({ ref: 'LegalHoldPolicyAssignedItem' }),
)

export type LegalHoldPolicyAssignedItem = v.InferOutput<typeof LegalHoldPolicyAssignedItemSchema>

export const LegalHoldPolicyAssignmentFilterFieldSchema = v.pipe(
  v.pipe(
    v.object({
      field: v.pipe(
        v.string(),
        v.description('The ID of the metadata template field to filter on.'),
        v.metadata({ examples: ['a0f4ee4e-1dc1-4h90-a8a9-aef55fc681d4'] }),
      ),
      value: v.pipe(
        v.string(),
        v.description('The value of the metadata template field to filter on.'),
        v.metadata({ examples: ['0c27b756-0p87-4fe0-a43a-59fb661ccc4e'] }),
      ),
    }),
    v.description('A metadata template field filter for a legal hold policy assignment.'),
  ),
  v.metadata({ ref: 'LegalHoldPolicyAssignmentFilterField' }),
)

export type LegalHoldPolicyAssignmentFilterField = v.InferOutput<
  typeof LegalHoldPolicyAssignmentFilterFieldSchema
>

export const LegalHoldPolicyAssignmentSchema = v.pipe(
  v.pipe(
    v.intersect([
      LegalHoldPolicyAssignmentBaseSchema,
      v.partial(
        v.object({
          legal_hold_policy: v.intersect([
            LegalHoldPolicyMiniSchema,
            v.pipe(
              v.any(),
              v.description('The policy that the legal hold policy assignment\nis part of.'),
            ),
          ]),
          assigned_to: v.intersect([
            LegalHoldPolicyAssignedItemSchema,
            v.pipe(
              v.any(),
              v.description(
                'The item that the legal hold policy\nis assigned to. Includes type and ID.',
              ),
            ),
          ]),
          assigned_by: v.intersect([
            UserMiniSchema,
            v.pipe(
              v.any(),
              v.description('The user who created the legal hold policy\nassignment.'),
            ),
          ]),
          assigned_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When the legal hold policy assignment object was\ncreated.'),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
          deleted_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "When the assignment release request was sent.\n(Because it can take time for an assignment to fully\ndelete, this isn't quite the same time that the\nassignment is fully deleted). If null, Assignment\nwas not deleted.",
            ),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
          filter_fields: v.pipe(
            v.array(LegalHoldPolicyAssignmentFilterFieldSchema),
            v.description(
              'List of metadata template field filters. Only present when `assigned_to.type` is `metadata_template`.',
            ),
          ),
        }),
      ),
    ]),
    v.description(
      "Legal Hold Assignments are used to assign Legal Hold\nPolicies to an item type of: Users, Folders, Files, File Versions, Ownership, Interactions, or Metadata Templates.\n\nCreating a Legal Hold Assignment puts a hold\non the File-Versions that belong to the Assignment's\n'apply-to' entity.",
    ),
  ),
  v.metadata({ ref: 'LegalHoldPolicyAssignment' }),
)

export type LegalHoldPolicyAssignment = v.InferOutput<typeof LegalHoldPolicyAssignmentSchema>

export const FileVersionLegalHoldSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for this file version legal hold.'),
          v.metadata({ examples: ['11446498'] }),
        ),
        type: v.pipe(
          v.literal('file_version_legal_hold'),
          v.description('The value will always be `file_version_legal_hold`.'),
          v.metadata({ examples: ['file_version_legal_hold'] }),
        ),
        file_version: v.intersect([
          FileVersionMiniSchema,
          v.pipe(v.any(), v.description('The file version that is held.')),
        ]),
        file: v.intersect([
          FileMiniSchema,
          v.pipe(
            v.any(),
            v.description(
              'The file for the file version held.\nNote that there is no guarantee that the current\nversion of this file is held.',
            ),
          ),
        ]),
        legal_hold_policy_assignments: v.pipe(
          v.array(LegalHoldPolicyAssignmentSchema),
          v.description('List of assignments contributing to this Hold.'),
        ),
        deleted_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Time that this File-Version-Legal-Hold was\ndeleted.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
      }),
    ),
    v.description(
      'File version legal hold is an entity representing all\nholds on a File Version.',
    ),
  ),
  v.metadata({ ref: 'FileVersionLegalHold' }),
)

export type FileVersionLegalHold = v.InferOutput<typeof FileVersionLegalHoldSchema>

export const FileVersionLegalHoldsSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
            limit: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              ),
              v.metadata({ examples: [1000] }),
            ),
            next_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the next page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
            ),
            prev_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the previous page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'] }),
            ),
          }),
        ),
        v.description('The part of an API response that describes marker\nbased pagination.'),
      ),
      v.partial(
        v.object({
          entries: v.pipe(
            v.array(FileVersionLegalHoldSchema),
            v.description('A list of file version legal holds.'),
          ),
        }),
      ),
    ]),
    v.description('A list of file versions with legal holds.'),
  ),
  v.metadata({ ref: 'FileVersionLegalHolds' }),
)

export type FileVersionLegalHolds = v.InferOutput<typeof FileVersionLegalHoldsSchema>

export const RetentionPolicyBaseSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier that represents a retention policy.'),
        v.metadata({ examples: ['12345'] }),
      ),
      type: v.pipe(
        v.literal('retention_policy'),
        v.description('The value will always be `retention_policy`.'),
        v.metadata({ examples: ['retention_policy'] }),
      ),
    }),
    v.description('A base representation of a retention policy.'),
  ),
  v.metadata({ ref: 'RetentionPolicy--Base' }),
)

export type RetentionPolicyBase = v.InferOutput<typeof RetentionPolicyBaseSchema>

export const RetentionPolicyMaxExtensionLengthResponseSchema = v.pipe(
  v.pipe(
    v.union([v.literal('none'), v.pipe(v.string(), v.regex(/^[1-9]\d*$/))]),
    v.description(
      "The maximum extension length of the retention date.\nThis value specifies the duration in days for which\nthe retention date of the file under policy can be extended.\nIf the policy type is other than 'finite' or\nthe disposition action is other than 'permanently delete',\nor the maximum extension length is undefined,\nthis field will be set to 'none'.",
    ),
    v.metadata({ examples: ['365'] }),
  ),
  v.metadata({ ref: 'RetentionPolicyMaxExtensionLengthResponse' }),
)

export type RetentionPolicyMaxExtensionLengthResponse = v.InferOutput<
  typeof RetentionPolicyMaxExtensionLengthResponseSchema
>

export const RetentionPolicyMiniSchema = v.pipe(
  v.pipe(
    v.intersect([
      RetentionPolicyBaseSchema,
      v.partial(
        v.object({
          policy_name: v.pipe(
            v.string(),
            v.description('The name given to the retention policy.'),
            v.metadata({ examples: ['Some Policy Name'] }),
          ),
          retention_length: v.pipe(
            v.string(),
            v.description(
              'The length of the retention policy. This value\nspecifies the duration in days that the retention\npolicy will be active for after being assigned to\ncontent.  If the policy has a `policy_type` of\n`indefinite`, the `retention_length` will also be\n`indefinite`.',
            ),
            v.metadata({ examples: ['365'] }),
          ),
          disposition_action: v.pipe(
            v.picklist(['permanently_delete', 'remove_retention']),
            v.description(
              'The disposition action of the retention policy.\nThis action can be `permanently_delete`, which\nwill cause the content retained by the policy\nto be permanently deleted, or `remove_retention`,\nwhich will lift the retention policy from the content,\nallowing it to be deleted by users,\nonce the retention policy has expired.',
            ),
            v.metadata({ examples: ['permanently_delete'] }),
          ),
          max_extension_length: RetentionPolicyMaxExtensionLengthResponseSchema,
        }),
      ),
    ]),
    v.description(
      'A mini representation of a retention policy, used when\nnested within another resource.',
    ),
  ),
  v.metadata({ ref: 'RetentionPolicy--Mini' }),
)

export type RetentionPolicyMini = v.InferOutput<typeof RetentionPolicyMiniSchema>

export const FileVersionRetentionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for this file version retention.'),
          v.metadata({ examples: ['11446498'] }),
        ),
        type: v.pipe(
          v.literal('file_version_retention'),
          v.description('The value will always be `file_version_retention`.'),
          v.metadata({ examples: ['file_version_retention'] }),
        ),
        file_version: v.intersect([
          FileVersionMiniSchema,
          v.pipe(
            v.any(),
            v.description('The file version this file version retention was\napplied to.'),
          ),
        ]),
        file: v.intersect([
          FileMiniSchema,
          v.pipe(v.any(), v.description('The file this file version retention was applied to.')),
        ]),
        applied_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When this file version retention object was\ncreated.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        disposition_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the retention expires on this file\nversion retention.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        winning_retention_policy: v.intersect([
          RetentionPolicyMiniSchema,
          v.pipe(
            v.any(),
            v.description(
              'The winning retention policy applied to this file\nversion retention. A file version can have multiple\nretention policies applied.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A retention policy blocks permanent deletion of content\nfor a specified amount of time. Admins can apply policies to\nspecified folders, or an entire enterprise. A file version retention\nis a  record for a retained file version. To use this feature,\nyou must  have the manage retention policies scope enabled for your\nAPI key in your application management console.\n\n**Note**:\nFile retention API is now **deprecated**.\nTo get information about files and file versions under retention,\nsee [files under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-files-under-retention) or [file versions under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-file-versions-under-retention) endpoints.',
    ),
  ),
  v.metadata({ ref: 'FileVersionRetention' }),
)

export type FileVersionRetention = v.InferOutput<typeof FileVersionRetentionSchema>

export const FileVersionRetentionsSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
            limit: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              ),
              v.metadata({ examples: [1000] }),
            ),
            next_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the next page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
            ),
            prev_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the previous page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'] }),
            ),
          }),
        ),
        v.description('The part of an API response that describes marker\nbased pagination.'),
      ),
      v.partial(
        v.object({
          entries: v.pipe(
            v.array(FileVersionRetentionSchema),
            v.description('A list of file version retentions.'),
          ),
        }),
      ),
    ]),
    v.description(
      'A list of file version retentions.\n\n**Note**:\nFile retention API is now **deprecated**.\nTo get information about files and file versions under retention,\nsee [files under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-files-under-retention) or [file versions under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-file-versions-under-retention) endpoints.',
    ),
  ),
  v.metadata({ ref: 'FileVersionRetentions' }),
)

export type FileVersionRetentions = v.InferOutput<typeof FileVersionRetentionsSchema>

export const FileVersionsSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
            total_count: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
              ),
              v.metadata({ examples: [5000] }),
            ),
            limit: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              ),
              v.metadata({ examples: [1000] }),
            ),
            offset: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
              ),
              v.metadata({ examples: [2000] }),
            ),
            order: v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.object({
                      by: v.pipe(
                        v.string(),
                        v.description('The field to order by.'),
                        v.metadata({ examples: ['type'] }),
                      ),
                      direction: v.pipe(
                        v.picklist(['ASC', 'DESC']),
                        v.description('The direction to order by, either ascending or descending.'),
                        v.metadata({ examples: ['ASC'] }),
                      ),
                    }),
                  ),
                  v.description('The order in which a pagination is ordered.'),
                ),
              ),
              v.description(
                'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
              ),
            ),
          }),
        ),
        v.description('The part of an API response that describes pagination.'),
      ),
      v.partial(
        v.object({
          entries: v.pipe(
            v.array(FileVersionFullSchema),
            v.description('A list of file versions.'),
          ),
        }),
      ),
    ]),
    v.description('A list of file versions.'),
  ),
  v.metadata({ ref: 'FileVersions' }),
)

export type FileVersions = v.InferOutput<typeof FileVersionsSchema>

export const FileVersionsOnHoldSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
            limit: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              ),
              v.metadata({ examples: [1000] }),
            ),
            next_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the next page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
            ),
            prev_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the previous page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'] }),
            ),
          }),
        ),
        v.description('The part of an API response that describes marker\nbased pagination.'),
      ),
      v.partial(
        v.object({
          entries: v.pipe(
            v.array(FileVersionSchema),
            v.description('A list of file versions on hold.'),
          ),
        }),
      ),
    ]),
    v.description('A list of files on hold for legal policy assignment.'),
  ),
  v.metadata({ ref: 'FileVersionsOnHold' }),
)

export type FileVersionsOnHold = v.InferOutput<typeof FileVersionsOnHoldSchema>

export const FolderFullSchema = v.pipe(
  v.pipe(
    v.intersect([
      FolderSchema,
      v.partial(
        v.object({
          sync_state: v.pipe(
            v.picklist(['synced', 'not_synced', 'partially_synced']),
            v.description(
              "Specifies whether a folder should be synced to a\nuser's device or not. This is used by Box Sync\n(discontinued) and is not used by Box Drive.",
            ),
            v.metadata({ examples: ['synced'] }),
          ),
          has_collaborations: v.pipe(
            v.boolean(),
            v.description('Specifies if this folder has any other collaborators.'),
            v.metadata({ examples: [true] }),
          ),
          permissions: v.intersect([
            v.pipe(
              v.intersect([
                v.pipe(
                  v.object({
                    can_delete: v.pipe(
                      v.boolean(),
                      v.description('Specifies if the current user can delete this item.'),
                      v.metadata({ examples: [true] }),
                    ),
                    can_download: v.pipe(
                      v.boolean(),
                      v.description('Specifies if the current user can download this item.'),
                      v.metadata({ examples: [true] }),
                    ),
                    can_invite_collaborator: v.pipe(
                      v.boolean(),
                      v.description(
                        'Specifies if the current user can invite new\nusers to collaborate on this item, and if the user can\nupdate the role of a user already collaborated on this\nitem.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                    can_rename: v.pipe(
                      v.boolean(),
                      v.description('Specifies if the user can rename this item.'),
                      v.metadata({ examples: [true] }),
                    ),
                    can_set_share_access: v.pipe(
                      v.boolean(),
                      v.description(
                        'Specifies if the user can change the access level of an\nexisting shared link on this item.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                    can_share: v.pipe(
                      v.boolean(),
                      v.description(
                        'Specifies if the user can create a shared link for this item.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                  }),
                  v.description('The permissions that the authenticated user has for an item.'),
                ),
                v.partial(
                  v.object({
                    can_upload: v.pipe(
                      v.boolean(),
                      v.description('Specifies if the user can upload into this folder.'),
                      v.metadata({ examples: [true] }),
                    ),
                    can_apply_watermark: v.pipe(
                      v.boolean(),
                      v.description(
                        'Specifies if the user can apply a watermark to this folder and its contents.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                  }),
                ),
              ]),
              v.description('The permissions that the authenticated user has for a folder.'),
            ),
            v.pipe(
              v.any(),
              v.description(
                'Describes the permissions that the current user has\nfor this folder.',
              ),
            ),
            v.any(),
          ]),
          tags: v.intersect([
            v.pipe(
              v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(100)),
              v.description(
                "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
              ),
              v.metadata({ examples: [['approved']] }),
            ),
            v.any(),
          ]),
          can_non_owners_invite: v.intersect([
            v.pipe(
              v.boolean(),
              v.description(
                'Specifies if users who are not the owner\nof the folder can invite new collaborators to the folder.',
              ),
              v.metadata({ examples: [true] }),
            ),
            v.any(),
          ]),
          is_externally_owned: v.pipe(
            v.boolean(),
            v.description(
              'Specifies if this folder is owned by a user outside of the\nauthenticated enterprise.',
            ),
            v.metadata({ examples: [true] }),
          ),
          metadata: v.intersect([
            v.pipe(
              v.record(
                v.string(),
                v.pipe(
                  v.record(v.string(), MetadataFullSchema),
                  v.description(
                    'A list of metadata instances, nested within key-value pairs of their `scope`\nand `templateKey`.',
                  ),
                  v.metadata({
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
                ),
              ),
              v.description(
                'A list of metadata instances, nested within key-value pairs of their `scope`\nand `templateKey`.\n\nTo access the metadata for a file or folder, first use the\nmetadata endpoints to determine the metadata templates available to your\nenterprise.\n\nThen use the `GET /files/:id` or `GET /folder/:id`\nendpoint with the `fields` query parameter to get\nthe metadata by ID.\n\nTo request a metadata instance for a particular `scope` and `templateKey`\nuse the following format for the `fields` parameter:\n`metadata.<scope>.<templateKey>`\n\nFor example, `?fields=metadata.enterprise_27335.marketingCollateral`.',
              ),
              v.metadata({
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
              }),
            ),
            v.pipe(
              v.any(),
              v.description(
                'An object containing the metadata instances that have been\nattached to this folder.\n\nEach metadata instance is uniquely identified by its `scope` and\n`templateKey`. There can only be one instance of any metadata\ntemplate attached to each folder. Each metadata instance is nested\nwithin an object with the `templateKey` as the key, which again\nitself is nested in an object with the `scope` as the key.',
              ),
            ),
          ]),
          is_collaboration_restricted_to_enterprise: v.intersect([
            v.pipe(
              v.boolean(),
              v.description(
                'Specifies if new invites to this folder are restricted to users\nwithin the enterprise. This does not affect existing\ncollaborations.',
              ),
              v.metadata({ examples: [true] }),
            ),
            v.any(),
          ]),
          allowed_shared_link_access_levels: v.pipe(
            v.array(
              v.pipe(
                v.picklist(['open', 'company', 'collaborators']),
                v.description('The access level for a shared link.'),
                v.metadata({ examples: ['open'] }),
              ),
            ),
            v.description(
              'The shared link access levels the authenticated user is allowed to\nuse when creating or updating a shared link for this folder.\n\nThe list depends on item policy and user authorization. For some\nfolders, like the root folder, this is always empty as sharing is\nnot allowed at that level.',
            ),
            v.metadata({ examples: [['open']] }),
          ),
          allowed_invitee_roles: v.pipe(
            v.array(
              v.picklist([
                'editor',
                'viewer',
                'previewer',
                'uploader',
                'previewer uploader',
                'viewer uploader',
                'co-owner',
              ]),
            ),
            v.description(
              'A list of the types of roles that user can be invited at\nwhen sharing this folder.',
            ),
            v.metadata({ examples: [['editor']] }),
          ),
          watermark_info: v.intersect([
            v.pipe(
              v.partial(
                v.object({
                  is_watermarked: v.pipe(
                    v.boolean(),
                    v.description('Specifies if this item has a watermark applied.'),
                    v.metadata({ examples: [true] }),
                  ),
                  is_watermark_inherited: v.pipe(
                    v.boolean(),
                    v.description(
                      'Specifies if the watermark is inherited from any parent folder in the hierarchy.',
                    ),
                    v.metadata({ examples: [false] }),
                  ),
                  is_watermarked_by_access_policy: v.pipe(
                    v.boolean(),
                    v.description('Specifies if the watermark is enforced by an access policy.'),
                    v.metadata({ examples: [false] }),
                  ),
                }),
              ),
              v.description('Details about the watermark applied to this item.'),
            ),
            v.pipe(v.any(), v.description('Details about the watermark applied to this folder.')),
            v.any(),
          ]),
          is_accessible_via_shared_link: v.pipe(
            v.boolean(),
            v.description(
              'Specifies if the folder can be accessed\nwith the direct shared link or a shared link\nto a parent folder.',
            ),
            v.metadata({ examples: [true] }),
          ),
          can_non_owners_view_collaborators: v.pipe(
            v.boolean(),
            v.description(
              'Specifies if collaborators who are not owners\nof this folder are restricted from viewing other\ncollaborations on this folder.\n\nIt also restricts non-owners from inviting new\ncollaborators.',
            ),
            v.metadata({ examples: [true] }),
          ),
          classification: v.nullable(
            v.intersect([
              v.pipe(
                v.partial(
                  v.object({
                    name: v.pipe(
                      v.string(),
                      v.description('The name of the classification.'),
                      v.metadata({ examples: ['Top Secret'] }),
                    ),
                    definition: v.pipe(
                      v.string(),
                      v.description('An explanation of the meaning of this classification.'),
                      v.metadata({
                        examples: ['Content that should not be shared outside the company.'],
                      }),
                    ),
                    color: v.pipe(
                      v.string(),
                      v.description(
                        'The color that is used to display the\nclassification label in a user-interface. Colors are defined by the admin\nor co-admin who created the classification in the Box web app.',
                      ),
                      v.metadata({ examples: ['#FF0000'] }),
                    ),
                  }),
                ),
                v.description('The classification applied to an item.'),
              ),
              v.pipe(
                v.any(),
                v.description('Details about the classification applied to this folder.'),
              ),
            ]),
          ),
          is_associated_with_app_item: v.pipe(
            v.boolean(),
            v.description(
              'This field will return true if the folder or any ancestor of the\nfolder is associated with at least one app item. Note that this will\nreturn true even if the context user does not have access to the\napp item(s) associated with the folder.',
            ),
            v.metadata({ examples: [true] }),
          ),
          collections: v.pipe(
            v.array(CollectionSchema),
            v.description(
              'The collections that this folder belongs to.\n\nFor more information, see the\n[collections guide](https://developer.box.com/guides/collections).',
            ),
          ),
        }),
      ),
    ]),
    v.description(
      'A full representation of a folder, as can be returned from any\nfolder API endpoints by default.',
    ),
  ),
  v.metadata({ ref: 'Folder--Full' }),
)

export type FolderFull = v.InferOutput<typeof FolderFullSchema>

export const FolderLockSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        folder: v.intersect([
          FolderMiniSchema,
          v.pipe(v.any(), v.description('The folder that the lock applies to.')),
        ]),
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for this folder lock.'),
          v.metadata({ examples: ['12345678'] }),
        ),
        type: v.pipe(
          v.string(),
          v.description('The object type, always `folder_lock`.'),
          v.metadata({ examples: ['folder_lock'] }),
        ),
        created_by: v.intersect([
          UserBaseSchema,
          v.pipe(v.any(), v.description('The user or group that created the lock.')),
        ]),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the folder lock object was created.'),
          v.metadata({ examples: ['2020-09-14T23:12:53Z'] }),
        ),
        locked_operations: v.pipe(
          v.object({
            move: v.pipe(
              v.boolean(),
              v.description('Whether moving the folder is restricted.'),
              v.metadata({ examples: [true] }),
            ),
            delete: v.pipe(
              v.boolean(),
              v.description('Whether deleting the folder is restricted.'),
              v.metadata({ examples: [true] }),
            ),
          }),
          v.description(
            'The operations that have been locked. Currently the `move`\nand `delete` operations cannot be locked separately, and both need to be\nset to `true`.',
          ),
        ),
        lock_type: v.pipe(
          v.string(),
          v.description('The lock type, always `freeze`.'),
          v.metadata({ examples: ['freeze'] }),
        ),
      }),
    ),
    v.description(
      'Folder locks define access restrictions placed by folder owners\nto prevent specific folders from being moved or deleted.',
    ),
  ),
  v.metadata({ ref: 'FolderLock' }),
)

export type FolderLock = v.InferOutput<typeof FolderLockSchema>

export const FolderLocksSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        entries: v.pipe(v.array(FolderLockSchema), v.description('A list of folder locks.')),
        limit: v.pipe(
          v.string(),
          v.description(
            'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          ),
          v.metadata({ examples: ['1000'] }),
        ),
        next_marker: v.pipe(
          v.nullable(v.string()),
          v.description('The marker for the start of the next page of results.'),
          v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
        ),
      }),
    ),
    v.description('A list of folder locks.'),
  ),
  v.metadata({ ref: 'FolderLocks' }),
)

export type FolderLocks = v.InferOutput<typeof FolderLocksSchema>

export const FolderReferenceSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('folder'),
        v.description('The value will always be `folder`.'),
        v.metadata({ examples: ['folder'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('ID of the folder.'),
        v.metadata({ examples: ['42037322'] }),
      ),
    }),
    v.description('Folder reference.'),
  ),
  v.metadata({ ref: 'FolderReference' }),
)

export type FolderReference = v.InferOutput<typeof FolderReferenceSchema>

export const GroupSchema = v.pipe(
  v.pipe(
    v.intersect([
      GroupMiniSchema,
      v.partial(
        v.object({
          created_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When the group object was created.'),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
          modified_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When the group object was last modified.'),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
        }),
      ),
    ]),
    v.description(
      'A standard representation of a group, as returned from any\ngroup API endpoints by default.',
    ),
  ),
  v.metadata({ ref: 'Group' }),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const GroupFullSchema = v.pipe(
  v.pipe(
    v.intersect([
      GroupSchema,
      v.partial(
        v.object({
          provenance: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description(
              'Keeps track of which external source this group is\ncoming from (e.g. "Active Directory", "Google Groups",\n"Facebook Groups").  Setting this will\nalso prevent Box users from editing the group name\nand its members directly via the Box web application.\nThis is desirable for one-way syncing of groups.',
            ),
            v.metadata({ examples: ['Active Directory'] }),
          ),
          external_sync_identifier: v.pipe(
            v.string(),
            v.description(
              'An arbitrary identifier that can be used by\nexternal group sync tools to link this Box Group to\nan external group. Example values of this field\ncould be an Active Directory Object ID or a Google\nGroup ID.  We recommend you use of this field in\norder to avoid issues when group names are updated in\neither Box or external systems.',
            ),
            v.metadata({ examples: ['AD:123456'] }),
          ),
          description: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Human readable description of the group.'),
            v.metadata({ examples: ['Support Group - as imported from Active Directory'] }),
          ),
          invitability_level: v.pipe(
            v.picklist(['admins_only', 'admins_and_members', 'all_managed_users']),
            v.description(
              "Specifies who can invite the group to collaborate\non items.\n\nWhen set to `admins_only` the enterprise admin, co-admins,\nand the group's admin can invite the group.\n\nWhen set to `admins_and_members` all the admins listed\nabove and group members can invite the group.\n\nWhen set to `all_managed_users` all managed users in the\nenterprise can invite the group.",
            ),
            v.metadata({ examples: ['admins_only'] }),
          ),
          member_viewability_level: v.pipe(
            v.picklist(['admins_only', 'admins_and_members', 'all_managed_users']),
            v.description(
              "Specifies who can view the members of the group\n(Get Memberships for Group).\n\n* `admins_only` - the enterprise admin, co-admins, group's\n  group admin.\n* `admins_and_members` - all admins and group members.\n* `all_managed_users` - all managed users in the\n  enterprise.",
            ),
            v.metadata({ examples: ['admins_only'] }),
          ),
          permissions: v.intersect([
            v.pipe(
              v.partial(
                v.object({
                  can_invite_as_collaborator: v.pipe(
                    v.boolean(),
                    v.description(
                      'Specifies if the user can invite the group to collaborate on any items.',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                }),
              ),
              v.description('The permissions that the authenticated user has for a group.'),
            ),
            v.pipe(
              v.any(),
              v.description('Describes the permissions that the current user has\nfor this group.'),
            ),
          ]),
        }),
      ),
    ]),
    v.description(
      'Groups contain a set of users, and can be used in place of\nusers in some operations, such as collaborations.',
    ),
  ),
  v.metadata({ ref: 'Group--Full' }),
)

export type GroupFull = v.InferOutput<typeof GroupFullSchema>

export const GroupMembershipSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for this group membership.'),
          v.metadata({ examples: ['11446498'] }),
        ),
        type: v.pipe(
          v.literal('group_membership'),
          v.description('The value will always be `group_membership`.'),
          v.metadata({ examples: ['group_membership'] }),
        ),
        user: v.intersect([
          UserMiniSchema,
          v.pipe(v.any(), v.description('The user that the membership applies to.')),
        ]),
        group: v.intersect([
          GroupMiniSchema,
          v.pipe(v.any(), v.description('The group that the membership applies to.')),
        ]),
        role: v.pipe(
          v.picklist(['member', 'admin']),
          v.description('The role of the user in the group.'),
          v.metadata({ examples: ['member'] }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time this membership was created.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        modified_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time this membership was last modified.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
      }),
    ),
    v.description('Membership is used to signify that a user is part of a\ngroup.'),
  ),
  v.metadata({ ref: 'GroupMembership' }),
)

export type GroupMembership = v.InferOutput<typeof GroupMembershipSchema>

export const GroupMembershipsSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
            total_count: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
              ),
              v.metadata({ examples: [5000] }),
            ),
            limit: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              ),
              v.metadata({ examples: [1000] }),
            ),
            offset: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
              ),
              v.metadata({ examples: [2000] }),
            ),
            order: v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.object({
                      by: v.pipe(
                        v.string(),
                        v.description('The field to order by.'),
                        v.metadata({ examples: ['type'] }),
                      ),
                      direction: v.pipe(
                        v.picklist(['ASC', 'DESC']),
                        v.description('The direction to order by, either ascending or descending.'),
                        v.metadata({ examples: ['ASC'] }),
                      ),
                    }),
                  ),
                  v.description('The order in which a pagination is ordered.'),
                ),
              ),
              v.description(
                'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
              ),
            ),
          }),
        ),
        v.description('The part of an API response that describes pagination.'),
      ),
      v.partial(
        v.object({
          entries: v.pipe(
            v.array(GroupMembershipSchema),
            v.description('A list of group memberships.'),
          ),
        }),
      ),
    ]),
    v.description('A list of group memberships.'),
  ),
  v.metadata({ ref: 'GroupMemberships' }),
)

export type GroupMemberships = v.InferOutput<typeof GroupMembershipsSchema>

export const GroupsSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
            total_count: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
              ),
              v.metadata({ examples: [5000] }),
            ),
            limit: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              ),
              v.metadata({ examples: [1000] }),
            ),
            offset: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
              ),
              v.metadata({ examples: [2000] }),
            ),
            order: v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.object({
                      by: v.pipe(
                        v.string(),
                        v.description('The field to order by.'),
                        v.metadata({ examples: ['type'] }),
                      ),
                      direction: v.pipe(
                        v.picklist(['ASC', 'DESC']),
                        v.description('The direction to order by, either ascending or descending.'),
                        v.metadata({ examples: ['ASC'] }),
                      ),
                    }),
                  ),
                  v.description('The order in which a pagination is ordered.'),
                ),
              ),
              v.description(
                'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
              ),
            ),
          }),
        ),
        v.description('The part of an API response that describes pagination.'),
      ),
      v.partial(
        v.object({ entries: v.pipe(v.array(GroupFullSchema), v.description('A list of groups.')) }),
      ),
    ]),
    v.description('A list of groups.'),
  ),
  v.metadata({ ref: 'Groups' }),
)

export type Groups = v.InferOutput<typeof GroupsSchema>

export const IntegrationMappingBaseSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'A unique identifier of a folder mapping\n(part of a composite key together\nwith `integration_type`).',
        ),
        v.metadata({ examples: ['12345'] }),
      ),
      type: v.pipe(
        v.literal('integration_mapping'),
        v.description('Mapping type.'),
        v.metadata({ examples: ['integration_mapping'] }),
      ),
    }),
    v.description('A base representation of an\nintegration mapping object.'),
  ),
  v.metadata({ ref: 'IntegrationMappingBase' }),
)

export type IntegrationMappingBase = v.InferOutput<typeof IntegrationMappingBaseSchema>

export const IntegrationMappingSlackOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        is_access_management_disabled: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether or not channel member\naccess to the underlying box item\nshould be automatically managed.\nDepending on type of channel, access is managed\nthrough creating collaborations or shared links.',
          ),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
    v.description('The schema for an integration mapping options object for Slack type.'),
  ),
  v.metadata({ ref: 'IntegrationMappingSlackOptions' }),
)

export type IntegrationMappingSlackOptions = v.InferOutput<
  typeof IntegrationMappingSlackOptionsSchema
>

export const UserIntegrationMappingsSchema = v.pipe(
  v.pipe(
    v.intersect([
      UserBaseSchema,
      v.partial(
        v.object({
          name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('The display name of this user.'),
            v.metadata({ examples: ['Aaron Levie'] }),
          ),
          login: v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('The primary email address of this user.'),
            v.metadata({ examples: ['ceo@example.com'] }),
          ),
        }),
      ),
    ]),
    v.description(
      'A user representation for integration mappings\nAPI purposes. Fields name and login are not required.',
    ),
  ),
  v.metadata({ ref: 'UserIntegrationMappings' }),
)

export type UserIntegrationMappings = v.InferOutput<typeof UserIntegrationMappingsSchema>

export const IntegrationMappingPartnerItemSlackSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('channel'),
        v.description('Type of the mapped item referenced in `id`.'),
        v.metadata({ examples: ['channel'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('ID of the mapped item (of type referenced in `type`).'),
        v.metadata({ examples: ['C12378991223'] }),
      ),
      slack_workspace_id: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'ID of the Slack workspace with which the item is associated. Use this parameter if Box for Slack is installed at a workspace level. Do not use `slack_org_id` at the same time.',
          ),
          v.metadata({ examples: ['T12352314'] }),
        ),
      ),
      slack_org_id: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'ID of the Slack org with which the item is associated. Use this parameter if Box for Slack is installed at the org level. Do not use `slack_workspace_id` at the same time.',
          ),
          v.metadata({ examples: ['E1234567'] }),
        ),
      ),
    }),
    v.description(
      'The schema for an integration mapping mapped item object for type Slack.\n\nDepending if Box for Slack is installed at the org or workspace level,\nprovide **either** `slack_org_id` **or** `slack_workspace_id`.\nDo not use both parameters at the same time.',
    ),
  ),
  v.metadata({ ref: 'IntegrationMappingPartnerItemSlack' }),
)

export type IntegrationMappingPartnerItemSlack = v.InferOutput<
  typeof IntegrationMappingPartnerItemSlackSchema
>

export const IntegrationMappingSchema = v.pipe(
  v.pipe(
    v.intersect([
      IntegrationMappingBaseSchema,
      v.partial(
        v.object({
          integration_type: v.pipe(
            v.literal('slack'),
            v.description(
              'Identifies the Box partner app,\nwith which the mapping is associated.\nCurrently only supports Slack.\n(part of the composite key together with `id`).',
            ),
            v.metadata({ examples: ['slack'] }),
          ),
          is_manually_created: v.pipe(
            v.boolean(),
            v.description(
              'Identifies whether the mapping has\nbeen manually set\n(as opposed to being automatically created).',
            ),
            v.metadata({ examples: [true] }),
          ),
          options: IntegrationMappingSlackOptionsSchema,
          created_by: v.pipe(
            UserIntegrationMappingsSchema,
            v.description('An object representing the user who\ncreated the integration mapping.'),
          ),
          modified_by: v.pipe(
            UserIntegrationMappingsSchema,
            v.description('The user who\nlast modified the integration mapping.'),
          ),
          partner_item: v.pipe(
            IntegrationMappingPartnerItemSlackSchema,
            v.description('Mapped item object for Slack.'),
            v.metadata({
              examples: [{ id: 'C12378991223', type: 'channel', slack_org_id: 'E1234567' }],
            }),
          ),
          box_item: v.pipe(
            FolderMiniSchema,
            v.description(
              'The Box folder, to which the object from the\npartner app domain (referenced in `partner_item_id`) is mapped.',
            ),
          ),
          created_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When the integration mapping object was created.'),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
          modified_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When the integration mapping object was last modified.'),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
        }),
      ),
    ]),
    v.description('A Slack specific representation of an integration\nmapping object.'),
  ),
  v.metadata({ ref: 'IntegrationMapping' }),
)

export type IntegrationMapping = v.InferOutput<typeof IntegrationMappingSchema>

export const IntegrationMappingBoxItemSlackSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('folder'),
        v.description('Type of the mapped item referenced in `id`.'),
        v.metadata({ examples: ['folder'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('ID of the mapped item (of type referenced in `type`).'),
        v.metadata({ examples: ['1234567891'] }),
      ),
    }),
    v.description('The schema for an integration mapping Box item object for type Slack.'),
  ),
  v.metadata({ ref: 'IntegrationMappingBoxItemSlack' }),
)

export type IntegrationMappingBoxItemSlack = v.InferOutput<
  typeof IntegrationMappingBoxItemSlackSchema
>

export const IntegrationMappingPartnerItemTeamsSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.picklist(['channel', 'team']),
        v.description('Type of the mapped item referenced in `id`.'),
        v.metadata({ examples: ['channel'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('ID of the mapped item (of type referenced in `type`).'),
        v.metadata({ examples: ['19%ABCD-Avgfggkggyftdtfgghjhkhkhh%40thread:tacv2'] }),
      ),
      tenant_id: v.pipe(
        v.string(),
        v.description('ID of the tenant that is registered with Microsoft Teams.'),
        v.metadata({ examples: ['abcd-defg-1235-7890'] }),
      ),
    }),
    v.description('The schema for an integration mapping mapped item object for type Teams.'),
  ),
  v.metadata({ ref: 'IntegrationMappingPartnerItemTeams' }),
)

export type IntegrationMappingPartnerItemTeams = v.InferOutput<
  typeof IntegrationMappingPartnerItemTeamsSchema
>

export const IntegrationMappingPartnerItemTeamsCreateRequestSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.picklist(['channel', 'team']),
        v.description('Type of the mapped item referenced in `id`.'),
        v.metadata({ examples: ['channel'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('ID of the mapped item (of type referenced in `type`).'),
        v.metadata({ examples: ['19%ABCD-Avgfggkggyftdtfgghjhkhkhh%40thread:tacv2'] }),
      ),
      tenant_id: v.pipe(
        v.string(),
        v.description('ID of the tenant that is registered with Microsoft Teams.'),
        v.metadata({ examples: ['abcd-defg-1235-7890'] }),
      ),
      team_id: v.pipe(
        v.string(),
        v.description('ID of the team that is registered with Microsoft Teams.'),
        v.metadata({ examples: ['hjgjgjg-bhhj-564a-b643-hghgj685u'] }),
      ),
    }),
    v.description('The schema for an integration mapping mapped item object for type Teams.'),
  ),
  v.metadata({ ref: 'IntegrationMappingPartnerItemTeamsCreateRequest' }),
)

export type IntegrationMappingPartnerItemTeamsCreateRequest = v.InferOutput<
  typeof IntegrationMappingPartnerItemTeamsCreateRequestSchema
>

export const IntegrationMappingsSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
            limit: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              ),
              v.metadata({ examples: [1000] }),
            ),
            next_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the next page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
            ),
          }),
        ),
        v.description('The part of an API response that describes marker\nbased pagination.'),
      ),
      v.partial(
        v.object({
          entries: v.pipe(
            v.array(IntegrationMappingSchema),
            v.description('A list of integration mappings.'),
          ),
        }),
      ),
    ]),
    v.description('A list of integration mapping\nobjects.'),
  ),
  v.metadata({ ref: 'IntegrationMappings' }),
)

export type IntegrationMappings = v.InferOutput<typeof IntegrationMappingsSchema>

export const IntegrationMappingSlackCreateRequestSchema = v.pipe(
  v.pipe(
    v.object({
      partner_item: IntegrationMappingPartnerItemSlackSchema,
      box_item: IntegrationMappingBoxItemSlackSchema,
      options: v.optional(IntegrationMappingSlackOptionsSchema),
    }),
    v.description('A request to create a Slack Integration Mapping object.'),
  ),
  v.metadata({ ref: 'IntegrationMappingSlackCreateRequest' }),
)

export type IntegrationMappingSlackCreateRequest = v.InferOutput<
  typeof IntegrationMappingSlackCreateRequestSchema
>

export const IntegrationMappingTeamsSchema = v.pipe(
  v.pipe(
    v.intersect([
      IntegrationMappingBaseSchema,
      v.partial(
        v.object({
          integration_type: v.pipe(
            v.literal('teams'),
            v.description(
              'Identifies the Box partner app,\nwith which the mapping is associated.\nSupports Slack and Teams.\n(part of the composite key together with `id`).',
            ),
            v.metadata({ examples: ['teams'] }),
          ),
          is_overridden_by_manual_mapping: v.pipe(
            v.boolean(),
            v.description(
              'Identifies whether the mapping has\nbeen manually set by the team owner from UI for channels\n(as opposed to being automatically created).',
            ),
            v.metadata({ examples: [true] }),
          ),
          partner_item: v.pipe(
            IntegrationMappingPartnerItemTeamsSchema,
            v.description('Mapped item object for Teams.'),
            v.metadata({
              examples: [
                {
                  id: '19%3ABCD-Avgfggkggyftdtfgghjhkhkhh%40thread:tacv2',
                  type: 'channel',
                  tenant_id: 'E1234567',
                  team_id: 'hjgjgjg-bhhj-564a-b643-hghgj685u',
                },
              ],
            }),
          ),
          box_item: v.intersect([
            FolderReferenceSchema,
            v.pipe(
              v.any(),
              v.description(
                'The Box folder, to which the object from the\npartner app domain (referenced in `partner_item_id`) is mapped.',
              ),
            ),
          ]),
          created_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When the integration mapping object was created.'),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
          modified_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When the integration mapping object was last modified.'),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
        }),
      ),
    ]),
    v.description('A Microsoft Teams specific representation of an integration\nmapping object.'),
  ),
  v.metadata({ ref: 'IntegrationMappingTeams' }),
)

export type IntegrationMappingTeams = v.InferOutput<typeof IntegrationMappingTeamsSchema>

export const IntegrationMappingsTeamsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        entries: v.pipe(
          v.array(IntegrationMappingTeamsSchema),
          v.description('A list of integration mappings.'),
        ),
      }),
    ),
    v.description('A list of integration mapping\nobjects.'),
  ),
  v.metadata({ ref: 'IntegrationMappingsTeams' }),
)

export type IntegrationMappingsTeams = v.InferOutput<typeof IntegrationMappingsTeamsSchema>

export const IntegrationMappingTeamsCreateRequestSchema = v.pipe(
  v.pipe(
    v.object({
      partner_item: IntegrationMappingPartnerItemTeamsCreateRequestSchema,
      box_item: v.intersect([
        FolderReferenceSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Box folder, to which the object from the\npartner app domain (referenced in `partner_item_id`) is mapped.',
          ),
        ),
      ]),
    }),
    v.description('A request to create a Teams Integration Mapping object.'),
  ),
  v.metadata({ ref: 'IntegrationMappingTeamsCreateRequest' }),
)

export type IntegrationMappingTeamsCreateRequest = v.InferOutput<
  typeof IntegrationMappingTeamsCreateRequestSchema
>

export const InviteSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this invite.'),
        v.metadata({ examples: ['11446498'] }),
      ),
      type: v.pipe(
        v.literal('invite'),
        v.description('The value will always be `invite`.'),
        v.metadata({ examples: ['invite'] }),
      ),
      invited_to: v.optional(
        v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('The unique identifier for this enterprise.'),
                v.metadata({ examples: ['11446498'] }),
              ),
              type: v.pipe(
                v.literal('enterprise'),
                v.description('The value will always be `enterprise`.'),
                v.metadata({ examples: ['enterprise'] }),
              ),
              name: v.pipe(
                v.string(),
                v.description('The name of the enterprise.'),
                v.metadata({ examples: ['Acme Inc.'] }),
              ),
            }),
          ),
          v.description('A representation of a Box enterprise.'),
        ),
      ),
      actionable_by: v.optional(UserMiniSchema),
      invited_by: v.optional(UserMiniSchema),
      status: v.optional(
        v.pipe(
          v.string(),
          v.description('The status of the invite.'),
          v.metadata({ examples: ['pending'] }),
        ),
      ),
      created_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the invite was created.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
      ),
      modified_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the invite was modified.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
      ),
      auto_roll_in_at: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'The date and time when the user is added to the enterprise\nautomatically, or `null` if the user has to accept the invite.',
          ),
          v.metadata({ examples: ['2012-12-26T00:00:00-08:00'] }),
        ),
      ),
      is_auto_roll_in: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether the user is added to the enterprise automatically, without\nhaving to accept the invite. When `true`, `auto_roll_in_at` contains\nthe date and time of the roll-in.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
    }),
    v.description('An invite for a user to an enterprise.'),
  ),
  v.metadata({ ref: 'Invite' }),
)

export type Invite = v.InferOutput<typeof InviteSchema>

export const ItemsOffsetPaginatedSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
            total_count: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
              ),
              v.metadata({ examples: [5000] }),
            ),
            limit: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              ),
              v.metadata({ examples: [1000] }),
            ),
            offset: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
              ),
              v.metadata({ examples: [2000] }),
            ),
            order: v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.object({
                      by: v.pipe(
                        v.string(),
                        v.description('The field to order by.'),
                        v.metadata({ examples: ['type'] }),
                      ),
                      direction: v.pipe(
                        v.picklist(['ASC', 'DESC']),
                        v.description('The direction to order by, either ascending or descending.'),
                        v.metadata({ examples: ['ASC'] }),
                      ),
                    }),
                  ),
                  v.description('The order in which a pagination is ordered.'),
                ),
              ),
              v.description(
                'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
              ),
            ),
          }),
        ),
        v.description('The part of an API response that describes pagination.'),
      ),
      v.partial(
        v.object({
          entries: v.pipe(v.array(ItemSchema), v.description('The items in this collection.')),
        }),
      ),
    ]),
    v.description('A list of files, folders, and web links in\ntheir mini representation.'),
  ),
  v.metadata({ ref: 'ItemsOffsetPaginated' }),
)

export type ItemsOffsetPaginated = v.InferOutput<typeof ItemsOffsetPaginatedSchema>

export const KeywordSkillCardSchema = v.pipe(
  v.pipe(
    v.object({
      created_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The optional date and time this card was created at.'),
          v.metadata({ examples: ['2018-04-13T13:53:23-07:00'] }),
        ),
      ),
      type: v.pipe(
        v.literal('skill_card'),
        v.description('The value will always be `skill_card`.'),
        v.metadata({ examples: ['skill_card'] }),
      ),
      skill_card_type: v.pipe(
        v.literal('keyword'),
        v.description('The value will always be `keyword`.'),
        v.metadata({ examples: ['keyword'] }),
      ),
      skill_card_title: v.optional(
        v.pipe(
          v.object({
            code: v.optional(
              v.pipe(
                v.string(),
                v.description('An optional identifier for the title.'),
                v.metadata({ examples: ['labels'] }),
              ),
            ),
            message: v.pipe(
              v.string(),
              v.description('The actual title to show in the UI.'),
              v.metadata({ examples: ['Labels'] }),
            ),
          }),
          v.description('The title of the card.'),
        ),
      ),
      skill: v.pipe(
        v.object({
          type: v.pipe(
            v.literal('service'),
            v.description('The value will always be `service`.'),
            v.metadata({ examples: ['service'] }),
          ),
          id: v.pipe(
            v.string(),
            v.description(
              'A custom identifier that represent the service that\napplied this metadata.',
            ),
            v.metadata({ examples: ['image-recognition-service'] }),
          ),
        }),
        v.description('The service that applied this metadata.'),
      ),
      invocation: v.pipe(
        v.object({
          type: v.pipe(
            v.literal('skill_invocation'),
            v.description('The value will always be `skill_invocation`.'),
            v.metadata({ examples: ['skill_invocation'] }),
          ),
          id: v.pipe(
            v.string(),
            v.description(
              'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
            ),
            v.metadata({ examples: ['image-recognition-service-123'] }),
          ),
        }),
        v.description(
          'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
        ),
      ),
      entries: v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                text: v.pipe(
                  v.string(),
                  v.description('The text of the keyword.'),
                  v.metadata({ examples: ['keyword1'] }),
                ),
              }),
            ),
            v.description('An entry in the `entries` attribute of a metadata card.'),
          ),
        ),
        v.description('A list of entries in the metadata card.'),
      ),
    }),
    v.description('A skill card that contains a set of keywords.'),
  ),
  v.metadata({ ref: 'KeywordSkillCard' }),
)

export type KeywordSkillCard = v.InferOutput<typeof KeywordSkillCardSchema>

export const LegalHoldPolicySchema = v.pipe(
  v.pipe(
    v.intersect([
      LegalHoldPolicyMiniSchema,
      v.partial(
        v.object({
          policy_name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(254)),
            v.description('Name of the legal hold policy.'),
            v.metadata({ examples: ['Policy 4'] }),
          ),
          description: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(500)),
            v.description(
              'Description of the legal hold policy. Optional\nproperty with a 500 character limit.',
            ),
            v.metadata({ examples: ['Postman created policy'] }),
          ),
          status: v.pipe(
            v.picklist(['active', 'applying', 'releasing', 'released']),
            v.description(
              "Possible values:\n* 'active' - the policy is not in a transition state.\n* 'applying' - that the policy is in the process of\n  being applied.\n* 'releasing' - that the process is in the process\n  of being released.\n* 'released' - the policy is no longer active.",
            ),
            v.metadata({ examples: ['active'] }),
          ),
          assignment_counts: v.pipe(
            v.partial(
              v.object({
                user: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description(
                    'The number of users this policy is applied to with the `access` type assignment.',
                  ),
                  v.metadata({ examples: [1] }),
                ),
                folder: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('The number of folders this policy is applied to.'),
                  v.metadata({ examples: [2] }),
                ),
                file: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('The number of files this policy is applied to.'),
                  v.metadata({ examples: [3] }),
                ),
                file_version: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('The number of file versions this policy is applied to.'),
                  v.metadata({ examples: [4] }),
                ),
                ownership: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description(
                    'The number of users this policy is applied to with the `ownership` type assignment.',
                  ),
                  v.metadata({ examples: [5] }),
                ),
                interactions: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description(
                    'The number of users this policy is applied to with the `interactions` type assignment.',
                  ),
                  v.metadata({ examples: [6] }),
                ),
                metadata_template: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('The number of metadata templates this policy is applied to.'),
                  v.metadata({ examples: [1] }),
                ),
              }),
            ),
            v.description('Counts of assignments within a legal hold policy by item type.'),
          ),
          created_by: v.intersect([
            UserMiniSchema,
            v.pipe(v.any(), v.description('The user who created the legal hold policy object.')),
          ]),
          created_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When the legal hold policy object was created.'),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
          modified_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'When the legal hold policy object was modified.\nDoes not update when assignments are added or removed.',
            ),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
          deleted_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "When the policy release request was sent. (Because\nit can take time for a policy to fully delete, this\nisn't quite the same time that the policy is fully deleted).\n\nIf `null`, the policy was not deleted.",
            ),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
          filter_started_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'User-specified, optional date filter applies to\nCustodian assignments only.',
            ),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
          filter_ended_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'User-specified, optional date filter applies to\nCustodian assignments only.',
            ),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
          release_notes: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(500)),
            v.description('Optional notes about why the policy was created.'),
            v.metadata({ examples: ['Example'] }),
          ),
        }),
      ),
    ]),
    v.description(
      'Legal Hold Policy information describes the basic\ncharacteristics of the Policy, such as name, description,\nand filter dates.',
    ),
  ),
  v.metadata({ ref: 'LegalHoldPolicy' }),
)

export type LegalHoldPolicy = v.InferOutput<typeof LegalHoldPolicySchema>

export const LegalHoldPoliciesSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
            limit: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              ),
              v.metadata({ examples: [1000] }),
            ),
            next_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the next page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
            ),
            prev_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the previous page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'] }),
            ),
          }),
        ),
        v.description('The part of an API response that describes marker\nbased pagination.'),
      ),
      v.partial(
        v.object({
          entries: v.pipe(
            v.array(LegalHoldPolicySchema),
            v.description('A list of legal hold policies.'),
          ),
        }),
      ),
    ]),
    v.description('A list of legal hold policies.'),
  ),
  v.metadata({ ref: 'LegalHoldPolicies' }),
)

export type LegalHoldPolicies = v.InferOutput<typeof LegalHoldPoliciesSchema>

export const LegalHoldPolicyAssignmentsSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
            limit: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              ),
              v.metadata({ examples: [1000] }),
            ),
            next_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the next page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
            ),
            prev_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the previous page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'] }),
            ),
          }),
        ),
        v.description('The part of an API response that describes marker\nbased pagination.'),
      ),
      v.partial(
        v.object({
          entries: v.pipe(
            v.array(LegalHoldPolicyAssignmentSchema),
            v.description('A list of legal hold\npolicy assignments.'),
          ),
        }),
      ),
    ]),
    v.description('A list of legal hold policies assignments.'),
  ),
  v.metadata({ ref: 'LegalHoldPolicyAssignments' }),
)

export type LegalHoldPolicyAssignments = v.InferOutput<typeof LegalHoldPolicyAssignmentsSchema>

export const MetadataCascadePolicySchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The ID of the metadata cascade policy object.'),
        v.metadata({ examples: ['6fd4ff89-8fc1-42cf-8b29-1890dedd26d7'] }),
      ),
      type: v.pipe(
        v.literal('metadata_cascade_policy'),
        v.description('The value will always be `metadata_cascade_policy`.'),
        v.metadata({ examples: ['metadata_cascade_policy'] }),
      ),
      owner_enterprise: v.optional(
        v.pipe(
          v.partial(
            v.object({
              type: v.pipe(
                v.literal('enterprise'),
                v.description('The value will always be `enterprise`.'),
                v.metadata({ examples: ['enterprise'] }),
              ),
              id: v.pipe(
                v.string(),
                v.description('The ID of the enterprise that owns the policy.'),
                v.metadata({ examples: ['690678'] }),
              ),
            }),
          ),
          v.description('The enterprise that owns this policy.'),
        ),
      ),
      parent: v.optional(
        v.pipe(
          v.partial(
            v.object({
              type: v.pipe(
                v.literal('folder'),
                v.description('The value will always be `folder`.'),
                v.metadata({ examples: ['folder'] }),
              ),
              id: v.pipe(
                v.string(),
                v.description('The ID of the folder the policy is applied to.'),
                v.metadata({ examples: ['1234567'] }),
              ),
            }),
          ),
          v.description('Represent the folder the policy is applied to.'),
        ),
      ),
      scope: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The scope of the metadata cascade policy can either be `global` or\n`enterprise_*`. The `global` scope is used for policies that are\navailable to any Box enterprise. The `enterprise_*` scope represents\npolicies that have been created within a specific enterprise, where `*`\nwill be the ID of that enterprise.',
          ),
          v.metadata({ examples: ['enterprise_123456'] }),
        ),
      ),
      templateKey: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The key of the template that is cascaded down to the folder's\nchildren.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: https://developer.box.com/reference/get-metadata-templates-enterprise\n[file]: https://developer.box.com/reference/get-files-id-metadata\n[folder]: https://developer.box.com/reference/get-folders-id-metadata",
          ),
          v.metadata({ examples: ['productInfo'] }),
        ),
      ),
    }),
    v.description(
      'A metadata cascade policy automatically applies a metadata template instance\nto all the files and folders within the targeted folder.',
    ),
  ),
  v.metadata({ ref: 'MetadataCascadePolicy' }),
)

export type MetadataCascadePolicy = v.InferOutput<typeof MetadataCascadePolicySchema>

export const MetadataCascadePoliciesSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
            limit: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              ),
              v.metadata({ examples: [1000] }),
            ),
            next_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the next page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
            ),
            prev_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the previous page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'] }),
            ),
          }),
        ),
        v.description('The part of an API response that describes marker\nbased pagination.'),
      ),
      v.partial(
        v.object({
          entries: v.pipe(
            v.array(MetadataCascadePolicySchema),
            v.description('A list of metadata cascade policies.'),
          ),
        }),
      ),
    ]),
    v.description('A list of metadata cascade policies.'),
  ),
  v.metadata({ ref: 'MetadataCascadePolicies' }),
)

export type MetadataCascadePolicies = v.InferOutput<typeof MetadataCascadePoliciesSchema>

export const MetadataErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        code: v.pipe(
          v.string(),
          v.description('A Box-specific error code.'),
          v.metadata({ examples: ['bad_request'] }),
        ),
        message: v.pipe(
          v.string(),
          v.description('A short message describing the error.'),
          v.metadata({
            examples: [
              'Encountered invalid value for template field key=someKey field type=properties',
            ],
          }),
        ),
        request_id: v.pipe(
          v.string(),
          v.description(
            'A unique identifier for this response, which can be used\nwhen contacting Box support.',
          ),
          v.metadata({ examples: ['abcdef123456'] }),
        ),
      }),
    ),
    v.description('A generic metadata operation error.'),
  ),
  v.metadata({ ref: 'MetadataError' }),
)

export type MetadataError = v.InferOutput<typeof MetadataErrorSchema>

export const MetadataFieldFilterDateRangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        lt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Specifies the (inclusive) upper bound for the metadata field\nvalue. The value of a field must be lower than (`lt`) or\nequal to this value for the search query to match this\ntemplate.',
          ),
          v.metadata({ examples: ['2017-08-01T00:00:00Z'] }),
        ),
        gt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Specifies the (inclusive) lower bound for the metadata field\nvalue. The value of a field must be greater than (`gt`) or\nequal to this value for the search query to match this\ntemplate.',
          ),
          v.metadata({ examples: ['2016-08-01T00:00:00Z'] }),
        ),
      }),
    ),
    v.description(
      'Specifies which `date` field on the template to filter the search\nresults by, specifying a range of dates that can match.',
    ),
  ),
  v.metadata({ ref: 'MetadataFieldFilterDateRange' }),
)

export type MetadataFieldFilterDateRange = v.InferOutput<typeof MetadataFieldFilterDateRangeSchema>

export const MetadataFieldFilterFloatRangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        lt: v.pipe(
          v.number(),
          v.description(
            'Specifies the (inclusive) upper bound for the metadata field\nvalue. The value of a field must be lower than (`lt`) or\nequal to this value for the search query to match this\ntemplate.',
          ),
          v.metadata({ examples: [200000] }),
        ),
        gt: v.pipe(
          v.number(),
          v.description(
            'Specifies the (inclusive) lower bound for the metadata field\nvalue. The value of a field must be greater than (`gt`) or\nequal to this value for the search query to match this\ntemplate.',
          ),
          v.metadata({ examples: [100000] }),
        ),
      }),
    ),
    v.description(
      'Specifies which `float` field on the template to filter the search\nresults by, specifying a range of values that can match.',
    ),
  ),
  v.metadata({ ref: 'MetadataFieldFilterFloatRange' }),
)

export type MetadataFieldFilterFloatRange = v.InferOutput<
  typeof MetadataFieldFilterFloatRangeSchema
>

export const MetadataFilterValueSchema = v.pipe(
  v.pipe(
    v.union([
      v.string(),
      v.number(),
      v.pipe(
        v.array(v.string()),
        v.description(
          'Specifies the values to match for a `multiSelect` metadata\nfield. When performing a search, the query will essentially\nperform an `OR` operation to match any template where any of\nthe provided values match this field.',
        ),
        v.metadata({ examples: [['online', 'enterprise']] }),
      ),
      MetadataFieldFilterFloatRangeSchema,
      MetadataFieldFilterDateRangeSchema,
    ]),
    v.description('A value of metadata filter.'),
  ),
  v.metadata({ ref: 'MetadataFilterValue' }),
)

export type MetadataFilterValue = v.InferOutput<typeof MetadataFilterValueSchema>

export const MetadataFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        scope: v.pipe(
          v.picklist(['global', 'enterprise', 'enterprise_{enterprise_id}']),
          v.description(
            'Specifies the scope of the template to filter search results by.\n\nThis will be `enterprise_{enterprise_id}` for templates defined\nfor use in this enterprise, and `global` for general templates\nthat are available to all enterprises using Box.',
          ),
          v.metadata({ examples: ['enterprise'] }),
        ),
        templateKey: v.pipe(
          v.string(),
          v.description(
            "The key of the template used to filter search results.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: https://developer.box.com/reference/get-metadata-templates-enterprise\n[file]: https://developer.box.com/reference/get-files-id-metadata\n[folder]: https://developer.box.com/reference/get-folders-id-metadata",
          ),
          v.metadata({ examples: ['contract'] }),
        ),
        filters: v.pipe(
          v.record(
            v.string(),
            v.intersect([
              MetadataFilterValueSchema,
              v.pipe(v.any(), v.metadata({ examples: ['online'] })),
              v.any(),
            ]),
          ),
          v.description(
            'Specifies which fields on the template to filter the search\nresults by. When more than one field is specified, the query\nperforms a logical `AND` to ensure that the instance of the\ntemplate matches each of the fields specified.',
          ),
          v.metadata({ examples: [{ category: 'online' }] }),
        ),
      }),
    ),
    v.description('A metadata template used to filter the search results.'),
  ),
  v.metadata({ ref: 'MetadataFilter' }),
)

export type MetadataFilter = v.InferOutput<typeof MetadataFilterSchema>

export const MetadataInstanceValueSchema = v.pipe(
  v.pipe(
    v.union([
      v.string(),
      v.pipe(v.number(), v.integer()),
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.array(v.string()),
    ]),
    v.description(
      'The value to be set or tested.\n\nRequired for `add`, `replace`, and `test` operations. For `add`,\nif the value exists already the previous value will be overwritten\nby the new value. For `replace`, the value must exist before\nreplacing.\n\nFor `test`, the existing value at the `path` location must match\nthe specified value.',
    ),
    v.metadata({ examples: ['reviewed'] }),
  ),
  v.metadata({ ref: 'MetadataInstanceValue' }),
)

export type MetadataInstanceValue = v.InferOutput<typeof MetadataInstanceValueSchema>

export const MetadataQuerySchema = v.pipe(
  v.pipe(
    v.object({
      from: v.pipe(
        v.string(),
        v.description(
          'Specifies the template used in the query. Must be in the form\n`scope.templateKey`. Not all templates can be used in this field,\nmost notably the built-in, Box-provided classification templates\ncan not be used in a query.',
        ),
        v.metadata({ examples: ['enterprise_123456.someTemplate'] }),
      ),
      query: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The query to perform. A query is a logical expression that is very similar\nto a SQL `SELECT` statement. Values in the search query can be turned into\nparameters specified in the `query_param` arguments list to prevent having\nto manually insert search values into the query string.\n\nFor example, a value of `:amount` would represent the `amount` value in\n`query_params` object.',
          ),
          v.metadata({ examples: ['value >= :amount'] }),
        ),
      ),
      query_params: v.optional(
        v.pipe(
          v.record(
            v.string(),
            v.intersect([
              v.any(),
              v.pipe(
                v.any(),
                v.description(
                  'The value for the argument being used in the metadata search.\n\nThe type of this parameter must match the type of the corresponding\nmetadata template field.',
                ),
              ),
              v.pipe(v.any(), v.metadata({ examples: ['100'] })),
            ]),
          ),
          v.description(
            'Set of arguments corresponding to the parameters specified in the\n`query`. The type of each parameter used in the `query_params` must match\nthe type of the corresponding metadata template field.',
          ),
          v.metadata({ examples: [{ amount: '100' }] }),
        ),
      ),
      ancestor_folder_id: v.pipe(
        v.string(),
        v.description(
          'The ID of the folder that you are restricting the query to. A\nvalue of zero will return results from all folders you have access\nto. A non-zero value will only return results found in the folder\ncorresponding to the ID or in any of its subfolders.',
        ),
        v.metadata({ examples: ['0'] }),
      ),
      order_by: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  field_key: v.pipe(
                    v.string(),
                    v.description(
                      'The metadata template field to order by.\n\nThe `field_key` represents the `key` value of a field from the\nmetadata template being searched for.',
                    ),
                    v.metadata({ examples: ['amount'] }),
                  ),
                  direction: v.pipe(
                    v.picklist(['ASC', 'DESC', 'asc', 'desc']),
                    v.description(
                      'The direction to order by, either ascending or descending.\n\nThe `ordering` direction must be the same for each item in the\narray.',
                    ),
                    v.metadata({ examples: ['asc'] }),
                  ),
                }),
              ),
              v.description(
                'An object representing one of the metadata template fields to sort the\nmetadata query results by.',
              ),
            ),
          ),
          v.description(
            'A list of template fields and directions to sort the metadata query\nresults by.\n\nThe ordering `direction` must be the same for each item in the array.',
          ),
        ),
      ),
      limit: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 100),
        v.description(
          'A value between 0 and 100 that indicates the maximum number of results\nto return for a single request. This only specifies a maximum\nboundary and will not guarantee the minimum number of results\nreturned.',
        ),
        v.metadata({ examples: [50] }),
      ),
      marker: v.optional(
        v.pipe(
          v.string(),
          v.description('Marker to use for requesting the next page.'),
          v.metadata({
            examples: [
              'AAAAAmVYB1FWec8GH6yWu2nwmanfMh07IyYInaa7DZDYjgO1H4KoLW29vPlLY173OKsci6h6xGh61gG73gnaxoS+o0BbI1/h6le6cikjlupVhASwJ2Cj0tOD9wlnrUMHHw3/ISf+uuACzrOMhN6d5fYrbidPzS6MdhJOejuYlvsg4tcBYzjauP3+VU51p77HFAIuObnJT0ff',
            ],
          }),
        ),
      ),
      fields: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'By default, this endpoint returns only the most basic info about the items for\nwhich the query matches. This attribute can be used to specify a list of\nadditional attributes to return for any item, including its metadata.\n\nThis attribute takes a list of item fields, metadata template identifiers,\nor metadata template field identifiers.\n\nFor example:\n\n* `created_by` will add the details of the user who created the item to\nthe response.\n* `metadata.<scope>.<templateKey>` will return the mini-representation\nof the metadata instance identified by the `scope` and `templateKey`.\n* `metadata.<scope>.<templateKey>.<field>` will return all the mini-representation\nof the metadata instance identified by the `scope` and `templateKey` plus\nthe field specified by the `field` name. Multiple fields for the same\n`scope` and `templateKey` can be defined.',
          ),
          v.metadata({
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
      ),
    }),
    v.description(
      'Create a search using SQL-like syntax to return items that match specific\nmetadata.',
    ),
  ),
  v.metadata({ ref: 'MetadataQuery' }),
)

export type MetadataQuery = v.InferOutput<typeof MetadataQuerySchema>

export const MetadataQueryResultItemSchema = v.pipe(
  v.pipe(
    v.union([FileFullSchema, FolderFullSchema]),
    v.description('The mini representation of a file or folder.'),
  ),
  v.metadata({ ref: 'MetadataQueryResultItem' }),
)

export type MetadataQueryResultItem = v.InferOutput<typeof MetadataQueryResultItemSchema>

export const MetadataQueryResultsSchema = v.pipe(
  v.pipe(
    v.object({
      entries: v.optional(
        v.pipe(
          v.array(MetadataQueryResultItemSchema),
          v.description(
            'The mini representation of the files and folders that match the search\nterms.\n\nBy default, this endpoint returns only the most basic info about the\nitems. To get additional fields for each item, including any of the\nmetadata, use the `fields` attribute in the query.',
          ),
        ),
      ),
      limit: v.pipe(
        v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          100n,
        ),
        v.description(
          'The limit that was used for this search. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
        ),
        v.metadata({ examples: [100] }),
      ),
      next_marker: v.optional(
        v.pipe(
          v.string(),
          v.description('The marker for the start of the next page of results.'),
          v.metadata({
            examples: [
              '0!-M7487OpVfBTNBV-XsQjU50gQFlbFFu5nArMWD7Ck61GH_Qo40M1S2xN5zWZPBzEjaQS1SOjJiQoo5BsXEl1bCVLRZ2pTqo4SKp9tyqzWQK2L51KR_nC1EgF5I_TJSFw7uO2Bx4HweGETOjh5_2oPSWw5iMkM-OvGApeR0lGFO48FDKoyzJyLgz5aogxoKd8VE09CesOOnTnmZvrW0puylDc-hFjY5YLmWFBKox3SOWiSDwKFkmZGNHyjEzza1nSwbZg6CYsAdGsDwGJhuCeTNsFzP5Mo5qx9wMloS0lSPuf2CcBInbIJzl2CKlXF3FvqhANttpm2nzdBTQRSoJyJnjVBpf4Q_HjV2eb4KIZBBlLy067UCVdv2AAWQFd5E2i6s1YiGRTtgMEZntOSUYD4IYLMWWm5Ra7ke_SP32SL3GSjbBQYIyCVQ..',
            ],
          }),
        ),
      ),
    }),
    v.description('A page of files and folders that matched the metadata query.'),
  ),
  v.metadata({ ref: 'MetadataQueryResults' }),
)

export type MetadataQueryResults = v.InferOutput<typeof MetadataQueryResultsSchema>

export const MetadatasSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        entries: v.pipe(
          v.array(MetadataSchema),
          v.description('A list of metadata instances, as applied to this file or folder.'),
        ),
        limit: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The limit that was used for this page of results.'),
          v.metadata({ examples: [100] }),
        ),
      }),
    ),
    v.description('A list of metadata instances that have been applied to a file or folder.'),
  ),
  v.metadata({ ref: 'Metadatas' }),
)

export type Metadatas = v.InferOutput<typeof MetadatasSchema>

export const MetadataTaxonomyLevelSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        displayName: v.pipe(
          v.string(),
          v.description('The display name of the level as it is shown to the user.'),
          v.metadata({ examples: ['Continent'] }),
        ),
        description: v.pipe(
          v.string(),
          v.description('A description of the level.'),
          v.metadata({ examples: ['Continent'] }),
        ),
        level: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'An index of the level within the taxonomy. Levels are indexed starting from 1.',
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    v.description(
      'A level in the metadata taxonomy represents a hierarchical category \nwithin the taxonomy structure.',
    ),
  ),
  v.metadata({ ref: 'MetadataTaxonomyLevel' }),
)

export type MetadataTaxonomyLevel = v.InferOutput<typeof MetadataTaxonomyLevelSchema>

export const MetadataTaxonomySchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('A unique identifier of the metadata taxonomy.'),
        v.metadata({ examples: ['822227e0-47a5-921b-88a8-494760b2e6d2'] }),
      ),
      key: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z_][-a-zA-Z0-9_]*$/), v.maxCodePoints(256)),
          v.description(
            'A unique identifier of the metadata taxonomy. The identifier must be unique within \nthe namespace to which it belongs.',
          ),
          v.metadata({ examples: ['geography'] }),
        ),
      ),
      displayName: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(4096)),
        v.description(
          'The display name of the metadata taxonomy. This can be seen in the Box web app.',
        ),
        v.metadata({ examples: ['Geography'] }),
      ),
      namespace: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(4096)),
        v.description('A namespace that the metadata taxonomy is associated with.'),
        v.metadata({ examples: ['enterprise_123456'] }),
      ),
      levels: v.optional(
        v.pipe(
          v.array(MetadataTaxonomyLevelSchema),
          v.description('Levels of the metadata taxonomy.'),
        ),
      ),
    }),
    v.description('A taxonomy object for metadata that can be used in metadata templates.'),
  ),
  v.metadata({ ref: 'MetadataTaxonomy' }),
)

export type MetadataTaxonomy = v.InferOutput<typeof MetadataTaxonomySchema>

export const MetadataTaxonomiesSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
            limit: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              ),
              v.metadata({ examples: [1000] }),
            ),
            next_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the next page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
            ),
            prev_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the previous page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'] }),
            ),
          }),
        ),
        v.description('The part of an API response that describes marker\nbased pagination.'),
      ),
      v.partial(
        v.object({
          entries: v.pipe(
            v.array(MetadataTaxonomySchema),
            v.description('A list of metadata taxonomies.'),
          ),
        }),
      ),
    ]),
    v.description('A list of metadata taxonomies.'),
  ),
  v.metadata({ ref: 'MetadataTaxonomies' }),
)

export type MetadataTaxonomies = v.InferOutput<typeof MetadataTaxonomiesSchema>

export const MetadataTaxonomyAncestorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('A unique identifier of the metadata taxonomy node.'),
          v.metadata({ examples: ['14d3d433-c77f-49c5-b146-9dea370f6e32'] }),
        ),
        displayName: v.pipe(
          v.string(),
          v.description('The display name of the metadata taxonomy node.'),
          v.metadata({ examples: ['France'] }),
        ),
        level: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('An index of the level to which the node belongs.'),
          v.metadata({ examples: [2] }),
        ),
      }),
    ),
    v.description('A node object in the metadata taxonomy that represents an ancestor.'),
  ),
  v.metadata({ ref: 'MetadataTaxonomyAncestor' }),
)

export type MetadataTaxonomyAncestor = v.InferOutput<typeof MetadataTaxonomyAncestorSchema>

export const MetadataTaxonomyLevelsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        entries: v.pipe(
          v.array(MetadataTaxonomyLevelSchema),
          v.description('An array of all taxonomy levels.'),
        ),
      }),
    ),
    v.description(
      'Levels in the metadata taxonomy represent hierarchical \ncategories within the taxonomy structure.',
    ),
  ),
  v.metadata({ ref: 'MetadataTaxonomyLevels' }),
)

export type MetadataTaxonomyLevels = v.InferOutput<typeof MetadataTaxonomyLevelsSchema>

export const MetadataTaxonomyNodeSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('A unique identifier of the metadata taxonomy node.'),
        v.metadata({ examples: ['14d3d433-c77f-49c5-b146-9dea370f6e32'] }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('The display name of the metadata taxonomy node.'),
        v.metadata({ examples: ['France'] }),
      ),
      level: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('An index of the level to which the node belongs.'),
        v.metadata({ examples: [2] }),
      ),
      parentId: v.optional(
        v.pipe(
          v.string(),
          v.description('The identifier of the parent node.'),
          v.metadata({ examples: ['99df4513-7102-4896-8228-94635ee9d330'] }),
        ),
      ),
      nodePath: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'An array of identifiers for all ancestor nodes.  \nNot returned for root-level nodes.',
          ),
          v.metadata({ examples: [['99df4513-7102-4896-8228-94635ee9d330']] }),
        ),
      ),
      ancestors: v.optional(
        v.pipe(
          v.array(MetadataTaxonomyAncestorSchema),
          v.description(
            'An array of objects for all ancestor nodes.  \nNot returned for root-level nodes.',
          ),
        ),
      ),
    }),
    v.description('A node object for metadata taxonomy that can be used in metadata templates.'),
  ),
  v.metadata({ ref: 'MetadataTaxonomyNode' }),
)

export type MetadataTaxonomyNode = v.InferOutput<typeof MetadataTaxonomyNodeSchema>

export const MetadataTaxonomyNodesSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
            limit: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              ),
              v.metadata({ examples: [1000] }),
            ),
            next_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the next page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
            ),
            prev_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the previous page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'] }),
            ),
          }),
        ),
        v.description('The part of an API response that describes marker\nbased pagination.'),
      ),
      v.partial(
        v.object({
          entries: v.pipe(
            v.array(MetadataTaxonomyNodeSchema),
            v.description('A list of metadata taxonomy nodes.'),
          ),
        }),
      ),
    ]),
    v.description('A list of metadata taxonomy nodes.'),
  ),
  v.metadata({ ref: 'MetadataTaxonomyNodes' }),
)

export type MetadataTaxonomyNodes = v.InferOutput<typeof MetadataTaxonomyNodesSchema>

export const MetadataTemplateSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The ID of the metadata template.'),
        v.metadata({ examples: ['58063d82-4128-7b43-bba9-92f706befcdf'] }),
      ),
      type: v.pipe(
        v.literal('metadata_template'),
        v.description('The value will always be `metadata_template`.'),
        v.metadata({ examples: ['metadata_template'] }),
      ),
      scope: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The scope of the metadata template can either be `global` or\n`enterprise_*`. The `global` scope is used for templates that are\navailable to any Box enterprise. The `enterprise_*` scope represents\ntemplates that have been created within a specific enterprise, where `*`\nwill be the ID of that enterprise.',
          ),
          v.metadata({ examples: ['enterprise_123456'] }),
        ),
      ),
      templateKey: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z_][-a-zA-Z0-9_]*$/), v.maxCodePoints(64)),
          v.description(
            'A unique identifier for the template. This identifier is unique across\nthe `scope` of the enterprise to which the metadata template is being\napplied, yet is not necessarily unique across different enterprises.',
          ),
          v.metadata({ examples: ['productInfo'] }),
        ),
      ),
      displayName: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(4096)),
          v.description(
            'The display name of the template. This can be seen in the Box web app\nand mobile apps.',
          ),
          v.metadata({ examples: ['Product Info'] }),
        ),
      ),
      hidden: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Defines if this template is visible in the Box web app UI, or if\nit is purely intended for usage through the API.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      fields: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.intersect([
                v.pipe(
                  v.object({
                    type: v.pipe(
                      v.picklist([
                        'string',
                        'float',
                        'date',
                        'enum',
                        'multiSelect',
                        'taxonomy',
                        'integer',
                      ]),
                      v.description(
                        'The type of field. The basic fields are a `string` field for text, a\n`float` field for numbers, and a `date` fields to present the user with a\ndate-time picker.\n\nAdditionally, metadata templates support an `enum` field for a basic list\nof items, and `multiSelect` field for a similar list of items where the\nuser can select more than one value.\n\nMetadata taxonomies are also supported as a `taxonomy` field type \nwith a specific set of additional properties, which describe its structure.\n\n**Note**: The `integer` value is deprecated.\nIt is still present in the response,\nbut cannot be used in the POST request.',
                      ),
                      v.metadata({ examples: ['string'] }),
                    ),
                    key: v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(256)),
                      v.description(
                        'A unique identifier for the field. The identifier must\nbe unique within the template to which it belongs.',
                      ),
                      v.metadata({ examples: ['category'] }),
                    ),
                    displayName: v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(4096)),
                      v.description(
                        'The display name of the field as it is shown to the user in the web and\nmobile apps.',
                      ),
                      v.metadata({ examples: ['Category'] }),
                    ),
                    description: v.optional(
                      v.pipe(
                        v.pipe(v.string(), v.maxCodePoints(4096)),
                        v.description('A description of the field. This is not shown to the user.'),
                        v.metadata({ examples: ['The category'] }),
                      ),
                    ),
                    hidden: v.optional(
                      v.pipe(
                        v.boolean(),
                        v.description(
                          'Whether this field is hidden in the UI for the user and can only be set\nthrough the API instead.',
                        ),
                        v.metadata({ examples: [true] }),
                      ),
                    ),
                    options: v.optional(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.object({
                              key: v.pipe(
                                v.string(),
                                v.description(
                                  'The text value of the option. This represents both the display name of the\noption and the internal key used when updating templates.',
                                ),
                                v.metadata({ examples: ['Category 1'] }),
                              ),
                            }),
                            v.description(
                              'An option for a Metadata Template Field.\n\nOptions only need to be provided for fields of type `enum` and `multiSelect`.\nOptions represent the value(s) a user can select for the field either through\nthe UI or through the API.',
                            ),
                          ),
                        ),
                        v.description(
                          'A list of options for this field. This is used in combination with the\n`enum` and `multiSelect` field types.',
                        ),
                      ),
                    ),
                    taxonomyKey: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          'The unique key of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
                        ),
                        v.metadata({ examples: ['locationTaxonomy'] }),
                      ),
                    ),
                    taxonomyId: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          'The unique ID of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
                        ),
                        v.metadata({ examples: ['05ece6d7-fec4-4d3f-bfd2-36fd4dddea97'] }),
                      ),
                    ),
                    namespace: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          'The namespace of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
                        ),
                        v.metadata({ examples: ['enterprise_123456'] }),
                      ),
                    ),
                    optionsRules: v.optional(
                      v.pipe(
                        v.partial(
                          v.object({
                            multiSelect: v.pipe(
                              v.boolean(),
                              v.description('Whether to allow users to select multiple values.'),
                              v.metadata({ examples: [true] }),
                            ),
                            selectableLevels: v.pipe(
                              v.array(v.pipe(v.number(), v.integer())),
                              v.description(
                                'An array of integers defining which levels of the taxonomy are\nselectable by users.',
                              ),
                              v.metadata({ examples: [[1, 2]] }),
                            ),
                          }),
                        ),
                        v.description(
                          'An object defining additional rules for the options of the taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
                        ),
                      ),
                    ),
                  }),
                  v.description(
                    'A field within a metadata template. Fields can be a basic text, date, or\nnumber field, a list of options, or a taxonomy.',
                  ),
                ),
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description('The unique ID of the metadata template field.'),
                      v.metadata({ examples: ['822227e0-47a5-921b-88a8-494760b2e6d2'] }),
                    ),
                    options: v.pipe(
                      v.array(
                        v.pipe(
                          v.intersect([
                            v.pipe(
                              v.object({
                                key: v.pipe(
                                  v.string(),
                                  v.description(
                                    'The text value of the option. This represents both the display name of the\noption and the internal key used when updating templates.',
                                  ),
                                  v.metadata({ examples: ['Category 1'] }),
                                ),
                              }),
                              v.description(
                                'An option for a Metadata Template Field.\n\nOptions only need to be provided for fields of type `enum` and `multiSelect`.\nOptions represent the value(s) a user can select for the field either through\nthe UI or through the API.',
                              ),
                            ),
                            v.partial(
                              v.object({
                                id: v.pipe(
                                  v.string(),
                                  v.description('The internal unique identifier of the option.'),
                                  v.metadata({
                                    examples: ['45dc2849-a4a7-40a9-a751-4a699a589190'],
                                  }),
                                ),
                              }),
                            ),
                          ]),
                          v.description(
                            'An option for a Metadata Template Field.\n\nOptions are only present for fields of type `enum` and\n`multiSelect`. Options represent the value(s) a user can\nselect for the field either through the UI or through the API.',
                          ),
                        ),
                      ),
                      v.description(
                        'A list of options for this field. This is used in combination\nwith the `enum` and `multiSelect` field types.',
                      ),
                    ),
                  }),
                ),
              ]),
              v.description(
                'A field within a metadata template. Fields can be a basic text, date, or\nnumber field, or a list of options.',
              ),
            ),
          ),
          v.description(
            'An ordered list of template fields which are part of the template. Each\nfield can be a regular text field, date field, number field, as well as a\nsingle or multi-select list.',
          ),
        ),
      ),
      copyInstanceOnItemCopy: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether or not to include the metadata when a file or folder is copied.'),
          v.metadata({ examples: [true] }),
        ),
      ),
    }),
    v.description('A template for metadata that can be applied to files and folders.'),
  ),
  v.metadata({ ref: 'MetadataTemplate' }),
)

export type MetadataTemplate = v.InferOutput<typeof MetadataTemplateSchema>

export const MetadataTemplatesSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
            limit: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              ),
              v.metadata({ examples: [1000] }),
            ),
            next_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the next page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
            ),
            prev_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the previous page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'] }),
            ),
          }),
        ),
        v.description('The part of an API response that describes marker\nbased pagination.'),
      ),
      v.partial(
        v.object({
          entries: v.pipe(
            v.array(MetadataTemplateSchema),
            v.description('A list of metadata templates.'),
          ),
        }),
      ),
    ]),
    v.description('A list of metadata templates.'),
  ),
  v.metadata({ ref: 'MetadataTemplates' }),
)

export type MetadataTemplates = v.InferOutput<typeof MetadataTemplatesSchema>

export const OAuth2ErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        error: v.pipe(
          v.string(),
          v.description('The type of the error returned.'),
          v.metadata({ examples: ['invalid_client'] }),
        ),
        error_description: v.pipe(
          v.string(),
          v.description('The type of the error returned.'),
          v.metadata({ examples: ['The client credentials are not valid'] }),
        ),
      }),
    ),
    v.description('An OAuth 2.0 error.'),
  ),
  v.metadata({ ref: 'OAuth2Error' }),
)

export type OAuth2Error = v.InferOutput<typeof OAuth2ErrorSchema>

export const RoleVariableSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('variable'),
        v.description('Role object type.'),
        v.metadata({ examples: ['variable'] }),
      ),
      variable_type: v.pipe(
        v.literal('collaborator_role'),
        v.description('The variable type used\nby the object.'),
        v.metadata({ examples: ['collaborator_role'] }),
      ),
      variable_value: v.intersect([
        v.pipe(
          v.picklist([
            'editor',
            'viewer',
            'previewer',
            'uploader',
            'previewer uploader',
            'viewer uploader',
            'co-owner',
          ]),
          v.description('The level of access granted.'),
          v.metadata({ examples: ['editor'] }),
        ),
        v.pipe(v.any(), v.description('Variable values you can use\nfor the role parameter.')),
      ]),
    }),
    v.description('Determines if the\nworkflow outcome\naffects a specific\ncollaborator role.'),
  ),
  v.metadata({ ref: 'RoleVariable' }),
)

export type RoleVariable = v.InferOutput<typeof RoleVariableSchema>

export const OutcomeSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('ID of a specific outcome.'),
        v.metadata({ examples: ['17363629'] }),
      ),
      collaborators: v.optional(
        v.intersect([
          CollaboratorVariableSchema,
          v.pipe(v.any(), v.description('Lists collaborators\naffected by the workflow\nresult.')),
        ]),
      ),
      completion_rule: v.optional(
        v.intersect([
          CompletionRuleVariableSchema,
          v.pipe(
            v.any(),
            v.description('Determines\nif an action should be completed\nby all or any assignees.'),
          ),
        ]),
      ),
      file_collaborator_role: v.optional(
        v.intersect([
          RoleVariableSchema,
          v.pipe(
            v.any(),
            v.description(
              'Determines if the\nworkflow outcome for\na file\naffects a specific\ncollaborator role.',
            ),
          ),
        ]),
      ),
      task_collaborators: v.optional(
        v.intersect([
          CollaboratorVariableSchema,
          v.pipe(
            v.any(),
            v.description('Lists collaborators\naffected by the task workflow\nresult.'),
          ),
        ]),
      ),
      role: v.optional(
        v.intersect([
          RoleVariableSchema,
          v.pipe(
            v.any(),
            v.description(
              'Determines if the\nworkflow outcome\naffects a specific\ncollaborator role.',
            ),
          ),
        ]),
      ),
    }),
    v.description('An instance of an outcome.'),
  ),
  v.metadata({ ref: 'Outcome' }),
)

export type Outcome = v.InferOutput<typeof OutcomeSchema>

export const PostOAuth2RevokeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.looseObject({
        client_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Client ID of the application requesting to revoke the\naccess token.',
            ),
            v.metadata({ examples: ['ly1nj6n11vionaie65emwzk575hnnmrk'] }),
          ),
        ),
        client_secret: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The client secret of the application requesting to revoke\nan access token.',
            ),
            v.metadata({ examples: ['hOzsTeFlT6ko0dme22uGbQal04SBPYc1'] }),
          ),
        ),
        token: v.optional(
          v.pipe(
            v.string(),
            v.description('The access token to revoke.'),
            v.metadata({ examples: ['n22JPxrh18m4Y0wIZPIqYZK7VRrsMTWW'] }),
          ),
        ),
      }),
      v.check((input) => ['grant_type'].every((key) => key in input)),
    ),
    v.description('A request to revoke an OAuth 2.0 token.'),
  ),
  v.metadata({ ref: 'PostOAuth2Revoke' }),
)

export type PostOAuth2Revoke = v.InferOutput<typeof PostOAuth2RevokeSchema>

export const PostOAuth2TokenSchema = v.pipe(
  v.pipe(
    v.object({
      grant_type: v.pipe(
        v.picklist([
          'authorization_code',
          'refresh_token',
          'client_credentials',
          'urn:ietf:params:oauth:grant-type:jwt-bearer',
          'urn:ietf:params:oauth:grant-type:token-exchange',
        ]),
        v.description(
          'The type of request being made, either using a client-side obtained\nauthorization code, a refresh token, a JWT assertion, client credentials\ngrant or another access token for the purpose of downscoping a token.',
        ),
        v.metadata({ examples: ['authorization_code'] }),
      ),
      client_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The Client ID of the application requesting an access token.\n\nUsed in combination with `authorization_code`, `client_credentials`, or\n`urn:ietf:params:oauth:grant-type:jwt-bearer` as the `grant_type`.',
          ),
          v.metadata({ examples: ['ly1nj6n11vionaie65emwzk575hnnmrk'] }),
        ),
      ),
      client_secret: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The client secret of the application requesting an access token.\n\nUsed in combination with `authorization_code`, `client_credentials`, or\n`urn:ietf:params:oauth:grant-type:jwt-bearer` as the `grant_type`.',
          ),
          v.metadata({ examples: ['hOzsTeFlT6ko0dme22uGbQal04SBPYc1'] }),
        ),
      ),
      code: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The client-side authorization code passed to your application by\nBox in the browser redirect after the user has successfully\ngranted your application permission to make API calls on their\nbehalf.\n\nUsed in combination with `authorization_code` as the `grant_type`.',
          ),
          v.metadata({ examples: ['n22JPxrh18m4Y0wIZPIqYZK7VRrsMTWW'] }),
        ),
      ),
      refresh_token: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A refresh token used to get a new access token with.\n\nUsed in combination with `refresh_token` as the `grant_type`.',
          ),
          v.metadata({
            examples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
          }),
        ),
      ),
      assertion: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A JWT assertion for which to request a new access token.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:jwt-bearer`\nas the `grant_type`.',
          ),
          v.metadata({ examples: ['xxxxx.yyyyy.zzzzz'] }),
        ),
      ),
      subject_token: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The token to exchange for a downscoped token. This can be a regular\naccess token, a JWT assertion, or an app token.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
          ),
          v.metadata({
            examples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
          }),
        ),
      ),
      subject_token_type: v.optional(
        v.pipe(
          v.literal('urn:ietf:params:oauth:token-type:access_token'),
          v.description(
            'The type of `subject_token` passed in.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
          ),
          v.metadata({ examples: ['urn:ietf:params:oauth:token-type:access_token'] }),
        ),
      ),
      actor_token: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The token used to create an annotator token.\nThis is a JWT assertion.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
          ),
          v.metadata({
            examples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
          }),
        ),
      ),
      actor_token_type: v.optional(
        v.pipe(
          v.literal('urn:ietf:params:oauth:token-type:id_token'),
          v.description(
            'The type of `actor_token` passed in.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
          ),
          v.metadata({ examples: ['urn:ietf:params:oauth:token-type:id_token'] }),
        ),
      ),
      scope: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The space-delimited list of scopes that you want apply to the\nnew access token.\n\nThe `subject_token` will need to have all of these scopes or\nthe call will error with **401 Unauthorized**..',
          ),
          v.metadata({ examples: ['item_upload item_preview base_explorer'] }),
        ),
      ),
      resource: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('Full URL for the file that the token should be generated for.'),
          v.metadata({ examples: ['https://api.box.com/2.0/files/123456'] }),
        ),
      ),
      box_subject_type: v.optional(
        v.pipe(
          v.picklist(['enterprise', 'user']),
          v.description('Used in combination with `client_credentials` as the `grant_type`.'),
          v.metadata({ examples: ['enterprise'] }),
        ),
      ),
      box_subject_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Used in combination with `client_credentials` as the `grant_type`.\nValue is determined by `box_subject_type`. If `user` use user ID and if\n`enterprise` use enterprise ID.',
          ),
          v.metadata({ examples: ['123456789'] }),
        ),
      ),
      box_shared_link: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Full URL of the shared link on the file or folder\nthat the token should be generated for.',
          ),
          v.metadata({ examples: ['https://cloud.box.com/s/123456'] }),
        ),
      ),
    }),
    v.description('A request for a new OAuth 2.0 token.'),
  ),
  v.metadata({ ref: 'PostOAuth2Token' }),
)

export type PostOAuth2Token = v.InferOutput<typeof PostOAuth2TokenSchema>

export const PostOAuth2TokenRefreshAccessTokenSchema = v.pipe(
  v.pipe(
    v.object({
      grant_type: v.pipe(
        v.literal('refresh_token'),
        v.description('The type of request being made, in this case a refresh request.'),
        v.metadata({ examples: ['refresh_token'] }),
      ),
      client_id: v.pipe(
        v.string(),
        v.description('The client ID of the application requesting to refresh the token.'),
        v.metadata({ examples: ['ly1nj6n11vionaie65emwzk575hnnmrk'] }),
      ),
      client_secret: v.pipe(
        v.string(),
        v.description('The client secret of the application requesting to refresh the token.'),
        v.metadata({ examples: ['hOzsTeFlT6ko0dme22uGbQal04SBPYc1'] }),
      ),
      refresh_token: v.pipe(
        v.string(),
        v.description('The refresh token to refresh.'),
        v.metadata({
          examples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
        }),
      ),
    }),
    v.description(
      'A request to refresh an Access Token. Use this API to refresh an expired\nAccess Token using a valid Refresh Token.',
    ),
  ),
  v.metadata({ ref: 'PostOAuth2Token--RefreshAccessToken' }),
)

export type PostOAuth2TokenRefreshAccessToken = v.InferOutput<
  typeof PostOAuth2TokenRefreshAccessTokenSchema
>

export const RealtimeServerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.pipe(
          v.string(),
          v.description('The value will always be `realtime_server`.'),
          v.metadata({ examples: ['realtime_server'] }),
        ),
        url: v.pipe(
          v.string(),
          v.description('The URL for the server.'),
          v.metadata({
            examples: [
              'http://2.realtime.services.box.net/subscribe?channel=cc807c9c4869ffb1c81a&stream_type=all',
            ],
          }),
        ),
        ttl: v.pipe(
          v.string(),
          v.description('The time in minutes for which this server is available.'),
          v.metadata({ examples: ['10'] }),
        ),
        max_retries: v.pipe(
          v.string(),
          v.description(
            'The maximum number of retries this server will\nallow before a new long poll should be started by\ngetting a [new list of server](https://developer.box.com/reference/options-events).',
          ),
          v.metadata({ examples: ['10'] }),
        ),
        retry_timeout: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The maximum number of seconds without a response\nafter which you should retry the long poll connection.\n\nThis helps to overcome network issues where the long\npoll looks to be working but no packages are coming\nthrough.',
          ),
          v.metadata({ examples: [610] }),
        ),
      }),
    ),
    v.description('A real-time server that can be used for\nlong polling user events.'),
  ),
  v.metadata({ ref: 'RealtimeServer' }),
)

export type RealtimeServer = v.InferOutput<typeof RealtimeServerSchema>

export const RealtimeServersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        chunk_size: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The number of items in this response.'),
          v.metadata({ examples: [1] }),
        ),
        entries: v.pipe(
          v.array(RealtimeServerSchema),
          v.description('A list of real-time servers.'),
        ),
      }),
    ),
    v.description('A list of real-time servers that can\nbe used for long-polling.'),
  ),
  v.metadata({ ref: 'RealtimeServers' }),
)

export type RealtimeServers = v.InferOutput<typeof RealtimeServersSchema>

export const RecentItemResourceSchema = v.pipe(
  v.pipe(
    v.union([FileFullSchema, FolderFullSchema, WebLinkSchema]),
    v.description('A recently accessed item resource. This can be a file, folder, or web link.'),
  ),
  v.metadata({ ref: 'RecentItemResource' }),
)

export type RecentItemResource = v.InferOutput<typeof RecentItemResourceSchema>

export const RecentItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.pipe(
          v.string(),
          v.description('The value will always be `recent_item`.'),
          v.metadata({ examples: ['recent_item'] }),
        ),
        item: v.intersect([
          RecentItemResourceSchema,
          v.pipe(v.any(), v.description('The item that was recently accessed.')),
        ]),
        interaction_type: v.pipe(
          v.picklist(['item_preview', 'item_upload', 'item_comment', 'item_open', 'item_modify']),
          v.description('The most recent type of access the user performed on\nthe item.'),
          v.metadata({ examples: ['item_preview'] }),
        ),
        interacted_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time of the most recent interaction.'),
          v.metadata({ examples: ['2018-04-13T13:53:23-07:00'] }),
        ),
        interaction_shared_link: v.pipe(
          v.string(),
          v.description(
            'If the item was accessed through a shared link it will appear here,\notherwise this will be null.',
          ),
          v.metadata({ examples: ['https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg'] }),
        ),
      }),
    ),
    v.description('A recent item accessed by a user.'),
  ),
  v.metadata({ ref: 'RecentItem' }),
)

export type RecentItem = v.InferOutput<typeof RecentItemSchema>

export const RecentItemsSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
            limit: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              ),
              v.metadata({ examples: [1000] }),
            ),
            next_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the next page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
            ),
            prev_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the previous page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'] }),
            ),
          }),
        ),
        v.description('The part of an API response that describes marker\nbased pagination.'),
      ),
      v.partial(
        v.object({
          entries: v.pipe(v.array(RecentItemSchema), v.description('A list of recent items.')),
        }),
      ),
    ]),
    v.description('A list of recent items.'),
  ),
  v.metadata({ ref: 'RecentItems' }),
)

export type RecentItems = v.InferOutput<typeof RecentItemsSchema>

export const RetentionPolicySchema = v.pipe(
  v.pipe(
    v.intersect([
      RetentionPolicyMiniSchema,
      v.partial(
        v.object({
          description: v.pipe(
            v.string(),
            v.description('The additional text description of the retention policy.'),
            v.metadata({ examples: ['Policy to retain all reports for at least one month'] }),
          ),
          policy_type: v.pipe(
            v.picklist(['finite', 'indefinite']),
            v.description(
              'The type of the retention policy. A retention\npolicy type can either be `finite`, where a\nspecific amount of time to retain the content is known\nupfront, or `indefinite`, where the amount of time\nto retain the content is still unknown.',
            ),
            v.metadata({ examples: ['finite'] }),
          ),
          retention_type: v.pipe(
            v.picklist(['modifiable', 'non_modifiable']),
            v.description(
              'Specifies the retention type:\n\n* `modifiable`: You can modify the retention policy. For example,\n you can add or remove folders, shorten or lengthen\n the policy duration, or delete the assignment.\n Use this type if your retention policy\n is not related to any regulatory purposes.\n\n* `non-modifiable`: You can modify the retention policy\n only in a limited way: add a folder, lengthen the duration,\n retire the policy, change the disposition action\n or notification settings. You cannot perform other actions,\n such as deleting the assignment or shortening the\n policy duration. Use this type to ensure\n compliance with regulatory retention policies.',
            ),
            v.metadata({ examples: ['non_modifiable'] }),
          ),
          status: v.pipe(
            v.picklist(['active', 'retired']),
            v.description(
              'The status of the retention policy. The status of\na policy will be `active`, unless explicitly retired by an\nadministrator, in which case the status will be `retired`.\nOnce a policy has been retired, it cannot become\nactive again.',
            ),
            v.metadata({ examples: ['active'] }),
          ),
          created_by: v.intersect([
            UserMiniSchema,
            v.pipe(
              v.any(),
              v.description(
                'A mini user object representing the user that\ncreated the retention policy.',
              ),
            ),
          ]),
          created_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When the retention policy object was created.'),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
          modified_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When the retention policy object was last modified.'),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
          can_owner_extend_retention: v.pipe(
            v.boolean(),
            v.description(
              'Determines if the owner of items under the policy\ncan extend the retention when the original\nretention duration is about to end.',
            ),
            v.metadata({ examples: [false] }),
          ),
          are_owners_notified: v.pipe(
            v.boolean(),
            v.description(
              'Determines if owners and co-owners of items\nunder the policy are notified when\nthe retention duration is about to end.',
            ),
            v.metadata({ examples: [false] }),
          ),
          custom_notification_recipients: v.pipe(
            v.array(UserMiniSchema),
            v.description(
              'A list of users notified when the retention policy duration is about to end.',
            ),
          ),
          assignment_counts: v.pipe(
            v.partial(
              v.object({
                enterprise: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description(
                    'The number of enterprise assignments this policy has. The maximum value is 1.',
                  ),
                  v.metadata({ examples: [1] }),
                ),
                folder: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('The number of folder assignments this policy has.'),
                  v.metadata({ examples: [1] }),
                ),
                metadata_template: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('The number of metadata template assignments this policy has.'),
                  v.metadata({ examples: [1] }),
                ),
              }),
            ),
            v.description('Counts the retention policy assignments for each item type.'),
          ),
        }),
      ),
    ]),
    v.description(
      'A retention policy blocks permanent deletion of content\nfor a specified amount of time. Admins can create retention\npolicies and then later assign them to specific folders, metadata\ntemplates, or their entire enterprise.  To use this feature, you must\nhave the manage retention policies scope enabled\nfor your API key via your application management console.',
    ),
  ),
  v.metadata({ ref: 'RetentionPolicy' }),
)

export type RetentionPolicy = v.InferOutput<typeof RetentionPolicySchema>

export const RetentionPoliciesSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.partial(
        v.object({
          entries: v.pipe(
            v.array(RetentionPolicySchema),
            v.description('A list in which each entry represents a retention policy object.'),
          ),
        }),
      ),
      v.pipe(
        v.partial(
          v.object({
            limit: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              ),
              v.metadata({ examples: [1000] }),
            ),
            next_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the next page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
            ),
          }),
        ),
        v.description('The part of an API response that describes marker\nbased pagination.'),
      ),
    ]),
    v.description('A list of retention policies.'),
  ),
  v.metadata({ ref: 'RetentionPolicies' }),
)

export type RetentionPolicies = v.InferOutput<typeof RetentionPoliciesSchema>

export const RetentionPolicyAssignmentSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for a retention policy assignment.'),
        v.metadata({ examples: ['11446498'] }),
      ),
      type: v.pipe(
        v.literal('retention_policy_assignment'),
        v.description('The value will always be `retention_policy_assignment`.'),
        v.metadata({ examples: ['retention_policy_assignment'] }),
      ),
      retention_policy: v.optional(
        v.intersect([
          RetentionPolicyMiniSchema,
          v.pipe(
            v.any(),
            v.description(
              'A mini representation of a retention policy object\nthat has been assigned to the content.',
            ),
          ),
        ]),
      ),
      assigned_to: v.optional(
        v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The ID of the folder, enterprise, or metadata template\nthe policy is assigned to.\nSet to null or omit when type is set to enterprise.',
                ),
                v.metadata({ examples: ['a983f69f-e85f-4ph4-9f46-4afdf9c1af65'] }),
              ),
              type: v.pipe(
                v.picklist(['folder', 'enterprise', 'metadata_template']),
                v.description('The type of resource the policy is assigned to.'),
                v.metadata({ examples: ['metadata_template'] }),
              ),
            }),
          ),
          v.description(
            'The `type` and `id` of the content that is under\nretention. The `type` can either be `folder`\n`enterprise`, or `metadata_template`.',
          ),
        ),
      ),
      filter_fields: v.optional(
        v.pipe(
          v.nullable(
            v.array(
              v.nullable(
                v.partial(
                  v.object({
                    field: v.pipe(
                      v.nullable(v.string()),
                      v.description('The metadata attribute key id.'),
                      v.metadata({ examples: ['a0f4ee4e-1dc1-4h90-a8a9-aef55fc681d4'] }),
                    ),
                    value: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The metadata attribute field id. For value, only\nenum and multiselect types are supported.',
                      ),
                      v.metadata({ examples: ['0c27b756-0p87-4fe0-a43a-59fb661ccc4e'] }),
                    ),
                  }),
                ),
              ),
            ),
          ),
          v.description(
            'An array of field objects. Values are only returned if the `assigned_to`\ntype is `metadata_template`. Otherwise, the array is blank.',
          ),
        ),
      ),
      assigned_by: v.optional(
        v.intersect([
          UserMiniSchema,
          v.pipe(
            v.any(),
            v.description(
              'A mini user object representing the user that\ncreated the retention policy assignment.',
            ),
          ),
        ]),
      ),
      assigned_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the retention policy assignment object was\ncreated.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
      ),
      start_date_field: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The date the retention policy assignment begins.\nIf the `assigned_to` type is `metadata_template`,\nthis field can be a date field's metadata attribute key id.",
          ),
          v.metadata({ examples: ['upload_date'] }),
        ),
      ),
    }),
    v.description(
      'A retention assignment represents a rule specifying\nthe files a retention policy retains.\nAssignments can retain files based on their folder or metadata,\nor hold all files in the enterprise.',
    ),
  ),
  v.metadata({ ref: 'RetentionPolicyAssignment' }),
)

export type RetentionPolicyAssignment = v.InferOutput<typeof RetentionPolicyAssignmentSchema>

export const RetentionPolicyAssignmentsSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.partial(
        v.object({
          entries: v.pipe(
            v.array(RetentionPolicyAssignmentSchema),
            v.description('A list of retention policy assignments.'),
          ),
        }),
      ),
      v.pipe(
        v.partial(
          v.object({
            limit: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              ),
              v.metadata({ examples: [1000] }),
            ),
            next_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the next page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
            ),
          }),
        ),
        v.description('The part of an API response that describes marker\nbased pagination.'),
      ),
    ]),
    v.description('A list of retention policy assignments.'),
  ),
  v.metadata({ ref: 'RetentionPolicyAssignments' }),
)

export type RetentionPolicyAssignments = v.InferOutput<typeof RetentionPolicyAssignmentsSchema>

export const RetentionPolicyMaxExtensionLengthRequestSchema = v.pipe(
  v.pipe(
    v.union([
      v.literal('none'),
      v.pipe(v.string(), v.regex(/^[1-9]\d*$/)),
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.multipleOf(1),
      ),
    ]),
    v.description(
      "The maximum extension length of the retention date.\nThis value specifies the duration in days for which\nthe retention date of the file under policy can be extended.\nIt can be specified only for the 'finite' policy type\nwhere the disposition action is 'permanently delete',\notherwise the server will return status 400.\nIf this value is 'none', it won't be possible to extend\nthe retention.",
    ),
    v.metadata({ examples: ['365'] }),
  ),
  v.metadata({ ref: 'RetentionPolicyMaxExtensionLengthRequest' }),
)

export type RetentionPolicyMaxExtensionLengthRequest = v.InferOutput<
  typeof RetentionPolicyMaxExtensionLengthRequestSchema
>

export const SearchResultItemSchema = v.pipe(
  v.pipe(
    v.union([FileFullSchema, FolderFullSchema, WebLinkSchema]),
    v.description('An item in search results. This can be a file, folder, or web link.'),
  ),
  v.metadata({ ref: 'SearchResultItem' }),
)

export type SearchResultItem = v.InferOutput<typeof SearchResultItemSchema>

export const SearchResultsSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.partial(
        v.object({
          total_count: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'One greater than the offset of the last entry in the search results.\nThe total number of entries in the collection may be less than\n`total_count`.',
            ),
            v.metadata({ examples: [5000] }),
          ),
          limit: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The limit that was used for this search. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
            ),
            v.metadata({ examples: [1000] }),
          ),
          offset: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter used.',
            ),
            v.metadata({ examples: [2000] }),
          ),
        }),
      ),
      v.partial(
        v.object({
          type: v.pipe(
            v.literal('search_results_items'),
            v.description('Specifies the response as search result items without shared links.'),
            v.metadata({ examples: ['search_results_items'] }),
          ),
          entries: v.pipe(
            v.array(SearchResultItemSchema),
            v.description('The search results for the query provided.'),
          ),
        }),
      ),
    ]),
    v.description('A list of files, folders and web links that matched the search query.'),
  ),
  v.metadata({ ref: 'SearchResults' }),
)

export type SearchResults = v.InferOutput<typeof SearchResultsSchema>

export const SearchResultWithSharedLinkItemSchema = v.pipe(
  v.pipe(
    v.union([FileFullSchema, FolderFullSchema, WebLinkSchema]),
    v.description(
      'An item in search results with a shared link. This can be a file, folder, or web link.',
    ),
  ),
  v.metadata({ ref: 'SearchResultWithSharedLinkItem' }),
)

export type SearchResultWithSharedLinkItem = v.InferOutput<
  typeof SearchResultWithSharedLinkItemSchema
>

export const SearchResultWithSharedLinkSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        accessible_via_shared_link: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'The optional shared link through which the user has access to this\nitem. This value is only returned for items for which the user has\nrecently accessed the file through a shared link. For all other\nitems this value will return `null`.',
          ),
          v.metadata({ examples: ['https://www.box.com/s/vspke7y05sb214wjokpk'] }),
        ),
        item: v.intersect([
          SearchResultWithSharedLinkItemSchema,
          v.pipe(
            v.any(),
            v.description('The file, folder or web link that matched the\nsearch query.'),
          ),
        ]),
        type: v.pipe(
          v.string(),
          v.description('The result type. The value is always `search_result`.'),
          v.metadata({ examples: ['search_result'] }),
        ),
      }),
    ),
    v.description(
      'A single of files, folder or web link that matched the search query,\nincluding the additional information about the shared link through\nwhich the item has been shared with the user.\n\nThis response format is only returned when the\n`include_recent_shared_links` query parameter has been set to `true`.',
    ),
  ),
  v.metadata({ ref: 'SearchResultWithSharedLink' }),
)

export type SearchResultWithSharedLink = v.InferOutput<typeof SearchResultWithSharedLinkSchema>

export const SearchResultsWithSharedLinksSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.partial(
        v.object({
          total_count: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'One greater than the offset of the last entry in the search results.\nThe total number of entries in the collection may be less than\n`total_count`.',
            ),
            v.metadata({ examples: [5000] }),
          ),
          limit: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The limit that was used for this search. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
            ),
            v.metadata({ examples: [1000] }),
          ),
          offset: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter used.',
            ),
            v.metadata({ examples: [2000] }),
          ),
        }),
      ),
      v.partial(
        v.object({
          type: v.pipe(
            v.literal('search_results_with_shared_links'),
            v.description('Specifies the response as search result items with shared links.'),
            v.metadata({ examples: ['search_results_with_shared_links'] }),
          ),
          entries: v.pipe(
            v.array(SearchResultWithSharedLinkSchema),
            v.description(
              'The search results for the query provided, including the\nadditional information about any shared links through\nwhich the item has been shared with the user.',
            ),
          ),
        }),
      ),
    ]),
    v.description(
      'A list of files, folders and web links that matched the search query,\nincluding the additional information about any shared links through\nwhich the item has been shared with the user.\n\nThis response format is only returned when the `include_recent_shared_links`\nquery parameter has been set to `true`.',
    ),
  ),
  v.metadata({ ref: 'SearchResultsWithSharedLinks' }),
)

export type SearchResultsWithSharedLinks = v.InferOutput<typeof SearchResultsWithSharedLinksSchema>

export const SearchResultsResponseSchema = v.pipe(
  v.pipe(
    v.union([SearchResultsSchema, SearchResultsWithSharedLinksSchema]),
    v.description('Search result from the content search endpoint.'),
  ),
  v.metadata({ ref: 'SearchResultsResponse' }),
)

export type SearchResultsResponse = v.InferOutput<typeof SearchResultsResponseSchema>

export const SessionTerminationMessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        message: v.pipe(
          v.string(),
          v.description('The unique identifier for the termination job status.'),
          v.metadata({
            examples: [
              'Request is successful, please check the admin\nevents for the status of the job',
            ],
          }),
        ),
      }),
    ),
    v.description('A message informing about the\ntermination job status.'),
  ),
  v.metadata({ ref: 'SessionTerminationMessage' }),
)

export type SessionTerminationMessage = v.InferOutput<typeof SessionTerminationMessageSchema>

export const SharedLinkOtpAllowlistEntryWritableSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.picklist(['email', 'domain']),
        v.description(
          'The kind of allowlist entry.\n\n* `email` - The entry matches a single email address.\n* `domain` - The entry matches every email address under the\n  given domain.',
        ),
        v.metadata({ examples: ['email'] }),
      ),
      value: v.pipe(
        v.string(),
        v.description(
          'The value of the allowlist entry.\n\n* For `email` entries, the full email address (must contain `@`).\n* For `domain` entries, the bare domain (e.g. `example.com`).',
        ),
        v.metadata({ examples: ['alice@example.com'] }),
      ),
    }),
    v.description(
      'An entry used to write the OTP allowlist for a shared link. The entry can\nmatch either a specific email address or every email address that\nbelongs to a domain.',
    ),
  ),
  v.metadata({ ref: 'SharedLinkOtpAllowlistEntryWritable' }),
)

export type SharedLinkOtpAllowlistEntryWritable = v.InferOutput<
  typeof SharedLinkOtpAllowlistEntryWritableSchema
>

export const SharedLinkOtpWritableNoneSchema = v.pipe(
  v.pipe(
    v.object({
      mode: v.pipe(
        v.literal('none'),
        v.description('Set to `none` to disable OTP enforcement for the shared link.'),
        v.metadata({ examples: ['none'] }),
      ),
    }),
    v.description(
      'One-time-passcode (OTP) enforcement is turned off. The shared link is\naccessible without any one-time-passcode verification.',
    ),
  ),
  v.metadata({ ref: 'SharedLinkOtpWritableNone' }),
)

export type SharedLinkOtpWritableNone = v.InferOutput<typeof SharedLinkOtpWritableNoneSchema>

export const SharedLinkOtpWritableOpenSchema = v.pipe(
  v.pipe(
    v.object({
      mode: v.pipe(
        v.literal('open'),
        v.description(
          'Set to `open` to allow any anonymous recipient to request a\none-time-passcode to any email address.',
        ),
        v.metadata({ examples: ['open'] }),
      ),
    }),
    v.description(
      'Any anonymous recipient can request a one-time-passcode to any email\naddress and access the shared link after verifying it. Collaborators\nand registered Box users access the link without being prompted.',
    ),
  ),
  v.metadata({ ref: 'SharedLinkOtpWritableOpen' }),
)

export type SharedLinkOtpWritableOpen = v.InferOutput<typeof SharedLinkOtpWritableOpenSchema>

export const SharedLinkOtpWritableAllowlistSchema = v.pipe(
  v.pipe(
    v.object({
      mode: v.pipe(
        v.literal('allowlist'),
        v.description(
          'Set to `allowlist` to restrict OTP requests to emails matching an\nentry on the `allowlist`.',
        ),
        v.metadata({ examples: ['allowlist'] }),
      ),
      allowlist: v.pipe(
        v.pipe(v.array(SharedLinkOtpAllowlistEntryWritableSchema), v.maxLength(1000)),
        v.description(
          'The list of email and domain entries that are permitted to access the\nshared link when `mode` is `allowlist`. Anonymous users whose\nemail matches an entry can request and verify a one-time-passcode.\n\nProviding this field replaces the entire existing allowlist; passing\nan empty array clears all entries. Required when `mode` is `allowlist`.',
        ),
        v.metadata({
          examples: [
            [
              { type: 'email', value: 'user@example.com' },
              { type: 'domain', value: 'example.com' },
            ],
          ],
        }),
      ),
    }),
    v.description(
      'Anonymous recipients can request a one-time-passcode only when they\nenter an email that matches an entry on the `allowlist`.',
    ),
  ),
  v.metadata({ ref: 'SharedLinkOtpWritableAllowlist' }),
)

export type SharedLinkOtpWritableAllowlist = v.InferOutput<
  typeof SharedLinkOtpWritableAllowlistSchema
>

export const SharedLinkOtpWritableSchema = v.pipe(
  v.pipe(
    v.union([
      SharedLinkOtpWritableNoneSchema,
      SharedLinkOtpWritableOpenSchema,
      SharedLinkOtpWritableAllowlistSchema,
    ]),
    v.description(
      'One-time-passcode (OTP) settings for a shared link. When OTP enforcement\nis enabled, anonymous users must verify their identity via a\none-time-passcode emailed to them before the shared link will grant\naccess.\n\nOTP can only be used with shared links that have an `access` level of\n`open`. Password protection and OTP cannot be enabled at the same time.',
    ),
  ),
  v.metadata({ ref: 'SharedLinkOtpWritable' }),
)

export type SharedLinkOtpWritable = v.InferOutput<typeof SharedLinkOtpWritableSchema>

export const ShieldInformationBarrierSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for the shield information barrier.'),
          v.metadata({ examples: ['11446498'] }),
        ),
        type: v.pipe(
          v.literal('shield_information_barrier'),
          v.description('The type of the shield information barrier.'),
          v.metadata({ examples: ['shield_information_barrier'] }),
        ),
        enterprise: v.pipe(
          EnterpriseBaseSchema,
          v.description('The `type` and `id` of enterprise this barrier is under.'),
        ),
        status: v.pipe(
          v.picklist(['draft', 'pending', 'disabled', 'enabled', 'invalid']),
          v.description('Status of the shield information barrier.'),
          v.metadata({ examples: ['draft'] }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'ISO date time string when this\nshield information barrier object was created.',
          ),
          v.metadata({ examples: ['2020-06-26T18:44:45.869Z'] }),
        ),
        created_by: v.pipe(
          UserBaseSchema,
          v.description('The user who created this shield information barrier.'),
        ),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('ISO date time string when this shield information barrier was updated.'),
          v.metadata({ examples: ['2020-07-26T18:44:45.869Z'] }),
        ),
        updated_by: v.pipe(
          UserBaseSchema,
          v.description('The user that updated this shield information barrier.'),
        ),
        enabled_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('ISO date time string when this shield information barrier was enabled.'),
          v.metadata({ examples: ['2020-07-26T18:44:45.869Z'] }),
        ),
        enabled_by: v.intersect([
          UserBaseSchema,
          v.pipe(v.any(), v.description('The user that enabled this shield information barrier.')),
        ]),
      }),
    ),
    v.description('A standard representation of a\nshield information barrier object.'),
  ),
  v.metadata({ ref: 'ShieldInformationBarrier' }),
)

export type ShieldInformationBarrier = v.InferOutput<typeof ShieldInformationBarrierSchema>

export const ShieldInformationBarrierBaseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for the shield information barrier.'),
          v.metadata({ examples: ['11446498'] }),
        ),
        type: v.pipe(
          v.literal('shield_information_barrier'),
          v.description('The type of the shield information barrier.'),
          v.metadata({ examples: ['shield_information_barrier'] }),
        ),
      }),
    ),
    v.description('A base representation of a\nshield information barrier object.'),
  ),
  v.metadata({ ref: 'ShieldInformationBarrier--Base' }),
)

export type ShieldInformationBarrierBase = v.InferOutput<typeof ShieldInformationBarrierBaseSchema>

export const ShieldInformationBarrierReferenceSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ shield_information_barrier: ShieldInformationBarrierBaseSchema })),
    v.description('A shield information barrier reference for requests and responses.'),
  ),
  v.metadata({ ref: 'ShieldInformationBarrierReference' }),
)

export type ShieldInformationBarrierReference = v.InferOutput<
  typeof ShieldInformationBarrierReferenceSchema
>

export const ShieldInformationBarrierReportBaseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for the shield information barrier report.'),
          v.metadata({ examples: ['11446498'] }),
        ),
        type: v.pipe(
          v.literal('shield_information_barrier_report'),
          v.description('The type of the shield information barrier report.'),
          v.metadata({ examples: ['shield_information_barrier_report'] }),
        ),
      }),
    ),
    v.description('A base representation of a\nshield information barrier report object.'),
  ),
  v.metadata({ ref: 'ShieldInformationBarrierReport--Base' }),
)

export type ShieldInformationBarrierReportBase = v.InferOutput<
  typeof ShieldInformationBarrierReportBaseSchema
>

export const ShieldInformationBarrierReportDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        details: v.partial(
          v.object({
            folder_id: v.pipe(
              v.string(),
              v.description('Folder ID for locating this report.'),
              v.metadata({ examples: ['124235'] }),
            ),
          }),
        ),
      }),
    ),
    v.description(
      'Indicates which folder the report\nfile is located and any errors when generating the report.',
    ),
  ),
  v.metadata({ ref: 'ShieldInformationBarrierReportDetails' }),
)

export type ShieldInformationBarrierReportDetails = v.InferOutput<
  typeof ShieldInformationBarrierReportDetailsSchema
>

export const ShieldInformationBarrierReportSchema = v.pipe(
  v.pipe(
    v.intersect([
      ShieldInformationBarrierReportBaseSchema,
      v.partial(
        v.object({
          shield_information_barrier: ShieldInformationBarrierReferenceSchema,
          status: v.pipe(
            v.picklist(['pending', 'error', 'done', 'cancelled']),
            v.description('Status of the shield information report.'),
            v.metadata({ examples: ['pending'] }),
          ),
          details: ShieldInformationBarrierReportDetailsSchema,
          created_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'ISO date time string when this\nshield information barrier report object was created.',
            ),
            v.metadata({ examples: ['2020-06-26T18:44:45.869Z'] }),
          ),
          created_by: v.intersect([
            UserBaseSchema,
            v.pipe(
              v.any(),
              v.description('The user who created this shield information barrier report.'),
            ),
          ]),
          updated_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'ISO date time string when this\nshield information barrier report was updated.',
            ),
            v.metadata({ examples: ['2020-07-26T18:44:45.869Z'] }),
          ),
        }),
      ),
    ]),
    v.description('A standard representation\nof a shield information barrier report object.'),
  ),
  v.metadata({ ref: 'ShieldInformationBarrierReport' }),
)

export type ShieldInformationBarrierReport = v.InferOutput<
  typeof ShieldInformationBarrierReportSchema
>

export const ShieldInformationBarrierReportsSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
            limit: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              ),
              v.metadata({ examples: [1000] }),
            ),
            next_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the next page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
            ),
          }),
        ),
        v.description('The part of an API response that describes marker\nbased pagination.'),
      ),
      v.partial(
        v.object({
          entries: v.pipe(
            v.array(ShieldInformationBarrierReportSchema),
            v.description('A list of shield information\nbarrier reports.'),
          ),
        }),
      ),
    ]),
    v.description('A list of shield barrier reports.'),
  ),
  v.metadata({ ref: 'ShieldInformationBarrierReports' }),
)

export type ShieldInformationBarrierReports = v.InferOutput<
  typeof ShieldInformationBarrierReportsSchema
>

export const ShieldInformationBarriersSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
            limit: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              ),
              v.metadata({ examples: [1000] }),
            ),
            next_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the next page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
            ),
          }),
        ),
        v.description('The part of an API response that describes marker\nbased pagination.'),
      ),
      v.partial(
        v.object({
          entries: v.pipe(
            v.array(ShieldInformationBarrierSchema),
            v.description('A list of shield information barrier objects.'),
          ),
        }),
      ),
    ]),
    v.description('List of Shield Information Barrier objects.'),
  ),
  v.metadata({ ref: 'ShieldInformationBarriers' }),
)

export type ShieldInformationBarriers = v.InferOutput<typeof ShieldInformationBarriersSchema>

export const ShieldInformationBarrierSegmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for the shield information barrier segment.'),
          v.metadata({ examples: ['11446498'] }),
        ),
        type: v.pipe(
          v.literal('shield_information_barrier_segment'),
          v.description('The type of the shield information barrier segment.'),
          v.metadata({ examples: ['shield_information_barrier_segment'] }),
        ),
        shield_information_barrier: ShieldInformationBarrierBaseSchema,
        name: v.pipe(
          v.string(),
          v.description('Name of the shield information barrier segment.'),
          v.metadata({ examples: ['Investment Banking'] }),
        ),
        description: v.pipe(
          v.string(),
          v.description('Description of the shield information barrier segment.'),
          v.metadata({
            examples: [
              "'Corporate division that engages in advisory_based financial\n transactions on behalf of individuals, corporations, and governments.'",
            ],
          }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'ISO date time string when this shield information\nbarrier object was created.',
          ),
          v.metadata({ examples: ['2020-06-26T18:44:45.869Z'] }),
        ),
        created_by: v.intersect([
          UserBaseSchema,
          v.pipe(
            v.any(),
            v.description('The user who created this shield information barrier segment.'),
          ),
        ]),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'ISO date time string when this\nshield information barrier segment was updated.',
          ),
          v.metadata({ examples: ['2020-07-26T18:44:45.869Z'] }),
        ),
        updated_by: v.intersect([
          UserBaseSchema,
          v.pipe(
            v.any(),
            v.description('The user that updated this shield information barrier segment.'),
          ),
        ]),
      }),
    ),
    v.description('A shield information barrier segment object.'),
  ),
  v.metadata({ ref: 'ShieldInformationBarrierSegment' }),
)

export type ShieldInformationBarrierSegment = v.InferOutput<
  typeof ShieldInformationBarrierSegmentSchema
>

export const ShieldInformationBarrierSegmentMemberBaseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'The unique identifier for the\nshield information barrier segment member.',
          ),
          v.metadata({ examples: ['11446498'] }),
        ),
        type: v.pipe(
          v.literal('shield_information_barrier_segment_member'),
          v.description('The type of the shield information barrier segment member.'),
          v.metadata({ examples: ['shield_information_barrier_segment_member'] }),
        ),
      }),
    ),
    v.description('A base representation of a\nshield information barrier segment member object.'),
  ),
  v.metadata({ ref: 'ShieldInformationBarrierSegmentMember--Base' }),
)

export type ShieldInformationBarrierSegmentMemberBase = v.InferOutput<
  typeof ShieldInformationBarrierSegmentMemberBaseSchema
>

export const ShieldInformationBarrierSegmentMemberMiniSchema = v.pipe(
  v.pipe(
    v.intersect([
      ShieldInformationBarrierSegmentMemberBaseSchema,
      v.partial(
        v.object({
          user: v.intersect([
            UserBaseSchema,
            v.pipe(
              v.any(),
              v.description(
                'The `type` and `id` of the requested shield information barrier segment member.',
              ),
            ),
          ]),
        }),
      ),
    ]),
    v.description('A mini representation of a\nshield information barrier segment member object.'),
  ),
  v.metadata({ ref: 'ShieldInformationBarrierSegmentMember--Mini' }),
)

export type ShieldInformationBarrierSegmentMemberMini = v.InferOutput<
  typeof ShieldInformationBarrierSegmentMemberMiniSchema
>

export const ShieldInformationBarrierSegmentMemberSchema = v.pipe(
  v.pipe(
    v.intersect([
      ShieldInformationBarrierSegmentMemberMiniSchema,
      v.partial(
        v.object({
          shield_information_barrier: ShieldInformationBarrierBaseSchema,
          shield_information_barrier_segment: v.pipe(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description(
                    'The ID reference of the requesting\nshield information barrier segment.',
                  ),
                  v.metadata({ examples: ['432554'] }),
                ),
                type: v.pipe(
                  v.literal('shield_information_barrier_segment'),
                  v.description('The type of the shield information barrier segment.'),
                  v.metadata({ examples: ['shield_information_barrier_segment'] }),
                ),
              }),
            ),
            v.description(
              'The `type` and `id` of the requested\nshield information barrier segment.',
            ),
          ),
          user: v.intersect([
            UserBaseSchema,
            v.pipe(
              v.any(),
              v.description(
                'The `type` and `id` of the requested shield information barrier segment member.',
              ),
            ),
          ]),
          created_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'ISO date time string when this shield\ninformation barrier object was created.',
            ),
            v.metadata({ examples: ['2020-06-26T18:44:45.869Z'] }),
          ),
          created_by: v.intersect([
            UserBaseSchema,
            v.pipe(
              v.any(),
              v.description('The user who created this shield information barrier segment member.'),
            ),
          ]),
          updated_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'ISO date time string when this\nshield information barrier segment Member was updated.',
            ),
            v.metadata({ examples: ['2020-07-26T18:44:45.869Z'] }),
          ),
          updated_by: v.intersect([
            UserBaseSchema,
            v.pipe(
              v.any(),
              v.description(
                'The user that updated this shield information barrier segment Member.',
              ),
            ),
          ]),
        }),
      ),
    ]),
    v.description(
      'A standard representation of a\nshield information barrier segment member object.',
    ),
  ),
  v.metadata({ ref: 'ShieldInformationBarrierSegmentMember' }),
)

export type ShieldInformationBarrierSegmentMember = v.InferOutput<
  typeof ShieldInformationBarrierSegmentMemberSchema
>

export const ShieldInformationBarrierSegmentMembersSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
            limit: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              ),
              v.metadata({ examples: [1000] }),
            ),
            next_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the next page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
            ),
          }),
        ),
        v.description('The part of an API response that describes marker\nbased pagination.'),
      ),
      v.partial(
        v.object({
          entries: v.pipe(
            v.array(ShieldInformationBarrierSegmentMemberSchema),
            v.description('A list of shield information\nbarrier segment members.'),
          ),
        }),
      ),
    ]),
    v.description('List of Shield Information Barrier Member objects.'),
  ),
  v.metadata({ ref: 'ShieldInformationBarrierSegmentMembers' }),
)

export type ShieldInformationBarrierSegmentMembers = v.InferOutput<
  typeof ShieldInformationBarrierSegmentMembersSchema
>

export const ShieldInformationBarrierSegmentRestrictionBaseSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.looseObject({
        type: v.optional(
          v.pipe(
            v.literal('shield_information_barrier_segment_restriction'),
            v.description('Shield information barrier segment restriction.'),
            v.metadata({ examples: ['shield_information_barrier_segment_restriction'] }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique identifier for the\nshield information barrier segment restriction.',
            ),
            v.metadata({ examples: ['11446498'] }),
          ),
        ),
      }),
      v.check((input) =>
        ['shield_information_barrier_segment', 'restricted_segment'].every((key) => key in input),
      ),
    ),
    v.description(
      'A base representation of\na segment restriction object for\nthe shield information barrier.',
    ),
  ),
  v.metadata({ ref: 'ShieldInformationBarrierSegmentRestriction--Base' }),
)

export type ShieldInformationBarrierSegmentRestrictionBase = v.InferOutput<
  typeof ShieldInformationBarrierSegmentRestrictionBaseSchema
>

export const ShieldInformationBarrierSegmentRestrictionMiniSchema = v.pipe(
  v.pipe(
    v.intersect([
      ShieldInformationBarrierSegmentRestrictionBaseSchema,
      v.partial(
        v.object({
          shield_information_barrier_segment: v.pipe(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description(
                    'The ID reference of the\nrequesting shield information barrier segment.',
                  ),
                  v.metadata({ examples: ['1910967'] }),
                ),
                type: v.pipe(
                  v.literal('shield_information_barrier_segment'),
                  v.description('The type of the shield information barrier segment.'),
                  v.metadata({ examples: ['shield_information_barrier_segment'] }),
                ),
              }),
            ),
            v.description(
              'The `type` and `id` of the\nrequested shield information barrier segment.',
            ),
          ),
          restricted_segment: v.pipe(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description(
                    'The ID reference of the\nrestricted shield information barrier segment.',
                  ),
                  v.metadata({ examples: ['1910967'] }),
                ),
                type: v.pipe(
                  v.literal('shield_information_barrier_segment'),
                  v.description('The type of the shield information segment.'),
                  v.metadata({ examples: ['shield_information_barrier_segment'] }),
                ),
              }),
            ),
            v.description(
              'The `type` and `id` of the\nrestricted shield information barrier segment.',
            ),
          ),
        }),
      ),
    ]),
    v.description(
      'A mini representation of\na segment restriction object for\nthe shield information barrier.',
    ),
  ),
  v.metadata({ ref: 'ShieldInformationBarrierSegmentRestriction--Mini' }),
)

export type ShieldInformationBarrierSegmentRestrictionMini = v.InferOutput<
  typeof ShieldInformationBarrierSegmentRestrictionMiniSchema
>

export const ShieldInformationBarrierSegmentRestrictionSchema = v.pipe(
  v.pipe(
    v.intersect([
      ShieldInformationBarrierSegmentRestrictionMiniSchema,
      v.partial(
        v.object({
          shield_information_barrier: ShieldInformationBarrierBaseSchema,
          created_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'ISO date time string when this\nshield information barrier\nSegment Restriction object was created.',
            ),
            v.metadata({ examples: ['2020-06-26T18:44:45.869Z'] }),
          ),
          created_by: v.intersect([
            UserBaseSchema,
            v.pipe(
              v.any(),
              v.description(
                'The user who created this shield information barrier segment Restriction.',
              ),
            ),
          ]),
          updated_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'ISO date time string when this\nshield information barrier segment\nRestriction was updated.',
            ),
            v.metadata({ examples: ['2020-07-26T18:44:45.869Z'] }),
          ),
          updated_by: v.intersect([
            UserBaseSchema,
            v.pipe(
              v.any(),
              v.description(
                'The user that updated this shield information barrier segment Restriction.',
              ),
            ),
          ]),
        }),
      ),
    ]),
    v.description(
      'A standard representation of a\nsegment restriction of a shield information barrier\nobject.',
    ),
  ),
  v.metadata({ ref: 'ShieldInformationBarrierSegmentRestriction' }),
)

export type ShieldInformationBarrierSegmentRestriction = v.InferOutput<
  typeof ShieldInformationBarrierSegmentRestrictionSchema
>

export const ShieldInformationBarrierSegmentRestrictionsSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
            limit: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              ),
              v.metadata({ examples: [1000] }),
            ),
            next_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the next page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
            ),
          }),
        ),
        v.description('The part of an API response that describes marker\nbased pagination.'),
      ),
      v.partial(
        v.object({
          entries: v.pipe(
            v.array(ShieldInformationBarrierSegmentRestrictionSchema),
            v.description('A list of shield information barrier\nsegment restriction objects.'),
          ),
        }),
      ),
    ]),
    v.description('List of shield information barrier segment restriction objects.'),
  ),
  v.metadata({ ref: 'ShieldInformationBarrierSegmentRestrictions' }),
)

export type ShieldInformationBarrierSegmentRestrictions = v.InferOutput<
  typeof ShieldInformationBarrierSegmentRestrictionsSchema
>

export const ShieldInformationBarrierSegmentsSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
            limit: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              ),
              v.metadata({ examples: [1000] }),
            ),
            next_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the next page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
            ),
          }),
        ),
        v.description('The part of an API response that describes marker\nbased pagination.'),
      ),
      v.partial(
        v.object({
          entries: v.pipe(
            v.array(ShieldInformationBarrierSegmentSchema),
            v.description('A list of shield information barrier\nsegments.'),
          ),
        }),
      ),
    ]),
    v.description('List of Shield Information Barrier Segment objects.'),
  ),
  v.metadata({ ref: 'ShieldInformationBarrierSegments' }),
)

export type ShieldInformationBarrierSegments = v.InferOutput<
  typeof ShieldInformationBarrierSegmentsSchema
>

export const SignRequestPrefillTagSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        document_tag_id: v.pipe(
          v.nullable(v.string()),
          v.description(
            'This references the ID of a specific tag contained in a file of the signature request.',
          ),
          v.metadata({ examples: ['1234'] }),
        ),
        text_value: v.pipe(
          v.nullable(v.string()),
          v.description('Text prefill value.'),
          v.metadata({ examples: ['text'] }),
        ),
        checkbox_value: v.pipe(
          v.nullable(v.boolean()),
          v.description('Checkbox prefill value.'),
          v.metadata({ examples: [true] }),
        ),
        date_value: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          v.description('Date prefill value.'),
          v.metadata({ examples: ['2021-04-26'] }),
        ),
      }),
    ),
    v.description(
      'Prefill tags are used to prefill placeholders with signer input data. Only\none value field can be included.',
    ),
  ),
  v.metadata({ ref: 'SignRequestPrefillTag' }),
)

export type SignRequestPrefillTag = v.InferOutput<typeof SignRequestPrefillTagSchema>

export const SignRequestBaseSchema = v.pipe(
  v.pipe(
    v.object({
      is_document_preparation_needed: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates if the sender should receive a `prepare_url` in the response to complete document preparation using the UI.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      redirect_url: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'When specified, the signature request will be redirected to this url when a document is signed.',
          ),
          v.metadata({ examples: ['https://www.example.com'] }),
        ),
      ),
      declined_redirect_url: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The uri that a signer will be redirected to after declining to sign a document.',
          ),
          v.metadata({ examples: ['https://declined-redirect.com'] }),
        ),
      ),
      are_text_signatures_enabled: v.pipe(
        v.optional(v.boolean(), true),
        v.description('Disables the usage of signatures generated by typing (text).'),
        v.metadata({ examples: [true] }),
      ),
      email_subject: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'Subject of sign request email. This is cleaned by sign request. If this field is not passed, a default subject will be used.',
          ),
          v.metadata({ examples: ['Sign Request from Acme'] }),
        ),
      ),
      email_message: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'Message to include in sign request email. The field is cleaned through sanitization of specific characters. However, some html tags are allowed. Links included in the message are also converted to hyperlinks in the email. The message may contain the following html tags including `a`, `abbr`, `b`, `blockquote`, `code`, `em`, `i`, `ul`, `li`, `ol`, and `strong`. Be aware that when the text to html ratio is too high, the email may end up in spam filters. Custom styles on these tags are not allowed. If this field is not passed, a default message will be used.',
          ),
          v.metadata({ examples: ['Hello! Please sign the document below'] }),
        ),
      ),
      are_reminders_enabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Reminds signers to sign a document on day 3, 8, 13 and 18. Reminders are only sent to outstanding signers.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('Name of the signature request.'),
          v.metadata({ examples: ['name'] }),
        ),
      ),
      prefill_tags: v.optional(
        v.pipe(
          v.array(SignRequestPrefillTagSchema),
          v.description(
            "When a document contains sign-related tags in the content, you can prefill them using this `prefill_tags` by referencing the 'id' of the tag as the `external_id` field of the prefill tag.",
          ),
        ),
      ),
      days_valid: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(730))),
          v.description(
            'Set the number of days after which the created signature request will automatically expire if not completed. By default, we do not apply any expiration date on signature requests, and the signature request does not expire.',
          ),
          v.metadata({ examples: [2] }),
        ),
      ),
      external_id: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'This can be used to reference an ID in an external system that the sign request is related to.',
          ),
          v.metadata({ examples: ['123'] }),
        ),
      ),
      template_id: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'When a signature request is created from a template this field will indicate the id of that template.',
          ),
          v.metadata({ examples: ['123075213-af2c8822-3ef2-4952-8557-52d69c2fe9cb'] }),
        ),
      ),
      external_system_name: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'Used as an optional system name to appear in the signature log next to the signers who have been assigned the `embed_url_external_id`.',
          ),
          v.metadata({ examples: ['Box'] }),
        ),
      ),
      request_flow: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The flow type of the sign request. Values can include `standard` or `cfr11`.\nWhen not specified during creation, a default is chosen based on admin settings.',
          ),
          v.metadata({ examples: ['standard'] }),
        ),
      ),
    }),
    v.description('A standard representation of a signature request object.'),
  ),
  v.metadata({ ref: 'SignRequest--Base' }),
)

export type SignRequestBase = v.InferOutput<typeof SignRequestBaseSchema>

export const SignRequestSignerVerificationMethodLoginSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('login'),
        v.description('The type of verification method.'),
        v.metadata({ examples: ['login'] }),
      ),
    }),
    v.description(
      'When used as a verification method the signer will need to \nlog in to a Box account before signing the request. If the \nsigner does not have an existing account, they will have the \noption to create a free Box account.',
    ),
  ),
  v.metadata({ ref: 'SignRequestSignerVerificationMethodLogin' }),
)

export type SignRequestSignerVerificationMethodLogin = v.InferOutput<
  typeof SignRequestSignerVerificationMethodLoginSchema
>

export const SignRequestSignerVerificationMethodPhoneSMSSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('phone'),
        v.description('The type of verification method.'),
        v.metadata({ examples: ['phone'] }),
      ),
      phone_number: v.pipe(
        v.string(),
        v.description('The phone number to where the message will be sent.'),
        v.metadata({ examples: ['+316314578901'] }),
      ),
    }),
    v.description(
      'When used as a verification method, prior to signing the document, \nthe signer will have to verify themselves using two-factor \nauthentication by receiving an SMS message on their phone.',
    ),
  ),
  v.metadata({ ref: 'SignRequestSignerVerificationMethodPhoneSMS' }),
)

export type SignRequestSignerVerificationMethodPhoneSMS = v.InferOutput<
  typeof SignRequestSignerVerificationMethodPhoneSMSSchema
>

export const SignRequestSignerVerificationMethodCacPivSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('cac_piv'),
        v.description('The type of verification method.'),
        v.metadata({ examples: ['cac_piv'] }),
      ),
    }),
    v.description(
      'The verification method to be used when user has to verify themselves using a CAC/PIV smart-card.',
    ),
  ),
  v.metadata({ ref: 'SignRequestSignerVerificationMethodCacPiv' }),
)

export type SignRequestSignerVerificationMethodCacPiv = v.InferOutput<
  typeof SignRequestSignerVerificationMethodCacPivSchema
>

export const SignRequestSignerVerificationMethodSchema = v.pipe(
  v.pipe(
    v.union([
      SignRequestSignerVerificationMethodLoginSchema,
      SignRequestSignerVerificationMethodPhoneSMSSchema,
      SignRequestSignerVerificationMethodCacPivSchema,
    ]),
    v.description(
      'A verification method for a signer in a Sign Request. \nThis property can be used instead of the `login_required` and `verification_phone_number` properties.\nIf this property is used, the `login_required` and `verification_phone_number` properties will be ignored.',
    ),
  ),
  v.metadata({ ref: 'SignRequestSignerVerificationMethod' }),
)

export type SignRequestSignerVerificationMethod = v.InferOutput<
  typeof SignRequestSignerVerificationMethodSchema
>

export const SignRequestCreateSignerSchema = v.pipe(
  v.pipe(
    v.object({
      email: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'Email address of the signer.\nThe email address of the signer is required when making signature requests, except when using templates that are configured to include emails.',
          ),
          v.metadata({ examples: ['example@gmail.com'] }),
        ),
      ),
      role: v.pipe(
        v.optional(v.picklist(['signer', 'approver', 'final_copy_reader']), 'signer'),
        v.description(
          'Defines the role of the signer in the signature request. A `signer`\nmust sign the document and an `approver` must approve the document. A\n`final_copy_reader` only receives the final signed document and signing\nlog.',
        ),
        v.metadata({ examples: ['signer'] }),
      ),
      is_in_person: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Used in combination with an embed URL for a sender. After the\nsender signs, they are redirected to the next `in_person` signer.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      order: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('Order of the signer.'),
          v.metadata({ examples: [2] }),
        ),
      ),
      embed_url_external_user_id: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'User ID for the signer in an external application responsible\nfor authentication when accessing the embed URL.',
          ),
          v.metadata({ examples: ['1234'] }),
        ),
      ),
      redirect_url: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The URL that a signer will be redirected\nto after signing a document. Defining this URL\noverrides default or global redirect URL\nsettings for a specific signer.\nIf no declined redirect URL is specified,\nthis URL will be used for decline actions as well.',
          ),
          v.metadata({ examples: ['https://example.com'] }),
        ),
      ),
      declined_redirect_url: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The URL that a signer will be redirect\nto after declining to sign a document.\nDefining this URL overrides default or global\ndeclined redirect URL settings for a specific signer.',
          ),
          v.metadata({ examples: ['https://declined-example.com'] }),
        ),
      ),
      login_required: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'If set to true, the signer will need to log in to a Box account\nbefore signing the request. If the signer does not have\nan existing account, they will have the option to create\na free Box account.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      verification_phone_number: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'If set, this phone number will be used to verify the signer\nvia two-factor authentication before they are able to sign the document.\nCannot be selected in combination with `login_required`.',
          ),
          v.metadata({ examples: ['6314578901'] }),
        ),
      ),
      password: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'If set, the signer is required to enter the password before they are able\nto sign a document. This field is write only.',
          ),
          v.metadata({ examples: ['SecretPassword123'], writeOnly: true }),
        ),
      ),
      signer_group_id: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'If set, signers who have the same value will be assigned to the same input and to the same signer group.\nA signer group is not a Box Group. It is an entity that belongs to a Sign Request and can only be\nused/accessed within this Sign Request. A signer group is expected to have more than one signer.\nIf the provided value is only used for one signer, this value will be ignored and request will be handled\nas it was intended for an individual signer. The value provided can be any string and only used to\ndetermine which signers belongs to same group. A successful response will provide a generated UUID value\ninstead for signers in the same signer group.',
          ),
          v.metadata({ examples: ['cd4ff89-8fc1-42cf-8b29-1890dedd26d7'] }),
        ),
      ),
      suppress_notifications: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'If true, no emails about the sign request are sent.\nThe `embed_url_external_user_id` parameter is required when using\n`suppress_notifications` for a signer.',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      language: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The language of the user, formatted in modified version of the\n[ISO 639-1](https://developer.box.com/guides/api-calls/language-codes) format.',
          ),
          v.metadata({ examples: ['en'] }),
        ),
      ),
      verification_method: v.optional(
        v.pipe(
          v.union([
            SignRequestSignerVerificationMethodSchema,
            v.pipe(
              v.nullable(v.partial(v.strictObject({}))),
              v.description('The definition for a null schema type in OpenAPI `3.0`.'),
            ),
          ]),
          v.description('The verification method for the signer.'),
          v.metadata({ examples: [{ type: 'login' }] }),
        ),
      ),
    }),
    v.description(
      'The schema for a Signer object used in\nfor creating a Box Sign request object.',
    ),
  ),
  v.metadata({ ref: 'SignRequestCreateSigner' }),
)

export type SignRequestCreateSigner = v.InferOutput<typeof SignRequestCreateSignerSchema>

export const SignRequestSignerInputEmailValidationSchema = v.pipe(
  v.pipe(
    v.object({
      validation_type: v.pipe(
        v.literal('email'),
        v.description('Validates that the text input is an email address.'),
        v.metadata({ examples: ['email'] }),
      ),
    }),
    v.description(
      'Specifies the formatting rules that signers must follow for text field inputs.\nIf set, this validation is mandatory.',
    ),
  ),
  v.metadata({ ref: 'SignRequestSignerInputEmailValidation' }),
)

export type SignRequestSignerInputEmailValidation = v.InferOutput<
  typeof SignRequestSignerInputEmailValidationSchema
>

export const SignRequestSignerInputCustomValidationSchema = v.pipe(
  v.pipe(
    v.object({
      validation_type: v.pipe(
        v.literal('custom'),
        v.description(
          'Defines the validation format for the text input as custom.\nA custom regular expression is used for validation.',
        ),
        v.metadata({ examples: ['custom'] }),
      ),
      custom_regex: v.pipe(
        v.nullable(v.string()),
        v.description('Regular expression used for validation.'),
        v.metadata({ examples: ['(^[a-zA-Z0-9._%+-]+)'] }),
      ),
      custom_error_message: v.pipe(
        v.nullable(v.string()),
        v.description('Error message shown if input fails custom regular expression validation.'),
        v.metadata({ examples: ['Please enter a valid value.'] }),
      ),
    }),
    v.description(
      'Specifies the custom validation rules for a text field input by the signer.\nIf set, this validation is mandatory.',
    ),
  ),
  v.metadata({ ref: 'SignRequestSignerInputCustomValidation' }),
)

export type SignRequestSignerInputCustomValidation = v.InferOutput<
  typeof SignRequestSignerInputCustomValidationSchema
>

export const SignRequestSignerInputZIPValidationSchema = v.pipe(
  v.pipe(
    v.object({
      validation_type: v.pipe(
        v.literal('zip'),
        v.description('Validates that the text input is a ZIP code.'),
        v.metadata({ examples: ['zip'] }),
      ),
    }),
    v.description(
      'Specifies the validation rules for a text field input by the signer.\nIf set, this validation is mandatory.',
    ),
  ),
  v.metadata({ ref: 'SignRequestSignerInputZIPValidation' }),
)

export type SignRequestSignerInputZIPValidation = v.InferOutput<
  typeof SignRequestSignerInputZIPValidationSchema
>

export const SignRequestSignerInputZIP4ValidationSchema = v.pipe(
  v.pipe(
    v.object({
      validation_type: v.pipe(
        v.literal('zip_4'),
        v.description('Validates that the text input is a ZIP+4 code.'),
        v.metadata({ examples: ['zip_4'] }),
      ),
    }),
    v.description(
      'Specifies the validation rules for a text field input by the signer.\nIf set, this validation is mandatory.',
    ),
  ),
  v.metadata({ ref: 'SignRequestSignerInputZIP4Validation' }),
)

export type SignRequestSignerInputZIP4Validation = v.InferOutput<
  typeof SignRequestSignerInputZIP4ValidationSchema
>

export const SignRequestSignerInputZIPJPValidationSchema = v.pipe(
  v.pipe(
    v.object({
      validation_type: v.pipe(
        v.literal('zip_jp'),
        v.description('Validates that the text input is a Japanese ZIP code.'),
        v.metadata({ examples: ['zip_jp'] }),
      ),
    }),
    v.description(
      'Specifies the validation rules for a text field input by the signer.\nIf set, this validation is mandatory.',
    ),
  ),
  v.metadata({ ref: 'SignRequestSignerInputZIPJPValidation' }),
)

export type SignRequestSignerInputZIPJPValidation = v.InferOutput<
  typeof SignRequestSignerInputZIPJPValidationSchema
>

export const SignRequestSignerInputSSNValidationSchema = v.pipe(
  v.pipe(
    v.object({
      validation_type: v.pipe(
        v.literal('ssn'),
        v.description('Validates that the text input is a Social Security Number (SSN).'),
        v.metadata({ examples: ['ssn'] }),
      ),
    }),
    v.description(
      'Specifies the validation rules for a text field input by the signer.\nIf set, this validation is mandatory.',
    ),
  ),
  v.metadata({ ref: 'SignRequestSignerInputSSNValidation' }),
)

export type SignRequestSignerInputSSNValidation = v.InferOutput<
  typeof SignRequestSignerInputSSNValidationSchema
>

export const SignRequestSignerInputNumberWithPeriodValidationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        validation_type: v.pipe(
          v.literal('number_with_period'),
          v.description(
            'Validates that the text input uses a number format with a period as the decimal separator (for example, 1.23).',
          ),
          v.metadata({ examples: ['number_with_period'] }),
        ),
      }),
    ),
    v.description(
      'Specifies the number with period formatting rules for a text field input by the signer.\nIf set, this validation is mandatory.',
    ),
  ),
  v.metadata({ ref: 'SignRequestSignerInputNumberWithPeriodValidation' }),
)

export type SignRequestSignerInputNumberWithPeriodValidation = v.InferOutput<
  typeof SignRequestSignerInputNumberWithPeriodValidationSchema
>

export const SignRequestSignerInputNumberWithCommaValidationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        validation_type: v.pipe(
          v.literal('number_with_comma'),
          v.description(
            'Validates that the text input uses a number format with a comma as the decimal separator (for example, 1,23).',
          ),
          v.metadata({ examples: ['number_with_comma'] }),
        ),
      }),
    ),
    v.description(
      'Specifies the number with comma formatting rules for a text field input by the signer.\nIf set, this validation is mandatory.',
    ),
  ),
  v.metadata({ ref: 'SignRequestSignerInputNumberWithCommaValidation' }),
)

export type SignRequestSignerInputNumberWithCommaValidation = v.InferOutput<
  typeof SignRequestSignerInputNumberWithCommaValidationSchema
>

export const SignRequestSignerInputDateISOValidationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        validation_type: v.pipe(
          v.literal('date_iso'),
          v.description('Validates that the text input uses the ISO date format `YYYY-MM-DD`.'),
          v.metadata({ examples: ['date_iso'] }),
        ),
      }),
    ),
    v.description(
      'Specifies the ISO date formatting rules for a text field input by the signer. \nIf set, this validation is mandatory. \nThe date format follows `YYYY-MM-DD` pattern.',
    ),
  ),
  v.metadata({ ref: 'SignRequestSignerInputDateISOValidation' }),
)

export type SignRequestSignerInputDateISOValidation = v.InferOutput<
  typeof SignRequestSignerInputDateISOValidationSchema
>

export const SignRequestSignerInputDateUSValidationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        validation_type: v.pipe(
          v.literal('date_us'),
          v.description('Validates that the text input uses the US date format `MM/DD/YYYY`.'),
          v.metadata({ examples: ['date_us'] }),
        ),
      }),
    ),
    v.description(
      'Specifies the US date formatting rules for a text field input by the signer. \nIf set, this validation is mandatory. \nThe date format follows `MM/DD/YYYY` pattern.',
    ),
  ),
  v.metadata({ ref: 'SignRequestSignerInputDateUSValidation' }),
)

export type SignRequestSignerInputDateUSValidation = v.InferOutput<
  typeof SignRequestSignerInputDateUSValidationSchema
>

export const SignRequestSignerInputDateEUValidationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        validation_type: v.pipe(
          v.literal('date_eu'),
          v.description(
            'Validates that the text input uses the European date format `DD/MM/YYYY`.',
          ),
          v.metadata({ examples: ['date_eu'] }),
        ),
      }),
    ),
    v.description(
      'Specifies the date formatting rules used in Europe for a text field input by the signer. \nIf set, this validation is mandatory. \nThe date format follows `DD/MM/YYYY` pattern.',
    ),
  ),
  v.metadata({ ref: 'SignRequestSignerInputDateEUValidation' }),
)

export type SignRequestSignerInputDateEUValidation = v.InferOutput<
  typeof SignRequestSignerInputDateEUValidationSchema
>

export const SignRequestSignerInputDateAsiaValidationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        validation_type: v.pipe(
          v.literal('date_asia'),
          v.description('Validates that the text input uses the Asian date format `YYYY/MM/DD`.'),
          v.metadata({ examples: ['date_asia'] }),
        ),
      }),
    ),
    v.description(
      'Specifies the date formatting rules used in Asia for a text field input by the signer. \nIf set, this validation is mandatory. \nThe date format follows `YYYY/MM/DD` pattern.',
    ),
  ),
  v.metadata({ ref: 'SignRequestSignerInputDateAsiaValidation' }),
)

export type SignRequestSignerInputDateAsiaValidation = v.InferOutput<
  typeof SignRequestSignerInputDateAsiaValidationSchema
>

export const SignRequestSignerInputValidationSchema = v.pipe(
  v.pipe(
    v.union([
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
    ]),
    v.description(
      'Specifies the formatting rules that signers must follow for text field inputs.\nIf set, this validation is mandatory. \nThe format can be selected from a predefined list of options (e.g., email, phone number, date) or\ndefined using a custom regular expression.',
    ),
  ),
  v.metadata({ ref: 'SignRequestSignerInputValidation' }),
)

export type SignRequestSignerInputValidation = v.InferOutput<
  typeof SignRequestSignerInputValidationSchema
>

export const SignRequestSignerInputSchema = v.pipe(
  v.pipe(
    v.intersect([
      SignRequestPrefillTagSchema,
      v.partial(
        v.object({
          type: v.pipe(
            v.picklist(['signature', 'date', 'text', 'checkbox', 'radio', 'dropdown']),
            v.description('Type of input.'),
            v.metadata({ examples: ['text'] }),
          ),
          content_type: v.pipe(
            v.picklist([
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
            ]),
            v.description('Content type of input.'),
            v.metadata({ examples: ['signature'] }),
          ),
          page_index: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Index of page that the input is on.'),
            v.metadata({ examples: [4] }),
          ),
          read_only: v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether this input is read-only (cannot be modified by signers).',
            ),
            v.metadata({ examples: [true] }),
          ),
          validation: v.pipe(
            v.union([
              SignRequestSignerInputValidationSchema,
              v.pipe(
                v.nullable(v.partial(v.strictObject({}))),
                v.description('The definition for a null schema type in OpenAPI `3.0`.'),
              ),
            ]),
            v.description(
              'Specifies the formatting rules that signers must follow for text field inputs.\nIf set, this validation is mandatory.',
            ),
            v.metadata({ examples: [{ validation_type: 'email' }] }),
          ),
          reason: v.pipe(
            v.nullable(v.string()),
            v.description(
              "The reason for the signer's input, applicable to signature or initial content types\nin a `cfr11` request flow. The value is `null` when not applicable.",
            ),
            v.metadata({ examples: ['I read and approve this document'] }),
          ),
          is_validated: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              "Indicates whether the signer's input has been validated through re-authentication.\nApplicable only for signature or initial content types in a `cfr11` request flow.\nThe value is `null` for standard request flows or non-applicable input types.",
            ),
            v.metadata({ examples: [true] }),
          ),
        }),
      ),
    ]),
    v.description('Input created by a Signer on a Sign Request.'),
  ),
  v.metadata({ ref: 'SignRequestSignerInput' }),
)

export type SignRequestSignerInput = v.InferOutput<typeof SignRequestSignerInputSchema>

export const SignRequestSignerAttachmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.nullable(v.string()),
          v.description('Identifier of the attachment file.'),
          v.metadata({ examples: ['12345'] }),
        ),
        name: v.pipe(
          v.nullable(v.string()),
          v.description('Display name of the attachment file.'),
          v.metadata({ examples: ['proof_of_identity.pdf'] }),
        ),
      }),
    ),
    v.description('Metadata describing a file uploaded by a signer as an attachment.'),
  ),
  v.metadata({ ref: 'SignRequestSignerAttachment' }),
)

export type SignRequestSignerAttachment = v.InferOutput<typeof SignRequestSignerAttachmentSchema>

export const SignRequestSignerSchema = v.pipe(
  v.pipe(
    v.intersect([
      SignRequestCreateSignerSchema,
      v.partial(
        v.object({
          has_viewed_document: v.pipe(
            v.boolean(),
            v.description('Set to `true` if the signer views the document.'),
            v.metadata({ examples: [true], readOnly: true }),
          ),
          signer_decision: v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  type: v.pipe(
                    v.picklist(['signed', 'declined']),
                    v.description('Type of decision made by the signer.'),
                    v.metadata({ examples: ['signed'] }),
                  ),
                  finalized_at: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('Date and Time that the decision was made.'),
                    v.metadata({ examples: ['2021-04-26T08:12:13.982Z'] }),
                  ),
                  additional_info: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Additional info about the decision, such as the decline reason from the signer.',
                    ),
                    v.metadata({ examples: ['Requesting changes before signing.'] }),
                  ),
                }),
              ),
            ),
            v.description('Final decision made by the signer.'),
          ),
          inputs: v.pipe(v.array(SignRequestSignerInputSchema), v.metadata({ readOnly: true })),
          embed_url: v.pipe(
            v.nullable(v.string()),
            v.description('URL to direct a signer to for signing.'),
            v.metadata({ examples: ['https://example.com'], readOnly: true }),
          ),
          iframeable_embed_url: v.pipe(
            v.nullable(v.string()),
            v.description(
              'This URL is specifically designed for\nsigning documents within an HTML `iframe` tag.\nIt will be returned in the response\nonly if the `embed_url_external_user_id`\nparameter was passed in the\n`create Box Sign request` call.',
            ),
            v.metadata({
              examples: [
                'https://app.box.com/embed/sign/document/gfhr4222-a331-494b-808b-79bc7f3992a3/f14d7098-a331-494b-808b-79bc7f3992a4',
              ],
            }),
          ),
          attachments: v.pipe(
            v.nullable(v.array(SignRequestSignerAttachmentSchema)),
            v.description('Attachments that the signer uploaded.'),
          ),
        }),
      ),
    ]),
    v.description('The schema for a Signer object used\non the body of a Box Sign request object.'),
  ),
  v.metadata({ ref: 'SignRequestSigner' }),
)

export type SignRequestSigner = v.InferOutput<typeof SignRequestSignerSchema>

export const SignRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      SignRequestBaseSchema,
      v.partial(
        v.object({
          type: v.pipe(
            v.literal('sign-request'),
            v.description('The value will always be `sign-request`.'),
            v.metadata({ examples: ['sign-request'] }),
          ),
          source_files: v.pipe(
            v.array(FileBaseSchema),
            v.description(
              'List of files to create a signing document from. This is currently limited to ten files. Only the ID and type fields are required for each file.',
            ),
          ),
          signers: v.pipe(
            v.array(SignRequestSignerSchema),
            v.description('Array of signers for the signature request.'),
          ),
          signature_color: v.pipe(
            v.nullable(v.string()),
            v.description('Force a specific color for the signature (blue, black, or red).'),
            v.metadata({ examples: ['blue'] }),
          ),
          id: v.pipe(
            v.string(),
            v.description('Box Sign request ID.'),
            v.metadata({ examples: ['12345'] }),
          ),
          prepare_url: v.pipe(
            v.nullable(v.string()),
            v.description(
              'This URL is returned if `is_document_preparation_needed` is\nset to `true` in the request. The parameter is used to prepare\nthe signature request\nusing the UI. The signature request is not\nsent until the preparation\nphase is complete.',
            ),
            v.metadata({ examples: ['https://prepareurl.com'] }),
          ),
          signing_log: v.intersect([
            FileMiniSchema,
            v.pipe(
              v.any(),
              v.description(
                'Reference to a file that holds a log of all signer activity for\nthe request.',
              ),
            ),
          ]),
          status: v.pipe(
            v.picklist([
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
            ]),
            v.description('Describes the status of the signature request.'),
            v.metadata({ examples: ['converting'] }),
          ),
          sign_files: v.pipe(
            v.partial(
              v.object({
                files: v.array(FileMiniSchema),
                is_ready_for_download: v.pipe(
                  v.boolean(),
                  v.description(
                    'Indicates whether the `sign_files` documents are processing\nand the PDFs may be out of date. A change to any document\nrequires processing on all `sign_files`. We\nrecommended waiting until processing is finished\n(and this value is true) before downloading the PDFs.',
                  ),
                  v.metadata({ examples: [true] }),
                ),
              }),
            ),
            v.description(
              'List of files that will be signed, which are copies of the original\nsource files. A new version of these files are created as signers sign\nand can be downloaded at any point in the signing process.',
            ),
          ),
          auto_expire_at: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'Uses `days_valid` to calculate the date and time, in GMT, the sign request will expire if unsigned.',
            ),
            v.metadata({ examples: ['2021-04-26T08:12:13.982Z'] }),
          ),
          parent_folder: v.intersect([
            FolderMiniSchema,
            v.pipe(
              v.any(),
              v.description(
                'The destination folder to place final, signed document and signing\nlog.\n\nWhen this value was not passed in when the signature request was\ncreated, then we will use a default folder which is either the parent\nfolder of the first source file in the payload if we have the permission\nto upload to that folder or a folder called "My Sign Requests".',
              ),
            ),
          ]),
          collaborator_level: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The collaborator level of the user to the sign request. Values can include "owner", "editor", and "viewer".',
            ),
            v.metadata({ examples: ['owner'] }),
          ),
          short_id: v.pipe(
            v.string(),
            v.description('Short identifier for the sign request.'),
            v.metadata({ examples: ['SR-12345'] }),
          ),
          created_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Timestamp marking when the sign request was created.'),
            v.metadata({ examples: ['2025-02-01T12:00:00Z'] }),
          ),
          finished_at: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Timestamp indicating when all signing actions completed.'),
            v.metadata({ examples: ['2025-02-02T12:00:00Z'] }),
          ),
          error_code: v.pipe(
            v.nullable(v.string()),
            v.description(
              'When the sign request is in an error state, identifies the specific\nreason. Null when no error code applies.',
            ),
            v.metadata({ examples: ['cfr11_validation_failed'], readOnly: true }),
          ),
          sender_email: v.pipe(
            v.nullable(v.string()),
            v.description('The email address of the sender of the sign request.'),
            v.metadata({ examples: ['sender@box.com'] }),
          ),
          sender_id: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('The user ID of the sender of the sign request.'),
            v.metadata({ examples: [12345] }),
          ),
        }),
      ),
    ]),
    v.description('A Box Sign request object.'),
  ),
  v.metadata({ ref: 'SignRequest' }),
)

export type SignRequest = v.InferOutput<typeof SignRequestSchema>

export const SignRequestCancelRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        reason: v.pipe(
          v.string(),
          v.description('An optional reason for cancelling the sign request.'),
          v.metadata({ examples: ['Project cancelled'] }),
        ),
      }),
    ),
    v.description('Request body for cancelling a sign request.'),
  ),
  v.metadata({ ref: 'SignRequestCancelRequest' }),
)

export type SignRequestCancelRequest = v.InferOutput<typeof SignRequestCancelRequestSchema>

export const SignRequestCreateRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      SignRequestBaseSchema,
      v.partial(
        v.object({
          source_files: v.pipe(
            v.nullable(v.pipe(v.array(FileBaseSchema), v.maxLength(10))),
            v.description(
              'List of files to create a signing document from. This is currently limited to ten files. Only the ID and type fields are required for each file.',
            ),
          ),
          signature_color: v.pipe(
            v.nullable(v.picklist(['blue', 'black', 'red'])),
            v.description('Force a specific color for the signature (blue, black, or red).'),
            v.metadata({ examples: ['blue'] }),
          ),
          signers: v.pipe(
            v.array(SignRequestCreateSignerSchema),
            v.description(
              'Array of signers for the signature request. 35 is the\nmax number of signers permitted.\n\n**Note**: It may happen that some signers belong to conflicting [segments](https://developer.box.com/reference/resources/shield-information-barrier-segment-member) (user groups).\nThis means that due to the security policies, users are assigned to segments to prevent exchanges or communication that could lead to ethical conflicts.\nIn such a case, an attempt to send the sign request will result in an error.\n\nRead more about [segments and ethical walls](https://support.box.com/hc/en-us/articles/9920431507603-Understanding-Information-Barriers#h_01GFVJEHQA06N7XEZ4GCZ9GFAQ).',
            ),
          ),
          parent_folder: v.intersect([
            FolderMiniSchema,
            v.pipe(
              v.any(),
              v.description(
                'The destination folder to place final, signed document and signing\nlog. Only `ID` and `type` fields are required. The root folder,\nfolder ID `0`, cannot be used and can also not be null.\n\nWhen this value is not passed in when the signature request, then\nwe will use a default folder which is either the parent folder of\nthe first source file in the payload if we have the permission to\nupload to that folder or a folder called "My Sign Requests".',
              ),
            ),
          ]),
        }),
      ),
    ]),
    v.description('Creates a Box Sign request object.'),
  ),
  v.metadata({ ref: 'SignRequestCreateRequest' }),
)

export type SignRequestCreateRequest = v.InferOutput<typeof SignRequestCreateRequestSchema>

export const SignRequestsSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
            limit: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              ),
              v.metadata({ examples: [1000] }),
            ),
            next_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the next page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
            ),
          }),
        ),
        v.description('The part of an API response that describes marker\nbased pagination.'),
      ),
      v.partial(
        v.object({
          entries: v.pipe(
            v.array(SignRequestSchema),
            v.description('A list of Box Sign requests.'),
          ),
        }),
      ),
    ]),
    v.description(
      'A standard representation of a signature request, as returned from any Box Sign\nAPI endpoints by default.',
    ),
  ),
  v.metadata({ ref: 'SignRequests' }),
)

export type SignRequests = v.InferOutput<typeof SignRequestsSchema>

export const TemplateSignerInputSchema = v.pipe(
  v.pipe(
    v.intersect([
      SignRequestPrefillTagSchema,
      v.partial(
        v.object({
          type: v.pipe(
            v.picklist([
              'signature',
              'date',
              'text',
              'checkbox',
              'attachment',
              'radio',
              'dropdown',
            ]),
            v.description('Type of input.'),
            v.metadata({ examples: ['text'] }),
          ),
          content_type: v.pipe(
            v.picklist([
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
            ]),
            v.description('Content type of input.'),
            v.metadata({ examples: ['text'] }),
          ),
          is_required: v.pipe(
            v.boolean(),
            v.description('Whether or not the input is required.'),
            v.metadata({ examples: [true] }),
          ),
          page_index: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Index of page that the input is on.'),
            v.metadata({ examples: [4] }),
          ),
          document_id: v.pipe(
            v.nullable(v.string()),
            v.description('Document identifier.'),
            v.metadata({ examples: ['123075213-eb54b537-8b25-445e-87c1-5a1c67d8cbd7'] }),
          ),
          dropdown_choices: v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'When the input is of the type `dropdown` this\nvalues will be filled with all the\ndropdown options.',
            ),
            v.metadata({ examples: [['Yes', 'No', 'Maybe']] }),
          ),
          group_id: v.pipe(
            v.nullable(v.string()),
            v.description(
              'When the input is of type `radio` they can be\ngrouped to gather with this identifier.',
            ),
            v.metadata({ examples: ['da317330-225a-4c72-89ad-0d6dcaaf4df6'] }),
          ),
          coordinates: v.pipe(
            v.partial(
              v.object({
                x: v.pipe(
                  v.number(),
                  v.description(
                    'Relative x coordinate to the page the input is on, ranging from 0 to 1.',
                  ),
                  v.metadata({ examples: [0.672258592471358] }),
                ),
                y: v.pipe(
                  v.number(),
                  v.description(
                    'Relative y coordinate to the page the input is on, ranging from 0 to 1.',
                  ),
                  v.metadata({ examples: [0.18654283173599448] }),
                ),
              }),
            ),
            v.description('Where the input is located on a page.'),
          ),
          dimensions: v.pipe(
            v.partial(
              v.object({
                width: v.pipe(
                  v.number(),
                  v.description('Relative width to the page the input is on, ranging from 0 to 1.'),
                  v.metadata({ examples: [0.2618657937806874] }),
                ),
                height: v.pipe(
                  v.number(),
                  v.description(
                    'Relative height to the page the input is on, ranging from 0 to 1.',
                  ),
                  v.metadata({ examples: [0.05311728090109673] }),
                ),
              }),
            ),
            v.description('The size of the input.'),
          ),
          label: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The label field is used especially for text, attachment, radio, and checkbox type inputs.',
            ),
            v.metadata({ examples: ['Legal name'] }),
          ),
          read_only: v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether this input is read-only (cannot be modified by signers).',
            ),
            v.metadata({ examples: [true] }),
          ),
          validation: v.pipe(
            v.union([
              SignRequestSignerInputValidationSchema,
              v.pipe(
                v.nullable(v.partial(v.strictObject({}))),
                v.description('The definition for a null schema type in OpenAPI `3.0`.'),
              ),
            ]),
            v.description(
              'Specifies the formatting rules that signers must follow for text field inputs.\nIf set, this validation is mandatory.',
            ),
            v.metadata({ examples: [{ validation_type: 'email' }] }),
          ),
        }),
      ),
    ]),
    v.description('Input created by a Signer on a Template.'),
  ),
  v.metadata({ ref: 'TemplateSignerInput' }),
)

export type TemplateSignerInput = v.InferOutput<typeof TemplateSignerInputSchema>

export const TemplateSignerVerificationMethodLoginSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('login'),
        v.description('The type of verification method.'),
        v.metadata({ examples: ['login'] }),
      ),
    }),
    v.description(
      'When used as a verification method the signer will need to \nlog in to a Box account before signing the request. If the \nsigner does not have an existing account, they will have the \noption to create a free Box account.',
    ),
  ),
  v.metadata({ ref: 'TemplateSignerVerificationMethodLogin' }),
)

export type TemplateSignerVerificationMethodLogin = v.InferOutput<
  typeof TemplateSignerVerificationMethodLoginSchema
>

export const TemplateSignerVerificationMethodPhoneSMSSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('phone'),
        v.description('The type of verification method.'),
        v.metadata({ examples: ['phone'] }),
      ),
    }),
    v.description(
      'When used as a verification method, prior to signing the document, \nthe signer will have to verify themselves using two-factor \nauthentication by receiving an SMS message on their phone.',
    ),
  ),
  v.metadata({ ref: 'TemplateSignerVerificationMethodPhoneSMS' }),
)

export type TemplateSignerVerificationMethodPhoneSMS = v.InferOutput<
  typeof TemplateSignerVerificationMethodPhoneSMSSchema
>

export const TemplateSignerVerificationMethodCacPivSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('cac_piv'),
        v.description('The type of verification method.'),
        v.metadata({ examples: ['cac_piv'] }),
      ),
    }),
    v.description(
      'The verification method to be used when user has to verify themselves using a CAC/PIV smart-card.',
    ),
  ),
  v.metadata({ ref: 'TemplateSignerVerificationMethodCacPiv' }),
)

export type TemplateSignerVerificationMethodCacPiv = v.InferOutput<
  typeof TemplateSignerVerificationMethodCacPivSchema
>

export const TemplateSignerVerificationMethodSchema = v.pipe(
  v.pipe(
    v.union([
      TemplateSignerVerificationMethodLoginSchema,
      TemplateSignerVerificationMethodPhoneSMSSchema,
      TemplateSignerVerificationMethodCacPivSchema,
    ]),
    v.description(
      'A verification method for a signer in a Sign Request Template.\nThis property can be used instead of the `login_required`, `is_phone_number_required` properties.\nIf this property is used, the `login_required` and `is_phone_number_required` properties will be ignored.',
    ),
  ),
  v.metadata({ ref: 'TemplateSignerVerificationMethod' }),
)

export type TemplateSignerVerificationMethod = v.InferOutput<
  typeof TemplateSignerVerificationMethodSchema
>

export const TemplateSignerSchema = v.pipe(
  v.pipe(
    v.object({
      inputs: v.optional(
        v.pipe(v.array(TemplateSignerInputSchema), v.metadata({ readOnly: true })),
      ),
      email: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Email address of the signer.'),
          v.metadata({ examples: ['example@mail.com'] }),
        ),
      ),
      role: v.pipe(
        v.optional(v.picklist(['signer', 'approver', 'final_copy_reader']), 'signer'),
        v.description(
          'Defines the role of the signer in the signature request. A role of\n`signer` needs to sign the document, a role `approver`\napproves the document and\na `final_copy_reader` role only\nreceives the final signed document and signing log.',
        ),
        v.metadata({ examples: ['signer'] }),
      ),
      is_in_person: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Used in combination with an embed URL for a sender.\nAfter the sender signs, they will be\nredirected to the next `in_person` signer.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      order: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('Order of the signer.'),
          v.metadata({ examples: [2] }),
        ),
      ),
      signer_group_id: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'If provided, this value points signers that are assigned the same inputs and belongs to same signer group.\nA signer group is not a Box Group. It is an entity that belongs to the template itself and can only be used\nwithin Box Sign requests created from it.',
          ),
          v.metadata({ examples: ['cd4ff89-8fc1-42cf-8b29-1890dedd26d7'] }),
        ),
      ),
      label: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'A placeholder label for the signer set by the template creator to differentiate between signers.',
          ),
          v.metadata({ examples: ['Jane Doe'] }),
        ),
      ),
      public_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An identifier for the signer. This can be used to identify a signer within the template.',
          ),
          v.metadata({ examples: ['RJZYYVPR'] }),
        ),
      ),
      is_password_required: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'If true for signers with a defined email, the password provided when the template was created is used by default. \nIf true for signers without a specified / defined email, the creator needs to provide a password when using the template.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      is_phone_number_required: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'If true for signers with a defined email, the phone number provided when the template was created is used by default. \nIf true for signers without a specified / defined email, the template creator needs to provide a phone number when creating a request.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      login_required: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('If true, the signer is required to login to access the document.'),
          v.metadata({ examples: [true] }),
        ),
      ),
      verification_method: v.optional(
        v.pipe(
          v.union([
            TemplateSignerVerificationMethodSchema,
            v.pipe(
              v.nullable(v.partial(v.strictObject({}))),
              v.description('The definition for a null schema type in OpenAPI `3.0`.'),
            ),
          ]),
          v.description('The verification method for the signer.'),
          v.metadata({ examples: [{ type: 'login' }] }),
        ),
      ),
    }),
    v.description('The schema for a Signer for Templates.'),
  ),
  v.metadata({ ref: 'TemplateSigner' }),
)

export type TemplateSigner = v.InferOutput<typeof TemplateSignerSchema>

export const SignTemplateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.pipe(
          v.literal('sign-template'),
          v.description('The value will always be `sign-template`.'),
          v.metadata({ examples: ['sign-template'] }),
        ),
        id: v.pipe(
          v.string(),
          v.description('Template identifier.'),
          v.metadata({ examples: ['4206996024-14944f75-c34b-478a-95a1-264b1ff80d35'] }),
        ),
        name: v.pipe(
          v.nullable(v.string()),
          v.description('The name of the template.'),
          v.metadata({ examples: ['Official contract'] }),
        ),
        email_subject: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Subject of signature request email. This is cleaned by sign\nrequest. If this field is not passed, a default subject will be used.',
          ),
          v.metadata({ examples: ['Sign Request from Acme'] }),
        ),
        email_message: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Message to include in signature request email. The field\nis cleaned through sanitization of specific characters. However,\nsome html tags are allowed. Links included in the\nmessage are also converted to hyperlinks in the email. The\nmessage may contain the following html tags including `a`, `abbr`,\n`acronym`, `b`, `blockquote`, `code`, `em`, `i`, `ul`, `li`, `ol`, and\n`strong`. Be aware that when the text\nto html ratio is too high, the email\nmay end up in spam filters. Custom styles on\nthese tags are not allowed.\nIf this field is not passed, a default message will be used.',
          ),
          v.metadata({ examples: ['Hello! Please sign the document below'] }),
        ),
        days_valid: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(730))),
          v.description(
            'Set the number of days after which the\ncreated signature request will automatically\nexpire if not completed. By default, we do\nnot apply any expiration date on signature\nrequests, and the signature request does not expire.',
          ),
          v.metadata({ examples: [2] }),
        ),
        parent_folder: v.intersect([
          FolderMiniSchema,
          v.pipe(
            v.any(),
            v.description(
              'The destination folder to place final, signed document and signing\nlog. Only `ID` and `type` fields are required. The root folder,\nfolder ID `0`, cannot be used.',
            ),
          ),
        ]),
        source_files: v.pipe(
          v.array(FileMiniSchema),
          v.description(
            'List of files to create a signing document from.\nOnly the ID and type fields are required\nfor each file.',
          ),
        ),
        are_fields_locked: v.pipe(
          v.boolean(),
          v.description('Indicates if the template input\nfields are editable or not.'),
          v.metadata({ examples: [false] }),
        ),
        are_options_locked: v.pipe(
          v.boolean(),
          v.description(
            'Indicates if the template document options\nare editable or not,\nfor example renaming the document.',
          ),
          v.metadata({ examples: [true] }),
        ),
        are_recipients_locked: v.pipe(
          v.boolean(),
          v.description('Indicates if the template signers are editable or not.'),
          v.metadata({ examples: [false] }),
        ),
        are_email_settings_locked: v.pipe(
          v.boolean(),
          v.description('Indicates if the template email settings are editable or not.'),
          v.metadata({ examples: [true] }),
        ),
        are_files_locked: v.pipe(
          v.boolean(),
          v.description(
            'Indicates if the template files are editable or not.\nThis includes deleting or renaming template files.',
          ),
          v.metadata({ examples: [true] }),
        ),
        signers: v.pipe(
          v.array(TemplateSignerSchema),
          v.description(
            'Array of signers for the template.\n\n**Note**: It may happen that some signers specified in the template belong to conflicting [segments](https://developer.box.com/reference/resources/shield-information-barrier-segment-member) (user groups).\nThis means that due to the security policies, users are assigned to segments to prevent exchanges or communication that could lead to ethical conflicts.\nIn such a case, an attempt to send a sign request based on a template that lists signers in conflicting segments will result in an error.\n\nRead more about [segments and ethical walls](https://support.box.com/hc/en-us/articles/9920431507603-Understanding-Information-Barriers#h_01GFVJEHQA06N7XEZ4GCZ9GFAQ).',
          ),
        ),
        additional_info: v.pipe(
          v.partial(
            v.object({
              non_editable: v.pipe(
                v.array(
                  v.picklist([
                    'email_subject',
                    'email_message',
                    'name',
                    'days_valid',
                    'signers',
                    'source_files',
                  ]),
                ),
                v.description('Non editable fields.'),
                v.metadata({ examples: [['email_subject', 'name']] }),
              ),
              required: v.pipe(
                v.partial(
                  v.object({
                    signers: v.pipe(
                      v.array(
                        v.pipe(v.array(v.literal('email')), v.metadata({ examples: [['email']] })),
                      ),
                      v.description('Required signer fields.'),
                      v.metadata({ examples: [[['email'], ['email']]] }),
                    ),
                  }),
                ),
                v.description('Required fields.'),
              ),
            }),
          ),
          v.description(
            'Additional information on which fields are\nrequired and which fields are not editable.',
          ),
        ),
        ready_sign_link: v.pipe(
          v.nullable(
            v.partial(
              v.object({
                url: v.pipe(
                  v.string(),
                  v.description('The URL that can be sent to signers.'),
                  v.metadata({
                    examples: [
                      '"https://app.box.com/sign/\nready-sign-link/a1cdf2c7-fa81-4a67-8163-1e5f4dbe5178"',
                    ],
                  }),
                ),
                name: v.pipe(
                  v.nullable(v.string()),
                  v.description('Request name.'),
                  v.metadata({ examples: ['Official contract'] }),
                ),
                instructions: v.pipe(
                  v.nullable(v.string()),
                  v.description('Extra instructions for all signers.'),
                  v.metadata({ examples: ['Hello! Please sign the document below'] }),
                ),
                folder_id: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'The destination folder to place final,\nsigned document and signing\nlog. Only `ID` and `type` fields are required.\nThe root folder,\nfolder ID `0`, cannot be used.',
                  ),
                  v.metadata({ examples: ['12345'] }),
                ),
                is_notification_disabled: v.pipe(
                  v.boolean(),
                  v.description('Whether to disable notifications when\na signer has signed.'),
                  v.metadata({ examples: [true] }),
                ),
                is_active: v.pipe(
                  v.boolean(),
                  v.description('Whether the ready sign link is enabled or not.'),
                  v.metadata({ examples: [false] }),
                ),
              }),
            ),
          ),
          v.description(
            "Box's ready-sign link feature enables you to create a\nlink to a signature request that\nyou've created from a template. Use this link\nwhen you want to post a signature request\non a public form — such as an email, social media post,\nor web page — without knowing who the signers will be.\nNote: The ready-sign link feature is\nlimited to Enterprise Plus customers and not\navailable to Box Verified Enterprises.",
          ),
        ),
        custom_branding: v.pipe(
          v.nullable(
            v.partial(
              v.object({
                company_name: v.pipe(
                  v.nullable(v.string()),
                  v.description('Name of the company.'),
                  v.metadata({ examples: ['Corporation inc.'] }),
                ),
                logo_uri: v.pipe(
                  v.nullable(v.string()),
                  v.description('Custom branding logo URI in the form of a base64 image.'),
                  v.metadata({
                    examples: [
                      'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA\nAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A\n8AAQUBAScY42YAAAAASUVORK5CYII=',
                    ],
                  }),
                ),
                branding_color: v.pipe(
                  v.nullable(v.string()),
                  v.description('Custom branding color in hex.'),
                  v.metadata({ examples: ['9E5E6F'] }),
                ),
                email_footer_text: v.pipe(
                  v.nullable(v.string()),
                  v.description('Content of the email footer.'),
                  v.metadata({ examples: ['Contact email email@mail.com'] }),
                ),
              }),
            ),
          ),
          v.description('Custom branding applied to notifications\nand signature requests.'),
        ),
        request_flow: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The sign flow of sign requests created from the template. Values can include `standard` or `cfr11`.',
          ),
          v.metadata({ examples: ['standard'] }),
        ),
      }),
    ),
    v.description('A Box Sign template object.'),
  ),
  v.metadata({ ref: 'SignTemplate' }),
)

export type SignTemplate = v.InferOutput<typeof SignTemplateSchema>

export const SignTemplatesSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
            limit: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              ),
              v.metadata({ examples: [1000] }),
            ),
            next_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the next page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
            ),
            prev_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the previous page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'] }),
            ),
          }),
        ),
        v.description('The part of an API response that describes marker\nbased pagination.'),
      ),
      v.partial(
        v.object({
          entries: v.pipe(v.array(SignTemplateSchema), v.description('A list of templates.')),
        }),
      ),
    ]),
    v.description('A list of templates, as returned from any Box Sign\nAPI endpoints by default.'),
  ),
  v.metadata({ ref: 'SignTemplates' }),
)

export type SignTemplates = v.InferOutput<typeof SignTemplatesSchema>

export const TimelineSkillCardSchema = v.pipe(
  v.pipe(
    v.object({
      created_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The optional date and time this card was created at.'),
          v.metadata({ examples: ['2018-04-13T13:53:23-07:00'] }),
        ),
      ),
      type: v.pipe(
        v.literal('skill_card'),
        v.description('The value will always be `skill_card`.'),
        v.metadata({ examples: ['skill_card'] }),
      ),
      skill_card_type: v.pipe(
        v.literal('timeline'),
        v.description('The value will always be `timeline`.'),
        v.metadata({ examples: ['timeline'] }),
      ),
      skill_card_title: v.optional(
        v.pipe(
          v.object({
            code: v.optional(
              v.pipe(
                v.string(),
                v.description('An optional identifier for the title.'),
                v.metadata({ examples: ['Faces'] }),
              ),
            ),
            message: v.pipe(
              v.string(),
              v.description('The actual title to show in the UI.'),
              v.metadata({ examples: ['Faces'] }),
            ),
          }),
          v.description('The title of the card.'),
        ),
      ),
      skill: v.pipe(
        v.object({
          type: v.pipe(
            v.literal('service'),
            v.description('The value will always be `service`.'),
            v.metadata({ examples: ['service'] }),
          ),
          id: v.pipe(
            v.string(),
            v.description(
              'A custom identifier that represent the service that\napplied this metadata.',
            ),
            v.metadata({ examples: ['image-recognition-service'] }),
          ),
        }),
        v.description('The service that applied this metadata.'),
      ),
      invocation: v.pipe(
        v.object({
          type: v.pipe(
            v.literal('skill_invocation'),
            v.description('The value will always be `skill_invocation`.'),
            v.metadata({ examples: ['skill_invocation'] }),
          ),
          id: v.pipe(
            v.string(),
            v.description(
              'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
            ),
            v.metadata({ examples: ['image-recognition-service-123'] }),
          ),
        }),
        v.description(
          'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
        ),
      ),
      duration: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('An total duration in seconds of the timeline.'),
          v.metadata({ examples: [1000] }),
        ),
      ),
      entries: v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                text: v.pipe(
                  v.string(),
                  v.description(
                    'The text of the entry. This would be the display\nname for an item being placed on the timeline, for example the name\nof the person who was detected in a video.',
                  ),
                  v.metadata({ examples: ['John'] }),
                ),
                appears: v.pipe(
                  v.array(
                    v.pipe(
                      v.partial(
                        v.object({
                          start: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'The time in seconds when an\nentry should start appearing on a timeline.',
                            ),
                            v.metadata({ examples: [1] }),
                          ),
                          end: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'The time in seconds when an\nentry should stop appearing on a timeline.',
                            ),
                            v.metadata({ examples: [20] }),
                          ),
                        }),
                      ),
                      v.description('The timestamp for an entry.'),
                    ),
                  ),
                  v.description(
                    'Defines a list of timestamps for when this item should appear on the\ntimeline.',
                  ),
                ),
                image_url: v.pipe(
                  v.string(),
                  v.description(
                    'The image to show on a for an entry that appears\non a timeline. This image URL is required for every entry.\n\nThe image will be shown in a\nlist of items (for example faces), and clicking\nthe image will show the user where that entry\nappears during the duration of this entry.',
                  ),
                  v.metadata({ examples: ['https://example.com/image1.jpg'] }),
                ),
              }),
            ),
            v.description("An single item that's placed on multiple items on the timeline."),
          ),
        ),
        v.description('A list of entries on the timeline.'),
      ),
    }),
    v.description('A Box Skill metadata card that places a list of images on a\ntimeline.'),
  ),
  v.metadata({ ref: 'TimelineSkillCard' }),
)

export type TimelineSkillCard = v.InferOutput<typeof TimelineSkillCardSchema>

export const TranscriptSkillCardSchema = v.pipe(
  v.pipe(
    v.object({
      created_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The optional date and time this card was created at.'),
          v.metadata({ examples: ['2018-04-13T13:53:23-07:00'] }),
        ),
      ),
      type: v.pipe(
        v.literal('skill_card'),
        v.description('The value will always be `skill_card`.'),
        v.metadata({ examples: ['skill_card'] }),
      ),
      skill_card_type: v.pipe(
        v.literal('transcript'),
        v.description('The value will always be `transcript`.'),
        v.metadata({ examples: ['transcript'] }),
      ),
      skill_card_title: v.optional(
        v.pipe(
          v.object({
            code: v.optional(
              v.pipe(
                v.string(),
                v.description('An optional identifier for the title.'),
                v.metadata({ examples: ['my_transcripts'] }),
              ),
            ),
            message: v.pipe(
              v.string(),
              v.description('The actual title to show in the UI.'),
              v.metadata({ examples: ['My Transcripts'] }),
            ),
          }),
          v.description('The title of the card.'),
        ),
      ),
      skill: v.pipe(
        v.object({
          type: v.pipe(
            v.literal('service'),
            v.description('The value will always be `service`.'),
            v.metadata({ examples: ['service'] }),
          ),
          id: v.pipe(
            v.string(),
            v.description(
              'A custom identifier that represent the service that\napplied this metadata.',
            ),
            v.metadata({ examples: ['transciption-service'] }),
          ),
        }),
        v.description('The service that applied this metadata.'),
      ),
      invocation: v.pipe(
        v.object({
          type: v.pipe(
            v.literal('skill_invocation'),
            v.description('The value will always be `skill_invocation`.'),
            v.metadata({ examples: ['skill_invocation'] }),
          ),
          id: v.pipe(
            v.string(),
            v.description(
              'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
            ),
            v.metadata({ examples: ['transciption-service-123'] }),
          ),
        }),
        v.description(
          'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
        ),
      ),
      duration: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'An optional total duration in seconds.\n\nUsed with a `skill_card_type` of `transcript` or\n`timeline`.',
          ),
          v.metadata({ examples: [1000] }),
        ),
      ),
      entries: v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                text: v.pipe(
                  v.string(),
                  v.description(
                    'The text of the entry. This would be the transcribed text assigned\nto the entry on the timeline.',
                  ),
                  v.metadata({ examples: ['Hi, and welcome to this video...'] }),
                ),
                appears: v.pipe(
                  v.array(
                    v.pipe(
                      v.partial(
                        v.object({
                          start: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'The time in seconds when an\nentry should start appearing on a timeline.',
                            ),
                            v.metadata({ examples: [1] }),
                          ),
                        }),
                      ),
                      v.description('The timestamp for an entry.'),
                    ),
                  ),
                  v.description(
                    'Defines when a transcribed bit of text appears. This only includes a\nstart time and no end time.',
                  ),
                ),
              }),
            ),
            v.description('An entry in the `entries` attribute of a metadata card.'),
          ),
        ),
        v.description(
          'A list of entries for the card. This represents the individual entries of\nthe transcription.',
        ),
      ),
    }),
    v.description('A Box Skill metadata card that adds a transcript to a file.'),
  ),
  v.metadata({ ref: 'TranscriptSkillCard' }),
)

export type TranscriptSkillCard = v.InferOutput<typeof TranscriptSkillCardSchema>

export const StatusSkillCardSchema = v.pipe(
  v.pipe(
    v.object({
      created_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The optional date and time this card was created at.'),
          v.metadata({ examples: ['2018-04-13T13:53:23-07:00'] }),
        ),
      ),
      type: v.pipe(
        v.literal('skill_card'),
        v.description('The value will always be `skill_card`.'),
        v.metadata({ examples: ['skill_card'] }),
      ),
      skill_card_type: v.pipe(
        v.literal('status'),
        v.description('The value will always be `status`.'),
        v.metadata({ examples: ['status'] }),
      ),
      skill_card_title: v.optional(
        v.pipe(
          v.object({
            code: v.optional(
              v.pipe(
                v.string(),
                v.description('An optional identifier for the title.'),
                v.metadata({ examples: ['status'] }),
              ),
            ),
            message: v.pipe(
              v.string(),
              v.description('The actual title to show in the UI.'),
              v.metadata({ examples: ['Status'] }),
            ),
          }),
          v.description('The title of the card.'),
        ),
      ),
      status: v.pipe(
        v.object({
          code: v.pipe(
            v.picklist([
              'invoked',
              'processing',
              'success',
              'transient_failure',
              'permanent_failure',
            ]),
            v.description(
              'A code for the status of this Skill invocation. By\ndefault each of these will have their own accompanied\nmessages. These can be adjusted by setting the `message`\nvalue on this object.',
            ),
            v.metadata({ examples: ['success'] }),
          ),
          message: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'A custom message that can be provided with this status.\nThis will be shown in the web app to the end user.',
              ),
              v.metadata({ examples: ["We're preparing to process your file. Please hold on!"] }),
            ),
          ),
        }),
        v.description(
          'Sets the status of the skill. This can be used to show a message to the user while the Skill is processing the data, or if it was not able to process the file.',
        ),
      ),
      skill: v.pipe(
        v.object({
          type: v.pipe(
            v.literal('service'),
            v.description('The value will always be `service`.'),
            v.metadata({ examples: ['service'] }),
          ),
          id: v.pipe(
            v.string(),
            v.description(
              'A custom identifier that represent the service that\napplied this metadata.',
            ),
            v.metadata({ examples: ['image-recognition-service'] }),
          ),
        }),
        v.description('The service that applied this metadata.'),
      ),
      invocation: v.pipe(
        v.object({
          type: v.pipe(
            v.literal('skill_invocation'),
            v.description('The value will always be `skill_invocation`.'),
            v.metadata({ examples: ['skill_invocation'] }),
          ),
          id: v.pipe(
            v.string(),
            v.description(
              'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
            ),
            v.metadata({ examples: ['image-recognition-service-123'] }),
          ),
        }),
        v.description(
          'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
        ),
      ),
    }),
    v.description('A Box Skill metadata card that puts a status message in the metadata sidebar.'),
  ),
  v.metadata({ ref: 'StatusSkillCard' }),
)

export type StatusSkillCard = v.InferOutput<typeof StatusSkillCardSchema>

export const SkillCardSchema = v.pipe(
  v.pipe(
    v.union([
      KeywordSkillCardSchema,
      TimelineSkillCardSchema,
      TranscriptSkillCardSchema,
      StatusSkillCardSchema,
    ]),
    v.description('Box Skill card.'),
  ),
  v.metadata({ ref: 'SkillCard' }),
)

export type SkillCard = v.InferOutput<typeof SkillCardSchema>

export const SkillCardsMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        $canEdit: v.pipe(
          v.boolean(),
          v.description('Whether the user can edit this metadata.'),
          v.metadata({ examples: [true] }),
        ),
        $id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.maxCodePoints(36),
          ),
          v.description('A UUID to identify the metadata object.'),
          v.metadata({ examples: ['01234500-12f1-1234-aa12-b1d234cb567e'] }),
        ),
        $parent: v.pipe(
          v.string(),
          v.description('An ID for the parent folder.'),
          v.metadata({ examples: ['folder_59449484661,'] }),
        ),
        $scope: v.pipe(
          v.string(),
          v.description('An ID for the scope in which this template\nhas been applied.'),
          v.metadata({ examples: ['enterprise_27335'] }),
        ),
        $template: v.pipe(
          v.string(),
          v.description('The name of the template.'),
          v.metadata({ examples: ['properties'] }),
        ),
        $type: v.pipe(
          v.string(),
          v.description(
            'A unique identifier for the "type" of this instance. This is an internal\nsystem property and should not be used by a client application.',
          ),
          v.metadata({ examples: ['properties-6bcba49f-ca6d-4d2a-a758-57fe6edf44d0'] }),
        ),
        $typeVersion: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The last-known version of the template of the object. This is an internal\nsystem property and should not be used by a client application.',
          ),
          v.metadata({ examples: [2] }),
        ),
        $version: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The version of the metadata object. Starts at 0 and increases every time\na user-defined property is modified.',
          ),
          v.metadata({ examples: [1] }),
        ),
        cards: v.pipe(
          v.array(SkillCardSchema),
          v.description('A list of Box Skill cards that have been applied to this file.'),
        ),
      }),
    ),
    v.description('The metadata assigned to a using for Box skills.'),
  ),
  v.metadata({ ref: 'SkillCardsMetadata' }),
)

export type SkillCardsMetadata = v.InferOutput<typeof SkillCardsMetadataSchema>

export const StoragePolicyMiniSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this storage policy.'),
        v.metadata({ examples: ['11446498'] }),
      ),
      type: v.pipe(
        v.literal('storage_policy'),
        v.description('The value will always be `storage_policy`.'),
        v.metadata({ examples: ['storage_policy'] }),
      ),
    }),
    v.description('A mini description of a Storage Policy object.'),
  ),
  v.metadata({ ref: 'StoragePolicy--Mini' }),
)

export type StoragePolicyMini = v.InferOutput<typeof StoragePolicyMiniSchema>

export const StoragePolicySchema = v.pipe(
  v.pipe(
    v.intersect([
      StoragePolicyMiniSchema,
      v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('A descriptive name of the region.'),
            v.metadata({ examples: ['Montreal / Dublin'] }),
          ),
        }),
      ),
    ]),
    v.description('The Storage Policy object describes the storage zone.'),
  ),
  v.metadata({ ref: 'StoragePolicy' }),
)

export type StoragePolicy = v.InferOutput<typeof StoragePolicySchema>

export const StoragePoliciesSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
            limit: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              ),
              v.metadata({ examples: [1000] }),
            ),
            next_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the next page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
            ),
            prev_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the previous page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'] }),
            ),
          }),
        ),
        v.description('The part of an API response that describes marker\nbased pagination.'),
      ),
      v.partial(
        v.object({
          entries: v.pipe(
            v.array(StoragePolicySchema),
            v.description('A list of storage policies.'),
          ),
        }),
      ),
    ]),
    v.description('A list of storage policies.'),
  ),
  v.metadata({ ref: 'StoragePolicies' }),
)

export type StoragePolicies = v.InferOutput<typeof StoragePoliciesSchema>

export const StoragePolicyAssignmentSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for a storage policy assignment.'),
        v.metadata({ examples: ['ZW50ZXJwcmlzZV8xMjM0NTY3ODkw'] }),
      ),
      type: v.pipe(
        v.literal('storage_policy_assignment'),
        v.description('The value will always be `storage_policy_assignment`.'),
        v.metadata({ examples: ['storage_policy_assignment'] }),
      ),
      storage_policy: v.optional(
        v.intersect([
          StoragePolicyMiniSchema,
          v.pipe(v.any(), v.description('The assigned storage policy.')),
        ]),
      ),
      assigned_to: v.optional(
        v.intersect([
          v.pipe(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description('The unique identifier for this object.'),
                  v.metadata({ examples: ['11446498'] }),
                ),
                type: v.pipe(
                  v.string(),
                  v.description('The type for this object.'),
                  v.metadata({ examples: ['file'] }),
                ),
              }),
            ),
            v.description('The bare basic reference for an object.'),
          ),
          v.pipe(v.any(), v.description('The enterprise or use the policy is assigned to.')),
        ]),
      ),
    }),
    v.description('The assignment of a storage policy to a user or enterprise.'),
  ),
  v.metadata({ ref: 'StoragePolicyAssignment' }),
)

export type StoragePolicyAssignment = v.InferOutput<typeof StoragePolicyAssignmentSchema>

export const StoragePolicyAssignmentsSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
            limit: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              ),
              v.metadata({ examples: [1000] }),
            ),
            next_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the next page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
            ),
            prev_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the previous page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'] }),
            ),
          }),
        ),
        v.description('The part of an API response that describes marker\nbased pagination.'),
      ),
      v.partial(
        v.object({
          entries: v.pipe(
            v.array(StoragePolicyAssignmentSchema),
            v.description('A list of storage policy assignments.'),
          ),
        }),
      ),
    ]),
    v.description('A list of storage policy assignments.'),
  ),
  v.metadata({ ref: 'StoragePolicyAssignments' }),
)

export type StoragePolicyAssignments = v.InferOutput<typeof StoragePolicyAssignmentsSchema>

export const TaskAssignmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for this task assignment.'),
          v.metadata({ examples: ['11446498'] }),
        ),
        type: v.pipe(
          v.literal('task_assignment'),
          v.description('The value will always be `task_assignment`.'),
          v.metadata({ examples: ['task_assignment'] }),
        ),
        item: v.intersect([
          FileMiniSchema,
          v.pipe(v.any(), v.description('The file that the task has been assigned to.')),
        ]),
        assigned_to: v.intersect([
          UserMiniSchema,
          v.pipe(v.any(), v.description('The user that the task has been assigned to.')),
        ]),
        message: v.pipe(
          v.string(),
          v.description(
            'A message that will is included with the task\nassignment. This is visible to the assigned user in the web and mobile\nUI.',
          ),
          v.metadata({ examples: ['Please review'] }),
        ),
        completed_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The date at which this task assignment was\ncompleted. This will be `null` if the task is not completed yet.',
          ),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        assigned_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date at which this task was assigned to the user.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        reminded_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The date at which the assigned user was reminded of this task\nassignment.',
          ),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        resolution_state: v.pipe(
          v.picklist(['completed', 'incomplete', 'approved', 'rejected']),
          v.description(
            'The current state of the assignment. The available states depend on\nthe `action` value of the task object.',
          ),
          v.metadata({ examples: ['incomplete'] }),
        ),
        assigned_by: v.intersect([
          UserMiniSchema,
          v.pipe(v.any(), v.description('The user who assigned this task.')),
        ]),
      }),
    ),
    v.description('A task assignment defines which task is assigned to which user to complete.'),
  ),
  v.metadata({ ref: 'TaskAssignment' }),
)

export type TaskAssignment = v.InferOutput<typeof TaskAssignmentSchema>

export const TaskAssignmentsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        total_count: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The total number of items in this collection.'),
          v.metadata({ examples: [100] }),
        ),
        entries: v.pipe(
          v.array(TaskAssignmentSchema),
          v.description('A list of task assignments.'),
        ),
      }),
    ),
    v.description('A list of task assignments.'),
  ),
  v.metadata({ ref: 'TaskAssignments' }),
)

export type TaskAssignments = v.InferOutput<typeof TaskAssignmentsSchema>

export const TaskSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for this task.'),
          v.metadata({ examples: ['11446498'] }),
        ),
        type: v.pipe(
          v.literal('task'),
          v.description('The value will always be `task`.'),
          v.metadata({ examples: ['task'] }),
        ),
        item: v.intersect([
          FileMiniSchema,
          v.pipe(v.any(), v.description('The file associated with the task.')),
        ]),
        due_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the task is due.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        action: v.pipe(
          v.picklist(['review', 'complete']),
          v.description('The type of task the task assignee will be prompted to\nperform.'),
          v.metadata({ examples: ['review'] }),
        ),
        message: v.pipe(
          v.string(),
          v.description('A message that will be included with the task.'),
          v.metadata({ examples: ['Legal review'] }),
        ),
        task_assignment_collection: v.intersect([
          TaskAssignmentsSchema,
          v.pipe(
            v.any(),
            v.description('A collection of task assignment objects\nassociated with the task.'),
          ),
        ]),
        is_completed: v.pipe(
          v.boolean(),
          v.description('Whether the task has been completed.'),
          v.metadata({ examples: [true] }),
        ),
        created_by: v.intersect([
          UserMiniSchema,
          v.pipe(v.any(), v.description('The user who created the task.')),
        ]),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the task object was created.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        completion_rule: v.pipe(
          v.picklist(['all_assignees', 'any_assignee']),
          v.description(
            'Defines which assignees need to complete this task before the task\nis considered completed.\n\n* `all_assignees` requires all assignees to review or\napprove the task in order for it to be considered completed.\n* `any_assignee` accepts any one assignee to review or\napprove the task in order for it to be considered completed.',
          ),
          v.metadata({ examples: ['all_assignees'] }),
        ),
      }),
    ),
    v.description(
      'A task allows for file-centric workflows within Box. Users can\ncreate tasks on files and assign them to other users for them to complete the\ntasks.',
    ),
  ),
  v.metadata({ ref: 'Task' }),
)

export type Task = v.InferOutput<typeof TaskSchema>

export const TasksSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        total_count: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.',
          ),
          v.metadata({ examples: [5000] }),
        ),
        entries: v.pipe(v.array(TaskSchema), v.description('A list of tasks.')),
      }),
    ),
    v.description('A list of tasks.'),
  ),
  v.metadata({ ref: 'Tasks' }),
)

export type Tasks = v.InferOutput<typeof TasksSchema>

export const TermsOfServiceSchema = v.pipe(
  v.pipe(
    v.intersect([
      TermsOfServiceBaseSchema,
      v.partial(
        v.object({
          status: v.pipe(
            v.picklist(['enabled', 'disabled']),
            v.description('Whether these terms are enabled or not.'),
            v.metadata({ examples: ['enabled'] }),
          ),
          enterprise: v.intersect([
            v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('The unique identifier for this enterprise.'),
                    v.metadata({ examples: ['11446498'] }),
                  ),
                  type: v.pipe(
                    v.literal('enterprise'),
                    v.description('The value will always be `enterprise`.'),
                    v.metadata({ examples: ['enterprise'] }),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description('The name of the enterprise.'),
                    v.metadata({ examples: ['Acme Inc.'] }),
                  ),
                }),
              ),
              v.description('A representation of a Box enterprise.'),
            ),
            v.pipe(v.any(), v.description('The enterprise these terms apply to.')),
          ]),
          tos_type: v.pipe(
            v.picklist(['managed', 'external']),
            v.description('Whether to apply these terms to managed users or external users.'),
            v.metadata({ examples: ['managed'] }),
          ),
          text: v.pipe(
            v.string(),
            v.description(
              'The text for your terms and conditions. This text could be\nempty if the `status` is set to `disabled`.',
            ),
            v.metadata({ examples: ['By using this service, you agree to ...'] }),
          ),
          created_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When the legal item was created.'),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
          modified_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When the legal item was modified.'),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
        }),
      ),
    ]),
    v.description(
      'The root-level record that is supposed to represent a\nsingle Terms of Service.',
    ),
  ),
  v.metadata({ ref: 'TermsOfService' }),
)

export type TermsOfService = v.InferOutput<typeof TermsOfServiceSchema>

export const TermsOfServicesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        total_count: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The total number of objects.'),
          v.metadata({ examples: [2] }),
        ),
        entries: v.pipe(
          v.array(TermsOfServiceSchema),
          v.description('A list of terms of service objects.'),
        ),
      }),
    ),
    v.description('A list of terms of services.'),
  ),
  v.metadata({ ref: 'TermsOfServices' }),
)

export type TermsOfServices = v.InferOutput<typeof TermsOfServicesSchema>

export const TermsOfServiceUserStatusSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this terms of service user status.'),
        v.metadata({ examples: ['11446498'] }),
      ),
      type: v.pipe(
        v.literal('terms_of_service_user_status'),
        v.description('The value will always be `terms_of_service_user_status`.'),
        v.metadata({ examples: ['terms_of_service_user_status'] }),
      ),
      tos: v.optional(
        v.intersect([
          TermsOfServiceBaseSchema,
          v.pipe(v.any(), v.description('The terms of service.')),
        ]),
      ),
      user: v.optional(v.intersect([UserMiniSchema, v.pipe(v.any(), v.description('The user.'))])),
      is_accepted: v.optional(
        v.pipe(
          v.boolean(),
          v.description('If the user has accepted the terms of services.'),
          v.metadata({ examples: [true] }),
        ),
      ),
      created_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the legal item was created.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
      ),
      modified_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the legal item was modified.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
      ),
    }),
    v.description('The association between a Terms of Service and a user.'),
  ),
  v.metadata({ ref: 'TermsOfServiceUserStatus' }),
)

export type TermsOfServiceUserStatus = v.InferOutput<typeof TermsOfServiceUserStatusSchema>

export const TermsOfServiceUserStatusesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        total_count: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The total number of objects.'),
          v.metadata({ examples: [2] }),
        ),
        entries: v.pipe(
          v.array(TermsOfServiceUserStatusSchema),
          v.description('A list of terms of service user statuses.'),
        ),
      }),
    ),
    v.description('A list of terms of service user statuses.'),
  ),
  v.metadata({ ref: 'TermsOfServiceUserStatuses' }),
)

export type TermsOfServiceUserStatuses = v.InferOutput<typeof TermsOfServiceUserStatusesSchema>

export const TrackingCodeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.pipe(
          v.literal('tracking_code'),
          v.description('The value will always be `tracking_code`.'),
          v.metadata({ examples: ['tracking_code'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the tracking code, which must be preconfigured in\nthe Admin Console.',
          ),
          v.metadata({ examples: ['department'] }),
        ),
        value: v.pipe(
          v.string(),
          v.description('The value of the tracking code.'),
          v.metadata({ examples: ['Sales'] }),
        ),
      }),
    ),
    v.description(
      'Tracking codes allow an admin to generate reports from the admin console\nand assign an attribute to a specific group of users.\nThis setting must be enabled for an enterprise before it can be used.',
    ),
  ),
  v.metadata({ ref: 'TrackingCode' }),
)

export type TrackingCode = v.InferOutput<typeof TrackingCodeSchema>

export const TrashFileSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'The unique identifier that represent a file.\n\nThe ID for any file can be determined\nby visiting a file in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/files/123`\nthe `file_id` is `123`.',
        ),
        v.metadata({ examples: ['123456789'] }),
      ),
      etag: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The HTTP `etag` of this file. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the file if (no) changes have happened.',
          ),
          v.metadata({ examples: ['1'] }),
        ),
      ),
      type: v.pipe(
        v.literal('file'),
        v.description('The value will always be `file`.'),
        v.metadata({ examples: ['file'] }),
      ),
      sequence_id: v.intersect([
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
          ),
          v.metadata({ examples: ['3'] }),
        ),
        v.any(),
      ]),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the file.'),
          v.metadata({ examples: ['Contract.pdf'] }),
        ),
      ),
      sha1: v.pipe(
        v.string(),
        v.description(
          'The SHA1 hash of the file. This can be used to compare the contents\nof a file on Box with a local file.',
        ),
        v.metadata({ examples: ['85136C79CBF9FE36BB9D05D0639C70C265C18D37'] }),
      ),
      file_version: v.optional(
        v.intersect([
          FileVersionMiniSchema,
          v.pipe(v.any(), v.description('The information about the current version of the file.')),
        ]),
      ),
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description('The optional description of this file.'),
        v.metadata({ examples: ['Contract for Q1 renewal'] }),
      ),
      size: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The file size in bytes. Be careful parsing this integer as it can\nget very large and cause an integer overflow.',
        ),
        v.metadata({ examples: [629644] }),
      ),
      path_collection: v.intersect([
        v.pipe(
          v.object({
            total_count: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('The number of folders in this list.'),
              v.metadata({ examples: [1] }),
            ),
            entries: v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.object({
                      type: v.pipe(
                        v.literal('folder'),
                        v.description('The value will always be `folder`.'),
                        v.metadata({ examples: ['folder'] }),
                      ),
                      id: v.pipe(
                        v.string(),
                        v.description('The unique identifier that represent a folder.'),
                        v.metadata({ examples: ['123456789'] }),
                      ),
                      sequence_id: v.pipe(
                        v.nullable(v.string()),
                        v.description('This field is null for the Trash folder.'),
                        v.metadata({ examples: [null] }),
                      ),
                      etag: v.pipe(
                        v.nullable(v.string()),
                        v.description('This field is null for the Trash folder.'),
                        v.metadata({ examples: [null] }),
                      ),
                      name: v.pipe(
                        v.string(),
                        v.description('The name of the Trash folder.'),
                        v.metadata({ examples: ['Trash'] }),
                      ),
                    }),
                  ),
                  v.description('The parent folder for this item.'),
                ),
              ),
              v.description("Array of folders for this item's path collection."),
            ),
          }),
          v.description('A list of parent folders for an item in the trash.'),
        ),
        v.pipe(
          v.any(),
          v.description(
            'The tree of folders that this file is contained in,\nstarting at the root.',
          ),
        ),
        v.any(),
      ]),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the file was created on Box.'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
      modified_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the file was last updated on Box.'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
      trashed_at: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The time at which this file was put in the trash.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
      ),
      purged_at: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The time at which this file is expected to be purged\nfrom the trash.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
      ),
      content_created_at: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'The date and time at which this file was originally\ncreated, which might be before it was uploaded to Box.',
          ),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
      ),
      content_modified_at: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'The date and time at which this file was last updated,\nwhich might be before it was uploaded to Box.',
          ),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
      ),
      created_by: v.optional(
        v.intersect([
          UserMiniSchema,
          v.pipe(v.any(), v.description('The user who created this file.')),
        ]),
      ),
      modified_by: v.intersect([
        UserMiniSchema,
        v.pipe(v.any(), v.description('The user who last modified this file.')),
        v.any(),
      ]),
      owned_by: v.intersect([
        UserMiniSchema,
        v.pipe(v.any(), v.description('The user who owns this file.')),
        v.any(),
      ]),
      shared_link: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The shared link for this file. This will\nbe `null` if a file has been trashed, since the link will no longer\nbe active.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      parent: v.optional(
        v.nullable(
          v.intersect([
            FolderMiniSchema,
            v.pipe(v.any(), v.description('The folder that this file is located within.')),
          ]),
        ),
      ),
      item_status: v.pipe(
        v.picklist(['active', 'trashed', 'deleted']),
        v.description(
          'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
        ),
        v.metadata({ examples: ['trashed'] }),
      ),
    }),
    v.description('Represents a trashed file.'),
  ),
  v.metadata({ ref: 'TrashFile' }),
)

export type TrashFile = v.InferOutput<typeof TrashFileSchema>

export const TrashFileRestoredSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'The unique identifier that represent a file.\n\nThe ID for any file can be determined\nby visiting a file in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/files/123`\nthe `file_id` is `123`.',
        ),
        v.metadata({ examples: ['123456789'] }),
      ),
      etag: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The HTTP `etag` of this file. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the file if (no) changes have happened.',
          ),
          v.metadata({ examples: ['1'] }),
        ),
      ),
      type: v.pipe(
        v.literal('file'),
        v.description('The value will always be `file`.'),
        v.metadata({ examples: ['file'] }),
      ),
      sequence_id: v.intersect([
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
          ),
          v.metadata({ examples: ['3'] }),
        ),
        v.any(),
      ]),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the file.'),
          v.metadata({ examples: ['Contract.pdf'] }),
        ),
      ),
      sha1: v.pipe(
        v.string(),
        v.description(
          'The SHA1 hash of the file. This can be used to compare the contents\nof a file on Box with a local file.',
        ),
        v.metadata({ examples: ['85136C79CBF9FE36BB9D05D0639C70C265C18D37'] }),
      ),
      file_version: v.optional(
        v.intersect([
          FileVersionMiniSchema,
          v.pipe(v.any(), v.description('The information about the current version of the file.')),
        ]),
      ),
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description('The optional description of this file.'),
        v.metadata({ examples: ['Contract for Q1 renewal'] }),
      ),
      size: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The file size in bytes. Be careful parsing this integer as it can\nget very large and cause an integer overflow.',
        ),
        v.metadata({ examples: [629644] }),
      ),
      path_collection: v.intersect([
        v.pipe(
          v.object({
            total_count: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('The number of folders in this list.'),
              v.metadata({ examples: [1] }),
            ),
            entries: v.pipe(
              v.array(FolderMiniSchema),
              v.description('The parent folders for this item.'),
            ),
          }),
          v.description('A list of parent folders for an item.'),
        ),
        v.pipe(
          v.any(),
          v.description(
            'The tree of folders that this file is contained in,\nstarting at the root.',
          ),
        ),
        v.any(),
      ]),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the file was created on Box.'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
      modified_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the file was last updated on Box.'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
      trashed_at: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The time at which this file was put in the\ntrash - becomes `null` after restore.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      purged_at: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The time at which this file is expected to be purged\nfrom the trash  - becomes `null` after restore.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      content_created_at: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'The date and time at which this file was originally\ncreated, which might be before it was uploaded to Box.',
          ),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
      ),
      content_modified_at: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'The date and time at which this file was last updated,\nwhich might be before it was uploaded to Box.',
          ),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
      ),
      created_by: v.optional(
        v.intersect([
          UserMiniSchema,
          v.pipe(v.any(), v.description('The user who created this file.')),
        ]),
      ),
      modified_by: v.intersect([
        UserMiniSchema,
        v.pipe(v.any(), v.description('The user who last modified this file.')),
        v.any(),
      ]),
      owned_by: v.intersect([
        UserMiniSchema,
        v.pipe(v.any(), v.description('The user who owns this file.')),
        v.any(),
      ]),
      shared_link: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The shared link for this file. This will\nbe `null` if a file had been trashed, even though the original shared\nlink does become active again.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      parent: v.optional(
        v.nullable(
          v.intersect([
            FolderMiniSchema,
            v.pipe(v.any(), v.description('The folder that this file is located within.')),
          ]),
        ),
      ),
      item_status: v.pipe(
        v.picklist(['active', 'trashed', 'deleted']),
        v.description(
          'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
        ),
        v.metadata({ examples: ['active'] }),
      ),
    }),
    v.description('Represents a file restored from the trash.'),
  ),
  v.metadata({ ref: 'TrashFileRestored' }),
)

export type TrashFileRestored = v.InferOutput<typeof TrashFileRestoredSchema>

export const TrashFolderSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'The unique identifier that represent a folder.\n\nThe ID for any folder can be determined\nby visiting a folder in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/folders/123`\nthe `folder_id` is `123`.',
        ),
        v.metadata({ examples: ['123456789'] }),
      ),
      etag: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The HTTP `etag` of this folder. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the folder if (no) changes have happened.',
          ),
          v.metadata({ examples: ['1'] }),
        ),
      ),
      type: v.pipe(
        v.literal('folder'),
        v.description('The value will always be `folder`.'),
        v.metadata({ examples: ['folder'] }),
      ),
      sequence_id: v.optional(
        v.intersect([
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
            ),
            v.metadata({ examples: ['3'] }),
          ),
          v.any(),
        ]),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the folder.'),
        v.metadata({ examples: ['Contracts'] }),
      ),
      created_at: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'The date and time when the folder was created. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
          ),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
      ),
      modified_at: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'The date and time when the folder was last updated. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
          ),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
      ),
      description: v.intersect([
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The optional description of this folder.'),
          v.metadata({ examples: ['Legal contracts for the new ACME deal'] }),
        ),
        v.any(),
      ]),
      size: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The folder size in bytes.\n\nBe careful parsing this integer as its\nvalue can get very large.',
        ),
        v.metadata({ examples: [629644] }),
      ),
      path_collection: v.intersect([
        v.pipe(
          v.object({
            total_count: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('The number of folders in this list.'),
              v.metadata({ examples: [1] }),
            ),
            entries: v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.object({
                      type: v.pipe(
                        v.literal('folder'),
                        v.description('The value will always be `folder`.'),
                        v.metadata({ examples: ['folder'] }),
                      ),
                      id: v.pipe(
                        v.string(),
                        v.description('The unique identifier that represent a folder.'),
                        v.metadata({ examples: ['123456789'] }),
                      ),
                      sequence_id: v.pipe(
                        v.nullable(v.string()),
                        v.description('This field is null for the Trash folder.'),
                        v.metadata({ examples: [null] }),
                      ),
                      etag: v.pipe(
                        v.nullable(v.string()),
                        v.description('This field is null for the Trash folder.'),
                        v.metadata({ examples: [null] }),
                      ),
                      name: v.pipe(
                        v.string(),
                        v.description('The name of the Trash folder.'),
                        v.metadata({ examples: ['Trash'] }),
                      ),
                    }),
                  ),
                  v.description('The parent folder for this item.'),
                ),
              ),
              v.description("Array of folders for this item's path collection."),
            ),
          }),
          v.description('A list of parent folders for an item in the trash.'),
        ),
        v.pipe(
          v.any(),
          v.description(
            'The tree of folders that this file is contained in,\nstarting at the root.',
          ),
        ),
        v.any(),
      ]),
      created_by: v.intersect([
        UserMiniSchema,
        v.pipe(v.any(), v.description('The user who created this folder.')),
        v.any(),
      ]),
      modified_by: v.intersect([
        UserMiniSchema,
        v.pipe(v.any(), v.description('The user who last modified this folder.')),
        v.any(),
      ]),
      trashed_at: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The time at which this folder was put in the trash.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
      ),
      purged_at: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The time at which this folder is expected to be purged\nfrom the trash.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
      ),
      content_created_at: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The date and time at which this folder was originally\ncreated.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
      ),
      content_modified_at: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The date and time at which this folder was last updated.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
      ),
      owned_by: v.intersect([
        UserMiniSchema,
        v.pipe(v.any(), v.description('The user who owns this folder.')),
        v.any(),
      ]),
      shared_link: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The shared link for this folder. This will\nbe `null` if a folder has been trashed, since the link will no longer\nbe active.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      folder_upload_email: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The folder upload email for this folder. This will\nbe `null` if a folder has been trashed, since the upload will no longer\nwork.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      parent: v.optional(
        v.nullable(
          v.intersect([
            FolderMiniSchema,
            v.pipe(
              v.any(),
              v.description(
                'The optional folder that this folder is located within.\n\nThis value may be `null` for some folders such as the\nroot folder or the trash folder.',
              ),
            ),
          ]),
        ),
      ),
      item_status: v.pipe(
        v.picklist(['active', 'trashed', 'deleted']),
        v.description(
          'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
        ),
        v.metadata({ examples: ['trashed'] }),
      ),
    }),
    v.description('Represents a trashed folder.'),
  ),
  v.metadata({ ref: 'TrashFolder' }),
)

export type TrashFolder = v.InferOutput<typeof TrashFolderSchema>

export const TrashFolderRestoredSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'The unique identifier that represent a folder.\n\nThe ID for any folder can be determined\nby visiting a folder in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/folders/123`\nthe `folder_id` is `123`.',
          ),
          v.metadata({ examples: ['123456789'] }),
        ),
        etag: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The HTTP `etag` of this folder. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the folder if (no) changes have happened.',
          ),
          v.metadata({ examples: ['1'] }),
        ),
        type: v.pipe(
          v.literal('folder'),
          v.description('The value will always be `folder`.'),
          v.metadata({ examples: ['folder'] }),
        ),
        sequence_id: v.intersect([
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
            ),
            v.metadata({ examples: ['3'] }),
          ),
          v.any(),
        ]),
        name: v.pipe(
          v.string(),
          v.description('The name of the folder.'),
          v.metadata({ examples: ['Contracts'] }),
        ),
        created_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'The date and time when the folder was created. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
          ),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        modified_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'The date and time when the folder was last updated. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
          ),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        description: v.intersect([
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description('The optional description of this folder.'),
            v.metadata({ examples: ['Legal contracts for the new ACME deal'] }),
          ),
          v.any(),
        ]),
        size: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'The folder size in bytes.\n\nBe careful parsing this integer as its\nvalue can get very large.',
          ),
          v.metadata({ examples: [629644] }),
        ),
        path_collection: v.intersect([
          v.pipe(
            v.object({
              total_count: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('The number of folders in this list.'),
                v.metadata({ examples: [1] }),
              ),
              entries: v.pipe(
                v.array(FolderMiniSchema),
                v.description('The parent folders for this item.'),
              ),
            }),
            v.description('A list of parent folders for an item.'),
          ),
          v.pipe(
            v.any(),
            v.description(
              'The tree of folders that this file is contained in,\nstarting at the root.',
            ),
          ),
          v.any(),
        ]),
        created_by: v.intersect([
          UserMiniSchema,
          v.pipe(v.any(), v.description('The user who created this folder.')),
          v.any(),
        ]),
        modified_by: v.intersect([
          UserMiniSchema,
          v.pipe(v.any(), v.description('The user who last modified this folder.')),
          v.any(),
        ]),
        trashed_at: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The time at which this folder was put in the\ntrash - becomes `null` after restore.',
          ),
          v.metadata({ examples: [null] }),
        ),
        purged_at: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The time at which this folder is expected to be purged\nfrom the trash  - becomes `null` after restore.',
          ),
          v.metadata({ examples: [null] }),
        ),
        content_created_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The date and time at which this folder was originally\ncreated.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        content_modified_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The date and time at which this folder was last updated.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        owned_by: v.intersect([
          UserMiniSchema,
          v.pipe(v.any(), v.description('The user who owns this folder.')),
          v.any(),
        ]),
        shared_link: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The shared link for this file. This will\nbe `null` if a folder had been trashed, even though the original shared\nlink does become active again.',
          ),
          v.metadata({ examples: [null] }),
        ),
        folder_upload_email: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The folder upload email for this folder. This will\nbe `null` if a folder has been trashed, even though the original upload\nemail does become active again.',
          ),
          v.metadata({ examples: [null] }),
        ),
        parent: v.nullable(
          v.intersect([
            FolderMiniSchema,
            v.pipe(
              v.any(),
              v.description(
                'The optional folder that this folder is located within.\n\nThis value may be `null` for some folders such as the\nroot folder or the trash folder.',
              ),
            ),
          ]),
        ),
        item_status: v.pipe(
          v.picklist(['active', 'trashed', 'deleted']),
          v.description(
            'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash,\n* `trashed` when the item has been moved to the trash but not deleted,\n* `deleted` when the item has been permanently deleted.',
          ),
          v.metadata({ examples: ['active'] }),
        ),
      }),
    ),
    v.description('Represents a folder restored from the trash.'),
  ),
  v.metadata({ ref: 'TrashFolderRestored' }),
)

export type TrashFolderRestored = v.InferOutput<typeof TrashFolderRestoredSchema>

export const TrashWebLinkSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.pipe(
          v.literal('web_link'),
          v.description('The value will always be `web_link`.'),
          v.metadata({ examples: ['web_link'] }),
        ),
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for this web link.'),
          v.metadata({ examples: ['11446498'] }),
        ),
        sequence_id: v.intersect([
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
            ),
            v.metadata({ examples: ['3'] }),
          ),
          v.any(),
        ]),
        etag: v.pipe(
          v.string(),
          v.description('The entity tag of this web link. Used with `If-Match`\nheaders.'),
          v.metadata({ examples: ['1'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the web link.'),
          v.metadata({ examples: ['My Bookmark'] }),
        ),
        url: v.pipe(
          v.string(),
          v.description('The URL this web link points to.'),
          v.metadata({ examples: ['https://www.example.com/example/1234'] }),
        ),
        parent: v.intersect([
          FolderMiniSchema,
          v.pipe(v.any(), v.description('The parent object the web link belongs to.')),
        ]),
        description: v.pipe(
          v.string(),
          v.description(
            'The description accompanying the web link. This is\nvisible within the Box web application.',
          ),
          v.metadata({ examples: ['Example page'] }),
        ),
        path_collection: v.intersect([
          v.pipe(
            v.object({
              total_count: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('The number of folders in this list.'),
                v.metadata({ examples: [1] }),
              ),
              entries: v.pipe(
                v.array(
                  v.pipe(
                    v.partial(
                      v.object({
                        type: v.pipe(
                          v.literal('folder'),
                          v.description('The value will always be `folder`.'),
                          v.metadata({ examples: ['folder'] }),
                        ),
                        id: v.pipe(
                          v.string(),
                          v.description('The unique identifier that represent a folder.'),
                          v.metadata({ examples: ['123456789'] }),
                        ),
                        sequence_id: v.pipe(
                          v.nullable(v.string()),
                          v.description('This field is null for the Trash folder.'),
                          v.metadata({ examples: [null] }),
                        ),
                        etag: v.pipe(
                          v.nullable(v.string()),
                          v.description('This field is null for the Trash folder.'),
                          v.metadata({ examples: [null] }),
                        ),
                        name: v.pipe(
                          v.string(),
                          v.description('The name of the Trash folder.'),
                          v.metadata({ examples: ['Trash'] }),
                        ),
                      }),
                    ),
                    v.description('The parent folder for this item.'),
                  ),
                ),
                v.description("Array of folders for this item's path collection."),
              ),
            }),
            v.description('A list of parent folders for an item in the trash.'),
          ),
          v.pipe(
            v.any(),
            v.description(
              'The tree of folders that this web link is contained in,\nstarting at the root.',
            ),
          ),
          v.any(),
        ]),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When this file was created on Box’s servers.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        modified_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When this file was last updated on the Box\nservers.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        trashed_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('When this file was last moved to the trash.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        purged_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('When this file will be permanently deleted.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        created_by: v.intersect([
          UserMiniSchema,
          v.pipe(v.any(), v.description('The user who created this web link.')),
        ]),
        modified_by: v.intersect([
          UserMiniSchema,
          v.pipe(v.any(), v.description('The user who last modified this web link.')),
        ]),
        owned_by: v.intersect([
          UserMiniSchema,
          v.pipe(v.any(), v.description('The user who owns this web link.')),
        ]),
        shared_link: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The shared link for this bookmark. This will\nbe `null` if a bookmark has been trashed, since the link will no longer\nbe active.',
          ),
          v.metadata({ examples: [null] }),
        ),
        item_status: v.pipe(
          v.picklist(['active', 'trashed', 'deleted']),
          v.description(
            'Whether this item is deleted or not. Values include `active`,\n`trashed` if the file has been moved to the trash, and `deleted` if\nthe file has been permanently deleted.',
          ),
          v.metadata({ examples: ['trashed'] }),
        ),
      }),
    ),
    v.description('Represents a trashed web link.'),
  ),
  v.metadata({ ref: 'TrashWebLink' }),
)

export type TrashWebLink = v.InferOutput<typeof TrashWebLinkSchema>

export const TrashWebLinkRestoredSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.optional(
        v.pipe(
          v.literal('web_link'),
          v.description('The value will always be `web_link`.'),
          v.metadata({ examples: ['web_link'] }),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.string(),
          v.description('The unique identifier for this web link.'),
          v.metadata({ examples: ['11446498'] }),
        ),
      ),
      sequence_id: v.intersect([
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
          ),
          v.metadata({ examples: ['3'] }),
        ),
        v.any(),
      ]),
      etag: v.optional(
        v.pipe(
          v.string(),
          v.description('The entity tag of this web link. Used with `If-Match`\nheaders.'),
          v.metadata({ examples: ['1'] }),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the web link.'),
          v.metadata({ examples: ['My Bookmark'] }),
        ),
      ),
      url: v.optional(
        v.pipe(
          v.string(),
          v.description('The URL this web link points to.'),
          v.metadata({ examples: ['https://www.example.com/example/1234'] }),
        ),
      ),
      parent: v.optional(
        v.intersect([
          FolderMiniSchema,
          v.pipe(v.any(), v.description('The parent object the web link belongs to.')),
        ]),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The description accompanying the web link. This is\nvisible within the Box web application.',
          ),
          v.metadata({ examples: ['Example page'] }),
        ),
      ),
      path_collection: v.intersect([
        v.pipe(
          v.object({
            total_count: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('The number of folders in this list.'),
              v.metadata({ examples: [1] }),
            ),
            entries: v.pipe(
              v.array(FolderMiniSchema),
              v.description('The parent folders for this item.'),
            ),
          }),
          v.description('A list of parent folders for an item.'),
        ),
        v.pipe(
          v.any(),
          v.description(
            'The tree of folders that this web link is contained in,\nstarting at the root.',
          ),
        ),
        v.any(),
      ]),
      created_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When this file was created on Box’s servers.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
      ),
      modified_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When this file was last updated on the Box\nservers.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
      ),
      trashed_at: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The time at which this bookmark was put in the\ntrash - becomes `null` after restore.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      purged_at: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The time at which this bookmark will be permanently\ndeleted - becomes `null` after restore.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      created_by: v.optional(
        v.intersect([
          UserMiniSchema,
          v.pipe(v.any(), v.description('The user who created this web link.')),
        ]),
      ),
      modified_by: v.optional(
        v.intersect([
          UserMiniSchema,
          v.pipe(v.any(), v.description('The user who last modified this web link.')),
        ]),
      ),
      owned_by: v.optional(
        v.intersect([
          UserMiniSchema,
          v.pipe(v.any(), v.description('The user who owns this web link.')),
        ]),
      ),
      shared_link: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The shared link for this bookmark. This will\nbe `null` if a bookmark had been trashed, even though the original shared\nlink does become active again.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      item_status: v.optional(
        v.pipe(
          v.picklist(['active', 'trashed', 'deleted']),
          v.description(
            'Whether this item is deleted or not. Values include `active`,\n`trashed` if the file has been moved to the trash, and `deleted` if\nthe file has been permanently deleted.',
          ),
          v.metadata({ examples: ['trashed'] }),
        ),
      ),
    }),
    v.description('Represents a web link restored from the trash.'),
  ),
  v.metadata({ ref: 'TrashWebLinkRestored' }),
)

export type TrashWebLinkRestored = v.InferOutput<typeof TrashWebLinkRestoredSchema>

export const UploadPartMiniSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        part_id: v.pipe(
          v.string(),
          v.description('The unique ID of the chunk.'),
          v.metadata({ examples: ['6F2D3486'] }),
        ),
        offset: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'The offset of the chunk within the file\nin bytes. The lower bound of the position\nof the chunk within the file.',
          ),
          v.metadata({ examples: [16777216] }),
        ),
        size: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The size of the chunk in bytes.'),
          v.metadata({ examples: [3222784] }),
        ),
      }),
    ),
    v.description('The basic representation of an upload\nsession chunk.'),
  ),
  v.metadata({ ref: 'UploadPart--Mini' }),
)

export type UploadPartMini = v.InferOutput<typeof UploadPartMiniSchema>

export const UploadPartSchema = v.pipe(
  v.pipe(
    v.intersect([
      UploadPartMiniSchema,
      v.partial(
        v.object({
          sha1: v.pipe(
            v.string(),
            v.description('The SHA1 hash of the chunk.'),
            v.metadata({ examples: ['134b65991ed521fcfe4724b7d814ab8ded5185dc'] }),
          ),
          sha512: v.pipe(
            v.string(),
            v.description(
              'The `SHA-512` hash of the chunk, as a hex string\nof 128 lower case characters.',
            ),
            v.metadata({
              examples: [
                'ae78a0ca28abffe70ac9aba830556cd6eb3fcf1501dbd9b2d7a5f45992c00812cb07b51bbd0a9174e2295671c0e86f30354afa91d281d4fbee6a323a483d6383',
              ],
            }),
          ),
        }),
      ),
    ]),
    v.description('The representation of an upload\nsession chunk.'),
  ),
  v.metadata({ ref: 'UploadPart' }),
)

export type UploadPart = v.InferOutput<typeof UploadPartSchema>

export const UploadedPartSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ part: UploadPartSchema })),
    v.description(
      'A chunk of a file uploaded as part of\nan upload session, as returned by some endpoints.',
    ),
  ),
  v.metadata({ ref: 'UploadedPart' }),
)

export type UploadedPart = v.InferOutput<typeof UploadedPartSchema>

export const UploadPartPlanSchema = v.pipe(
  v.pipe(
    v.object({
      offset: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The offset of the chunk within the file\nin bytes. The lower bound of the position\nof the chunk within the file.',
        ),
        v.metadata({ examples: [0] }),
      ),
      size: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The size of the chunk in bytes.'),
        v.metadata({ examples: [8388608] }),
      ),
      sha512: v.pipe(
        v.string(),
        v.description(
          'The `SHA-512` hash of the chunk, as a hex string\nof 128 lower case characters.',
        ),
        v.metadata({
          examples: [
            'ae78a0ca28abffe70ac9aba830556cd6eb3fcf1501dbd9b2d7a5f45992c00812cb07b51bbd0a9174e2295671c0e86f30354afa91d281d4fbee6a323a483d6383',
          ],
        }),
      ),
    }),
    v.description(
      'Represents a planned upload part with `SHA-512` hash\nfor upload session planning.',
    ),
  ),
  v.metadata({ ref: 'UploadPartPlan' }),
)

export type UploadPartPlan = v.InferOutput<typeof UploadPartPlanSchema>

export const UploadPartPlanHitSchema = v.pipe(
  v.pipe(
    v.object({
      offset: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The offset of the chunk within the file\nin bytes. The lower bound of the position\nof the chunk within the file.',
        ),
        v.metadata({ examples: [0] }),
      ),
      size: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The size of the chunk in bytes.'),
        v.metadata({ examples: [8388608] }),
      ),
      sha512: v.pipe(
        v.string(),
        v.description(
          'The `SHA-512` hash of the chunk, as a hex string\nof 128 lower case characters.',
        ),
        v.metadata({
          examples: [
            'ae78a0ca28abffe70ac9aba830556cd6eb3fcf1501dbd9b2d7a5f45992c00812cb07b51bbd0a9174e2295671c0e86f30354afa91d281d4fbee6a323a483d6383',
          ],
        }),
      ),
      part_id: v.pipe(
        v.string(),
        v.description('The unique ID of the chunk.'),
        v.metadata({ examples: ['BFDF5379'] }),
      ),
    }),
    v.description(
      'Represents a planned upload part that already exists\non the server (cache hit).',
    ),
  ),
  v.metadata({ ref: 'UploadPartPlanHit' }),
)

export type UploadPartPlanHit = v.InferOutput<typeof UploadPartPlanHitSchema>

export const UploadPartsSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
            total_count: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
              ),
              v.metadata({ examples: [5000] }),
            ),
            limit: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              ),
              v.metadata({ examples: [1000] }),
            ),
            offset: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
              ),
              v.metadata({ examples: [2000] }),
            ),
            order: v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.object({
                      by: v.pipe(
                        v.string(),
                        v.description('The field to order by.'),
                        v.metadata({ examples: ['type'] }),
                      ),
                      direction: v.pipe(
                        v.picklist(['ASC', 'DESC']),
                        v.description('The direction to order by, either ascending or descending.'),
                        v.metadata({ examples: ['ASC'] }),
                      ),
                    }),
                  ),
                  v.description('The order in which a pagination is ordered.'),
                ),
              ),
              v.description(
                'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
              ),
            ),
          }),
        ),
        v.description('The part of an API response that describes pagination.'),
      ),
      v.partial(
        v.object({
          entries: v.pipe(
            v.array(UploadPartSchema),
            v.description('A list of uploaded chunks for an upload\nsession.'),
          ),
        }),
      ),
    ]),
    v.description('A list of uploaded chunks for an upload\nsession.'),
  ),
  v.metadata({ ref: 'UploadParts' }),
)

export type UploadParts = v.InferOutput<typeof UploadPartsSchema>

export const UploadSessionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for this session.'),
          v.metadata({ examples: ['F971964745A5CD0C001BBE4E58196BFD'] }),
        ),
        type: v.pipe(
          v.literal('upload_session'),
          v.description('The value will always be `upload_session`.'),
          v.metadata({ examples: ['upload_session'] }),
        ),
        session_expires_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time when this session expires.'),
          v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
        ),
        part_size: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'The size in bytes that must be used for all parts of the\nupload.\n\nOnly the last part is allowed to be of a smaller size.',
          ),
          v.metadata({ examples: [1024] }),
        ),
        total_parts: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The total number of parts expected in this upload session,\nas determined by the file size and part size.',
          ),
          v.metadata({ examples: [1000] }),
        ),
        num_parts_processed: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The number of parts that have been uploaded and processed\nby the server. This starts at `0`.\n\nWhen committing a file, inspecting this property can\nprovide insight if all parts have been uploaded correctly.',
          ),
          v.metadata({ examples: [455] }),
        ),
        session_endpoints: v.intersect([
          v.pipe(
            v.partial(
              v.object({
                plan: v.pipe(
                  v.string(),
                  v.description(
                    'The URL used to plan the upload session by checking which parts\nalready exist on the server.',
                  ),
                  v.metadata({
                    examples: [
                      'https://{box-upload-server}/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD/plan',
                    ],
                  }),
                ),
                upload_part: v.pipe(
                  v.string(),
                  v.description('The URL to upload parts to.'),
                  v.metadata({
                    examples: [
                      'https://{box-upload-server}/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD',
                    ],
                  }),
                ),
                commit: v.pipe(
                  v.string(),
                  v.description('The URL used to commit the file.'),
                  v.metadata({
                    examples: [
                      'https://{box-upload-server}/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD/commit',
                    ],
                  }),
                ),
                abort: v.pipe(
                  v.string(),
                  v.description('The URL for used to abort the session.'),
                  v.metadata({
                    examples: [
                      'https://{box-upload-server}/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD',
                    ],
                  }),
                ),
                list_parts: v.pipe(
                  v.string(),
                  v.description('The URL users to list all parts.'),
                  v.metadata({
                    examples: [
                      'https://{box-upload-server}/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD/parts',
                    ],
                  }),
                ),
                status: v.pipe(
                  v.string(),
                  v.description('The URL used to get the status of the upload.'),
                  v.metadata({
                    examples: [
                      'https://{box-upload-server}/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD',
                    ],
                  }),
                ),
                log_event: v.pipe(
                  v.string(),
                  v.description('The URL used to get the upload log from.'),
                  v.metadata({
                    examples: [
                      'https://{box-upload-server}/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD/log',
                    ],
                  }),
                ),
              }),
            ),
            v.description('A list of endpoints for a chunked upload session.'),
          ),
          v.pipe(v.any(), v.description('A list of endpoints for this session.')),
        ]),
      }),
    ),
    v.description('An upload session for chunk uploading a file.'),
  ),
  v.metadata({ ref: 'UploadSession' }),
)

export type UploadSession = v.InferOutput<typeof UploadSessionSchema>

export const UploadSessionPlanRequestSchema = v.pipe(
  v.pipe(
    v.object({
      parts: v.pipe(
        v.pipe(v.array(UploadPartPlanSchema), v.minLength(1)),
        v.description('The list of parts to check for existence.'),
        v.metadata({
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
      ),
    }),
    v.description(
      'Request body for planning an upload session.\nThis allows checking which parts already exist\non the server before uploading.',
    ),
  ),
  v.metadata({ ref: 'UploadSessionPlanRequest' }),
)

export type UploadSessionPlanRequest = v.InferOutput<typeof UploadSessionPlanRequestSchema>

export const UploadSessionPlanResponseSchema = v.pipe(
  v.pipe(
    v.object({
      upload_session_id: v.pipe(
        v.string(),
        v.description('The unique identifier for this upload session.'),
        v.metadata({ examples: ['F971964745A5CD0C001BBE4E58196BFD'] }),
      ),
      hits: v.pipe(
        v.array(UploadPartPlanHitSchema),
        v.description(
          'Parts that already exist on the server and\ndo not need to be uploaded again.',
        ),
        v.metadata({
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
      ),
      misses: v.pipe(
        v.array(UploadPartPlanSchema),
        v.description('Parts that do not exist on the server and\nneed to be uploaded.'),
        v.metadata({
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
      ),
    }),
    v.description(
      'Response from planning an upload session.\nContains information about which parts already\nexist (hits) and which need to be uploaded (misses).',
    ),
  ),
  v.metadata({ ref: 'UploadSessionPlanResponse' }),
)

export type UploadSessionPlanResponse = v.InferOutput<typeof UploadSessionPlanResponseSchema>

export const UploadUrlSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        upload_url: v.pipe(
          v.string(),
          v.description('A URL for an upload session that can be used to upload\nthe file.'),
          v.metadata({
            examples: [
              'https://upload-las.app.box.com/api/2.0/files/content?upload_session_id=1234',
            ],
          }),
        ),
        upload_token: v.pipe(
          v.string(),
          v.description('An optional access token to use to upload the file.'),
          v.metadata({
            examples: ['Pc3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQP'],
          }),
        ),
      }),
    ),
    v.description('The details for the upload session for the file.'),
  ),
  v.metadata({ ref: 'UploadUrl' }),
)

export type UploadUrl = v.InferOutput<typeof UploadUrlSchema>

export const UserFullSchema = v.pipe(
  v.pipe(
    v.intersect([
      UserSchema,
      v.partial(
        v.object({
          role: v.pipe(
            v.picklist(['admin', 'coadmin', 'user']),
            v.description('The user’s enterprise role.'),
            v.metadata({ examples: ['admin'] }),
          ),
          tracking_codes: v.pipe(
            v.array(TrackingCodeSchema),
            v.description(
              'Tracking codes allow an admin to generate reports from the\nadmin console and assign an attribute to a specific group\nof users. This setting must be enabled for an enterprise\nbefore it can be used.',
            ),
          ),
          can_see_managed_users: v.pipe(
            v.boolean(),
            v.description('Whether the user can see other enterprise users in their contact list.'),
            v.metadata({ examples: [true] }),
          ),
          is_sync_enabled: v.pipe(
            v.boolean(),
            v.description('Whether the user can use Box Sync.'),
            v.metadata({ examples: [true] }),
          ),
          is_external_collab_restricted: v.pipe(
            v.boolean(),
            v.description(
              'Whether the user is allowed to collaborate with users outside their\nenterprise.',
            ),
            v.metadata({ examples: [true] }),
          ),
          is_exempt_from_device_limits: v.pipe(
            v.boolean(),
            v.description('Whether to exempt the user from Enterprise device limits.'),
            v.metadata({ examples: [true] }),
          ),
          is_exempt_from_login_verification: v.pipe(
            v.boolean(),
            v.description('Whether the user must use two-factor authentication.'),
            v.metadata({ examples: [true] }),
          ),
          is_collaborated_content_available_when_owner_inactive: v.pipe(
            v.boolean(),
            v.description(
              'Whether collaborators can access content owned by the user when the\nuser is inactive. This setting preserves existing collaborator access\nand does not grant new permissions.',
            ),
            v.metadata({ examples: [true] }),
          ),
          enterprise: v.intersect([
            v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('The unique identifier for this enterprise.'),
                    v.metadata({ examples: ['11446498'] }),
                  ),
                  type: v.pipe(
                    v.literal('enterprise'),
                    v.description('The value will always be `enterprise`.'),
                    v.metadata({ examples: ['enterprise'] }),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description('The name of the enterprise.'),
                    v.metadata({ examples: ['Acme Inc.'] }),
                  ),
                }),
              ),
              v.description('A representation of a Box enterprise.'),
            ),
            v.pipe(v.any(), v.description('Representation of the user’s enterprise.')),
          ]),
          my_tags: v.pipe(
            v.array(v.string()),
            v.description(
              'Tags for all files and folders owned by the user. Values returned\nwill only contain tags that were set by the requester.',
            ),
            v.metadata({ examples: [['important']] }),
          ),
          hostname: v.pipe(
            v.string(),
            v.description(
              'The root (protocol, subdomain, domain) of any links that need to be\ngenerated for the user.',
            ),
            v.metadata({ examples: ['https://example.app.box.com/'] }),
          ),
          is_platform_access_only: v.pipe(
            v.boolean(),
            v.description('Whether the user is an App User.'),
            v.metadata({ examples: [true] }),
          ),
          external_app_user_id: v.pipe(
            v.string(),
            v.description(
              'An external identifier for an app user, which can be used to look up\nthe user. This can be used to tie user IDs from external identity\nproviders to Box users.',
            ),
            v.metadata({ examples: ['my-user-1234'] }),
          ),
        }),
      ),
    ]),
    v.description(
      'A full representation of a user, as can be returned from any\nuser API endpoint.',
    ),
  ),
  v.metadata({ ref: 'User--Full' }),
)

export type UserFull = v.InferOutput<typeof UserFullSchema>

export const UserAvatarSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        pic_urls: v.pipe(
          v.partial(
            v.object({
              small: v.pipe(
                v.string(),
                v.description('The location of a small-sized avatar.'),
                v.metadata({
                  examples: [
                    'https://app.box.com/index.php?rm=pic_storage_auth&pic=euks! pac3kv01!7B6R5cZLmurEV_xB-KkycPk8Oi7oENUX2O_qUtIuO4342CG IldyCto9hqiQP7uxqYU5V2w63Ft4ln4UVVLDtDZu903OqzkflY2O-Lq00 ubA29xU-RJ6b_KzJEWRYgUhX1zEl3dzWo12g8eWRE2rStf123DF7AYahNqM 1BmLmviL_nODc7SDQHedTXPAjxURUAra5BvtLe7B05AizbNXdPlCNp-LNh _S-eZ_RjDXcGO-MkRWd_3BOMHnvjf450t5BfKoJ15WhEfiMlfXH1tmouHXrsC 66cT6-pzF9E40Iir_zThqSlrFxzP_xcmXzHapr_k-0E2qr2TXp4iC396TSlEw\n',
                  ],
                }),
              ),
              large: v.pipe(
                v.string(),
                v.description('The location of a large-sized avatar.'),
                v.metadata({
                  examples: [
                    'https://app.box.com/index.php?rm=pic_storage_auth&pic=euks\npac3kv01!lipGQlQQOtCTCoB6zCOArUjVWLFJtLr5tn6aOZMCybhRx0NNuFQbVI36nw\njtEk5YjUUz1KVdVuvU2yDhu_ftK_bvxeKP1Ffrx9vKGVvJ-UJc1z32p6n2CmFzzpc\ngSoX4pnPhFgydAL-u9jDspXUGElr-htDG_HPMiE9DZjqDueOxXHy8xe22wbaPAheC\nao1emv8r_fmufaUgSndeMYmyZj-KqOYsLBrBNgdeiK5tZmPOQggAEUmyQPkrd8W92TQ6sSlIp0r',
                  ],
                }),
              ),
              preview: v.pipe(
                v.string(),
                v.description('The location of the avatar preview.'),
                v.metadata({
                  examples: [
                    'https://app.box.com/index.php?rm=pic_storage_auth&pic=euks!\npac3kv01!8UcNPweOOAWj2DtHk_dCQB4wJpzyPkl7mT5nHj5ZdjY92ejYCBBZc95--403b29CW\nk-8hSo_uBjh5h9QG42Ihu-cOZ-816sej1kof3SOm5gjn7qjMAx89cHjUaNK-6XasRqSNboenjZ\n04laZuV9vSH12BZGAYycIZvvQ5R66Go8xG5GTMARf2nBU84c4H_SL5iws-HeBS4oQJWOJh6FBl\nsSJDSTI74LGXqeZb3EY_As34VFC95F10uozoTOSubZmPYylPlaKXoKWk2f9wYQso1ZTN7sh-Gc\n9Kp43zMLhArIWhok0Im6FlRAuWOQ03KYgL-k4L5EZp4Gw6B7uqVRwcBbsTwMIorWq1g',
                  ],
                }),
              ),
            }),
          ),
          v.description('Represents an object with user avatar URLs.'),
        ),
      }),
    ),
    v.description('A resource holding URLs to the\navatar uploaded to a Box application.'),
  ),
  v.metadata({ ref: 'UserAvatar' }),
)

export type UserAvatar = v.InferOutput<typeof UserAvatarSchema>

export const UsersSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
            limit: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              ),
              v.metadata({ examples: [1000] }),
            ),
            next_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the next page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
            ),
            prev_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the previous page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'] }),
            ),
          }),
        ),
        v.description('The part of an API response that describes marker\nbased pagination.'),
      ),
      v.pipe(
        v.partial(
          v.object({
            total_count: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
              ),
              v.metadata({ examples: [5000] }),
            ),
            limit: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              ),
              v.metadata({ examples: [1000] }),
            ),
            offset: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
              ),
              v.metadata({ examples: [2000] }),
            ),
            order: v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.object({
                      by: v.pipe(
                        v.string(),
                        v.description('The field to order by.'),
                        v.metadata({ examples: ['type'] }),
                      ),
                      direction: v.pipe(
                        v.picklist(['ASC', 'DESC']),
                        v.description('The direction to order by, either ascending or descending.'),
                        v.metadata({ examples: ['ASC'] }),
                      ),
                    }),
                  ),
                  v.description('The order in which a pagination is ordered.'),
                ),
              ),
              v.description(
                'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
              ),
            ),
          }),
        ),
        v.description('The part of an API response that describes pagination.'),
      ),
      v.partial(
        v.object({ entries: v.pipe(v.array(UserFullSchema), v.description('A list of users.')) }),
      ),
    ]),
    v.description('A list of users.'),
  ),
  v.metadata({ ref: 'Users' }),
)

export type Users = v.InferOutput<typeof UsersSchema>

export const WatermarkSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        watermark: v.partial(
          v.object({
            created_at: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('When this watermark was created.'),
              v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
            ),
            modified_at: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('When this task was modified.'),
              v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
            ),
          }),
        ),
      }),
    ),
    v.description(
      "A watermark is a semi-transparent overlay on an embedded file\npreview that displays a viewer's email address or user ID\nand the time of access over a file's content.",
    ),
  ),
  v.metadata({ ref: 'Watermark' }),
)

export type Watermark = v.InferOutput<typeof WatermarkSchema>

export const WebhookMiniSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for this webhook.'),
          v.metadata({ examples: ['11446498'] }),
        ),
        type: v.pipe(
          v.literal('webhook'),
          v.description('The value will always be `webhook`.'),
          v.metadata({ examples: ['webhook'] }),
        ),
        target: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('The ID of the item to trigger a webhook.'),
                v.metadata({ examples: ['1231232'] }),
              ),
              type: v.pipe(
                v.picklist(['file', 'folder']),
                v.description('The type of item to trigger a webhook.'),
                v.metadata({ examples: ['file'] }),
              ),
            }),
          ),
          v.description('The item that will trigger the webhook.'),
        ),
      }),
    ),
    v.description('Represents a configured webhook.'),
  ),
  v.metadata({ ref: 'Webhook--Mini' }),
)

export type WebhookMini = v.InferOutput<typeof WebhookMiniSchema>

export const WebhookSchema = v.pipe(
  v.pipe(
    v.intersect([
      WebhookMiniSchema,
      v.partial(
        v.object({
          created_by: v.intersect([
            UserMiniSchema,
            v.pipe(v.any(), v.description('The user who created the webhook.')),
          ]),
          created_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('A timestamp identifying the time that\nthe webhook was created.'),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
          address: v.pipe(
            v.string(),
            v.description('The URL that is notified by this webhook.'),
            v.metadata({ examples: ['https://example.com/webhooks'] }),
          ),
          triggers: v.pipe(
            v.array(
              v.pipe(
                v.picklist([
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
                ]),
                v.description('The event name that triggered this webhook.'),
                v.metadata({ examples: ['FILE.UPLOADED'] }),
              ),
            ),
            v.description('An array of event names that this webhook is\nto be triggered for.'),
            v.metadata({ examples: [['FILE.UPLOADED']] }),
          ),
        }),
      ),
    ]),
    v.description('Represents a configured webhook.'),
  ),
  v.metadata({ ref: 'Webhook' }),
)

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const WebhooksSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
            limit: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              ),
              v.metadata({ examples: [1000] }),
            ),
            next_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the next page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
            ),
            prev_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the previous page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'] }),
            ),
          }),
        ),
        v.description('The part of an API response that describes marker\nbased pagination.'),
      ),
      v.partial(
        v.object({
          entries: v.pipe(v.array(WebhookMiniSchema), v.description('A list of webhooks.')),
        }),
      ),
    ]),
    v.description('A list of webhooks.'),
  ),
  v.metadata({ ref: 'Webhooks' }),
)

export type Webhooks = v.InferOutput<typeof WebhooksSchema>

export const WorkflowMiniSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for the workflow.'),
          v.metadata({ examples: ['11446498'] }),
        ),
        type: v.pipe(
          v.literal('workflow'),
          v.description('The value will always be `workflow`.'),
          v.metadata({ examples: ['workflow'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the workflow.'),
          v.metadata({ examples: ['New Hire Workflow'] }),
        ),
        description: v.pipe(
          v.string(),
          v.description('The description for a workflow.'),
          v.metadata({ examples: ['This workflow sets off a new hire approval flow'] }),
        ),
        is_enabled: v.pipe(
          v.boolean(),
          v.description('Specifies if this workflow is enabled.'),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
    v.description(
      'Box Relay Workflows are objects that represent a named collection of flows.\n\nYou application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in order to use this resource.',
    ),
  ),
  v.metadata({ ref: 'Workflow--Mini' }),
)

export type WorkflowMini = v.InferOutput<typeof WorkflowMiniSchema>

export const WorkflowSchema = v.pipe(
  v.pipe(
    v.intersect([
      WorkflowMiniSchema,
      v.partial(
        v.object({
          flows: v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description('The identifier of the flow.'),
                      v.metadata({ examples: ['12345'] }),
                    ),
                    type: v.pipe(
                      v.literal('flow'),
                      v.description("The flow's resource type."),
                      v.metadata({ examples: ['flow'] }),
                    ),
                    trigger: v.intersect([
                      v.partial(
                        v.object({
                          type: v.pipe(
                            v.literal('trigger'),
                            v.description("The trigger's resource type."),
                            v.metadata({ examples: ['trigger'] }),
                          ),
                          trigger_type: v.pipe(
                            v.literal('WORKFLOW_MANUAL_START'),
                            v.description('The type of trigger selected for this flow.'),
                            v.metadata({ examples: ['WORKFLOW_MANUAL_START'] }),
                          ),
                          scope: v.pipe(
                            v.array(
                              v.pipe(
                                v.partial(
                                  v.object({
                                    type: v.pipe(
                                      v.literal('trigger_scope'),
                                      v.description("The trigger scope's resource type."),
                                      v.metadata({ examples: ['trigger_scope'] }),
                                    ),
                                    ref: v.pipe(
                                      v.string(),
                                      v.description(
                                        'Indicates the path of the condition value to check.',
                                      ),
                                      v.metadata({ examples: ['/event/source/parameters/folder'] }),
                                    ),
                                    object: v.pipe(
                                      v.partial(
                                        v.object({
                                          type: v.pipe(
                                            v.literal('folder'),
                                            v.description('The type of the object.'),
                                            v.metadata({ examples: ['folder'] }),
                                          ),
                                          id: v.pipe(
                                            v.string(),
                                            v.description('The id of the object.'),
                                            v.metadata({ examples: ['12345'] }),
                                          ),
                                        }),
                                      ),
                                      v.description('The object the `ref` points to.'),
                                    ),
                                  }),
                                ),
                                v.description(
                                  'Object that describes where and how a Trigger condition is met.',
                                ),
                              ),
                            ),
                            v.description('List of trigger scopes.'),
                          ),
                        }),
                      ),
                      v.pipe(v.any(), v.description('Trigger that initiates flow.')),
                    ]),
                    outcomes: v.intersect([
                      v.array(
                        v.pipe(
                          v.partial(
                            v.object({
                              id: v.pipe(
                                v.string(),
                                v.description('The identifier of the outcome.'),
                                v.metadata({ examples: ['12345'] }),
                              ),
                              type: v.pipe(
                                v.literal('outcome'),
                                v.description('The outcomes resource type.'),
                                v.metadata({ examples: ['outcome'] }),
                              ),
                              name: v.pipe(
                                v.string(),
                                v.description('The name of the outcome.'),
                                v.metadata({ examples: ['Task Approval Outcome'] }),
                              ),
                              action_type: v.intersect([
                                v.pipe(
                                  v.picklist([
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
                                  ]),
                                  v.description('The type of outcome.'),
                                  v.metadata({ examples: ['assign_task'] }),
                                ),
                                v.pipe(v.any(), v.description('The type of outcome.')),
                              ]),
                              if_rejected: v.pipe(
                                v.array(
                                  v.partial(
                                    v.object({
                                      id: v.pipe(
                                        v.string(),
                                        v.description('The identifier of the outcome.'),
                                        v.metadata({ examples: ['12345'] }),
                                      ),
                                      type: v.pipe(
                                        v.literal('outcome'),
                                        v.description('The outcomes resource type.'),
                                        v.metadata({ examples: ['outcome'] }),
                                      ),
                                      name: v.pipe(
                                        v.string(),
                                        v.description('The name of the outcome.'),
                                        v.metadata({ examples: ['Approval Rejection Outcome'] }),
                                      ),
                                      action_type: v.intersect([
                                        v.pipe(
                                          v.picklist([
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
                                          ]),
                                          v.description('The type of outcome.'),
                                          v.metadata({ examples: ['assign_task'] }),
                                        ),
                                        v.pipe(v.any(), v.description('The type of outcome.')),
                                      ]),
                                    }),
                                  ),
                                ),
                                v.description(
                                  'If `action_type` is `assign_task` and the task is rejected, returns a\nlist of outcomes to complete.',
                                ),
                              ),
                            }),
                          ),
                          v.description(
                            'List of outcomes to perform once the conditions of trigger are met.',
                          ),
                        ),
                      ),
                      v.pipe(
                        v.any(),
                        v.description('Actions that are completed once the flow is triggered.'),
                      ),
                    ]),
                    created_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('When this flow was created.'),
                      v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
                    ),
                    created_by: v.intersect([
                      UserBaseSchema,
                      v.pipe(v.any(), v.description('The user who created this flow.')),
                    ]),
                  }),
                ),
                v.description(
                  'A step in a Box Relay Workflow. Each flow contains a `Trigger` and\na collection of Outcomes to perform once the conditions of a\n`Trigger` are met.',
                ),
              ),
            ),
            v.description('A list of flows assigned to a workflow.'),
          ),
        }),
      ),
    ]),
    v.description(
      'Box Relay Workflows are objects that represent a named collection of flows.\n\nYour application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in order to use this resource.',
    ),
  ),
  v.metadata({ ref: 'Workflow' }),
)

export type Workflow = v.InferOutput<typeof WorkflowSchema>

export const WorkflowsSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
            limit: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              ),
              v.metadata({ examples: [1000] }),
            ),
            next_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the next page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
            ),
            prev_marker: v.pipe(
              v.nullable(v.string()),
              v.description('The marker for the start of the previous page of results.'),
              v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'] }),
            ),
          }),
        ),
        v.description('The part of an API response that describes marker\nbased pagination.'),
      ),
      v.partial(
        v.object({
          entries: v.pipe(v.array(WorkflowSchema), v.description('A list of workflows.')),
        }),
      ),
    ]),
    v.description(
      'A list of workflows.\n\nYou application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in order to use this resource.',
    ),
  ),
  v.metadata({ ref: 'Workflows' }),
)

export type Workflows = v.InferOutput<typeof WorkflowsSchema>

export const ZipDownloadSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        download_url: v.pipe(
          v.string(),
          v.description(
            "The URL that can be used to download the `zip` archive. A `Get` request to\nthis URL will start streaming the items requested. By default, this URL\nis only valid for a few seconds, until the `expires_at` time, unless a\ndownload is started after which it is valid for the duration of the\ndownload.\n\nIt is important to note that the domain and path of this URL might change\nbetween API calls, and therefore it's important to use this URL as-is.",
          ),
          v.metadata({
            examples: [
              'https://dl.boxcloud.com/2.0/zip_downloads/Lu6fA9Ob-jyysp3AAvMF4AkLEwZwAYbL=tgj2zIC=eK9RvJnJbjJl9rNh2qBgHDpyOCAOhpM=vajg2mKq8Mdd/content',
            ],
          }),
        ),
        status_url: v.pipe(
          v.string(),
          v.description(
            "The URL that can be used to get the status of the `zip` archive being\ndownloaded. A `Get` request to this URL will return the number of files\nin the archive as well as the number of items already downloaded or\nskipped. By default, this URL is only valid for a few seconds, until the\n`expires_at` time, unless a download is started after which the URL is\nvalid for 12 hours from the start of the download.\n\nIt is important to note that the domain and path of this URL might change\nbetween API calls, and therefore it's important to use this URL as-is.",
          ),
          v.metadata({
            examples: [
              'https://api.box.com/2.0/zip_downloads/Lu6fA9Ob-jyysp3AAvMF4AkLEwZwAYbL=tgj2zIC=eK9RvJnJbjJl9rNh2qBgHDpyOCAOhpM=vajg2mKq8Mdd/status',
            ],
          }),
        ),
        expires_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The time and date when this archive will expire. After this time the\n`status_url` and `download_url` will return an error.\n\nBy default, these URLs are only valid for a few seconds, unless a download\nis started after which the `download_url` is valid for the duration of the\ndownload, and the `status_url` is valid for 12 hours from the start of the\ndownload.',
          ),
          v.metadata({ examples: ['2019-08-29T23:59:00-07:00'] }),
        ),
        name_conflicts: v.pipe(
          v.array(
            v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.object({
                      id: v.pipe(
                        v.string(),
                        v.description('The identifier of the item.'),
                        v.metadata({ examples: ['12345'] }),
                      ),
                      type: v.pipe(
                        v.picklist(['file', 'folder']),
                        v.description('The type of this item.'),
                        v.metadata({ examples: ['file'] }),
                      ),
                      original_name: v.pipe(
                        v.string(),
                        v.description('Box Developer Documentation.'),
                        v.metadata({ examples: ['Report.pdf'] }),
                      ),
                      download_name: v.pipe(
                        v.string(),
                        v.description(
                          'The new name of this item as it will appear in the\ndownloaded `zip` archive.',
                        ),
                        v.metadata({ examples: ['3aa6a7.pdf'] }),
                      ),
                    }),
                  ),
                  v.description(
                    "A file or folder for which a conflict was encountered, This object provides the type and identifier of the original item, as well as a mapping between its original name and it's new name as it will appear in the archive.",
                  ),
                ),
              ),
              v.description(
                'An individual conflict that occurred when trying to create the archive.\nThis includes an array of 2 objects, each containing the original name\nand the renamed filename of a file or folder for which the names\nconflicted.',
              ),
            ),
          ),
          v.description(
            "A list of conflicts that occurred when trying to create the archive. This\nwould occur when multiple items have been requested with the\nsame name.\n\nTo solve these conflicts, the API will automatically rename an item\nand return a mapping between the original item's name and its new\nname.\n\nFor every conflict, both files will be renamed and therefore this list\nwill always be a multiple of 2.",
          ),
        ),
      }),
    ),
    v.description(
      'Represents a successful request to create a `zip` archive of a list of files\nand folders.',
    ),
    v.metadata({
      examples: [
        {
          download_url:
            'https://dl.boxcloud.com/2.0/zip_downloads/29l00nfxDyHOt7RphI9zT_w==nDnZEDjY2S8iEWWCHEEiptFxwoWojjlibZjJ6geuE5xnXENDTPxzgbks_yY=/content',
          status_url:
            'https://api.box.com/2.0/zip_downloads/29l00nfxDyHOt7RphI9zT_w==nDnZEDjY2S8iEWWCHEEiptFxwoWojjlibZjJ6geuE5xnXENDTPxzgbks_yY=/status',
          expires_at: '2020-07-22T11:26:08Z',
          name_conflicts: [
            [
              {
                id: '12345',
                type: 'file',
                original_name: 'Report.pdf',
                download_name: '3aa6a7.pdf',
              },
              {
                id: '34325',
                type: 'file',
                original_name: 'Report.pdf',
                download_name: '5d53f2.pdf',
              },
            ],
          ],
        },
      ],
    }),
  ),
  v.metadata({ ref: 'ZipDownload' }),
)

export type ZipDownload = v.InferOutput<typeof ZipDownloadSchema>

export const ZipDownloadRequestSchema = v.pipe(
  v.pipe(
    v.object({
      items: v.pipe(
        v.array(
          v.pipe(
            v.object({
              type: v.pipe(
                v.picklist(['file', 'folder']),
                v.description('The type of the item to add to the archive.'),
                v.metadata({ examples: ['file'] }),
              ),
              id: v.pipe(
                v.string(),
                v.description(
                  'The identifier of the item to add to the archive. When this item is\na folder then this can not be the root folder with ID `0`.',
                ),
                v.metadata({ examples: ['12345'] }),
              ),
            }),
            v.description('An item to add to the `zip` archive. This can be a file or a folder.'),
          ),
        ),
        v.description(
          'A list of items to add to the `zip` archive. These can\nbe folders or files.',
        ),
      ),
      download_file_name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The optional name of the `zip` archive. This name will be appended by the\n`.zip` file extension, for example `January Financials.zip`.',
          ),
          v.metadata({ examples: ['January Financials'] }),
        ),
      ),
    }),
    v.description('A request to create a `zip` archive to download.'),
  ),
  v.metadata({ ref: 'ZipDownloadRequest' }),
)

export type ZipDownloadRequest = v.InferOutput<typeof ZipDownloadRequestSchema>

export const ZipDownloadStatusSchema = v.pipe(
  v.pipe(
    v.object({
      total_file_count: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10000)),
          v.description('The total number of files in the archive.'),
          v.metadata({ examples: [20] }),
        ),
      ),
      downloaded_file_count: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('The number of files that have already been downloaded.'),
          v.metadata({ examples: [10] }),
        ),
      ),
      skipped_file_count: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'The number of files that have been skipped as they could not be\ndownloaded. In many cases this is due to permission issues that have\nsurfaced between the creation of the request for the archive and the\narchive being downloaded.',
          ),
          v.metadata({ examples: [5] }),
        ),
      ),
      skipped_folder_count: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'The number of folders that have been skipped as they could not be\ndownloaded. In many cases this is due to permission issues that have\nsurfaced between the creation of the request for the archive and the\narchive being downloaded.',
          ),
          v.metadata({ examples: [5] }),
        ),
      ),
      state: v.pipe(
        v.optional(v.picklist(['in_progress', 'failed', 'succeeded']), 'in_progress'),
        v.description('The state of the archive being downloaded.'),
        v.metadata({ examples: ['succeeded'] }),
      ),
    }),
    v.description('The status of a `zip` archive being downloaded.'),
  ),
  v.metadata({ ref: 'ZipDownloadStatus' }),
)

export type ZipDownloadStatus = v.InferOutput<typeof ZipDownloadStatusSchema>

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
