import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const FolderBaseSchema = type({
  id: type('string').describe(
    'The unique identifier that represent a folder.\n\nThe ID for any folder can be determined\nby visiting a folder in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/folders/123`\nthe `folder_id` is `123`.',
  ),
  'etag?': type('string | null').describe(
    'The HTTP `etag` of this folder. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the folder if (no) changes have happened.',
  ),
  type: type("'folder'").describe('The value will always be `folder`.'),
}).describe(
  'The bare basic representation of a folder, the minimal\namount of fields returned when using the `fields` query\nparameter.',
)

export type FolderBase = typeof FolderBaseSchema.infer

export const FolderMiniSchema = type(FolderBaseSchema)
  .and(
    type({
      'sequence_id?': type(
        type('string | null').describe(
          'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
        ),
      ).and('unknown'),
      'name?': type('string').describe('The name of the folder.'),
    }),
  )
  .describe('A mini representation of a file version, used when\nnested under another resource.')

export type FolderMini = typeof FolderMiniSchema.infer

export const FileBaseSchema = type(
  type({
    id: type('string').describe(
      'The unique identifier that represent a file.\n\nThe ID for any file can be determined\nby visiting a file in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/files/123`\nthe `file_id` is `123`.',
    ),
    'etag?': type('string | null').describe(
      'The HTTP `etag` of this file. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the file if (no) changes have happened.',
    ),
    type: type("'file'").describe('The value will always be `file`.'),
  }),
)
  .or('null')
  .describe(
    'The bare basic representation of a file, the minimal\namount of fields returned when using the `fields` query\nparameter.',
  )

export type FileBase = typeof FileBaseSchema.infer

export const FileVersionBaseSchema = type({
  id: type('string').describe('The unique identifier that represent a file version.'),
  type: type("'file_version'").describe('The value will always be `file_version`.'),
}).describe(
  'The bare basic representation of a file version, the minimal\namount of fields returned when using the `fields` query\nparameter.',
)

export type FileVersionBase = typeof FileVersionBaseSchema.infer

export const FileVersionMiniSchema = type(FileVersionBaseSchema)
  .and(type({ 'sha1?': type('string').describe('The SHA1 hash of this version of the file.') }))
  .describe('A mini representation of a file version, used when\nnested within another resource.')

export type FileVersionMini = typeof FileVersionMiniSchema.infer

export const FileMiniSchema = type(
  type(FileBaseSchema).and(
    type({
      'sequence_id?': type(
        type('string | null').describe(
          'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
        ),
      ).and('unknown'),
      'name?': type('string').describe('The name of the file.'),
      'sha1?': type('string').describe(
        'The SHA1 hash of the file. This can be used to compare the contents\nof a file on Box with a local file.',
      ),
      'file_version?': type(FileVersionMiniSchema).and(
        type('unknown').describe('The information about the current version of the file.'),
      ),
    }),
  ),
)
  .or('null')
  .describe('A mini representation of a file, used when\nnested under another resource.')

export type FileMini = typeof FileMiniSchema.infer

export const ResourceSchema = type(FolderMiniSchema)
  .or(FileMiniSchema)
  .describe('The file or folder resource.')

export type Resource = typeof ResourceSchema.infer

export const ResourceScopeSchema = type({
  'scope?': type(
    "'annotation_edit' | 'annotation_view_all' | 'annotation_view_self' | 'base_explorer' | 'base_picker' | 'base_preview' | 'base_upload' | 'item_delete' | 'item_download' | 'item_preview' | 'item_rename' | 'item_share' | 'item_upload' | 'item_read'",
  ).describe('The scopes for the resource access.'),
  'object?': ResourceSchema,
}).describe(
  'A relation between a resource (file or folder) and the scopes for which the resource can be accessed.',
)

export type ResourceScope = typeof ResourceScopeSchema.infer

export const AccessTokenSchema = type({
  'access_token?': type('string').describe('The requested access token.'),
  'expires_in?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time in seconds by which this token will expire.'),
  'token_type?': type("'bearer'").describe('The type of access token returned.'),
  'restricted_to?': type(ResourceScopeSchema)
    .array()
    .describe(
      'The permissions that this access token permits,\nproviding a list of resources (files, folders, etc)\nand the scopes permitted for each of those resources.',
    ),
  'refresh_token?': type('string').describe(
    'The refresh token for this access token, which can be used\nto request a new access token when the current one expires.',
  ),
  'issued_token_type?': type("'urn:ietf:params:oauth:token-type:access_token'").describe(
    'The type of downscoped access token returned. This is only\nreturned if an access token has been downscoped.',
  ),
}).describe('A token that can be used to make authenticated API calls.')

export type AccessToken = typeof AccessTokenSchema.infer

export const AiLlmEndpointParamsOpenAiSchema = type({
  type: type("'openai_params'").describe(
    'The type of the AI LLM endpoint params object for OpenAI.\nThis parameter is **required**.',
  ),
  'temperature?': type('number >= 0 & number <= 2 | null').describe(
    'What sampling temperature to use, between 0 and 2. Higher values like 0.8 will make the output more random, \nwhile lower values like 0.2 will make it more focused and deterministic. \nWe generally recommend altering this or `top_p` but not both.',
  ),
  'top_p?': type('number >= 0.1 & number <= 1 | null').describe(
    'An alternative to sampling with temperature, called nucleus sampling, where the model considers the results \nof the tokens with `top_p` probability mass. So 0.1 means only the tokens comprising the top 10% probability \nmass are considered. We generally recommend altering this or temperature but not both.',
  ),
  'frequency_penalty?': type('number >= -2 & number <= 2 | null').describe(
    "A number between -2.0 and 2.0. Positive values penalize new tokens based on their existing frequency in the \ntext so far, decreasing the model's likelihood to repeat the same line verbatim.",
  ),
  'presence_penalty?': type('number >= -2 & number <= 2 | null').describe(
    "A number between -2.0 and 2.0. Positive values penalize new tokens based on whether they appear in the text so far, increasing the model's likelihood to talk about new topics.",
  ),
  'stop?': type('string | null').describe(
    'Up to 4 sequences where the API will stop generating further tokens.',
  ),
}).describe('AI LLM endpoint params OpenAI object.')

export type AiLlmEndpointParamsOpenAi = typeof AiLlmEndpointParamsOpenAiSchema.infer

export const AiLlmEndpointParamsGoogleSchema = type({
  type: type("'google_params'").describe(
    'The type of the AI LLM endpoint params object for Google.\nThis parameter is **required**.',
  ),
  'temperature?': type('number >= 0 & number <= 2 | null').describe(
    'The temperature is used for sampling during response generation, which occurs when `top-P` and `top-K` are applied. Temperature controls the degree of randomness in the token selection.',
  ),
  'top_p?': type('number >= 0.1 & number <= 2 | null').describe(
    '`Top-P` changes how the model selects tokens for output. Tokens are selected from the most (see `top-K`) to least probable until the sum of their probabilities equals the `top-P` value.',
  ),
  'top_k?': type('number >= 0.1 & number <= 2 | null').describe(
    "`Top-K` changes how the model selects tokens for output. A low `top-K` means the next selected token is\nthe most probable among all tokens in the model's vocabulary (also called greedy decoding),\nwhile a high `top-K` means that the next token is selected from among the three most probable tokens by using temperature.",
  ),
}).describe('AI LLM endpoint params Google object.')

export type AiLlmEndpointParamsGoogle = typeof AiLlmEndpointParamsGoogleSchema.infer

export const AiLlmEndpointParamsAWSSchema = type({
  type: type("'aws_params'").describe(
    'The type of the AI LLM endpoint params object for AWS.\nThis parameter is **required**.',
  ),
  'temperature?': type('number >= 0 & number <= 1 | null').describe(
    'What sampling temperature to use, between 0 and 1. Higher values like 0.8 will make the output more random, \nwhile lower values like 0.2 will make it more focused and deterministic. \nWe generally recommend altering this or `top_p` but not both.',
  ),
  'top_p?': type('number >= 0 & number <= 1 | null').describe(
    'An alternative to sampling with temperature, called nucleus sampling, where the model considers the results \nof the tokens with `top_p` probability mass. So 0.1 means only the tokens comprising the top 10% probability \nmass are considered. We generally recommend altering this or temperature but not both.',
  ),
}).describe('AI LLM endpoint params AWS object.')

export type AiLlmEndpointParamsAWS = typeof AiLlmEndpointParamsAWSSchema.infer

export const AiLlmEndpointParamsIBMSchema = type({
  type: type("'ibm_params'").describe(
    'The type of the AI LLM endpoint params object for IBM.\nThis parameter is **required**.',
  ),
  'temperature?': type('number | null').describe(
    'What sampling temperature to use, between 0 and 1. Higher values like 0.8 will make the output more random, \nwhile lower values like 0.2 will make it more focused and deterministic. \nWe generally recommend altering this or `top_p` but not both.',
  ),
  'top_p?': type('number >= 0.1 & number <= 1 | null').describe(
    'An alternative to sampling with temperature, called nucleus sampling, where the model considers the results \nof the tokens with `top_p` probability mass. So 0.1 means only the tokens comprising the top 10% probability \nmass are considered. We generally recommend altering this or temperature but not both.',
  ),
  'top_k?': type('number | null').describe(
    "`Top-K` changes how the model selects tokens for output. A low `top-K` means the next selected token is\nthe most probable among all tokens in the model's vocabulary (also called greedy decoding),\nwhile a high `top-K` means that the next token is selected from among the three most probable tokens by using temperature.",
  ),
}).describe('AI LLM endpoint params IBM object.')

export type AiLlmEndpointParamsIBM = typeof AiLlmEndpointParamsIBMSchema.infer

export const AiLlmEndpointParamsSchema = type(
  type(type(AiLlmEndpointParamsOpenAiSchema).or(AiLlmEndpointParamsGoogleSchema)).or(
    AiLlmEndpointParamsAWSSchema,
  ),
)
  .or(AiLlmEndpointParamsIBMSchema)
  .describe('The parameters for the LLM endpoint specific to a model.')

export type AiLlmEndpointParams = typeof AiLlmEndpointParamsSchema.infer

export const AiAgentBasicTextToolBaseSchema = type({
  'model?': type('string').describe(
    'The model used for the AI agent for basic text. For specific model values, see the [available models list](https://developer.box.com/guides/box-ai/ai-models).',
  ),
  'num_tokens_for_completion?': type('number.integer >= 1').describe(
    'The number of tokens for completion.',
  ),
  'llm_endpoint_params?': AiLlmEndpointParamsSchema,
}).describe('AI agent processor used to handle basic text.')

export type AiAgentBasicTextToolBase = typeof AiAgentBasicTextToolBaseSchema.infer

export const AiAgentBasicTextToolSchema = type(AiAgentBasicTextToolBaseSchema)
  .and(
    type({
      'system_message?': type('string').describe(
        'System messages try to help the LLM "understand" its role and what it is supposed to do.',
      ),
      'prompt_template?': type('string')
        .and(/(\{user_question\}[\s\S]*?\{content\}|\{content\}[\s\S]*?\{user_question\})/)
        .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
        .describe(
          'The prompt template contains contextual information of the request and the user prompt.\nWhen passing `prompt_template` parameters, you **must include** inputs for `{user_question}` and `{content}`.\n`{current_date}` is optional, depending on the use.',
        ),
    }),
  )
  .describe('AI agent processor used to handle basic text.')

export type AiAgentBasicTextTool = typeof AiAgentBasicTextToolSchema.infer

export const AiAgentLongTextToolSchema = type(AiAgentBasicTextToolSchema)
  .and(
    type({
      'embeddings?': type({
        'model?': type('string').describe(
          'The model used for the AI agent for calculating embeddings.',
        ),
        'strategy?': type({
          'id?': type('string').describe(
            'The strategy used for the AI agent for calculating embeddings.',
          ),
          'num_tokens_per_chunk?': type('number.integer >= 1 & number.integer <= 512').describe(
            'The number of tokens per chunk.',
          ),
        }),
      }),
    }),
  )
  .describe('AI agent processor used to to handle longer text.')

export type AiAgentLongTextTool = typeof AiAgentLongTextToolSchema.infer

export const AiAgentSpreadsheetToolSchema = type({
  'model?': type('string').describe(
    'The model used for the AI agent for spreadsheets. For specific model values, see the [available models list](https://developer.box.com/guides/box-ai/ai-models).',
  ),
  'num_tokens_for_completion?': type('number.integer >= 1').describe(
    'The number of tokens for completion.',
  ),
  'llm_endpoint_params?': AiLlmEndpointParamsSchema,
}).describe('The AI agent tool used to handle spreadsheets and tabular data.')

export type AiAgentSpreadsheetTool = typeof AiAgentSpreadsheetToolSchema.infer

export const AiAgentAskSchema = type({
  type: type("'ai_agent_ask'").describe('The type of AI agent used to handle queries.'),
  'long_text?': AiAgentLongTextToolSchema,
  'basic_text?': AiAgentBasicTextToolSchema,
  'spreadsheet?': AiAgentSpreadsheetToolSchema,
  'long_text_multi?': AiAgentLongTextToolSchema,
  'basic_text_multi?': AiAgentBasicTextToolSchema,
  'basic_image?': AiAgentBasicTextToolSchema,
  'basic_image_multi?': AiAgentBasicTextToolSchema,
}).describe('The AI agent used to handle queries.')

export type AiAgentAsk = typeof AiAgentAskSchema.infer

export const AiAgentBasicTextToolTextGenSchema = type(AiAgentBasicTextToolBaseSchema)
  .and(
    type({
      'system_message?': type('string').describe(
        'System messages aim at helping the LLM understand its role and what it is supposed to do.\nThe input for `{current_date}` is optional, depending on the use.',
      ),
      'prompt_template?': type('string')
        .and(/\{user_question\}/)
        .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
        .describe(
          'The prompt template contains contextual information of the request and the user prompt.\n\nWhen using the `prompt_template` parameter, you **must include** input for `{user_question}`.\nInputs for `{current_date}` and `{content}` are optional, depending on the use.',
        ),
    }),
  )
  .describe('AI agent processor used to handle basic text.')

export type AiAgentBasicTextToolTextGen = typeof AiAgentBasicTextToolTextGenSchema.infer

export const AiAgentLongTextToolTextGenSchema = type(AiAgentBasicTextToolTextGenSchema)
  .and(
    type({
      'embeddings?': type({
        'model?': type('string').describe(
          'The model used for the AI agent for calculating embeddings.',
        ),
        'strategy?': type({
          'id?': type('string').describe(
            'The strategy used for the AI agent for calculating embeddings.',
          ),
          'num_tokens_per_chunk?': type('number.integer >= 1 & number.integer <= 512').describe(
            'The number of tokens per chunk.',
          ),
        }),
      }),
    }),
  )
  .describe('AI agent processor used to to handle longer text.')

export type AiAgentLongTextToolTextGen = typeof AiAgentLongTextToolTextGenSchema.infer

export const AiAgentBasicGenToolSchema = type(AiAgentLongTextToolTextGenSchema)
  .and(
    type({
      'content_template?': type('string').describe(
        'How the content should be included in a request to the LLM.\nInput for `{content}` is optional, depending on the use.',
      ),
    }),
  )
  .describe('AI agent basic tool used to generate text.')

export type AiAgentBasicGenTool = typeof AiAgentBasicGenToolSchema.infer

export const AiAgentTextGenSchema = type({
  type: type("'ai_agent_text_gen'").describe('The type of AI agent used for generating text.'),
  'basic_gen?': AiAgentBasicGenToolSchema,
}).describe('The AI agent used for generating text.')

export type AiAgentTextGen = typeof AiAgentTextGenSchema.infer

export const AiAgentExtractSchema = type({
  type: type("'ai_agent_extract'").describe('The type of AI agent to be used for extraction.'),
  'long_text?': AiAgentLongTextToolSchema,
  'basic_text?': AiAgentBasicTextToolSchema,
  'basic_image?': AiAgentBasicTextToolSchema,
}).describe('The AI agent to be used for extraction.')

export type AiAgentExtract = typeof AiAgentExtractSchema.infer

export const AiAgentExtractStructuredSchema = type({
  type: type("'ai_agent_extract_structured'").describe(
    'The type of AI agent to be used for extraction.',
  ),
  'long_text?': AiAgentLongTextToolSchema,
  'basic_text?': AiAgentBasicTextToolSchema,
  'basic_image?': AiAgentBasicTextToolSchema,
}).describe('The AI agent to be used for structured extraction.')

export type AiAgentExtractStructured = typeof AiAgentExtractStructuredSchema.infer

export const AiAgentSchema = type(
  type(type(AiAgentAskSchema).or(AiAgentTextGenSchema)).or(AiAgentExtractSchema),
)
  .or(AiAgentExtractStructuredSchema)
  .describe(
    'Can be one of the following objects:\n  * AI agent for questions\n  * AI agent for text generation\n  * AI agent for freeform metadata extraction\n  * AI agent for structured metadata extraction.',
  )

export type AiAgent = typeof AiAgentSchema.infer

export const UserBaseSchema = type({
  id: type('string').describe('The unique identifier for this user.'),
  type: type("'user'").describe('The value will always be `user`.'),
}).describe('A mini representation of a user, used when\nnested within another resource.')

export type UserBase = typeof UserBaseSchema.infer

export const GroupBaseSchema = type({
  id: type('string').describe('The unique identifier for this object.'),
  type: type("'group'").describe('The value will always be `group`.'),
}).describe('A base representation of a group.')

export type GroupBase = typeof GroupBaseSchema.infer

export const AiAgentAllowedEntitySchema = type(UserBaseSchema)
  .or(GroupBaseSchema)
  .describe('The entity with type and ID.')

export type AiAgentAllowedEntity = typeof AiAgentAllowedEntitySchema.infer

export const AiAgentInfoSchema = type({
  'models?': type(
    type({
      'name?': type('string').describe('The name of the model used for the request.'),
      'provider?': type('string').describe(
        'The provider that owns the model used for the request.',
      ),
      'supported_purpose?': type('string').describe(
        'The supported purpose utilized by the model used for the request.',
      ),
    }),
  )
    .array()
    .describe('The models used for the request.'),
  'processor?': type('string').describe('The processor used for the request.'),
}).describe('The information on the models and processors used in the request.')

export type AiAgentInfo = typeof AiAgentInfoSchema.infer

export const AiAgentReferenceSchema = type({
  type: type("'ai_agent_id'").describe('The type of AI agent used to handle queries.'),
  id: type('string').describe(
    'The ID of an Agent. This can be a numeric ID for custom agents (for example, `14031`)\nor a unique identifier for pre-built agents (for example, `enhanced_extract_agent`\nfor the [Enhanced Extract Agent](https://developer.box.com/guides/box-ai/ai-tutorials/extract-metadata-structured#enhanced-extract-agent)).',
  ),
}).describe('The AI agent used to handle queries.')

export type AiAgentReference = typeof AiAgentReferenceSchema.infer

export const AiItemAskSchema = type({
  id: type('string').describe(
    'The ID of the file, or the ID of the Box Hub when `type` is `hubs`.',
  ),
  type: type("'file' | 'hubs'").describe(
    'The type of the item. Use `file` to ask a question about a file, or `hubs` to\nsearch across and ask a question about the entire contents of a Box Hub.\nA `hubs` item must be the only item in the request.',
  ),
  'content?': type('string').describe('The content of the item, often the text representation.'),
}).describe('The item to be processed by the LLM for ask requests.')

export type AiItemAsk = typeof AiItemAskSchema.infer

export const AiDialogueHistorySchema = type({
  'prompt?': type('string').describe(
    'The prompt previously provided by the client and answered by the LLM.',
  ),
  'answer?': type('string').describe('The answer previously provided by the LLM.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The ISO date formatted timestamp of when the previous answer to the prompt was created.',
  ),
}).describe('A context object that can hold prior prompts and answers.')

export type AiDialogueHistory = typeof AiDialogueHistorySchema.infer

export const AiAskAgentSchema = type(AiAgentReferenceSchema)
  .or(AiAgentAskSchema)
  .describe('The AI agent to be used to handle the AI ask request.')

export type AiAskAgent = typeof AiAskAgentSchema.infer

export const AiAskSchema = type({
  mode: type("'multiple_item_qa' | 'single_item_qa'").describe(
    'Box AI handles text documents with text representations up to 2MB in size, or a maximum of 25 files,\nwhichever comes first. If the text file size exceeds 2MB, the first 2MB of text representation will be processed.\nBox AI handles image documents with a resolution of 1024 x 1024 pixels, with a maximum of 5 images or 5 pages\nfor multi-page images. If the number of image or image pages exceeds 5, the first 5 images or pages will\nbe processed. If you set mode parameter to `single_item_qa`, the items array can have one element only.\nCurrently Box AI does not support multi-modal requests. If both images and text are sent Box AI will only\nprocess the text.',
  ),
  prompt: type('string').describe(
    "The prompt provided by the client to be answered by the LLM.\nThe prompt's length is limited to 10000 characters.",
  ),
  items: type(type(AiItemAskSchema).array())
    .and(type('1 <= unknown[] <= 25'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'The items to be processed by the LLM, often files.\nTo search across and ask questions about the contents of a Box Hub,\npass a single item with `type` set to `hubs`. See the item `type`\nproperty for details.',
    ),
  'dialogue_history?': type(AiDialogueHistorySchema)
    .array()
    .describe(
      'The history of prompts and answers previously passed to the LLM. This provides additional context to the LLM in generating the response.',
    ),
  'include_citations?': type('boolean').describe(
    'A flag to indicate whether citations should be returned.',
  ),
  'ai_agent?': type(AiAskAgentSchema).and(
    type('unknown').describe('The AI agent to be used to handle the request.'),
  ),
}).describe('AI ask request object.')

export type AiAsk = typeof AiAskSchema.infer

export const AiCitationSchema = type({
  'content?': type('string').describe('The specific content from where the answer was referenced.'),
  'id?': type('string').describe('The id of the item.'),
  'type?': type("'file'").describe('The type of the item.'),
  'name?': type('string').describe('The name of the item.'),
}).describe("The citation of the LLM's answer reference.")

export type AiCitation = typeof AiCitationSchema.infer

export const AiItemBaseSchema = type({
  id: type('string').describe('The ID of the file.'),
  type: type("'file'").describe('The type of the item. Currently the value can be `file` only.'),
  'content?': type('string').describe('The content of the item, often the text representation.'),
}).describe('The item to be processed by the LLM.')

export type AiItemBase = typeof AiItemBaseSchema.infer

export const AiExtractAgentSchema = type(AiAgentReferenceSchema)
  .or(AiAgentExtractSchema)
  .describe('The AI agent to be used to handle the AI metadata freeform extraction request.')

export type AiExtractAgent = typeof AiExtractAgentSchema.infer

export const AiExtractSchema = type({
  prompt: type('string').describe(
    'The prompt provided to a Large Language Model (LLM) in the request. The prompt can be up to 10000 characters long and it can be an XML or a JSON schema.',
  ),
  items: type(type(AiItemBaseSchema).array())
    .and(type('1 <= unknown[] <= 25'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The items that LLM will process. Currently, you can use files only.'),
  'ai_agent?': type(AiExtractAgentSchema).and(
    type('unknown').describe('The AI agent to be used for the extraction.'),
  ),
}).describe('AI metadata freeform extraction request object.')

export type AiExtract = typeof AiExtractSchema.infer

export const AiExtractFieldOptionSchema = type({
  key: type('string').describe('A unique identifier for the option.'),
}).describe('An option for an AI extract field.')

export type AiExtractFieldOption = typeof AiExtractFieldOptionSchema.infer

export const AiExtractResponseSchema = type({ '[string]': 'unknown' }).describe(
  'AI extract response.\nThe content of this response may vary depending on\nthe requested configuration.',
)

export type AiExtractResponse = typeof AiExtractResponseSchema.infer

export const AiExtractSubFieldSchema = type({
  key: type('string').describe('A unique identifier for the nested field.'),
  'description?': type('string').describe('A description of the nested field.'),
  'displayName?': type('string').describe('The display name of the nested field.'),
  'prompt?': type('string').describe(
    'Context about the nested field that may include how to find and how to format it.',
  ),
  'type?': type('string').describe(
    'The type of the nested field. Allowed types include `string`, `float`, `date`, `number`, `text`, `boolean`, `enum` and `multiSelect`.',
  ),
  'options?': type(AiExtractFieldOptionSchema)
    .array()
    .describe('A list of options for this nested field. Used with `enum` and `multiSelect` types.'),
}).describe('A nested field definition for structured and table field types used in AI extraction.')

export type AiExtractSubField = typeof AiExtractSubFieldSchema.infer

export const AiOptionsRulesSchema = type({
  'multi_select?': type('boolean').describe(
    'Indicates whether the field is a multi-select field.\nIf true, the field can have multiple values.',
  ),
  'selectable_levels?': type(
    type('number.integer').describe('The level of the taxonomy that can be selected.'),
  )
    .array()
    .describe(
      'The selectable levels for the field.\nThis is used to limit the levels of the taxonomy that can be selected.',
    ),
}).describe(
  'An object for a `taxonomy` type template field containing configuration for taxonomy options. Required if using `taxonomy` type field.',
)

export type AiOptionsRules = typeof AiOptionsRulesSchema.infer

export const AiExtractStructuredAgentSchema = type(AiAgentReferenceSchema)
  .or(AiAgentExtractStructuredSchema)
  .describe('The AI agent to be used to handle the AI extract structured request.')

export type AiExtractStructuredAgent = typeof AiExtractStructuredAgentSchema.infer

export const AiTaxonomyReferenceSchema = type({
  'type?': type("'taxonomy'").describe('The type of the taxonomy source.'),
  'taxonomy_key?': type('string').describe(
    'The identifier for a taxonomy, which corresponds to the `taxonomy_key` of the taxonomy source.',
  ),
  'namespace?': type('string').describe('The namespace of the taxonomy source.'),
}).describe(
  'A taxonomy source to be used for the structured extraction. For your request to work, `fields` must also be provided.',
)

export type AiTaxonomyReference = typeof AiTaxonomyReferenceSchema.infer

export const AiTaxonomyFileReferenceSchema = type({
  'type?': type("'file'").describe('The type of the taxonomy source.'),
  'taxonomy_key?': type('string').describe(
    'The identifier for a taxonomy, which corresponds to the `taxonomy_key` of the taxonomy source.',
  ),
  'id?': type('string').describe(
    'The ID of the taxonomy source. Required if the type is `file` and unsupported if the type is `taxonomy`.',
  ),
}).describe(
  'A taxonomy `.csv` file to be used for the structured extraction. For your request to work, `fields` must also be provided.',
)

export type AiTaxonomyFileReference = typeof AiTaxonomyFileReferenceSchema.infer

export const AiTaxonomySourceSchema = type(AiTaxonomyReferenceSchema)
  .or(AiTaxonomyFileReferenceSchema)
  .describe(
    'A taxonomy source to be used for the structured extraction. It can either be an existing CSV file or a taxonomy.',
  )

export type AiTaxonomySource = typeof AiTaxonomySourceSchema.infer

export const AiExtractStructuredSchema = type({
  items: type(type(AiItemBaseSchema).array())
    .and(type('1 <= unknown[] <= 25'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('The items to be processed by the LLM. Currently you can use files only.'),
  'metadata_template?': type({
    'template_key?': type('string').describe('The name of the metadata template.'),
    'type?': type("'metadata_template'").describe('Value is always `metadata_template`.'),
    'scope?': type('string')
      .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
      .describe(
        'The scope of the metadata template that can either be global or\nenterprise.\n* The **global** scope is used for templates that are\navailable to any Box enterprise.\n* The **enterprise** scope represents templates created within a specific enterprise,\n  containing the ID of that enterprise.',
      ),
  }).describe(
    'The metadata template containing the fields to extract.\nFor your request to work, you must provide either `metadata_template` or `fields`, but not both.',
  ),
  'fields?': type(
    type(
      type({
        key: type('string').describe('A unique identifier for the field.'),
        'description?': type('string').describe('A description of the field.'),
        'displayName?': type('string').describe('The display name of the field.'),
        'prompt?': type('string').describe(
          'The context about the key that may include how to find and format it.',
        ),
        'type?': type('string').describe(
          'The type of the field. It can include but is not limited to `string`, `float`, `date`, `enum`, `multiSelect`,`taxonomy`, `struct`, and `table`.',
        ),
        'options?': type(
          type({ key: type('string').describe('A unique identifier for the option.') }),
        )
          .array()
          .describe(
            'A list of options for this field. This is most often used in combination with the `enum` and `multiSelect` field types.',
          ),
        'fields?': type(AiExtractSubFieldSchema)
          .array()
          .describe(
            'The nested fields for this field. Used with `struct` and `table` field types to define the nested structure.',
          ),
        'taxonomy_key?': type('string').describe(
          'The identifier for a taxonomy, which corresponds to the `key` of the taxonomy source. Required if using `taxonomy` type field.',
        ),
        'namespace?': type('string').describe(
          'The namespace of the taxonomy source. Required if using `taxonomy` type field from an existing taxonomy.',
        ),
        'options_rules?': AiOptionsRulesSchema,
      }).describe('The fields to be extracted from the provided items.'),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'The fields to be extracted from the provided items.\nFor your request to work, you must provide either `metadata_template` or `fields`, but not both.',
    ),
  'ai_agent?': type(AiExtractStructuredAgentSchema).and(
    type('unknown').describe(
      'The AI agent to be used for the structured extraction. Defaults to the Standard Agent if not specified. If you want to use Enhanced Extract Agent, see [Enhanced Extract Agent](https://developer.box.com/guides/box-ai/ai-tutorials/extract-metadata-structured#enhanced-extract-agent) for details.',
    ),
  ),
  'include_confidence_score?': type('boolean').describe(
    'A flag to indicate whether confidence scores for every extracted field should be returned. Estimates the likelihood that an extracted metadata field value is accurate and correct. Displays a numerical and categorical confidence score to help users and automated systems quickly determine extraction reliability.',
  ),
  'include_reference?': type('boolean').describe(
    'A flag to indicate whether references for every extracted field should be returned. References and bounding boxes show where the agent extracted the metadata from. They help you check for accuracy and fix any mistakes. References are short, exact quotes from the original document used to verify results. Bounding boxes highlight the specific areas on the page where that text is found.',
  ),
  'taxonomy_sources?': type(AiTaxonomySourceSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'The taxonomy sources to be used for the structured extraction. They can either be an existing file or a taxonomy.\nFor your request to work, `fields` must also be provided. `taxonomy_sources` is not supported with `metadata_template`.',
    ),
}).describe('AI Extract Structured Request object.')

export type AiExtractStructured = typeof AiExtractStructuredSchema.infer

export const AiExtractStructuredResponseSchema = type({
  answer: AiExtractResponseSchema,
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The ISO date formatted timestamp of when the answer to the prompt was created.'),
  'completion_reason?': type('string').describe('The reason the response finishes.'),
  'confidence_score?': type({ '[string]': 'unknown' }).describe(
    'The confidence score levels and numeric values for each extracted field as a JSON dictionary. This can be empty if no field could be extracted.',
  ),
  'reference?': type({ '[string]': 'unknown' }).describe(
    'The reference for each extracted field as a JSON dictionary. This can be empty if no field could be extracted.',
  ),
  'ai_agent_info?': AiAgentInfoSchema,
}).describe('AI extract structured response.')

export type AiExtractStructuredResponse = typeof AiExtractStructuredResponseSchema.infer

export const AiSingleAgentResponseSchema = type({
  id: type('string').describe('The unique identifier of the AI Agent.'),
  'type?': type("'ai_agent'").describe('The type of agent used to handle queries.'),
  origin: type('string').describe('The provider of the AI Agent.'),
  name: type('string').describe('The name of the AI Agent.'),
  access_state: type('string').describe(
    'The state of the AI Agent. Possible values are: `enabled`, `disabled`, and `enabled_for_selected_users`.',
  ),
  'created_by?': UserBaseSchema.describe('The user who created this agent.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The ISO date-time formatted timestamp of when this AI agent was created.'),
  'modified_by?': UserBaseSchema.describe('The user who most recently modified this agent.'),
  'modified_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The ISO date-time formatted timestamp of when this AI agent was recently modified.'),
  'icon_reference?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The icon reference of the AI Agent.'),
  'allowed_entities?': type(AiAgentAllowedEntitySchema)
    .array()
    .describe('List of allowed users or groups.'),
}).describe('Standard representation of an AI Agent instance.')

export type AiSingleAgentResponse = typeof AiSingleAgentResponseSchema.infer

export const AiStudioAgentLongTextToolSchema = type(AiAgentLongTextToolSchema)
  .and(
    type({
      'is_custom_instructions_included?': type('boolean').describe(
        'True if system message contains custom instructions placeholder, false otherwise.',
      ),
    }),
  )
  .describe('AI agent processor used to to handle longer text.')

export type AiStudioAgentLongTextTool = typeof AiStudioAgentLongTextToolSchema.infer

export const AiStudioAgentLongTextToolResponseSchema = type(AiStudioAgentLongTextToolSchema)
  .and(type({ 'warnings?': type('string[]').describe('Warnings concerning tool.') }))
  .describe('AI agent processor used to to handle longer text.')

export type AiStudioAgentLongTextToolResponse = typeof AiStudioAgentLongTextToolResponseSchema.infer

export const AiStudioAgentBasicTextToolSchema = type(AiAgentBasicTextToolSchema)
  .and(
    type({
      'is_custom_instructions_included?': type('boolean').describe(
        'True if system message contains custom instructions placeholder, false otherwise.',
      ),
    }),
  )
  .describe('AI agent processor used to handle basic text.')

export type AiStudioAgentBasicTextTool = typeof AiStudioAgentBasicTextToolSchema.infer

export const AiStudioAgentBasicTextToolResponseSchema = type(AiStudioAgentBasicTextToolSchema)
  .and(type({ 'warnings?': type('string[]').describe('Warnings concerning tool.') }))
  .describe('AI agent processor used to handle basic text.')

export type AiStudioAgentBasicTextToolResponse =
  typeof AiStudioAgentBasicTextToolResponseSchema.infer

export const AiStudioAgentSpreadsheetToolSchema = type(AiAgentSpreadsheetToolSchema)
  .and(type({}))
  .describe('The AI agent tool used to handle spreadsheets and tabular data.')

export type AiStudioAgentSpreadsheetTool = typeof AiStudioAgentSpreadsheetToolSchema.infer

export const AiStudioAgentSpreadsheetToolResponseSchema = type(AiStudioAgentSpreadsheetToolSchema)
  .and(type({ 'warnings?': type('string[]').describe('Warnings concerning tool.') }))
  .describe('The AI agent tool used to handle spreadsheets and tabular data.')

export type AiStudioAgentSpreadsheetToolResponse =
  typeof AiStudioAgentSpreadsheetToolResponseSchema.infer

export const AiStudioAgentAskResponseSchema = type({
  type: type("'ai_agent_ask'").describe('The type of AI agent used to ask questions.'),
  access_state: type('string').describe(
    'The state of the AI Agent capability. Possible values are: `enabled` and `disabled`.',
  ),
  description: type('string').describe('The description of the AI agent.'),
  'custom_instructions?': type('string | null').describe('Custom instructions for the AI agent.'),
  'suggested_questions?': type('string[]')
    .and(type('unknown[] <= 4'))
    .describe(
      'Suggested questions for the AI agent. If null, suggested question will be generated. If empty, no suggested questions will be displayed.',
    ),
  'long_text?': AiStudioAgentLongTextToolResponseSchema,
  'basic_text?': AiStudioAgentBasicTextToolResponseSchema,
  'basic_image?': AiStudioAgentBasicTextToolResponseSchema,
  'spreadsheet?': AiStudioAgentSpreadsheetToolResponseSchema,
  'long_text_multi?': AiStudioAgentLongTextToolResponseSchema,
  'basic_text_multi?': AiStudioAgentBasicTextToolResponseSchema,
  'basic_image_multi?': AiStudioAgentBasicTextToolResponseSchema,
}).describe('The AI agent to be used to ask questions.')

export type AiStudioAgentAskResponse = typeof AiStudioAgentAskResponseSchema.infer

export const AiStudioAgentBasicGenToolSchema = type(AiAgentBasicGenToolSchema)
  .and(
    type({
      'is_custom_instructions_included?': type('boolean').describe(
        'True if system message contains custom instructions placeholder, false otherwise.',
      ),
    }),
  )
  .describe('AI agent basic tool used to generate text.')

export type AiStudioAgentBasicGenTool = typeof AiStudioAgentBasicGenToolSchema.infer

export const AiStudioAgentBasicGenToolResponseSchema = type(AiStudioAgentBasicGenToolSchema)
  .and(type({ 'warnings?': type('string[]').describe('Warnings concerning tool.') }))
  .describe('AI agent basic tool used to generate text.')

export type AiStudioAgentBasicGenToolResponse = typeof AiStudioAgentBasicGenToolResponseSchema.infer

export const AiStudioAgentTextGenResponseSchema = type({
  type: type("'ai_agent_text_gen'").describe('The type of AI agent used for generating text.'),
  access_state: type('string').describe(
    'The state of the AI Agent capability. Possible values are: `enabled` and `disabled`.',
  ),
  description: type('string').describe('The description of the AI agent.'),
  'custom_instructions?': type('string | null').describe('Custom instructions for the AI agent.'),
  'suggested_questions?': type('string[]')
    .and(type('unknown[] <= 4'))
    .describe(
      'Suggested questions for the AI agent. If null, suggested question will be generated. If empty, no suggested questions will be displayed.',
    ),
  'basic_gen?': AiStudioAgentBasicGenToolResponseSchema,
}).describe('The AI agent to be used to generate text.')

export type AiStudioAgentTextGenResponse = typeof AiStudioAgentTextGenResponseSchema.infer

export const AiStudioAgentExtractResponseSchema = type({
  type: type("'ai_agent_extract'").describe(
    'The type of AI agent to be used for metadata extraction.',
  ),
  access_state: type('string').describe(
    'The state of the AI Agent capability. Possible values are: `enabled` and `disabled`.',
  ),
  description: type('string').describe('The description of the AI agent.'),
  'custom_instructions?': type('string | null').describe('Custom instructions for the AI agent.'),
  'long_text?': AiStudioAgentLongTextToolResponseSchema,
  'basic_text?': AiStudioAgentBasicTextToolResponseSchema,
  'basic_image?': AiStudioAgentBasicTextToolResponseSchema,
}).describe('The AI agent to be used for metadata extraction.')

export type AiStudioAgentExtractResponse = typeof AiStudioAgentExtractResponseSchema.infer

export const AiSingleAgentResponseFullSchema = type(AiSingleAgentResponseSchema)
  .and(
    type({
      'ask?': AiStudioAgentAskResponseSchema,
      'text_gen?': AiStudioAgentTextGenResponseSchema,
      'extract?': AiStudioAgentExtractResponseSchema,
    }),
  )
  .describe('Full representation of an AI Agent instance.')

export type AiSingleAgentResponseFull = typeof AiSingleAgentResponseFullSchema.infer

export const AiMultipleAgentResponseSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('string | null').describe(
      'The marker for the start of the next page of results.',
    ),
    'prev_marker?': type('string | null').describe(
      'The marker for the start of the previous page of results.',
    ),
  }).describe('The part of an API response that describes marker\nbased pagination.'),
)
  .and(
    type({
      'entries?': type(AiSingleAgentResponseFullSchema).array().describe('The list of AI Agents.'),
    }),
  )
  .describe('List of AI Agents with pagination.')

export type AiMultipleAgentResponse = typeof AiMultipleAgentResponseSchema.infer

export const AiResponseSchema = type({
  answer: type('string').describe('The answer provided by the LLM.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The ISO date formatted timestamp of when the answer to the prompt was created.'),
  'completion_reason?': type('string').describe('The reason the response finishes.'),
  'ai_agent_info?': AiAgentInfoSchema,
}).describe('AI response.')

export type AiResponse = typeof AiResponseSchema.infer

export const AiResponseFullSchema = type(AiResponseSchema)
  .and(
    type({
      'citations?': type(AiCitationSchema)
        .array()
        .describe("The citations of the LLM's answer reference."),
    }),
  )
  .describe('AI ask response.')

export type AiResponseFull = typeof AiResponseFullSchema.infer

export const AiStudioAgentAskSchema = type({
  type: type("'ai_agent_ask'").describe('The type of AI agent used to handle queries.'),
  access_state: type('string').describe(
    'The state of the AI Agent capability. Possible values are: `enabled` and `disabled`.',
  ),
  description: type('string').describe('The description of the AI agent.'),
  'custom_instructions?': type('string | null').describe('Custom instructions for the AI agent.'),
  'suggested_questions?': type('string[]')
    .and(type('unknown[] <= 4'))
    .describe(
      'Suggested questions for the AI agent. If null, suggested question will be generated. If empty, no suggested questions will be displayed.',
    ),
  'long_text?': AiStudioAgentLongTextToolSchema,
  'basic_text?': AiStudioAgentBasicTextToolSchema,
  'basic_image?': AiStudioAgentBasicTextToolSchema,
  'spreadsheet?': AiStudioAgentSpreadsheetToolSchema,
  'long_text_multi?': AiStudioAgentLongTextToolSchema,
  'basic_text_multi?': AiStudioAgentBasicTextToolSchema,
  'basic_image_multi?': AiStudioAgentBasicTextToolSchema,
}).describe('The AI agent to be used to handle queries.')

export type AiStudioAgentAsk = typeof AiStudioAgentAskSchema.infer

export const AiStudioAgentExtractSchema = type({
  type: type("'ai_agent_extract'").describe(
    'The type of AI agent to be used for metadata extraction.',
  ),
  access_state: type('string').describe(
    'The state of the AI Agent capability. Possible values are: `enabled` and `disabled`.',
  ),
  description: type('string').describe('The description of the AI agent.'),
  'custom_instructions?': type('string | null').describe('Custom instructions for the AI agent.'),
  'long_text?': AiStudioAgentLongTextToolSchema,
  'basic_text?': AiStudioAgentBasicTextToolSchema,
  'basic_image?': AiStudioAgentBasicTextToolSchema,
}).describe('The AI agent to be used for metadata extraction.')

export type AiStudioAgentExtract = typeof AiStudioAgentExtractSchema.infer

export const AiStudioAgentTextGenSchema = type({
  type: type("'ai_agent_text_gen'").describe('The type of AI agent used for generating text.'),
  access_state: type('string').describe(
    'The state of the AI Agent capability. Possible values are: `enabled` and `disabled`.',
  ),
  description: type('string').describe('The description of the AI agent.'),
  'custom_instructions?': type('string | null').describe('Custom instructions for the AI agent.'),
  'suggested_questions?': type('string[]')
    .and(type('unknown[] <= 4'))
    .describe(
      'Suggested questions for the AI agent. If null, suggested question will be generated. If empty, no suggested questions will be displayed.',
    ),
  'basic_gen?': AiStudioAgentBasicGenToolSchema,
}).describe('The AI agent to be used to generate text.')

export type AiStudioAgentTextGen = typeof AiStudioAgentTextGenSchema.infer

export const AiTextGenAgentSchema = type(AiAgentReferenceSchema)
  .or(AiAgentTextGenSchema)
  .describe('The AI agent to be used to handle the AI text generation request.')

export type AiTextGenAgent = typeof AiTextGenAgentSchema.infer

export const AiTextGenSchema = type({
  prompt: type('string').describe(
    "The prompt provided by the client to be answered by the LLM. The prompt's length is limited to 10000 characters.",
  ),
  items: type(
    type(
      type({
        id: type('string').describe('The ID of the item.'),
        type: type("'file'").describe('The type of the item.'),
        'content?': type('string').describe(
          'The content to use as context for generating new text or editing existing text.',
        ),
      }).describe('The item to be processed by the LLM.'),
    ).array(),
  )
    .and(type('unknown[] == 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'The items to be processed by the LLM, often files.\nThe array can include **exactly one** element.\n\n**Note**: Box AI handles documents with text representations up to 2MB in size.\nIf the file size exceeds 2MB, the first 2MB of text representation will be processed.',
    ),
  'dialogue_history?': type(AiDialogueHistorySchema)
    .array()
    .describe(
      'The history of prompts and answers previously passed to the LLM. This parameter provides the additional context to the LLM when generating the response.',
    ),
  'ai_agent?': type(AiTextGenAgentSchema).and(
    type('unknown').describe('The AI agent to be used for generating text.'),
  ),
}).describe('AI text gen request object.')

export type AiTextGen = typeof AiTextGenSchema.infer

export const AppItemSchema = type({
  id: type('string').describe('The unique identifier for this app item.'),
  type: type("'app_item'").describe('The value will always be `app_item`.'),
  application_type: type('string').describe('The type of the app that owns this app item.'),
}).describe(
  'An app item represents an content object owned by an application. It can\ngroup files and folders together from different paths. That set can be shared\nvia a collaboration.',
)

export type AppItem = typeof AppItemSchema.infer

export const WebLinkBaseSchema = type({
  id: type('string').describe('The unique identifier for this web link.'),
  type: type("'web_link'").describe('The value will always be `web_link`.'),
  'etag?': type('string').describe(
    'The entity tag of this web link. Used with `If-Match`\nheaders.',
  ),
}).describe(
  'Web links are objects that point to URLs. These objects\nare also known as bookmarks within the Box web application.\n\nWeb link objects are treated similarly to file objects,\nthey will also support most actions that apply to regular files.',
)

export type WebLinkBase = typeof WebLinkBaseSchema.infer

export const AppItemAssociatedItemSchema = type(type(FileBaseSchema).or(FolderBaseSchema))
  .or(WebLinkBaseSchema)
  .describe('The file, folder or web link which is associated with the app item.')

export type AppItemAssociatedItem = typeof AppItemAssociatedItemSchema.infer

export const AppItemAssociationSchema = type({
  id: type('string').describe('The unique identifier for this app item association.'),
  type: type("'app_item_association'").describe('The value will always be `app_item_association`.'),
  app_item: type(AppItemSchema).and(
    type('unknown').describe('The app item which is associated with the file or folder.'),
  ),
  item: AppItemAssociatedItemSchema,
}).describe(
  'An app item association represents an association between a file or\nfolder and an app item. Associations between a folder and an app item\ncascade down to all descendants of the folder.',
)

export type AppItemAssociation = typeof AppItemAssociationSchema.infer

export const AppItemAssociationsSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('string | null').describe(
      'The marker for the start of the next page of results.',
    ),
    'prev_marker?': type('string | null').describe(
      'The marker for the start of the previous page of results.',
    ),
  }).describe('The part of an API response that describes marker\nbased pagination.'),
)
  .and(type({ 'entries?': type(AppItemAssociationSchema).array() }))
  .describe('A list of app item associations.')

export type AppItemAssociations = typeof AppItemAssociationsSchema.infer

export const UserMiniSchema = type(UserBaseSchema)
  .and(
    type({
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('The display name of this user.'),
      'login?': type('string.email').describe('The primary email address of this user.'),
    }),
  )
  .describe(
    'A mini representation of a user, as can be returned when nested within other\nresources.',
  )

export type UserMini = typeof UserMiniSchema.infer

export const GroupMiniSchema = type(GroupBaseSchema)
  .and(
    type({
      'name?': type('string').describe('The name of the group.'),
      'group_type?': type("'managed_group' | 'all_users_group'").describe('The type of the group.'),
    }),
  )
  .describe('Mini representation of a group, including id and name of\ngroup.')

export type GroupMini = typeof GroupMiniSchema.infer

export const AppItemEventSourceSchema = type({
  id: type('string').describe('The id of the `AppItem`.'),
  type: type("'app_item'").describe(
    'The type of the source that this event represents. Can only be `app_item`.',
  ),
  app_item_type: type('string').describe('The type of the `AppItem`.'),
  'user?': type(UserMiniSchema).and(type('unknown').describe('The user that triggered the event.')),
  'group?': type(GroupMiniSchema).and(
    type('unknown').describe('The group that triggered the event.'),
  ),
}).describe('The AppItem that triggered an event in the event stream.')

export type AppItemEventSource = typeof AppItemEventSourceSchema.infer

export const ClassificationSchema = type({
  'Box__Security__Classification__Key?': type('string').describe(
    'The name of the classification applied to the item.',
  ),
  '$parent?': type('string').describe(
    'The identifier of the item that this metadata instance\nhas been attached to. This combines the `type` and the `id`\nof the parent in the form `{type}_{id}`.',
  ),
  '$template?': type("'securityClassification-6VMVochwUWo'").describe(
    'The value will always be `securityClassification-6VMVochwUWo`.',
  ),
  '$scope?': type('string').describe(
    'The scope of the enterprise that this classification has been\napplied for.\n\nThis will be in the format `enterprise_{enterprise_id}`.',
  ),
  '$version?': type('number.integer').describe(
    'The version of the metadata instance. This version starts at 0 and\nincreases every time a classification is updated.',
  ),
  '$type?': type('string').describe(
    'The unique ID of this classification instance. This will be include\nthe name of the classification template and a unique ID.',
  ),
  '$typeVersion?': type('number').describe(
    'The version of the metadata template. This version starts at 0 and\nincreases every time the template is updated. This is mostly for internal\nuse.',
  ),
  '$canEdit?': type('boolean').describe('Whether an end user can change the classification.'),
}).describe(
  'An instance of the classification metadata template, containing\nthe classification applied to the file or folder.\n\nTo get more details about the classification applied to an item,\nrequest the classification metadata template.',
)

export type Classification = typeof ClassificationSchema.infer

export const ClassificationTemplateSchema = type({
  id: type('string').describe('The ID of the classification template.'),
  type: type("'metadata_template'").describe('The value will always be `metadata_template`.'),
  scope: type('string').describe(
    'The scope of the classification template. This is in the format\n`enterprise_{id}` where the `id` is the enterprise ID.',
  ),
  templateKey: type("'securityClassification-6VMVochwUWo'").describe(
    'The value will always be `securityClassification-6VMVochwUWo`.',
  ),
  displayName: type("'Classification'").describe(
    'The name of this template as shown in web and mobile interfaces.',
  ),
  'hidden?': type('boolean').describe(
    'Determines if the\ntemplate is always available in web and mobile interfaces.',
  ),
  'copyInstanceOnItemCopy?': type('boolean').describe(
    'Determines if \nclassifications are\ncopied along when the file or folder is\ncopied.',
  ),
  fields: type(
    type(
      type({
        id: type('string').describe('The unique ID of the field.'),
        type: type("'enum'").describe('The array item type.'),
        key: type("'Box__Security__Classification__Key'").describe(
          'Defines classifications \navailable in the enterprise.',
        ),
        displayName: type("'Classification'").describe(
          'The value will always be `Classification`.',
        ),
        'hidden?': type('boolean').describe(
          'Classifications are always visible to web and mobile users.',
        ),
        options: type(
          type(
            type({
              id: type('string').describe('The unique ID of this classification.'),
              key: type('string').describe('The display name and key for this classification.'),
              'staticConfig?': type({
                'classification?': type({
                  'classificationDefinition?': type('string').describe(
                    'A longer description of the classification.',
                  ),
                  'colorID?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe(
                      'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow.\n* `1`: Orange.\n* `2`: Watermelon red.\n* `3`: Purple rain.\n* `4`: Light blue.\n* `5`: Dark blue.\n* `6`: Light green.\n* `7`: Gray.',
                    ),
                }).describe(
                  'Additional information about the classification.\n\nThis is not an exclusive list of properties, and\nmore object fields might be returned. These fields\nare used for internal Box Shield and Box Governance\npurposes and no additional value must be derived from\nthese fields.',
                ),
              }).describe('Additional information about the classification.'),
            }).describe('A single classification available in this enterprise.'),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .describe('A list of classifications available in this enterprise.'),
      }).describe('The metadata template field that represents the available\nclassifications.'),
    ).array(),
  )
    .and(type('unknown[] == 1'))
    .describe(
      'A list of fields for this classification template. This includes\nonly one field, the `Box__Security__Classification__Key`, which defines\nthe different classifications available in this enterprise.',
    ),
}).describe(
  'A metadata template that holds the security classifications\ndefined by an enterprise.',
)

export type ClassificationTemplate = typeof ClassificationTemplateSchema.infer

export const ClientErrorSchema = type({
  'type?': type("'error'").describe('The value will always be `error`.'),
  'status?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The HTTP status of the response.',
  ),
  'code?': type
    .enumerated(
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
    )
    .describe('A Box-specific error code.'),
  'message?': type('string').describe('A short message describing the error.'),
  'context_info?': type(type({ '[string]': 'unknown' }))
    .or('null')
    .describe(
      'A free-form object that contains additional context\nabout the error. The possible fields are defined on\na per-endpoint basis. `message` is only one example.',
    ),
  'help_url?': type('string').describe(
    'A URL that links to more information about why this error occurred.',
  ),
  'request_id?': type('string').describe(
    'A unique identifier for this response, which can be used\nwhen contacting Box support.',
  ),
}).describe('A generic error.')

export type ClientError = typeof ClientErrorSchema.infer

export const WebLinkMiniSchema = type(WebLinkBaseSchema)
  .and(
    type({
      'url?': type('string').describe('The URL this web link points to.'),
      'sequence_id?': type(
        type('string | null').describe(
          'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
        ),
      ).and('unknown'),
      'name?': type('string').describe('The name of the web link.'),
    }),
  )
  .describe(
    'Web links are objects that point to URLs. These objects\nare also known as bookmarks within the Box web application.\n\nWeb link objects are treated similarly to file objects,\nthey will also support most actions that apply to regular files.',
  )

export type WebLinkMini = typeof WebLinkMiniSchema.infer

export const CollaborationItemSchema = type(type(FileMiniSchema).or(FolderMiniSchema))
  .or(WebLinkMiniSchema)
  .describe(
    'A mini representation of the file, folder, or web link that a\ncollaboration is granted on.',
  )

export type CollaborationItem = typeof CollaborationItemSchema.infer

export const UserCollaborationsSchema = type(UserBaseSchema)
  .and(
    type({
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'The display name of this user. If the collaboration status is `pending`, an empty string is returned.',
        ),
      'login?': type('string.email').describe(
        'The primary email address of this user. If the collaboration status is `pending`, a login value is returned.',
      ),
      'is_active?': type('boolean').describe(
        'If set to `false`, the user is either deactivated or deleted.',
      ),
    }),
  )
  .describe('A mini representation of a user, can be returned only when\nthe status is `pending`.')

export type UserCollaborations = typeof UserCollaborationsSchema.infer

export const CollaborationAccessGranteeSchema = type(UserCollaborationsSchema)
  .or(GroupMiniSchema)
  .describe('The user or group that is granted access.')

export type CollaborationAccessGrantee = typeof CollaborationAccessGranteeSchema.infer

export const TermsOfServiceBaseSchema = type({
  id: type('string').describe('The unique identifier for this terms of service.'),
  type: type("'terms_of_service'").describe('The value will always be `terms_of_service`.'),
}).describe('The root-level record that is supposed to represent a\nsingle Terms of Service.')

export type TermsOfServiceBase = typeof TermsOfServiceBaseSchema.infer

export const CollaborationSchema = type({
  id: type('string').describe('The unique identifier for this collaboration.'),
  type: type("'collaboration'").describe('The value will always be `collaboration`.'),
  'item?': type(
    type(CollaborationItemSchema).and(
      type('unknown').describe(
        'The file or folder to which access is granted. The field is\n`null` when the collaboration `status` is `pending` or the\ncollaboration is created on an app item (see `app_item` field).',
      ),
    ),
  ).or('null'),
  'app_item?': type(
    type(AppItemSchema).and(
      type('unknown').describe(
        'An `app_item` to which access is granted. The field is `null`\nwhen the collaboration is created on an item (see `item`\nfield), or the `app_item` is inaccessible. The role cascades\nto all items associated with the `app_item`.',
      ),
    ),
  ).or('null'),
  'accessible_by?': CollaborationAccessGranteeSchema,
  'invite_email?': type('string | null').describe(
    'The email address used to invite an unregistered collaborator, if\nthey are not a registered user.',
  ),
  'role?': type(
    "'editor' | 'viewer' | 'previewer' | 'uploader' | 'previewer uploader' | 'viewer uploader' | 'co-owner' | 'owner'",
  ).describe('The level of access granted.'),
  'expires_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the collaboration will expire, or `null` if no expiration\ndate is set.'),
  'is_access_only?': type('boolean').describe(
    "If set to `true`, collaborators have access to\nshared items, but such items won't be visible in the\nAll Files list. Additionally, collaborators won't\nsee the path to the root folder for the\nshared item.",
  ),
  'status?': type("'accepted' | 'pending' | 'rejected'").describe(
    'The status of the collaboration invitation. If the status\nis `pending`, `name` returns an empty string.',
  ),
  'acknowledged_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the `status` of the collaboration object changed to\n`accepted` or `rejected`.'),
  'created_by?': type(
    type(UserCollaborationsSchema).and(
      type('unknown').describe('The user who created the collaboration object.'),
    ),
  ).and('unknown'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the collaboration object was created.'),
  'modified_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the collaboration object was last modified.'),
  'acceptance_requirements_status?': type({
    'terms_of_service_requirement?': type({
      'is_accepted?': type('boolean | null').describe(
        'Whether or not the terms of service have been accepted.  The\nfield is `null` when there is no terms of service required.',
      ),
      'terms_of_service?': type(TermsOfServiceBaseSchema).and(
        type('unknown').describe(
          'The terms of service that must be accepted before the\ncollaboration can be accepted. The field is `null` when\nthere is no terms of service required.',
        ),
      ),
    }),
    'strong_password_requirement?': type({
      'enterprise_has_strong_password_required_for_external_users?': type('boolean').describe(
        'Whether or not the enterprise that owns the content requires\na strong password to collaborate on the content, or enforces\nan exposed password detection for the external collaborators.',
      ),
      'user_has_strong_password?': type('boolean | null').describe(
        'Whether or not the user has a strong and not exposed password set\nfor their account. The field is `null` when a strong password is\nnot required.',
      ),
    }),
    'two_factor_authentication_requirement?': type({
      'enterprise_has_two_factor_auth_enabled?': type('boolean').describe(
        'Whether or not the enterprise that owns the content requires\ntwo-factor authentication to be enabled in order to\ncollaborate on the content.',
      ),
      'user_has_two_factor_authentication_enabled?': type('boolean | null').describe(
        'Whether or not the user has two-factor authentication\nenabled. The field is `null` when two-factor\nauthentication is not required.',
      ),
    }),
  }),
}).describe(
  'Collaborations define access permissions for users and groups to files and\nfolders, similar to access control lists. A collaboration object grants a\nuser or group access to a file or folder with permissions defined by a\nspecific role.',
)

export type Collaboration = typeof CollaborationSchema.infer

export const CollaborationAllowlistEntrySchema = type({
  'id?': type('string').describe('The unique identifier for this entry.'),
  'type?': type("'collaboration_whitelist_entry'").describe(
    'The value will always be `collaboration_whitelist_entry`.',
  ),
  'domain?': type('string').describe('The whitelisted domain.'),
  'direction?': type("'inbound' | 'outbound' | 'both'").describe(
    'The direction of the collaborations to allow.',
  ),
  'enterprise?': type(
    type({
      'id?': type('string').describe('The unique identifier for this enterprise.'),
      'type?': type("'enterprise'").describe('The value will always be `enterprise`.'),
      'name?': type('string').describe('The name of the enterprise.'),
    }).describe('A representation of a Box enterprise.'),
  ).and(type('unknown').describe('The enterprise this list is applied to.')),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the entry was created at.'),
}).describe(
  'An entry that describes an approved domain for which users can collaborate\nwith files and folders in your enterprise or vice versa.',
)

export type CollaborationAllowlistEntry = typeof CollaborationAllowlistEntrySchema.infer

export const CollaborationAllowlistEntriesSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('string | null').describe(
      'The marker for the start of the next page of results.',
    ),
    'prev_marker?': type('string | null').describe(
      'The marker for the start of the previous page of results.',
    ),
  }).describe('The part of an API response that describes marker\nbased pagination.'),
)
  .and(
    type({
      'entries?': type(CollaborationAllowlistEntrySchema)
        .array()
        .describe('A list of allowed collaboration domains.'),
    }),
  )
  .describe('A list of allowed domains for collaboration.')

export type CollaborationAllowlistEntries = typeof CollaborationAllowlistEntriesSchema.infer

export const CollaborationAllowlistExemptTargetSchema = type({
  'id?': type('string').describe('The unique identifier for this exemption.'),
  'type?': type("'collaboration_whitelist_exempt_target'").describe(
    'The value will always be `collaboration_whitelist_exempt_target`.',
  ),
  'enterprise?': type(
    type({
      'id?': type('string').describe('The unique identifier for this enterprise.'),
      'type?': type("'enterprise'").describe('The value will always be `enterprise`.'),
      'name?': type('string').describe('The name of the enterprise.'),
    }).describe('A representation of a Box enterprise.'),
  ).and(type('unknown').describe('The enterprise this entry belongs to.')),
  'user?': type(UserMiniSchema).and(type('unknown').describe('The user that has been exempt.')),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the entry was created.'),
  'modified_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the entry was modified.'),
}).describe(
  'The user that is exempt from any of the restrictions\nimposed by the list of allowed collaboration domains for this enterprise.',
)

export type CollaborationAllowlistExemptTarget =
  typeof CollaborationAllowlistExemptTargetSchema.infer

export const CollaborationAllowlistExemptTargetsSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('string | null').describe(
      'The marker for the start of the next page of results.',
    ),
    'prev_marker?': type('string | null').describe(
      'The marker for the start of the previous page of results.',
    ),
  }).describe('The part of an API response that describes marker\nbased pagination.'),
)
  .and(
    type({
      'entries?': type(CollaborationAllowlistExemptTargetSchema)
        .array()
        .describe(
          'A list of users exempt from any of the restrictions\nimposed by the list of allowed collaboration domains\nfor this enterprise.',
        ),
    }),
  )
  .describe(
    'A list of users exempt from any of the restrictions\nimposed by the list of allowed collaboration domains for this enterprise.',
  )

export type CollaborationAllowlistExemptTargets =
  typeof CollaborationAllowlistExemptTargetsSchema.infer

export const CollaborationsSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('string | null').describe(
      'The marker for the start of the next page of results.',
    ),
    'prev_marker?': type('string | null').describe(
      'The marker for the start of the previous page of results.',
    ),
  }).describe('The part of an API response that describes marker\nbased pagination.'),
)
  .and(
    type({ 'entries?': type(CollaborationSchema).array().describe('A list of collaborations.') }),
  )
  .describe('A list of collaborations.')

export type Collaborations = typeof CollaborationsSchema.infer

export const CollaborationsOffsetPaginatedSchema = type(
  type({
    'total_count?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'offset?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
  }).describe('The part of an API response that describes pagination.'),
)
  .and(
    type({ 'entries?': type(CollaborationSchema).array().describe('A list of collaborations.') }),
  )
  .describe('A list of collaborations.')

export type CollaborationsOffsetPaginated = typeof CollaborationsOffsetPaginatedSchema.infer

export const CollaboratorVariableSchema = type({
  type: type("'variable'").describe('Collaborator\nobject type.'),
  variable_type: type("'user_list'").describe('Variable type \nfor the Collaborator\nobject.'),
  variable_value: type(
    type({
      type: type("'user'").describe('The object type.'),
      id: type('string').describe("User's ID."),
    }).describe('User variable used\nin workflow outcomes.'),
  )
    .array()
    .describe('A list of user IDs.'),
}).describe(
  "A collaborator\nobject. Allows to\nspecify a list of user\nID's that are affected\nby the workflow result.",
)

export type CollaboratorVariable = typeof CollaboratorVariableSchema.infer

export const CollectionSchema = type({
  'id?': type('string').describe('The unique identifier for this collection.'),
  'type?': type("'collection'").describe('The value will always be `collection`.'),
  'name?': type("'Favorites'").describe('The name of the collection.'),
  'collection_type?': type("'favorites'").describe(
    'The type of the collection. This is used to\ndetermine the proper visual treatment for\ncollections.',
  ),
}).describe(
  'A collection of items, including files and folders.\n\nCurrently, the only collection available\nis the `favorites` collection.\n\nThe contents of a collection can be explored in a\nsimilar way to which the contents of a folder is\nexplored.',
)

export type Collection = typeof CollectionSchema.infer

export const CollectionsSchema = type(
  type({
    'total_count?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'offset?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
    'order?': type(
      type({
        'by?': type('string').describe('The field to order by.'),
        'direction?': type("'ASC' | 'DESC'").describe(
          'The direction to order by, either ascending or descending.',
        ),
      }).describe('The order in which a pagination is ordered.'),
    )
      .array()
      .describe(
        'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
  }).describe('The part of an API response that describes pagination.'),
)
  .and(type({ 'entries?': type(CollectionSchema).array().describe('A list of collections.') }))
  .describe('A list of collections.')

export type Collections = typeof CollectionsSchema.infer

export const CommentBaseSchema = type({
  'id?': type('string').describe('The unique identifier for this comment.'),
  'type?': type("'comment'").describe('The value will always be `comment`.'),
}).describe('Base representation of a comment.')

export type CommentBase = typeof CommentBaseSchema.infer

export const CommentSchema = type(CommentBaseSchema)
  .and(
    type({
      'is_reply_comment?': type('boolean').describe(
        'Whether or not this comment is a reply to another\ncomment.',
      ),
      'message?': type('string').describe('The text of the comment, as provided by the user.'),
      'created_by?': type(UserMiniSchema).and(
        type('unknown').describe('A mini user object representing the author of the\ncomment.'),
      ),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time this comment was created.'),
      'modified_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time this comment was last modified.'),
      'item?': type(
        type({
          'id?': type('string').describe('The unique identifier for this object.'),
          'type?': type('string').describe('The type for this object.'),
        }).describe('The bare basic reference for an object.'),
      ).and(type('unknown').describe('The file this comment was placed on.')),
    }),
  )
  .describe('Standard representation of a comment.')

export type Comment = typeof CommentSchema.infer

export const CommentFullSchema = type(CommentSchema)
  .and(
    type({
      'tagged_message?': type('string').describe(
        "The string representing the comment text with\n@mentions included. @mention format is @[id:username]\nwhere `id` is user's Box ID and `username` is\ntheir display name.",
      ),
    }),
  )
  .describe(
    'Comments are messages created on files. Comments\ncan be made independently or created as responses to other\ncomments.',
  )

export type CommentFull = typeof CommentFullSchema.infer

export const CommentsSchema = type(
  type({
    'total_count?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'offset?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
    'order?': type(
      type({
        'by?': type('string').describe('The field to order by.'),
        'direction?': type("'ASC' | 'DESC'").describe(
          'The direction to order by, either ascending or descending.',
        ),
      }).describe('The order in which a pagination is ordered.'),
    )
      .array()
      .describe(
        'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
  }).describe('The part of an API response that describes pagination.'),
)
  .and(type({ 'entries?': type(CommentFullSchema).array().describe('A list of comments.') }))
  .describe('A list of comments.')

export type Comments = typeof CommentsSchema.infer

export const CompletionRuleVariableSchema = type({
  type: type("'variable'").describe('Completion\nRule object type.'),
  variable_type: type("'task_completion_rule'").describe(
    'Variable type\nfor the Completion\nRule object.',
  ),
  variable_value: type("'all_assignees' | 'any_assignees'").describe(
    'Variable\nvalues for a completion\nrule.',
  ),
}).describe(
  'A completion\nrule object. Determines\nif an action should be completed\nby all or any assignees.',
)

export type CompletionRuleVariable = typeof CompletionRuleVariableSchema.infer

export const FileConflictSchema = type(FileMiniSchema)
  .and(
    type({
      'sha1?': type('string').describe('The SHA1 hash of the file.'),
      'file_version?': FileVersionMiniSchema,
    }),
  )
  .describe('A representation of a file that is used to show.')

export type FileConflict = typeof FileConflictSchema.infer

export const ConflictErrorSchema = type(ClientErrorSchema)
  .and(
    type({
      'context_info?': type({
        'conflicts?': type(FileConflictSchema)
          .array()
          .describe('A list of the file conflicts that caused this error.'),
      }),
    }),
  )
  .describe('The error that occurs when a file can not be created due\nto a conflict.')

export type ConflictError = typeof ConflictErrorSchema.infer

export const CreateAiAgentSchema = type({
  type: type("'ai_agent'").describe('The type of agent used to handle queries.'),
  name: type('string').describe('The name of the AI Agent.'),
  access_state: type('string').describe(
    'The state of the AI Agent. Possible values are: `enabled`, `disabled`, and `enabled_for_selected_users`.',
  ),
  'icon_reference?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'The icon reference of the AI Agent. It should have format of the URL `https://cdn01.boxcdn.net/app-assets/aistudio/avatars/<file_name>`\nwhere possible values of `file_name` are: `logo_boxAi.png`,`logo_stamp.png`,`logo_legal.png`,`logo_finance.png`,`logo_config.png`,`logo_handshake.png`,`logo_analytics.png`,`logo_classification.png`.',
    ),
  'allowed_entities?': type(AiAgentAllowedEntitySchema)
    .array()
    .describe('List of allowed users or groups.'),
  'ask?': AiStudioAgentAskSchema,
  'text_gen?': AiStudioAgentTextGenSchema,
  'extract?': AiStudioAgentExtractSchema,
}).describe('The schema for AI agent create request.')

export type CreateAiAgent = typeof CreateAiAgentSchema.infer

export const DevicePinnerSchema = type({
  'id?': type('string').describe('The unique identifier for this device pin.'),
  'type?': type("'device_pinner'").describe('The value will always be `device_pinner`.'),
  'owned_by?': type(UserMiniSchema).and(
    type('unknown').describe('The user that the device pin belongs to.'),
  ),
  'product_name?': type('string').describe('The type of device being pinned.'),
}).describe(
  'Device pins allow enterprises to control what devices can\nuse native Box applications.',
)

export type DevicePinner = typeof DevicePinnerSchema.infer

export const DevicePinnersSchema = type({
  'entries?': type(DevicePinnerSchema).array().describe('A list of device pins.'),
  'limit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
    ),
  'next_marker?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The marker for the start of the next page of results.'),
  'order?': type(
    type({
      'by?': type("'id'").describe('The field that is ordered by.'),
      'direction?': type("'asc' | 'desc'").describe(
        'The direction to order by, either ascending or descending.',
      ),
    }).describe('The order in which a pagination is ordered.'),
  )
    .array()
    .describe('The order by which items are returned.'),
}).describe('A list of device pins.')

export type DevicePinners = typeof DevicePinnersSchema.infer

export const EmailAliasSchema = type({
  'id?': type('string').describe('The unique identifier for this object.'),
  'type?': type("'email_alias'").describe('The value will always be `email_alias`.'),
  'email?': type('string').describe('The email address.'),
  'is_confirmed?': type('boolean').describe('Whether the email address has been confirmed.'),
}).describe('An email alias for a user.')

export type EmailAlias = typeof EmailAliasSchema.infer

export const EmailAliasesSchema = type({
  'total_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of email aliases.'),
  'entries?': type(EmailAliasSchema).array().describe('A list of email aliases.'),
}).describe('A list of email aliases.')

export type EmailAliases = typeof EmailAliasesSchema.infer

export const EnterpriseBaseSchema = type({
  'id?': type('string').describe('The unique identifier for this enterprise.'),
  'type?': type("'enterprise'").describe('The value will always be `enterprise`.'),
}).describe('A representation of a enterprise, used when\nnested within another resource.')

export type EnterpriseBase = typeof EnterpriseBaseSchema.infer

export const UserSchema = type(UserMiniSchema)
  .and(
    type({
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the user object was created.'),
      'modified_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the user object was last modified.'),
      'language?': type('string').describe(
        'The language of the user, formatted in modified version of the\n[ISO 639-1](https://developer.box.com/guides/api-calls/language-codes) format.',
      ),
      'timezone?': type('string').describe("The user's timezone."),
      'space_amount?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The user’s total available space amount in bytes.'),
      'space_used?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The amount of space in use by the user.'),
      'max_upload_size?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The maximum individual file size in bytes the user can have.'),
      'status?': type(
        "'active' | 'inactive' | 'cannot_delete_edit' | 'cannot_delete_edit_upload'",
      ).describe("The user's account status."),
      'job_title?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The user’s job title.'),
      'phone?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The user’s phone number.'),
      'address?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The user’s address.'),
      'avatar_url?': type('string').describe('URL of the user’s avatar image.'),
      'notification_email?': type(
        type({
          'email?': type('string').describe('The email address to send the notifications to.'),
          'is_confirmed?': type('boolean').describe(
            'Specifies if this email address has been confirmed.',
          ),
        }),
      )
        .or('null')
        .describe(
          "An alternate notification email address to which email\nnotifications are sent. When it's confirmed, this will be\nthe email address to which notifications are sent instead of\nto the primary email address.",
        ),
    }),
  )
  .describe(
    'A standard representation of a user, as returned from any\nuser API endpoints by default.',
  )

export type User = typeof UserSchema.infer

export const EventSourceSchema = type({
  item_type: type("'file' | 'folder'").describe(
    'The type of the item that the event\nrepresents. Can be `file` or `folder`.',
  ),
  item_id: type('string').describe('The unique identifier that represents the\nitem.'),
  item_name: type('string').describe('The name of the item.'),
  'classification?': type({
    'name?': type('string').describe("The classification's name."),
  }).describe(
    'The object containing classification information for the item that\ntriggered the event. This field will not appear if the item does not\nhave a classification set.',
  ),
  'parent?': type(
    type(FolderMiniSchema).and(
      type('unknown').describe(
        'The optional folder that this folder is located within.\n\nThis value may be `null` for some folders such as the\nroot folder or the trash folder.',
      ),
    ),
  ).or('null'),
  'owned_by?': type(
    type(UserMiniSchema).and(type('unknown').describe('The user who owns this item.')),
  ).and('unknown'),
}).describe('The source file or folder that triggered an event in\nthe event stream.')

export type EventSource = typeof EventSourceSchema.infer

export const SharedLinkOtpAllowlistEntrySchema = type({
  type: type("'email' | 'domain'").describe(
    'The kind of allowlist entry.\n\n* `email` - The entry matches a single email address.\n* `domain` - The entry matches every email address under the\n  given domain.',
  ),
  value: type('string').describe(
    'The value of the allowlist entry.\n\n* For `email` entries, the full email address (must contain `@`).\n* For `domain` entries, the bare domain (e.g. `example.com`).',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the allowlist entry was added.'),
  created_by: type(UserBaseSchema).and(type('unknown').describe('User who added this entry.')),
}).describe(
  'An entry on the OTP allowlist for a shared link. The entry can match\neither a specific email address or every email address that belongs to\na domain.',
)

export type SharedLinkOtpAllowlistEntry = typeof SharedLinkOtpAllowlistEntrySchema.infer

export const FileSchema = type(FileMiniSchema)
  .and(
    type({
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The optional description of this file.\nIf the description exceeds 255 characters, the first 255 characters\nare set as a file description and the rest of it is ignored.',
        ),
      'size?': type('number.integer').describe(
        'The file size in bytes. Be careful parsing this integer as it can\nget very large and cause an integer overflow.',
      ),
      'path_collection?': type(
        type(
          type({
            total_count: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The number of folders in this list.'),
            entries: type(FolderMiniSchema).array().describe('The parent folders for this item.'),
          }).describe('A list of parent folders for an item.'),
        ).and(
          type('unknown').describe(
            'The tree of folders that this file is contained in,\nstarting at the root.',
          ),
        ),
      ).and('unknown'),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time when the file was created on Box.'),
      'modified_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time when the file was last updated on Box.'),
      'trashed_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The time at which this file was put in the trash.'),
      'purged_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The time at which this file is expected to be purged\nfrom the trash.'),
      'content_created_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'The date and time at which this file was originally\ncreated, which might be before it was uploaded to Box.',
        ),
      'content_modified_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'The date and time at which this file was last updated,\nwhich might be before it was uploaded to Box.',
        ),
      'created_by?': type(UserMiniSchema).and(
        type('unknown').describe('The user who created this file.'),
      ),
      'modified_by?': type(
        type(UserMiniSchema).and(type('unknown').describe('The user who last modified this file.')),
      ).and('unknown'),
      'owned_by?': type(
        type(UserMiniSchema).and(type('unknown').describe('The user who owns this file.')),
      ).and('unknown'),
      'shared_link?': type(
        type(
          type({
            url: type('string.url').describe(
              "The URL that can be used to access the item on Box.\n\nThis URL will display the item in Box's preview UI where the file\ncan be downloaded if allowed.\n\nThis URL will continue to work even when a custom `vanity_url`\nhas been set for this shared link.",
            ),
            'download_url?': type('string.url | null').describe(
              'A URL that can be used to download the file. This URL can be used in\na browser to download the file. This URL includes the file\nextension so that the file will be saved with the right file type.\n\nThis property will be `null` for folders.',
            ),
            'vanity_url?': type('string.url | null').describe(
              'The "Custom URL" that can also be used to preview the item on Box.  Custom\nURLs can only be created or modified in the Box Web application.',
            ),
            'vanity_name?': type('string | null').describe(
              'The custom name of a shared link, as used in the `vanity_url` field.',
            ),
            'access?': type("'open' | 'company' | 'collaborators'").describe(
              'The access level for this shared link.\n\n* `open` - provides access to this item to anyone with this link\n* `company` - only provides access to this item to people the same company\n* `collaborators` - only provides access to this item to people who are\n   collaborators on this item\n\nIf this field is omitted when creating the shared link, the access level\nwill be set to the default access level specified by the enterprise admin.',
            ),
            effective_access: type("'open' | 'company' | 'collaborators'").describe(
              'The effective access level for the shared link. This can be a more\nrestrictive access level than the value in the `access` field when the\nenterprise settings restrict the allowed access levels.',
            ),
            effective_permission: type(
              "'can_edit' | 'can_download' | 'can_preview' | 'no_access'",
            ).describe(
              'The effective permissions for this shared link.\nThese result in the more restrictive combination of\nthe share link permissions and the item permissions set\nby the administrator, the owner, and any ancestor item\nsuch as a folder.',
            ),
            'unshared_at?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe(
                'The date and time when this link will be unshared. This field can only be\nset by users with paid accounts.',
              ),
            is_password_enabled: type('boolean').describe(
              'Defines if the shared link requires a password to access the item.',
            ),
            'permissions?': type({
              can_download: type('boolean').describe(
                'Defines if the shared link allows for the item to be downloaded. For\nshared links on folders, this also applies to any items in the folder.\n\nThis value can be set to `true` when the effective access level is\nset to `open` or `company`, not `collaborators`.',
              ),
              can_preview: type('boolean').describe(
                'Defines if the shared link allows for the item to be previewed.\n\nThis value is always `true`. For shared links on folders this also\napplies to any items in the folder.',
              ),
              can_edit: type('boolean').describe(
                'Defines if the shared link allows for the item to be edited.\n\nThis value can only be `true` if `can_download` is also `true` and if\nthe item has a type of `file`.',
              ),
            }).describe(
              'Defines if this link allows a user to preview, edit, and download an item.\nThese permissions refer to the shared link only and\ndo not supersede permissions applied to the item itself.',
            ),
            download_count: type('number.integer').describe(
              'The number of times this item has been downloaded.',
            ),
            preview_count: type('number.integer').describe(
              'The number of times this item has been previewed.',
            ),
            one_time_passcode: type(
              type({
                mode: type('string').describe(
                  'The current OTP enforcement mode for the shared link.\n\n* `none` - OTP enforcement is turned off. The shared link is accessible\n  without any one-time-passcode verification.\n* `open` - Any anonymous recipient can request a one-time-passcode to\n  any email address and access the shared link after verifying it.\n  Collaborators and registered Box users access the link without\n  being prompted.\n* `allowlist` - Anonymous recipients can request a one-time-passcode\n  only when they enter an email that matches an entry on the\n  `allowlist`.',
                ),
                'allowlist?': type(type(SharedLinkOtpAllowlistEntrySchema).array())
                  .and(type('unknown[] <= 1000'))
                  .describe(
                    'The list of email and domain entries that are permitted to access the\nshared link when `mode` is `allowlist`. Anonymous users whose\nemail matches an entry can request and verify a one-time-passcode.\n\nBecause the entries carry recipient email addresses and the identity\nof the user who added them, this field is only returned to users\nwith owner, co-owner, or editor access on the item. For viewer\ncollaborators and below the field is omitted.\n\nAn allowlist contains at most 1000 entries, matching the limit\nenforced when setting the allowlist on a shared link.',
                  ),
              }).describe(
                'One-time-passcode (OTP) settings for a shared link. When OTP enforcement\nis enabled, anonymous users must verify their identity via a\none-time-passcode emailed to them before the shared link will grant\naccess.\n\nOTP can only be used with shared links that have an `access` level of\n`open`. Password protection and OTP cannot be enabled at the same time.',
              ),
            ).and(
              type('unknown').describe(
                'The one-time-passcode (OTP) settings for this shared link.\n\nThis field is always present. For links where OTP does not\napply (for example, shared links whose `access` is not `open`),\nthe object is returned with `mode` set to `none`.',
              ),
            ),
            accessed: 'unknown',
          }).describe(
            'Shared links provide direct, read-only access to files or folder on Box.\n\nShared links with open access level allow anyone with the URL\nto access the item, while shared links with company or collaborators access\nlevels can only be accessed by appropriately authenticated Box users.',
          ),
        ).and(
          type('unknown').describe(
            'The shared link for this file. This value will be\n`null` if no shared link has been created for this\nfile.',
          ),
        ),
      ).or('null'),
      'parent?': type(
        type(FolderMiniSchema).and(
          type('unknown').describe(
            'The folder that this file is located within.\nThis value may be `null` for some folders such as\nthe root folder or the trash folder.',
          ),
        ),
      ).or('null'),
      'item_status?': type("'active' | 'trashed' | 'deleted'").describe(
        'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
      ),
    }),
  )
  .describe(
    'A standard representation of a file, as returned from any\nfile API endpoints by default.',
  )

export type File = typeof FileSchema.infer

export const MetadataBaseSchema = type({
  '$parent?': type('string').describe(
    'The identifier of the item that this metadata instance\nhas been attached to. This combines the `type` and the `id`\nof the parent in the form `{type}_{id}`.',
  ),
  '$template?': type('string').describe('The name of the template.'),
  '$scope?': type('string').describe(
    'An ID for the scope in which this template\nhas been applied. This will be `enterprise_{enterprise_id}` for templates\ndefined for use in this enterprise, and `global` for general templates\nthat are available to all enterprises using Box.',
  ),
  '$version?': type('number.integer').describe(
    'The version of the metadata instance. This version starts at 0 and\nincreases every time a user-defined property is modified.',
  ),
}).describe('The base representation of a metadata instance.')

export type MetadataBase = typeof MetadataBaseSchema.infer

export const MetadataSchema = MetadataBaseSchema.describe(
  'An instance of a metadata template, which has been applied to a file or\nfolder.',
)

export type Metadata = typeof MetadataSchema.infer

export const MetadataFullSchema = type(
  type(MetadataSchema).and(
    type({
      '$canEdit?': type('boolean').describe('Whether the user can edit this metadata instance.'),
      '$id?': type('string.uuid')
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe('A UUID to identify the metadata instance.'),
      '$type?': type('string').describe(
        'A unique identifier for the "type" of this instance. This is an\ninternal system property and should not be used by a client\napplication.',
      ),
      '$typeVersion?': type('number.integer').describe(
        'The last-known version of the template of the object. This is an\ninternal system property and should not be used by a client\napplication.',
      ),
    }),
  ),
)
  .and(
    type({
      '[string]': type(type('unknown').and('unknown')).and(
        type('unknown').describe(
          'A value for each of the fields that are present\non the metadata template.\nFor the `global.properties` template this can be\na list of zero or more fields,\nas this template allows for any generic key-value pairs\nto be stored stored in the template.',
        ),
      ),
    }),
  )
  .describe('An instance of a metadata template, which has been applied to a file or\nfolder.')

export type MetadataFull = typeof MetadataFullSchema.infer

export const FileFullSchema = type(FileSchema)
  .and(
    type({
      'version_number?': type('string').describe('The version number of this file.'),
      'comment_count?': type('number.integer').describe('The number of comments on this file.'),
      'permissions?': type(
        type(
          type(
            type({
              can_delete: type('boolean').describe(
                'Specifies if the current user can delete this item.',
              ),
              can_download: type('boolean').describe(
                'Specifies if the current user can download this item.',
              ),
              can_invite_collaborator: type('boolean').describe(
                'Specifies if the current user can invite new\nusers to collaborate on this item, and if the user can\nupdate the role of a user already collaborated on this\nitem.',
              ),
              can_rename: type('boolean').describe('Specifies if the user can rename this item.'),
              can_set_share_access: type('boolean').describe(
                'Specifies if the user can change the access level of an\nexisting shared link on this item.',
              ),
              can_share: type('boolean').describe(
                'Specifies if the user can create a shared link for this item.',
              ),
            }).describe('The permissions that the authenticated user has for an item.'),
          )
            .and(
              type({
                'can_annotate?': type('boolean').describe(
                  'Specifies if the user can place annotations on this file.',
                ),
                'can_comment?': type('boolean').describe(
                  'Specifies if the user can place comments on this file.',
                ),
                'can_preview?': type('boolean').describe(
                  'Specifies if the user can preview this file.',
                ),
                'can_upload?': type('boolean').describe(
                  'Specifies if the user can upload a new version of this file.',
                ),
                'can_view_annotations_all?': type('boolean').describe(
                  'Specifies if the user view all annotations placed on this file.',
                ),
                'can_view_annotations_self?': type('boolean').describe(
                  'Specifies if the user view annotations placed by themselves\non this file.',
                ),
                'can_apply_watermark?': type('boolean').describe(
                  'Specifies if the user can apply a watermark to this file.',
                ),
              }),
            )
            .describe('The permissions that the authenticated user has for a file.'),
        ).and(
          type('unknown').describe(
            'Describes the permissions that the current user has\nfor this file.',
          ),
        ),
      ).and('unknown'),
      'tags?': type(
        type('string[]')
          .and(type('1 <= unknown[] <= 100'))
          .describe(
            "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
          ),
      ).and('unknown'),
      'lock?': type(
        type(
          type({
            'id?': type('string').describe('The unique identifier for this lock.'),
            'type?': type("'lock'").describe('The value will always be `lock`.'),
            'created_by?': type(UserMiniSchema).and(
              type('unknown').describe('The user who created the lock.'),
            ),
            'created_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The time this lock was created at.'),
            'expired_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The time this lock is to expire at, which might be in the past.'),
            'is_download_prevented?': type('boolean').describe(
              'Whether or not the file can be downloaded while locked.',
            ),
            'app_type?': type(
              "'gsuite' | 'office_wopi' | 'office_wopiplus' | 'other' | null",
            ).describe(
              'If the lock is managed by an application rather than a user, this\nfield identifies the type of the application that holds the lock.\nThis is an open enum and may be extended with additional values in\nthe future.',
            ),
          }).describe(
            'The lock held on a file. A lock prevents a file from being moved,\nrenamed, or otherwise changed by anyone else than the user who created the\nlock.',
          ),
        ).and(
          type('unknown').describe(
            'The lock held on this file. If there is no lock, this can either\nbe `null` or have a timestamp in the past.',
          ),
        ),
      ).or('null'),
      'extension?': type('string').describe(
        'Indicates the (optional) file extension for this file. By default,\nthis is set to an empty string.',
      ),
      'is_package?': type('boolean').describe(
        'Indicates if the file is a package. Packages are commonly used\nby Mac Applications and can include iWork files.',
      ),
      'expiring_embed_link?': type(
        type(
          type({
            'access_token?': type('string').describe('The requested access token.'),
            'expires_in?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The time in seconds by which this token will expire.'),
            'token_type?': type("'bearer'").describe('The type of access token returned.'),
            'restricted_to?': type(ResourceScopeSchema)
              .array()
              .describe(
                'The permissions that this access token permits,\nproviding a list of resources (files, folders, etc)\nand the scopes permitted for each of those resources.',
              ),
          }).describe('The basics of an access token.'),
        )
          .and(
            type({
              'url?': type('string.url').describe(
                'The actual expiring embed URL for this file, constructed\nfrom the file ID and access tokens specified in this object.',
              ),
            }),
          )
          .describe('An expiring Box Embed Link.'),
      ).and(
        type('unknown').describe(
          'Requesting this field creates an expiring Box Embed URL for an\nembedded preview session in an `iframe`.\n\nThis URL will expire after 60 seconds and the session will\nexpire after 60 minutes.\n\nNot all file types are supported for these embed URLs. Box Embed\nis not optimized for mobile browsers and should not be used in web\nexperiences designed for mobile devices. Many UI elements, like\nthe **download** and **print** options might not show in mobile\nbrowsers.',
        ),
      ),
      'watermark_info?': type(
        type({
          'is_watermarked?': type('boolean').describe(
            'Specifies if this item has a watermark applied.',
          ),
          'is_watermark_inherited?': type('boolean').describe(
            'Specifies if the watermark is inherited from any parent folder in the hierarchy.',
          ),
          'is_watermarked_by_access_policy?': type('boolean').describe(
            'Specifies if the watermark is enforced by an access policy.',
          ),
        }).describe('Details about the watermark applied to this item.'),
      ).and(type('unknown').describe('Details about the watermark applied to this file.')),
      'is_accessible_via_shared_link?': type('boolean').describe(
        'Specifies if the file can be accessed\nvia the direct shared link or a shared link\nto a parent folder.',
      ),
      'allowed_invitee_roles?': type(
        "'editor' | 'viewer' | 'previewer' | 'uploader' | 'previewer uploader' | 'viewer uploader' | 'co-owner'",
      )
        .array()
        .describe(
          'A list of the types of roles that user can be invited at\nwhen sharing this file.',
        ),
      'is_externally_owned?': type('boolean').describe(
        'Specifies if this file is owned by a user outside of the\nauthenticated enterprise.',
      ),
      'has_collaborations?': type('boolean').describe(
        'Specifies if this file has any other collaborators.',
      ),
      'metadata?': type(
        type({
          '[string]': type({ '[string]': MetadataFullSchema }).describe(
            'A list of metadata instances, nested within key-value pairs of their `scope`\nand `templateKey`.',
          ),
        }).describe(
          'A list of metadata instances, nested within key-value pairs of their `scope`\nand `templateKey`.\n\nTo access the metadata for a file or folder, first use the\nmetadata endpoints to determine the metadata templates available to your\nenterprise.\n\nThen use the `GET /files/:id` or `GET /folder/:id`\nendpoint with the `fields` query parameter to get\nthe metadata by ID.\n\nTo request a metadata instance for a particular `scope` and `templateKey`\nuse the following format for the `fields` parameter:\n`metadata.<scope>.<templateKey>`\n\nFor example, `?fields=metadata.enterprise_27335.marketingCollateral`.',
        ),
      ).and(
        type('unknown').describe(
          'An object containing the metadata instances that have been\nattached to this file.\n\nEach metadata instance is uniquely identified by its `scope` and\n`templateKey`. There can only be one instance of any metadata\ntemplate attached to each file. Each metadata instance is nested\nwithin an object with the `templateKey` as the key, which again\nitself is nested in an object with the `scope` as the key.',
        ),
      ),
      'expires_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('When the file will automatically be deleted.'),
      'representations?': type(
        type({
          'entries?': type(
            type({
              'content?': type({
                'url_template?': type('string').describe(
                  "The download URL that can be used to fetch the representation.\nMake sure to make an authenticated API call to this endpoint.\n\nThis URL is a template and will require the `{+asset_path}` to\nbe replaced by a path. In general, for unpaged representations\nit can be replaced by an empty string.\n\nFor paged representations, replace the `{+asset_path}` with the\npage to request plus the extension for the file, for example\n`1.pdf`.\n\nWhen requesting the download URL the following additional\nquery params can be passed along.\n\n* `set_content_disposition_type` - Sets the\n`Content-Disposition` header in the API response with the\nspecified disposition type of either `inline` or `attachment`.\nIf not supplied, the `Content-Disposition` header is not\nincluded in the response.\n\n* `set_content_disposition_filename` - Allows the application to\n  define the representation's file name used in the\n  `Content-Disposition` header.  If not defined, the filename\n  is derived from the source file name in Box combined with the\n  extension of the representation.",
                ),
              }).describe(
                'An object containing the URL that can be used to actually fetch\nthe representation.',
              ),
              'info?': type({
                'url?': type('string').describe(
                  'The API URL that can be used to get more info on this file\nrepresentation. Make sure to make an authenticated API call\nto this endpoint.',
                ),
              }).describe(
                'An object containing the URL that can be used to fetch more info\non this representation.',
              ),
              'properties?': type({
                'dimensions?': type('string').describe(
                  'The width by height size of this representation in pixels.',
                ),
                'paged?': type('string').describe(
                  'Indicates if the representation is build up out of multiple\npages.',
                ),
                'thumb?': type('string').describe(
                  'Indicates if the representation can be used as a thumbnail of\nthe file.',
                ),
              }).describe('An object containing the size and type of this presentation.'),
              'representation?': type('string').describe(
                'Indicates the file type of the returned representation.',
              ),
              'status?': type({
                'state?': type("'success' | 'viewable' | 'pending' | 'none'").describe(
                  'The status of the representation.\n\n* `success` defines the representation as ready to be viewed.\n* `viewable` defines a video to be ready for viewing.\n* `pending` defines the representation as to be generated. Retry\n  this endpoint to re-check the status.\n* `none` defines that the representation will be created when\n  requested. Request the URL defined in the `info` object to\n  trigger this generation.',
                ),
              }).describe('An object containing the status of this representation.'),
            }).describe('A file representation.'),
          )
            .array()
            .describe('A list of files.'),
        }).describe('A list of file representations.'),
      ).and(
        type('unknown').describe(
          'A list of representations for a file that can be used to\ndisplay a placeholder of the file in your application. By default\nthis returns all representations and we recommend using the\n`x-rep-hints` header to further customize the desired\nrepresentations.',
        ),
      ),
      'classification?': type(
        type(
          type({
            'name?': type('string').describe('The name of the classification.'),
            'definition?': type('string').describe(
              'An explanation of the meaning of this classification.',
            ),
            'color?': type('string').describe(
              'The color that is used to display the\nclassification label in a user-interface. Colors are defined by the admin\nor co-admin who created the classification in the Box web app.',
            ),
          }).describe('The classification applied to an item.'),
        ).and(type('unknown').describe('Details about the classification applied to this file.')),
      ).or('null'),
      'uploader_display_name?': type('string').describe(
        'The display name of the user that uploaded the file. In most cases this is the\nname of the user logged in at the time of the upload.\n\nIf the file was uploaded using a File Request form that requires the user to\nprovide an email address, this field is populated with that email address. If\nan email address was not required in the File Request form, this field is set\nto return a value of `File Request`.\n\nIn all other anonymous cases where no email was provided this field\nwill default to a value of `Someone`.',
      ),
      'disposition_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The retention expiration timestamp for the given file.'),
      'shared_link_permission_options?': type(
        type("'can_preview' | 'can_download' | 'can_edit'").array(),
      )
        .or('null')
        .describe(
          'A list of the types of roles that user can be invited at\nwhen sharing this file.',
        ),
      'is_associated_with_app_item?': type('boolean').describe(
        'This field will return true if the file or any ancestor of the file\nis associated with at least one app item. Note that this will return\ntrue even if the context user does not have access to the app item(s)\nassociated with the file.',
      ),
      'collections?': type(CollectionSchema)
        .array()
        .describe(
          'The collections that this file belongs to.\n\nFor more information, see the\n[collections guide](https://developer.box.com/guides/collections).',
        ),
      'is_download_available?': type('boolean').describe(
        "Whether the file's binary content is eligible to be downloaded.\n\nThis is a content-level flag and does not reflect whether the\ncurrent user is authorized to download the file. Use\n`permissions.can_download`, when available, for that.",
      ),
      'download_url?': type('string.url').describe(
        "A pre-authorized, expiring URL for directly downloading the file's\ncontent. Requires authentication and is valid only for the current\nsession.\n\nThis field is only returned for files, not folders or web links.",
      ),
      'authenticated_download_url?': type('string.url').describe(
        'A stable API URL for the file content endpoint,\n`/2.0/files/{id}/content`. Unlike `download_url`, authorization is\nevaluated when the URL is requested with a valid access token.\n\nThis field is only returned for files, not folders or web links.',
      ),
      'allowed_shared_link_access_levels?': type(
        type("'open' | 'company' | 'collaborators'").describe(
          'The access level for a shared link.',
        ),
      )
        .array()
        .describe(
          'The shared link access levels the authenticated user is allowed to\nuse when creating or updating a shared link for this file.\n\nThe list depends on item policy and user authorization, so it may be\nnarrower than the levels available to the owner. An empty array means\nno access level is available to this user.',
        ),
    }),
  )
  .describe(
    'A full representation of a file, as can be returned from any\nfile API endpoints by default.',
  )

export type FileFull = typeof FileFullSchema.infer

export const WebLinkSchema = type(WebLinkMiniSchema)
  .and(
    type({
      'parent?': type(FolderMiniSchema).and(
        type('unknown').describe('The parent object the web link belongs to.'),
      ),
      'description?': type('string').describe(
        'The description accompanying the web link. This is\nvisible within the Box web application.',
      ),
      'path_collection?': type(
        type(
          type({
            total_count: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The number of folders in this list.'),
            entries: type(FolderMiniSchema).array().describe('The parent folders for this item.'),
          }).describe('A list of parent folders for an item.'),
        ).and(
          type('unknown').describe(
            'The tree of folders that this web link is contained in,\nstarting at the root.',
          ),
        ),
      ).and('unknown'),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When this file was created on Box’s servers.'),
      'modified_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When this file was last updated on the Box\nservers.'),
      'trashed_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('When this file was moved to the trash.'),
      'purged_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('When this file will be permanently deleted.'),
      'created_by?': type(UserMiniSchema).and(
        type('unknown').describe('The user who created this web link.'),
      ),
      'modified_by?': type(UserMiniSchema).and(
        type('unknown').describe('The user who last modified this web link.'),
      ),
      'owned_by?': type(UserMiniSchema).and(
        type('unknown').describe('The user who owns this web link.'),
      ),
      'shared_link?': type(
        type(
          type({
            url: type('string.url').describe(
              "The URL that can be used to access the item on Box.\n\nThis URL will display the item in Box's preview UI where the file\ncan be downloaded if allowed.\n\nThis URL will continue to work even when a custom `vanity_url`\nhas been set for this shared link.",
            ),
            'download_url?': type('string.url | null').describe(
              'A URL that can be used to download the file. This URL can be used in\na browser to download the file. This URL includes the file\nextension so that the file will be saved with the right file type.\n\nThis property will be `null` for folders.',
            ),
            'vanity_url?': type('string.url | null').describe(
              'The "Custom URL" that can also be used to preview the item on Box.  Custom\nURLs can only be created or modified in the Box Web application.',
            ),
            'vanity_name?': type('string | null').describe(
              'The custom name of a shared link, as used in the `vanity_url` field.',
            ),
            'access?': type("'open' | 'company' | 'collaborators'").describe(
              'The access level for this shared link.\n\n* `open` - provides access to this item to anyone with this link\n* `company` - only provides access to this item to people the same company\n* `collaborators` - only provides access to this item to people who are\n   collaborators on this item\n\nIf this field is omitted when creating the shared link, the access level\nwill be set to the default access level specified by the enterprise admin.',
            ),
            effective_access: type("'open' | 'company' | 'collaborators'").describe(
              'The effective access level for the shared link. This can be a more\nrestrictive access level than the value in the `access` field when the\nenterprise settings restrict the allowed access levels.',
            ),
            effective_permission: type(
              "'can_edit' | 'can_download' | 'can_preview' | 'no_access'",
            ).describe(
              'The effective permissions for this shared link.\nThese result in the more restrictive combination of\nthe share link permissions and the item permissions set\nby the administrator, the owner, and any ancestor item\nsuch as a folder.',
            ),
            'unshared_at?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe(
                'The date and time when this link will be unshared. This field can only be\nset by users with paid accounts.',
              ),
            is_password_enabled: type('boolean').describe(
              'Defines if the shared link requires a password to access the item.',
            ),
            'permissions?': type({
              can_download: type('boolean').describe(
                'Defines if the shared link allows for the item to be downloaded. For\nshared links on folders, this also applies to any items in the folder.\n\nThis value can be set to `true` when the effective access level is\nset to `open` or `company`, not `collaborators`.',
              ),
              can_preview: type('boolean').describe(
                'Defines if the shared link allows for the item to be previewed.\n\nThis value is always `true`. For shared links on folders this also\napplies to any items in the folder.',
              ),
              can_edit: type('boolean').describe(
                'Defines if the shared link allows for the item to be edited.\n\nThis value can only be `true` if `can_download` is also `true` and if\nthe item has a type of `file`.',
              ),
            }).describe(
              'Defines if this link allows a user to preview, edit, and download an item.\nThese permissions refer to the shared link only and\ndo not supersede permissions applied to the item itself.',
            ),
            download_count: type('number.integer').describe(
              'The number of times this item has been downloaded.',
            ),
            preview_count: type('number.integer').describe(
              'The number of times this item has been previewed.',
            ),
            one_time_passcode: type(
              type({
                mode: type('string').describe(
                  'The current OTP enforcement mode for the shared link.\n\n* `none` - OTP enforcement is turned off. The shared link is accessible\n  without any one-time-passcode verification.\n* `open` - Any anonymous recipient can request a one-time-passcode to\n  any email address and access the shared link after verifying it.\n  Collaborators and registered Box users access the link without\n  being prompted.\n* `allowlist` - Anonymous recipients can request a one-time-passcode\n  only when they enter an email that matches an entry on the\n  `allowlist`.',
                ),
                'allowlist?': type(type(SharedLinkOtpAllowlistEntrySchema).array())
                  .and(type('unknown[] <= 1000'))
                  .describe(
                    'The list of email and domain entries that are permitted to access the\nshared link when `mode` is `allowlist`. Anonymous users whose\nemail matches an entry can request and verify a one-time-passcode.\n\nBecause the entries carry recipient email addresses and the identity\nof the user who added them, this field is only returned to users\nwith owner, co-owner, or editor access on the item. For viewer\ncollaborators and below the field is omitted.\n\nAn allowlist contains at most 1000 entries, matching the limit\nenforced when setting the allowlist on a shared link.',
                  ),
              }).describe(
                'One-time-passcode (OTP) settings for a shared link. When OTP enforcement\nis enabled, anonymous users must verify their identity via a\none-time-passcode emailed to them before the shared link will grant\naccess.\n\nOTP can only be used with shared links that have an `access` level of\n`open`. Password protection and OTP cannot be enabled at the same time.',
              ),
            ).and(
              type('unknown').describe(
                'The one-time-passcode (OTP) settings for this shared link.\n\nThis field is always present. For links where OTP does not\napply (for example, shared links whose `access` is not `open`),\nthe object is returned with `mode` set to `none`.',
              ),
            ),
            accessed: 'unknown',
          }).describe(
            'Shared links provide direct, read-only access to files or folder on Box.\n\nShared links with open access level allow anyone with the URL\nto access the item, while shared links with company or collaborators access\nlevels can only be accessed by appropriately authenticated Box users.',
          ),
        ).and(
          type('unknown').describe(
            'The shared link object for this item. Will be\n`null` if no shared link has been created.',
          ),
        ),
      ).or('null'),
      'item_status?': type("'active' | 'trashed' | 'deleted'").describe(
        'Whether this item is deleted or not. Values include `active`,\n`trashed` if the file has been moved to the trash, and `deleted` if\nthe file has been permanently deleted.',
      ),
      'collections?': type(CollectionSchema)
        .array()
        .describe(
          'The collections that this web link belongs to.\n\nFor more information, see the\n[collections guide](https://developer.box.com/guides/collections).',
        ),
      'allowed_shared_link_access_levels?': type(
        type("'open' | 'company' | 'collaborators'").describe(
          'The access level for a shared link.',
        ),
      )
        .array()
        .describe(
          'The shared link access levels the authenticated user is allowed to\nuse when creating or updating a shared link for this web link.\n\nThe list depends on item policy and user authorization, so it may be\nnarrower than the levels available to the owner. An empty array means\nno access level is available to this user.',
        ),
    }),
  )
  .describe(
    'Web links are objects that point to URLs. These objects\nare also known as bookmarks within the Box web application.\n\nWeb link objects are treated similarly to file objects,\nthey will also support most actions that apply to regular files.',
  )

export type WebLink = typeof WebLinkSchema.infer

export const ItemSchema = type(type(FileFullSchema).or(FolderMiniSchema))
  .or(WebLinkSchema)
  .describe('An item represents a file, folder, or web link.')

export type Item = typeof ItemSchema.infer

export const ItemsSchema = type(
  type(
    type({
      'limit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
        ),
      'next_marker?': type('string | null').describe(
        'The marker for the start of the next page of results.',
      ),
      'prev_marker?': type('string | null').describe(
        'The marker for the start of the previous page of results.',
      ),
    }).describe('The part of an API response that describes marker\nbased pagination.'),
  ).and(
    type({
      'total_count?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
        ),
      'limit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
        ),
      'offset?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
        ),
      'order?': type(
        type({
          'by?': type('string').describe('The field to order by.'),
          'direction?': type("'ASC' | 'DESC'").describe(
            'The direction to order by, either ascending or descending.',
          ),
        }).describe('The order in which a pagination is ordered.'),
      )
        .array()
        .describe(
          'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
        ),
    }).describe('The part of an API response that describes pagination.'),
  ),
)
  .and(type({ 'entries?': type(ItemSchema).array().describe('The items in this collection.') }))
  .describe('A list of files, folders, and web links in\ntheir mini representation.')

export type Items = typeof ItemsSchema.infer

export const FolderSchema = type(FolderMiniSchema)
  .and(
    type({
      'created_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'The date and time when the folder was created. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
        ),
      'modified_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'The date and time when the folder was last updated. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
        ),
      'description?': type(
        type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The optional description of this folder.'),
      ).and('unknown'),
      'size?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The folder size in bytes.\n\nThis includes the files in the folder and its subfolders, along with\ntheir previous versions. Files in Trash are not included. After a file\nwith many versions is moved to Trash, the value can take several days\nto reflect the change.\n\nBe careful parsing this integer as its\nvalue can get very large.',
        ),
      'path_collection?': type(
        type(
          type({
            total_count: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The number of folders in this list.'),
            entries: type(FolderMiniSchema).array().describe('The parent folders for this item.'),
          }).describe('A list of parent folders for an item.'),
        ).and(
          type('unknown').describe(
            'The tree of folders that this folder is contained in,\nstarting at the root.',
          ),
        ),
      ).and('unknown'),
      'created_by?': type(
        type(UserMiniSchema).and(type('unknown').describe('The user who created this folder.')),
      ).and('unknown'),
      'modified_by?': type(
        type(UserMiniSchema).and(
          type('unknown').describe('The user who last modified this folder.'),
        ),
      ).and('unknown'),
      'trashed_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The time at which this folder was put in the trash.'),
      'purged_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The time at which this folder is expected to be purged\nfrom the trash.'),
      'content_created_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The date and time at which this folder was originally\ncreated.'),
      'content_modified_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The date and time at which this folder was last updated.'),
      'owned_by?': type(
        type(UserMiniSchema).and(type('unknown').describe('The user who owns this folder.')),
      ).and('unknown'),
      'shared_link?': type(
        type(
          type({
            url: type('string.url').describe(
              "The URL that can be used to access the item on Box.\n\nThis URL will display the item in Box's preview UI where the file\ncan be downloaded if allowed.\n\nThis URL will continue to work even when a custom `vanity_url`\nhas been set for this shared link.",
            ),
            'download_url?': type('string.url | null').describe(
              'A URL that can be used to download the file. This URL can be used in\na browser to download the file. This URL includes the file\nextension so that the file will be saved with the right file type.\n\nThis property will be `null` for folders.',
            ),
            'vanity_url?': type('string.url | null').describe(
              'The "Custom URL" that can also be used to preview the item on Box.  Custom\nURLs can only be created or modified in the Box Web application.',
            ),
            'vanity_name?': type('string | null').describe(
              'The custom name of a shared link, as used in the `vanity_url` field.',
            ),
            'access?': type("'open' | 'company' | 'collaborators'").describe(
              'The access level for this shared link.\n\n* `open` - provides access to this item to anyone with this link\n* `company` - only provides access to this item to people the same company\n* `collaborators` - only provides access to this item to people who are\n   collaborators on this item\n\nIf this field is omitted when creating the shared link, the access level\nwill be set to the default access level specified by the enterprise admin.',
            ),
            effective_access: type("'open' | 'company' | 'collaborators'").describe(
              'The effective access level for the shared link. This can be a more\nrestrictive access level than the value in the `access` field when the\nenterprise settings restrict the allowed access levels.',
            ),
            effective_permission: type(
              "'can_edit' | 'can_download' | 'can_preview' | 'no_access'",
            ).describe(
              'The effective permissions for this shared link.\nThese result in the more restrictive combination of\nthe share link permissions and the item permissions set\nby the administrator, the owner, and any ancestor item\nsuch as a folder.',
            ),
            'unshared_at?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe(
                'The date and time when this link will be unshared. This field can only be\nset by users with paid accounts.',
              ),
            is_password_enabled: type('boolean').describe(
              'Defines if the shared link requires a password to access the item.',
            ),
            'permissions?': type({
              can_download: type('boolean').describe(
                'Defines if the shared link allows for the item to be downloaded. For\nshared links on folders, this also applies to any items in the folder.\n\nThis value can be set to `true` when the effective access level is\nset to `open` or `company`, not `collaborators`.',
              ),
              can_preview: type('boolean').describe(
                'Defines if the shared link allows for the item to be previewed.\n\nThis value is always `true`. For shared links on folders this also\napplies to any items in the folder.',
              ),
              can_edit: type('boolean').describe(
                'Defines if the shared link allows for the item to be edited.\n\nThis value can only be `true` if `can_download` is also `true` and if\nthe item has a type of `file`.',
              ),
            }).describe(
              'Defines if this link allows a user to preview, edit, and download an item.\nThese permissions refer to the shared link only and\ndo not supersede permissions applied to the item itself.',
            ),
            download_count: type('number.integer').describe(
              'The number of times this item has been downloaded.',
            ),
            preview_count: type('number.integer').describe(
              'The number of times this item has been previewed.',
            ),
            one_time_passcode: type(
              type({
                mode: type('string').describe(
                  'The current OTP enforcement mode for the shared link.\n\n* `none` - OTP enforcement is turned off. The shared link is accessible\n  without any one-time-passcode verification.\n* `open` - Any anonymous recipient can request a one-time-passcode to\n  any email address and access the shared link after verifying it.\n  Collaborators and registered Box users access the link without\n  being prompted.\n* `allowlist` - Anonymous recipients can request a one-time-passcode\n  only when they enter an email that matches an entry on the\n  `allowlist`.',
                ),
                'allowlist?': type(type(SharedLinkOtpAllowlistEntrySchema).array())
                  .and(type('unknown[] <= 1000'))
                  .describe(
                    'The list of email and domain entries that are permitted to access the\nshared link when `mode` is `allowlist`. Anonymous users whose\nemail matches an entry can request and verify a one-time-passcode.\n\nBecause the entries carry recipient email addresses and the identity\nof the user who added them, this field is only returned to users\nwith owner, co-owner, or editor access on the item. For viewer\ncollaborators and below the field is omitted.\n\nAn allowlist contains at most 1000 entries, matching the limit\nenforced when setting the allowlist on a shared link.',
                  ),
              }).describe(
                'One-time-passcode (OTP) settings for a shared link. When OTP enforcement\nis enabled, anonymous users must verify their identity via a\none-time-passcode emailed to them before the shared link will grant\naccess.\n\nOTP can only be used with shared links that have an `access` level of\n`open`. Password protection and OTP cannot be enabled at the same time.',
              ),
            ).and(
              type('unknown').describe(
                'The one-time-passcode (OTP) settings for this shared link.\n\nThis field is always present. For links where OTP does not\napply (for example, shared links whose `access` is not `open`),\nthe object is returned with `mode` set to `none`.',
              ),
            ),
            accessed: 'unknown',
          }).describe(
            'Shared links provide direct, read-only access to files or folder on Box.\n\nShared links with open access level allow anyone with the URL\nto access the item, while shared links with company or collaborators access\nlevels can only be accessed by appropriately authenticated Box users.',
          ),
        ).and(
          type('unknown').describe(
            'The shared link for this folder. This will be\n`null` if no shared link has been created for this\nfolder.',
          ),
        ),
      ).or('null'),
      'folder_upload_email?': type(
        type({
          'access?': type("'open' | 'collaborators'").describe(
            'When this parameter has been set, users can email files\nto the email address that has been automatically\ncreated for this folder.\n\nTo create an email address, set this property either when\ncreating or updating the folder.\n\nWhen set to `collaborators`, only emails from registered email\naddresses for collaborators will be accepted. This includes\nany email aliases a user might have registered.\n\nWhen set to `open` it will accept emails from any email\naddress.',
          ),
          'email?': type('string.email').describe(
            'The optional upload email address for this folder.',
          ),
        }),
      )
        .or('null')
        .describe(
          'The `folder_upload_email` parameter is not `null` if one of the following options is **true**:\n\n  * The **Allow uploads to this folder via email** and the **Only allow email uploads from collaborators in this folder** are [enabled for a folder in the Admin Console](https://support.box.com/hc/en-us/articles/360043697534-Upload-to-Box-Through-Email), and the user has at least **Upload** permissions granted.\n\n  * The **Allow uploads to this folder via email** setting is enabled for a folder in the Admin Console, and the **Only allow email uploads from collaborators in this folder** setting is deactivated (unchecked).\n\nIf the conditions are not met, the parameter will have the following value: `folder_upload_email: null`.',
        ),
      'parent?': type(
        type(FolderMiniSchema).and(
          type('unknown').describe(
            'The optional folder that this folder is located within.\n\nThis value may be `null` for some folders such as the\nroot folder or the trash folder.',
          ),
        ),
      ).or('null'),
      'item_status?': type("'active' | 'trashed' | 'deleted'").describe(
        'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
      ),
      'item_collection?': type(
        type(ItemsSchema).and(
          type('unknown').describe(
            "A page of the items that are in the folder.\n\nThis field can only be requested when querying a folder's\ninformation, not when querying a folder's items.",
          ),
        ),
      ).and('unknown'),
    }),
  )
  .describe(
    'A standard representation of a folder, as returned from any\nfolder API endpoints by default.',
  )

export type Folder = typeof FolderSchema.infer

export const GenericSourceSchema = type({
  '[string]': type('unknown').and(
    type('unknown').describe(
      'A definition of a generic\nevent source object. The set of\nparameters depends on the\nobject type. For example, a Box Shield\nevent source would have the following\nset of parameters:\n```yaml\n{\n"barrier_id": 123456,\n"barrier_status": "ENABLED",\n"barrier_segments": [\n  {\n      "name": "8",\n      "member_count": 1\n    },\n  {\n      "name": "9",\n      "member_count": 1\n           }\n       ]\n}   \n```.',
    ),
  ),
}).describe('A generic event source type.')

export type GenericSource = typeof GenericSourceSchema.infer

export const EventSourceResourceSchema = type(
  type(type(type(type(UserSchema).or(EventSourceSchema)).or(FileSchema)).or(FolderSchema)).or(
    GenericSourceSchema,
  ),
)
  .or(AppItemEventSourceSchema)
  .describe('The resource that triggered an event.')

export type EventSourceResource = typeof EventSourceResourceSchema.infer

export const EventSchema = type({
  'type?': type('string').describe('The value will always be `event`.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the event object was created.'),
  'recorded_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the event object was recorded in database.'),
  'event_id?': type('string').describe(
    'The ID of the event object. You can use this to detect duplicate events.',
  ),
  'created_by?': type(UserMiniSchema).and(
    type('unknown').describe(
      'The user that performed the action represented by the event.\nSome events may be performed by users not logged into Box.\nIn that case, not all attributes of the object are populated and the\nevent is attributed to a unknown user (`user_id = 2`).',
    ),
  ),
  'event_type?': type(
    type
      .enumerated(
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
      )
      .describe('An event type that can trigger an event.'),
  ).and(type('unknown').describe('The event type that triggered this event.')),
  'session_id?': type('string').describe(
    'The session of the user that performed the action. Not all events will\npopulate this attribute.',
  ),
  'source?': type(EventSourceResourceSchema).and(
    type('unknown').describe(
      'The resource that triggered this event. For more information,\ncheck out the guide on event triggers.',
    ),
  ),
  'additional_details?': type({ '[string]': 'unknown' }).describe(
    'This object provides additional information about the event if available.\n\nThis can include how a user performed an event as well as additional\ninformation to correlate an event to external KeySafe logs. Not all events\nhave an `additional_details` object.  This object is only available in the\nEnterprise Events.',
  ),
}).describe('The description of an event that happened within Box.')

export type Event = typeof EventSchema.infer

export const EventsSchema = type({
  'chunk_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of events returned in this response.'),
  'next_stream_position?': type('string')
    .or(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    )
    .describe('The stream position of the start of the next page (chunk)\nof events.'),
  'entries?': type(EventSchema).array().describe('A list of events.'),
}).describe('A list of event objects.')

export type Events = typeof EventsSchema.infer

export const FileRequestSchema = type({
  id: type('string').describe('The unique identifier for this file request.'),
  type: type("'file_request'").describe('The value will always be `file_request`.'),
  'title?': type('string').describe(
    'The title of file request. This is shown\nin the Box UI to users uploading files.\n\nThis defaults to title of the file request that was\ncopied to create this file request.',
  ),
  'description?': type('string | null').describe(
    'The optional description of this file request. This is\nshown in the Box UI to users uploading files.\n\nThis defaults to description of the file request that was\ncopied to create this file request.',
  ),
  'status?': type("'active' | 'inactive'").describe(
    'The status of the file request. This defaults\nto `active`.\n\nWhen the status is set to `inactive`, the file request\nwill no longer accept new submissions, and any visitor\nto the file request URL will receive a `HTTP 404` status\ncode.\n\nThis defaults to status of file request that was\ncopied to create this file request.',
  ),
  'is_email_required?': type('boolean').describe(
    'Whether a file request submitter is required to provide\ntheir email address.\n\nWhen this setting is set to true, the Box UI will show\nan email field on the file request form.\n\nThis defaults to setting of file request that was\ncopied to create this file request.',
  ),
  'is_description_required?': type('boolean').describe(
    'Whether a file request submitter is required to provide\na description of the files they are submitting.\n\nWhen this setting is set to true, the Box UI will show\na description field on the file request form.\n\nThis defaults to setting of file request that was\ncopied to create this file request.',
  ),
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date after which a file request will no longer accept new\nsubmissions.\n\nAfter this date, the `status` will automatically be set to\n`inactive`.',
  ),
  folder: type(FolderMiniSchema).and(
    type('unknown').describe(
      'The folder that this file request is associated with.\n\nFiles submitted through the file request form will be\nuploaded to this folder.',
    ),
  ),
  'url?': type('string').describe(
    'The generated URL for this file request. This URL can be shared\nwith users to let them upload files to the associated folder.',
  ),
  'etag?': type('string | null').describe(
    'The HTTP `etag` of this file. This can be used in combination with\nthe `If-Match` header when updating a file request. By providing that\nheader, a change will only be performed on the  file request if the `etag`\non the file request still matches the `etag` provided in the `If-Match`\nheader.',
  ),
  'created_by?': type(UserMiniSchema).and(
    type('unknown').describe('The user who created this file request.'),
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the file request was created.'),
  'updated_by?': type(
    type(UserMiniSchema).and(
      type('unknown').describe('The user who last modified this file request.'),
    ),
  ).and('unknown'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the file request was last updated.'),
}).describe(
  'A standard representation of a file request, as returned\nfrom any file request API endpoints by default.',
)

export type FileRequest = typeof FileRequestSchema.infer

export const FileRequestUpdateRequestSchema = type({
  'title?': type('string').describe(
    'An optional new title for the file request. This can be\nused to change the title of the file request.\n\nThis will default to the value on the existing file request.',
  ),
  'description?': type('string').describe(
    'An optional new description for the file request. This can be\nused to change the description of the file request.\n\nThis will default to the value on the existing file request.',
  ),
  'status?': type("'active' | 'inactive'").describe(
    'An optional new status of the file request.\n\nWhen the status is set to `inactive`, the file request\nwill no longer accept new submissions, and any visitor\nto the file request URL will receive a `HTTP 404` status\ncode.\n\nThis will default to the value on the existing file request.',
  ),
  'is_email_required?': type('boolean').describe(
    'Whether a file request submitter is required to provide\ntheir email address.\n\nWhen this setting is set to true, the Box UI will show\nan email field on the file request form.\n\nThis will default to the value on the existing file request.',
  ),
  'is_description_required?': type('boolean').describe(
    'Whether a file request submitter is required to provide\na description of the files they are submitting.\n\nWhen this setting is set to true, the Box UI will show\na description field on the file request form.\n\nThis will default to the value on the existing file request.',
  ),
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date after which a file request will no longer accept new\nsubmissions.\n\nAfter this date, the `status` will automatically be set to\n`inactive`.\n\nThis will default to the value on the existing file request.',
  ),
}).describe('The request body to update a file request.')

export type FileRequestUpdateRequest = typeof FileRequestUpdateRequestSchema.infer

export const FileRequestCopyRequestSchema = type(FileRequestUpdateRequestSchema)
  .and(
    type({
      'folder?': type({
        'type?': type("'folder'").describe('The value will always be `folder`.'),
        id: type('string').describe('The ID of the folder to associate the new\nfile request to.'),
      }).describe('The folder to associate the new file request to.'),
    }),
  )
  .describe('The request body to copy a file request.')

export type FileRequestCopyRequest = typeof FileRequestCopyRequestSchema.infer

export const FilesSchema = type({
  'total_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of files.'),
  'entries?': type(FileFullSchema).array().describe('A list of files.'),
}).describe('A list of files.')

export type Files = typeof FilesSchema.infer

export const FilesOnHoldSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('string | null').describe(
      'The marker for the start of the next page of results.',
    ),
    'prev_marker?': type('string | null').describe(
      'The marker for the start of the previous page of results.',
    ),
  }).describe('The part of an API response that describes marker\nbased pagination.'),
)
  .and(type({ 'entries?': type(FileMiniSchema).array().describe('A list of files.') }))
  .describe('A list of files on hold for legal policy assignment.')

export type FilesOnHold = typeof FilesOnHoldSchema.infer

export const FilesUnderRetentionSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('string | null').describe(
      'The marker for the start of the next page of results.',
    ),
    'prev_marker?': type('string | null').describe(
      'The marker for the start of the previous page of results.',
    ),
  }).describe('The part of an API response that describes marker\nbased pagination.'),
)
  .and(type({ 'entries?': type(FileMiniSchema).array().describe('A list of files.') }))
  .describe('A list of files under retention.')

export type FilesUnderRetention = typeof FilesUnderRetentionSchema.infer

export const FileVersionSchema = type(FileVersionMiniSchema)
  .and(
    type({
      'name?': type('string').describe('The name of the file version.'),
      'size?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Size of the file version in bytes.'),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the file version object was created.'),
      'modified_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the file version object was last updated.'),
      'modified_by?': type(UserMiniSchema).and(
        type('unknown').describe('The user who last updated the file version.'),
      ),
      'trashed_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('When the file version object was trashed.'),
      'trashed_by?': type(UserMiniSchema).and(
        type('unknown').describe('The user who trashed the file version.'),
      ),
      'restored_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('When the file version was restored from the trash.'),
      'restored_by?': type(UserMiniSchema).and(
        type('unknown').describe('The user who restored the file version from the trash.'),
      ),
      'purged_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('When the file version object will be permanently deleted.'),
      'uploader_display_name?': type('string').describe(
        'The display name of the user that uploaded the file. In most cases this is the\nname of the user logged in at the time of the upload.\n\nIf the file was uploaded using a File Request form that requires the user to\nprovide an email address, this field is populated with that email address. If\nan email address was not required in the File Request form, this field is set\nto return a value of `File Request`.\n\nIn all other anonymous cases where no email was provided this field\nwill default to a value of `Someone`.',
      ),
    }),
  )
  .describe('A standard representation of a file version.')

export type FileVersion = typeof FileVersionSchema.infer

export const FileVersionFullSchema = type(FileVersionSchema)
  .and(
    type({
      'version_number?': type('string').describe('The version number of this file version.'),
    }),
  )
  .describe(
    'A full representation of a file version, as can be returned from any\nfile version API endpoints by default.',
  )

export type FileVersionFull = typeof FileVersionFullSchema.infer

export const LegalHoldPolicyAssignmentBaseSchema = type({
  'id?': type('string').describe('The unique identifier for this legal hold assignment.'),
  'type?': type("'legal_hold_policy_assignment'").describe(
    'The value will always be `legal_hold_policy_assignment`.',
  ),
}).describe(
  "Legal Hold Assignments are used to assign Legal Hold\nPolicies to Users, Folders, Files, or File Versions.\n\nCreating a Legal Hold Assignment puts a hold\non the File-Versions that belong to the Assignment's\n'apply-to' entity.",
)

export type LegalHoldPolicyAssignmentBase = typeof LegalHoldPolicyAssignmentBaseSchema.infer

export const LegalHoldPolicyMiniSchema = type({
  id: type('string').describe('The unique identifier for this legal hold policy.'),
  type: type("'legal_hold_policy'").describe('The value will always be `legal_hold_policy`.'),
}).describe('A mini legal hold policy.')

export type LegalHoldPolicyMini = typeof LegalHoldPolicyMiniSchema.infer

export const LegalHoldPolicyAssignedItemSchema = type({
  type: type(
    "'file' | 'file_version' | 'folder' | 'user' | 'ownership' | 'interactions' | 'metadata_template'",
  ).describe('The type of item the policy is assigned to.'),
  id: type('string').describe('The ID of the item the policy is assigned to.'),
}).describe('The item that the legal hold policy is assigned to. Includes type and ID.')

export type LegalHoldPolicyAssignedItem = typeof LegalHoldPolicyAssignedItemSchema.infer

export const LegalHoldPolicyAssignmentFilterFieldSchema = type({
  field: type('string').describe('The ID of the metadata template field to filter on.'),
  value: type('string').describe('The value of the metadata template field to filter on.'),
}).describe('A metadata template field filter for a legal hold policy assignment.')

export type LegalHoldPolicyAssignmentFilterField =
  typeof LegalHoldPolicyAssignmentFilterFieldSchema.infer

export const LegalHoldPolicyAssignmentSchema = type(LegalHoldPolicyAssignmentBaseSchema)
  .and(
    type({
      'legal_hold_policy?': type(LegalHoldPolicyMiniSchema).and(
        type('unknown').describe('The policy that the legal hold policy assignment\nis part of.'),
      ),
      'assigned_to?': type(LegalHoldPolicyAssignedItemSchema).and(
        type('unknown').describe(
          'The item that the legal hold policy\nis assigned to. Includes type and ID.',
        ),
      ),
      'assigned_by?': type(UserMiniSchema).and(
        type('unknown').describe('The user who created the legal hold policy\nassignment.'),
      ),
      'assigned_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the legal hold policy assignment object was\ncreated.'),
      'deleted_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "When the assignment release request was sent.\n(Because it can take time for an assignment to fully\ndelete, this isn't quite the same time that the\nassignment is fully deleted). If null, Assignment\nwas not deleted.",
      ),
      'filter_fields?': type(LegalHoldPolicyAssignmentFilterFieldSchema)
        .array()
        .describe(
          'List of metadata template field filters. Only present when `assigned_to.type` is `metadata_template`.',
        ),
    }),
  )
  .describe(
    "Legal Hold Assignments are used to assign Legal Hold\nPolicies to an item type of: Users, Folders, Files, File Versions, Ownership, Interactions, or Metadata Templates.\n\nCreating a Legal Hold Assignment puts a hold\non the File-Versions that belong to the Assignment's\n'apply-to' entity.",
  )

export type LegalHoldPolicyAssignment = typeof LegalHoldPolicyAssignmentSchema.infer

export const FileVersionLegalHoldSchema = type({
  'id?': type('string').describe('The unique identifier for this file version legal hold.'),
  'type?': type("'file_version_legal_hold'").describe(
    'The value will always be `file_version_legal_hold`.',
  ),
  'file_version?': type(FileVersionMiniSchema).and(
    type('unknown').describe('The file version that is held.'),
  ),
  'file?': type(FileMiniSchema).and(
    type('unknown').describe(
      'The file for the file version held.\nNote that there is no guarantee that the current\nversion of this file is held.',
    ),
  ),
  'legal_hold_policy_assignments?': type(LegalHoldPolicyAssignmentSchema)
    .array()
    .describe('List of assignments contributing to this Hold.'),
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time that this File-Version-Legal-Hold was\ndeleted.'),
}).describe('File version legal hold is an entity representing all\nholds on a File Version.')

export type FileVersionLegalHold = typeof FileVersionLegalHoldSchema.infer

export const FileVersionLegalHoldsSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('string | null').describe(
      'The marker for the start of the next page of results.',
    ),
    'prev_marker?': type('string | null').describe(
      'The marker for the start of the previous page of results.',
    ),
  }).describe('The part of an API response that describes marker\nbased pagination.'),
)
  .and(
    type({
      'entries?': type(FileVersionLegalHoldSchema)
        .array()
        .describe('A list of file version legal holds.'),
    }),
  )
  .describe('A list of file versions with legal holds.')

export type FileVersionLegalHolds = typeof FileVersionLegalHoldsSchema.infer

export const RetentionPolicyBaseSchema = type({
  id: type('string').describe('The unique identifier that represents a retention policy.'),
  type: type("'retention_policy'").describe('The value will always be `retention_policy`.'),
}).describe('A base representation of a retention policy.')

export type RetentionPolicyBase = typeof RetentionPolicyBaseSchema.infer

export const RetentionPolicyMaxExtensionLengthResponseSchema = type("'none'")
  .or(type('string').and(/^[1-9]\d*$/))
  .describe(
    "The maximum extension length of the retention date.\nThis value specifies the duration in days for which\nthe retention date of the file under policy can be extended.\nIf the policy type is other than 'finite' or\nthe disposition action is other than 'permanently delete',\nor the maximum extension length is undefined,\nthis field will be set to 'none'.",
  )

export type RetentionPolicyMaxExtensionLengthResponse =
  typeof RetentionPolicyMaxExtensionLengthResponseSchema.infer

export const RetentionPolicyMiniSchema = type(RetentionPolicyBaseSchema)
  .and(
    type({
      'policy_name?': type('string').describe('The name given to the retention policy.'),
      'retention_length?': type('string').describe(
        'The length of the retention policy. This value\nspecifies the duration in days that the retention\npolicy will be active for after being assigned to\ncontent.  If the policy has a `policy_type` of\n`indefinite`, the `retention_length` will also be\n`indefinite`.',
      ),
      'disposition_action?': type("'permanently_delete' | 'remove_retention'").describe(
        'The disposition action of the retention policy.\nThis action can be `permanently_delete`, which\nwill cause the content retained by the policy\nto be permanently deleted, or `remove_retention`,\nwhich will lift the retention policy from the content,\nallowing it to be deleted by users,\nonce the retention policy has expired.',
      ),
      'max_extension_length?': RetentionPolicyMaxExtensionLengthResponseSchema,
    }),
  )
  .describe(
    'A mini representation of a retention policy, used when\nnested within another resource.',
  )

export type RetentionPolicyMini = typeof RetentionPolicyMiniSchema.infer

export const FileVersionRetentionSchema = type({
  'id?': type('string').describe('The unique identifier for this file version retention.'),
  'type?': type("'file_version_retention'").describe(
    'The value will always be `file_version_retention`.',
  ),
  'file_version?': type(FileVersionMiniSchema).and(
    type('unknown').describe('The file version this file version retention was\napplied to.'),
  ),
  'file?': type(FileMiniSchema).and(
    type('unknown').describe('The file this file version retention was applied to.'),
  ),
  'applied_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this file version retention object was\ncreated.'),
  'disposition_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the retention expires on this file\nversion retention.'),
  'winning_retention_policy?': type(RetentionPolicyMiniSchema).and(
    type('unknown').describe(
      'The winning retention policy applied to this file\nversion retention. A file version can have multiple\nretention policies applied.',
    ),
  ),
}).describe(
  'A retention policy blocks permanent deletion of content\nfor a specified amount of time. Admins can apply policies to\nspecified folders, or an entire enterprise. A file version retention\nis a  record for a retained file version. To use this feature,\nyou must  have the manage retention policies scope enabled for your\nAPI key in your application management console.\n\n**Note**:\nFile retention API is now **deprecated**.\nTo get information about files and file versions under retention,\nsee [files under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-files-under-retention) or [file versions under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-file-versions-under-retention) endpoints.',
)

export type FileVersionRetention = typeof FileVersionRetentionSchema.infer

export const FileVersionRetentionsSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('string | null').describe(
      'The marker for the start of the next page of results.',
    ),
    'prev_marker?': type('string | null').describe(
      'The marker for the start of the previous page of results.',
    ),
  }).describe('The part of an API response that describes marker\nbased pagination.'),
)
  .and(
    type({
      'entries?': type(FileVersionRetentionSchema)
        .array()
        .describe('A list of file version retentions.'),
    }),
  )
  .describe(
    'A list of file version retentions.\n\n**Note**:\nFile retention API is now **deprecated**.\nTo get information about files and file versions under retention,\nsee [files under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-files-under-retention) or [file versions under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-file-versions-under-retention) endpoints.',
  )

export type FileVersionRetentions = typeof FileVersionRetentionsSchema.infer

export const FileVersionsSchema = type(
  type({
    'total_count?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'offset?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
    'order?': type(
      type({
        'by?': type('string').describe('The field to order by.'),
        'direction?': type("'ASC' | 'DESC'").describe(
          'The direction to order by, either ascending or descending.',
        ),
      }).describe('The order in which a pagination is ordered.'),
    )
      .array()
      .describe(
        'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
  }).describe('The part of an API response that describes pagination.'),
)
  .and(
    type({ 'entries?': type(FileVersionFullSchema).array().describe('A list of file versions.') }),
  )
  .describe('A list of file versions.')

export type FileVersions = typeof FileVersionsSchema.infer

export const FileVersionsOnHoldSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('string | null').describe(
      'The marker for the start of the next page of results.',
    ),
    'prev_marker?': type('string | null').describe(
      'The marker for the start of the previous page of results.',
    ),
  }).describe('The part of an API response that describes marker\nbased pagination.'),
)
  .and(
    type({
      'entries?': type(FileVersionSchema).array().describe('A list of file versions on hold.'),
    }),
  )
  .describe('A list of files on hold for legal policy assignment.')

export type FileVersionsOnHold = typeof FileVersionsOnHoldSchema.infer

export const FolderFullSchema = type(FolderSchema)
  .and(
    type({
      'sync_state?': type("'synced' | 'not_synced' | 'partially_synced'").describe(
        "Specifies whether a folder should be synced to a\nuser's device or not. This is used by Box Sync\n(discontinued) and is not used by Box Drive.",
      ),
      'has_collaborations?': type('boolean').describe(
        'Specifies if this folder has any other collaborators.',
      ),
      'permissions?': type(
        type(
          type(
            type({
              can_delete: type('boolean').describe(
                'Specifies if the current user can delete this item.',
              ),
              can_download: type('boolean').describe(
                'Specifies if the current user can download this item.',
              ),
              can_invite_collaborator: type('boolean').describe(
                'Specifies if the current user can invite new\nusers to collaborate on this item, and if the user can\nupdate the role of a user already collaborated on this\nitem.',
              ),
              can_rename: type('boolean').describe('Specifies if the user can rename this item.'),
              can_set_share_access: type('boolean').describe(
                'Specifies if the user can change the access level of an\nexisting shared link on this item.',
              ),
              can_share: type('boolean').describe(
                'Specifies if the user can create a shared link for this item.',
              ),
            }).describe('The permissions that the authenticated user has for an item.'),
          )
            .and(
              type({
                'can_upload?': type('boolean').describe(
                  'Specifies if the user can upload into this folder.',
                ),
                'can_apply_watermark?': type('boolean').describe(
                  'Specifies if the user can apply a watermark to this folder and its contents.',
                ),
              }),
            )
            .describe('The permissions that the authenticated user has for a folder.'),
        ).and(
          type('unknown').describe(
            'Describes the permissions that the current user has\nfor this folder.',
          ),
        ),
      ).and('unknown'),
      'tags?': type(
        type('string[]')
          .and(type('1 <= unknown[] <= 100'))
          .describe(
            "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
          ),
      ).and('unknown'),
      'can_non_owners_invite?': type(
        type('boolean').describe(
          'Specifies if users who are not the owner\nof the folder can invite new collaborators to the folder.',
        ),
      ).and('unknown'),
      'is_externally_owned?': type('boolean').describe(
        'Specifies if this folder is owned by a user outside of the\nauthenticated enterprise.',
      ),
      'metadata?': type(
        type({
          '[string]': type({ '[string]': MetadataFullSchema }).describe(
            'A list of metadata instances, nested within key-value pairs of their `scope`\nand `templateKey`.',
          ),
        }).describe(
          'A list of metadata instances, nested within key-value pairs of their `scope`\nand `templateKey`.\n\nTo access the metadata for a file or folder, first use the\nmetadata endpoints to determine the metadata templates available to your\nenterprise.\n\nThen use the `GET /files/:id` or `GET /folder/:id`\nendpoint with the `fields` query parameter to get\nthe metadata by ID.\n\nTo request a metadata instance for a particular `scope` and `templateKey`\nuse the following format for the `fields` parameter:\n`metadata.<scope>.<templateKey>`\n\nFor example, `?fields=metadata.enterprise_27335.marketingCollateral`.',
        ),
      ).and(
        type('unknown').describe(
          'An object containing the metadata instances that have been\nattached to this folder.\n\nEach metadata instance is uniquely identified by its `scope` and\n`templateKey`. There can only be one instance of any metadata\ntemplate attached to each folder. Each metadata instance is nested\nwithin an object with the `templateKey` as the key, which again\nitself is nested in an object with the `scope` as the key.',
        ),
      ),
      'is_collaboration_restricted_to_enterprise?': type(
        type('boolean').describe(
          'Specifies if new invites to this folder are restricted to users\nwithin the enterprise. This does not affect existing\ncollaborations.',
        ),
      ).and('unknown'),
      'allowed_shared_link_access_levels?': type(
        type("'open' | 'company' | 'collaborators'").describe(
          'The access level for a shared link.',
        ),
      )
        .array()
        .describe(
          'The shared link access levels the authenticated user is allowed to\nuse when creating or updating a shared link for this folder.\n\nThe list depends on item policy and user authorization. For some\nfolders, like the root folder, this is always empty as sharing is\nnot allowed at that level.',
        ),
      'allowed_invitee_roles?': type(
        "'editor' | 'viewer' | 'previewer' | 'uploader' | 'previewer uploader' | 'viewer uploader' | 'co-owner'",
      )
        .array()
        .describe(
          'A list of the types of roles that user can be invited at\nwhen sharing this folder.',
        ),
      'watermark_info?': type(
        type(
          type({
            'is_watermarked?': type('boolean').describe(
              'Specifies if this item has a watermark applied.',
            ),
            'is_watermark_inherited?': type('boolean').describe(
              'Specifies if the watermark is inherited from any parent folder in the hierarchy.',
            ),
            'is_watermarked_by_access_policy?': type('boolean').describe(
              'Specifies if the watermark is enforced by an access policy.',
            ),
          }).describe('Details about the watermark applied to this item.'),
        ).and(type('unknown').describe('Details about the watermark applied to this folder.')),
      ).and('unknown'),
      'is_accessible_via_shared_link?': type('boolean').describe(
        'Specifies if the folder can be accessed\nwith the direct shared link or a shared link\nto a parent folder.',
      ),
      'can_non_owners_view_collaborators?': type('boolean').describe(
        'Specifies if collaborators who are not owners\nof this folder are restricted from viewing other\ncollaborations on this folder.\n\nIt also restricts non-owners from inviting new\ncollaborators.',
      ),
      'classification?': type(
        type(
          type({
            'name?': type('string').describe('The name of the classification.'),
            'definition?': type('string').describe(
              'An explanation of the meaning of this classification.',
            ),
            'color?': type('string').describe(
              'The color that is used to display the\nclassification label in a user-interface. Colors are defined by the admin\nor co-admin who created the classification in the Box web app.',
            ),
          }).describe('The classification applied to an item.'),
        ).and(type('unknown').describe('Details about the classification applied to this folder.')),
      ).or('null'),
      'is_associated_with_app_item?': type('boolean').describe(
        'This field will return true if the folder or any ancestor of the\nfolder is associated with at least one app item. Note that this will\nreturn true even if the context user does not have access to the\napp item(s) associated with the folder.',
      ),
      'collections?': type(CollectionSchema)
        .array()
        .describe(
          'The collections that this folder belongs to.\n\nFor more information, see the\n[collections guide](https://developer.box.com/guides/collections).',
        ),
    }),
  )
  .describe(
    'A full representation of a folder, as can be returned from any\nfolder API endpoints by default.',
  )

export type FolderFull = typeof FolderFullSchema.infer

export const FolderLockSchema = type({
  'folder?': type(FolderMiniSchema).and(
    type('unknown').describe('The folder that the lock applies to.'),
  ),
  'id?': type('string').describe('The unique identifier for this folder lock.'),
  'type?': type('string').describe('The object type, always `folder_lock`.'),
  'created_by?': type(UserBaseSchema).and(
    type('unknown').describe('The user or group that created the lock.'),
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the folder lock object was created.'),
  'locked_operations?': type({
    move: type('boolean').describe('Whether moving the folder is restricted.'),
    delete: type('boolean').describe('Whether deleting the folder is restricted.'),
  }).describe(
    'The operations that have been locked. Currently the `move`\nand `delete` operations cannot be locked separately, and both need to be\nset to `true`.',
  ),
  'lock_type?': type('string').describe('The lock type, always `freeze`.'),
}).describe(
  'Folder locks define access restrictions placed by folder owners\nto prevent specific folders from being moved or deleted.',
)

export type FolderLock = typeof FolderLockSchema.infer

export const FolderLocksSchema = type({
  'entries?': type(FolderLockSchema).array().describe('A list of folder locks.'),
  'limit?': type('string').describe(
    'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
  ),
  'next_marker?': type('string | null').describe(
    'The marker for the start of the next page of results.',
  ),
}).describe('A list of folder locks.')

export type FolderLocks = typeof FolderLocksSchema.infer

export const FolderReferenceSchema = type({
  type: type("'folder'").describe('The value will always be `folder`.'),
  id: type('string').describe('ID of the folder.'),
}).describe('Folder reference.')

export type FolderReference = typeof FolderReferenceSchema.infer

export const GroupSchema = type(GroupMiniSchema)
  .and(
    type({
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the group object was created.'),
      'modified_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the group object was last modified.'),
    }),
  )
  .describe(
    'A standard representation of a group, as returned from any\ngroup API endpoints by default.',
  )

export type Group = typeof GroupSchema.infer

export const GroupFullSchema = type(GroupSchema)
  .and(
    type({
      'provenance?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'Keeps track of which external source this group is\ncoming from (e.g. "Active Directory", "Google Groups",\n"Facebook Groups").  Setting this will\nalso prevent Box users from editing the group name\nand its members directly via the Box web application.\nThis is desirable for one-way syncing of groups.',
        ),
      'external_sync_identifier?': type('string').describe(
        'An arbitrary identifier that can be used by\nexternal group sync tools to link this Box Group to\nan external group. Example values of this field\ncould be an Active Directory Object ID or a Google\nGroup ID.  We recommend you use of this field in\norder to avoid issues when group names are updated in\neither Box or external systems.',
      ),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Human readable description of the group.'),
      'invitability_level?': type(
        "'admins_only' | 'admins_and_members' | 'all_managed_users'",
      ).describe(
        "Specifies who can invite the group to collaborate\non items.\n\nWhen set to `admins_only` the enterprise admin, co-admins,\nand the group's admin can invite the group.\n\nWhen set to `admins_and_members` all the admins listed\nabove and group members can invite the group.\n\nWhen set to `all_managed_users` all managed users in the\nenterprise can invite the group.",
      ),
      'member_viewability_level?': type(
        "'admins_only' | 'admins_and_members' | 'all_managed_users'",
      ).describe(
        "Specifies who can view the members of the group\n(Get Memberships for Group).\n\n* `admins_only` - the enterprise admin, co-admins, group's\n  group admin.\n* `admins_and_members` - all admins and group members.\n* `all_managed_users` - all managed users in the\n  enterprise.",
      ),
      'permissions?': type(
        type({
          'can_invite_as_collaborator?': type('boolean').describe(
            'Specifies if the user can invite the group to collaborate on any items.',
          ),
        }).describe('The permissions that the authenticated user has for a group.'),
      ).and(
        type('unknown').describe(
          'Describes the permissions that the current user has\nfor this group.',
        ),
      ),
    }),
  )
  .describe(
    'Groups contain a set of users, and can be used in place of\nusers in some operations, such as collaborations.',
  )

export type GroupFull = typeof GroupFullSchema.infer

export const GroupMembershipSchema = type({
  'id?': type('string').describe('The unique identifier for this group membership.'),
  'type?': type("'group_membership'").describe('The value will always be `group_membership`.'),
  'user?': type(UserMiniSchema).and(
    type('unknown').describe('The user that the membership applies to.'),
  ),
  'group?': type(GroupMiniSchema).and(
    type('unknown').describe('The group that the membership applies to.'),
  ),
  'role?': type("'member' | 'admin'").describe('The role of the user in the group.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time this membership was created.'),
  'modified_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time this membership was last modified.'),
}).describe('Membership is used to signify that a user is part of a\ngroup.')

export type GroupMembership = typeof GroupMembershipSchema.infer

export const GroupMembershipsSchema = type(
  type({
    'total_count?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'offset?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
    'order?': type(
      type({
        'by?': type('string').describe('The field to order by.'),
        'direction?': type("'ASC' | 'DESC'").describe(
          'The direction to order by, either ascending or descending.',
        ),
      }).describe('The order in which a pagination is ordered.'),
    )
      .array()
      .describe(
        'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
  }).describe('The part of an API response that describes pagination.'),
)
  .and(
    type({
      'entries?': type(GroupMembershipSchema).array().describe('A list of group memberships.'),
    }),
  )
  .describe('A list of group memberships.')

export type GroupMemberships = typeof GroupMembershipsSchema.infer

export const GroupsSchema = type(
  type({
    'total_count?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'offset?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
    'order?': type(
      type({
        'by?': type('string').describe('The field to order by.'),
        'direction?': type("'ASC' | 'DESC'").describe(
          'The direction to order by, either ascending or descending.',
        ),
      }).describe('The order in which a pagination is ordered.'),
    )
      .array()
      .describe(
        'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
  }).describe('The part of an API response that describes pagination.'),
)
  .and(type({ 'entries?': type(GroupFullSchema).array().describe('A list of groups.') }))
  .describe('A list of groups.')

export type Groups = typeof GroupsSchema.infer

export const IntegrationMappingBaseSchema = type({
  id: type('string').describe(
    'A unique identifier of a folder mapping\n(part of a composite key together\nwith `integration_type`).',
  ),
  type: type("'integration_mapping'").describe('Mapping type.'),
}).describe('A base representation of an\nintegration mapping object.')

export type IntegrationMappingBase = typeof IntegrationMappingBaseSchema.infer

export const IntegrationMappingSlackOptionsSchema = type({
  'is_access_management_disabled?': type('boolean').describe(
    'Indicates whether or not channel member\naccess to the underlying box item\nshould be automatically managed.\nDepending on type of channel, access is managed\nthrough creating collaborations or shared links.',
  ),
}).describe('The schema for an integration mapping options object for Slack type.')

export type IntegrationMappingSlackOptions = typeof IntegrationMappingSlackOptionsSchema.infer

export const UserIntegrationMappingsSchema = type(UserBaseSchema)
  .and(
    type({
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('The display name of this user.'),
      'login?': type('string.email').describe('The primary email address of this user.'),
    }),
  )
  .describe(
    'A user representation for integration mappings\nAPI purposes. Fields name and login are not required.',
  )

export type UserIntegrationMappings = typeof UserIntegrationMappingsSchema.infer

export const IntegrationMappingPartnerItemSlackSchema = type({
  type: type("'channel'").describe('Type of the mapped item referenced in `id`.'),
  id: type('string').describe('ID of the mapped item (of type referenced in `type`).'),
  'slack_workspace_id?': type('string | null').describe(
    'ID of the Slack workspace with which the item is associated. Use this parameter if Box for Slack is installed at a workspace level. Do not use `slack_org_id` at the same time.',
  ),
  'slack_org_id?': type('string | null').describe(
    'ID of the Slack org with which the item is associated. Use this parameter if Box for Slack is installed at the org level. Do not use `slack_workspace_id` at the same time.',
  ),
}).describe(
  'The schema for an integration mapping mapped item object for type Slack.\n\nDepending if Box for Slack is installed at the org or workspace level,\nprovide **either** `slack_org_id` **or** `slack_workspace_id`.\nDo not use both parameters at the same time.',
)

export type IntegrationMappingPartnerItemSlack =
  typeof IntegrationMappingPartnerItemSlackSchema.infer

export const IntegrationMappingSchema = type(IntegrationMappingBaseSchema)
  .and(
    type({
      'integration_type?': type("'slack'").describe(
        'Identifies the Box partner app,\nwith which the mapping is associated.\nCurrently only supports Slack.\n(part of the composite key together with `id`).',
      ),
      'is_manually_created?': type('boolean').describe(
        'Identifies whether the mapping has\nbeen manually set\n(as opposed to being automatically created).',
      ),
      'options?': IntegrationMappingSlackOptionsSchema,
      'created_by?': UserIntegrationMappingsSchema.describe(
        'An object representing the user who\ncreated the integration mapping.',
      ),
      'modified_by?': UserIntegrationMappingsSchema.describe(
        'The user who\nlast modified the integration mapping.',
      ),
      'partner_item?': IntegrationMappingPartnerItemSlackSchema.describe(
        'Mapped item object for Slack.',
      ),
      'box_item?': FolderMiniSchema.describe(
        'The Box folder, to which the object from the\npartner app domain (referenced in `partner_item_id`) is mapped.',
      ),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the integration mapping object was created.'),
      'modified_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the integration mapping object was last modified.'),
    }),
  )
  .describe('A Slack specific representation of an integration\nmapping object.')

export type IntegrationMapping = typeof IntegrationMappingSchema.infer

export const IntegrationMappingBoxItemSlackSchema = type({
  type: type("'folder'").describe('Type of the mapped item referenced in `id`.'),
  id: type('string').describe('ID of the mapped item (of type referenced in `type`).'),
}).describe('The schema for an integration mapping Box item object for type Slack.')

export type IntegrationMappingBoxItemSlack = typeof IntegrationMappingBoxItemSlackSchema.infer

export const IntegrationMappingPartnerItemTeamsSchema = type({
  type: type("'channel' | 'team'").describe('Type of the mapped item referenced in `id`.'),
  id: type('string').describe('ID of the mapped item (of type referenced in `type`).'),
  tenant_id: type('string').describe('ID of the tenant that is registered with Microsoft Teams.'),
}).describe('The schema for an integration mapping mapped item object for type Teams.')

export type IntegrationMappingPartnerItemTeams =
  typeof IntegrationMappingPartnerItemTeamsSchema.infer

export const IntegrationMappingPartnerItemTeamsCreateRequestSchema = type({
  type: type("'channel' | 'team'").describe('Type of the mapped item referenced in `id`.'),
  id: type('string').describe('ID of the mapped item (of type referenced in `type`).'),
  tenant_id: type('string').describe('ID of the tenant that is registered with Microsoft Teams.'),
  team_id: type('string').describe('ID of the team that is registered with Microsoft Teams.'),
}).describe('The schema for an integration mapping mapped item object for type Teams.')

export type IntegrationMappingPartnerItemTeamsCreateRequest =
  typeof IntegrationMappingPartnerItemTeamsCreateRequestSchema.infer

export const IntegrationMappingsSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('string | null').describe(
      'The marker for the start of the next page of results.',
    ),
  }).describe('The part of an API response that describes marker\nbased pagination.'),
)
  .and(
    type({
      'entries?': type(IntegrationMappingSchema)
        .array()
        .describe('A list of integration mappings.'),
    }),
  )
  .describe('A list of integration mapping\nobjects.')

export type IntegrationMappings = typeof IntegrationMappingsSchema.infer

export const IntegrationMappingSlackCreateRequestSchema = type({
  partner_item: IntegrationMappingPartnerItemSlackSchema,
  box_item: IntegrationMappingBoxItemSlackSchema,
  'options?': IntegrationMappingSlackOptionsSchema,
}).describe('A request to create a Slack Integration Mapping object.')

export type IntegrationMappingSlackCreateRequest =
  typeof IntegrationMappingSlackCreateRequestSchema.infer

export const IntegrationMappingTeamsSchema = type(IntegrationMappingBaseSchema)
  .and(
    type({
      'integration_type?': type("'teams'").describe(
        'Identifies the Box partner app,\nwith which the mapping is associated.\nSupports Slack and Teams.\n(part of the composite key together with `id`).',
      ),
      'is_overridden_by_manual_mapping?': type('boolean').describe(
        'Identifies whether the mapping has\nbeen manually set by the team owner from UI for channels\n(as opposed to being automatically created).',
      ),
      'partner_item?': IntegrationMappingPartnerItemTeamsSchema.describe(
        'Mapped item object for Teams.',
      ),
      'box_item?': type(FolderReferenceSchema).and(
        type('unknown').describe(
          'The Box folder, to which the object from the\npartner app domain (referenced in `partner_item_id`) is mapped.',
        ),
      ),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the integration mapping object was created.'),
      'modified_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the integration mapping object was last modified.'),
    }),
  )
  .describe('A Microsoft Teams specific representation of an integration\nmapping object.')

export type IntegrationMappingTeams = typeof IntegrationMappingTeamsSchema.infer

export const IntegrationMappingsTeamsSchema = type({
  'entries?': type(IntegrationMappingTeamsSchema)
    .array()
    .describe('A list of integration mappings.'),
}).describe('A list of integration mapping\nobjects.')

export type IntegrationMappingsTeams = typeof IntegrationMappingsTeamsSchema.infer

export const IntegrationMappingTeamsCreateRequestSchema = type({
  partner_item: IntegrationMappingPartnerItemTeamsCreateRequestSchema,
  box_item: type(FolderReferenceSchema).and(
    type('unknown').describe(
      'The Box folder, to which the object from the\npartner app domain (referenced in `partner_item_id`) is mapped.',
    ),
  ),
}).describe('A request to create a Teams Integration Mapping object.')

export type IntegrationMappingTeamsCreateRequest =
  typeof IntegrationMappingTeamsCreateRequestSchema.infer

export const InviteSchema = type({
  id: type('string').describe('The unique identifier for this invite.'),
  type: type("'invite'").describe('The value will always be `invite`.'),
  'invited_to?': type({
    'id?': type('string').describe('The unique identifier for this enterprise.'),
    'type?': type("'enterprise'").describe('The value will always be `enterprise`.'),
    'name?': type('string').describe('The name of the enterprise.'),
  }).describe('A representation of a Box enterprise.'),
  'actionable_by?': UserMiniSchema,
  'invited_by?': UserMiniSchema,
  'status?': type('string').describe('The status of the invite.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the invite was created.'),
  'modified_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the invite was modified.'),
  'auto_roll_in_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date and time when the user is added to the enterprise\nautomatically, or `null` if the user has to accept the invite.',
    ),
  'is_auto_roll_in?': type('boolean').describe(
    'Whether the user is added to the enterprise automatically, without\nhaving to accept the invite. When `true`, `auto_roll_in_at` contains\nthe date and time of the roll-in.',
  ),
}).describe('An invite for a user to an enterprise.')

export type Invite = typeof InviteSchema.infer

export const ItemsOffsetPaginatedSchema = type(
  type({
    'total_count?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'offset?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
    'order?': type(
      type({
        'by?': type('string').describe('The field to order by.'),
        'direction?': type("'ASC' | 'DESC'").describe(
          'The direction to order by, either ascending or descending.',
        ),
      }).describe('The order in which a pagination is ordered.'),
    )
      .array()
      .describe(
        'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
  }).describe('The part of an API response that describes pagination.'),
)
  .and(type({ 'entries?': type(ItemSchema).array().describe('The items in this collection.') }))
  .describe('A list of files, folders, and web links in\ntheir mini representation.')

export type ItemsOffsetPaginated = typeof ItemsOffsetPaginatedSchema.infer

export const KeywordSkillCardSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The optional date and time this card was created at.'),
  type: type("'skill_card'").describe('The value will always be `skill_card`.'),
  skill_card_type: type("'keyword'").describe('The value will always be `keyword`.'),
  'skill_card_title?': type({
    'code?': type('string').describe('An optional identifier for the title.'),
    message: type('string').describe('The actual title to show in the UI.'),
  }).describe('The title of the card.'),
  skill: type({
    type: type("'service'").describe('The value will always be `service`.'),
    id: type('string').describe(
      'A custom identifier that represent the service that\napplied this metadata.',
    ),
  }).describe('The service that applied this metadata.'),
  invocation: type({
    type: type("'skill_invocation'").describe('The value will always be `skill_invocation`.'),
    id: type('string').describe(
      'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
    ),
  }).describe(
    'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
  ),
  entries: type(
    type({ 'text?': type('string').describe('The text of the keyword.') }).describe(
      'An entry in the `entries` attribute of a metadata card.',
    ),
  )
    .array()
    .describe('A list of entries in the metadata card.'),
}).describe('A skill card that contains a set of keywords.')

export type KeywordSkillCard = typeof KeywordSkillCardSchema.infer

export const LegalHoldPolicySchema = type(LegalHoldPolicyMiniSchema)
  .and(
    type({
      'policy_name?': type('string')
        .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
        .describe('Name of the legal hold policy.'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe(
          'Description of the legal hold policy. Optional\nproperty with a 500 character limit.',
        ),
      'status?': type("'active' | 'applying' | 'releasing' | 'released'").describe(
        "Possible values:\n* 'active' - the policy is not in a transition state.\n* 'applying' - that the policy is in the process of\n  being applied.\n* 'releasing' - that the process is in the process\n  of being released.\n* 'released' - the policy is no longer active.",
      ),
      'assignment_counts?': type({
        'user?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The number of users this policy is applied to with the `access` type assignment.',
          ),
        'folder?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of folders this policy is applied to.'),
        'file?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of files this policy is applied to.'),
        'file_version?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of file versions this policy is applied to.'),
        'ownership?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The number of users this policy is applied to with the `ownership` type assignment.',
          ),
        'interactions?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The number of users this policy is applied to with the `interactions` type assignment.',
          ),
        'metadata_template?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of metadata templates this policy is applied to.'),
      }).describe('Counts of assignments within a legal hold policy by item type.'),
      'created_by?': type(UserMiniSchema).and(
        type('unknown').describe('The user who created the legal hold policy object.'),
      ),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the legal hold policy object was created.'),
      'modified_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'When the legal hold policy object was modified.\nDoes not update when assignments are added or removed.',
      ),
      'deleted_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "When the policy release request was sent. (Because\nit can take time for a policy to fully delete, this\nisn't quite the same time that the policy is fully deleted).\n\nIf `null`, the policy was not deleted.",
      ),
      'filter_started_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('User-specified, optional date filter applies to\nCustodian assignments only.'),
      'filter_ended_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('User-specified, optional date filter applies to\nCustodian assignments only.'),
      'release_notes?': type('string')
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe('Optional notes about why the policy was created.'),
    }),
  )
  .describe(
    'Legal Hold Policy information describes the basic\ncharacteristics of the Policy, such as name, description,\nand filter dates.',
  )

export type LegalHoldPolicy = typeof LegalHoldPolicySchema.infer

export const LegalHoldPoliciesSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('string | null').describe(
      'The marker for the start of the next page of results.',
    ),
    'prev_marker?': type('string | null').describe(
      'The marker for the start of the previous page of results.',
    ),
  }).describe('The part of an API response that describes marker\nbased pagination.'),
)
  .and(
    type({
      'entries?': type(LegalHoldPolicySchema).array().describe('A list of legal hold policies.'),
    }),
  )
  .describe('A list of legal hold policies.')

export type LegalHoldPolicies = typeof LegalHoldPoliciesSchema.infer

export const LegalHoldPolicyAssignmentsSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('string | null').describe(
      'The marker for the start of the next page of results.',
    ),
    'prev_marker?': type('string | null').describe(
      'The marker for the start of the previous page of results.',
    ),
  }).describe('The part of an API response that describes marker\nbased pagination.'),
)
  .and(
    type({
      'entries?': type(LegalHoldPolicyAssignmentSchema)
        .array()
        .describe('A list of legal hold\npolicy assignments.'),
    }),
  )
  .describe('A list of legal hold policies assignments.')

export type LegalHoldPolicyAssignments = typeof LegalHoldPolicyAssignmentsSchema.infer

export const MetadataCascadePolicySchema = type({
  id: type('string').describe('The ID of the metadata cascade policy object.'),
  type: type("'metadata_cascade_policy'").describe(
    'The value will always be `metadata_cascade_policy`.',
  ),
  'owner_enterprise?': type({
    'type?': type("'enterprise'").describe('The value will always be `enterprise`.'),
    'id?': type('string').describe('The ID of the enterprise that owns the policy.'),
  }).describe('The enterprise that owns this policy.'),
  'parent?': type({
    'type?': type("'folder'").describe('The value will always be `folder`.'),
    'id?': type('string').describe('The ID of the folder the policy is applied to.'),
  }).describe('Represent the folder the policy is applied to.'),
  'scope?': type('string').describe(
    'The scope of the metadata cascade policy can either be `global` or\n`enterprise_*`. The `global` scope is used for policies that are\navailable to any Box enterprise. The `enterprise_*` scope represents\npolicies that have been created within a specific enterprise, where `*`\nwill be the ID of that enterprise.',
  ),
  'templateKey?': type('string').describe(
    "The key of the template that is cascaded down to the folder's\nchildren.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: https://developer.box.com/reference/get-metadata-templates-enterprise\n[file]: https://developer.box.com/reference/get-files-id-metadata\n[folder]: https://developer.box.com/reference/get-folders-id-metadata",
  ),
}).describe(
  'A metadata cascade policy automatically applies a metadata template instance\nto all the files and folders within the targeted folder.',
)

export type MetadataCascadePolicy = typeof MetadataCascadePolicySchema.infer

export const MetadataCascadePoliciesSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('string | null').describe(
      'The marker for the start of the next page of results.',
    ),
    'prev_marker?': type('string | null').describe(
      'The marker for the start of the previous page of results.',
    ),
  }).describe('The part of an API response that describes marker\nbased pagination.'),
)
  .and(
    type({
      'entries?': type(MetadataCascadePolicySchema)
        .array()
        .describe('A list of metadata cascade policies.'),
    }),
  )
  .describe('A list of metadata cascade policies.')

export type MetadataCascadePolicies = typeof MetadataCascadePoliciesSchema.infer

export const MetadataErrorSchema = type({
  'code?': type('string').describe('A Box-specific error code.'),
  'message?': type('string').describe('A short message describing the error.'),
  'request_id?': type('string').describe(
    'A unique identifier for this response, which can be used\nwhen contacting Box support.',
  ),
}).describe('A generic metadata operation error.')

export type MetadataError = typeof MetadataErrorSchema.infer

export const MetadataFieldFilterDateRangeSchema = type({
  'lt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Specifies the (inclusive) upper bound for the metadata field\nvalue. The value of a field must be lower than (`lt`) or\nequal to this value for the search query to match this\ntemplate.',
  ),
  'gt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Specifies the (inclusive) lower bound for the metadata field\nvalue. The value of a field must be greater than (`gt`) or\nequal to this value for the search query to match this\ntemplate.',
  ),
}).describe(
  'Specifies which `date` field on the template to filter the search\nresults by, specifying a range of dates that can match.',
)

export type MetadataFieldFilterDateRange = typeof MetadataFieldFilterDateRangeSchema.infer

export const MetadataFieldFilterFloatRangeSchema = type({
  'lt?': type('number').describe(
    'Specifies the (inclusive) upper bound for the metadata field\nvalue. The value of a field must be lower than (`lt`) or\nequal to this value for the search query to match this\ntemplate.',
  ),
  'gt?': type('number').describe(
    'Specifies the (inclusive) lower bound for the metadata field\nvalue. The value of a field must be greater than (`gt`) or\nequal to this value for the search query to match this\ntemplate.',
  ),
}).describe(
  'Specifies which `float` field on the template to filter the search\nresults by, specifying a range of values that can match.',
)

export type MetadataFieldFilterFloatRange = typeof MetadataFieldFilterFloatRangeSchema.infer

export const MetadataFilterValueSchema = type(
  type(
    type(type('string').or('number')).or(
      type('string[]').describe(
        'Specifies the values to match for a `multiSelect` metadata\nfield. When performing a search, the query will essentially\nperform an `OR` operation to match any template where any of\nthe provided values match this field.',
      ),
    ),
  ).or(MetadataFieldFilterFloatRangeSchema),
)
  .or(MetadataFieldFilterDateRangeSchema)
  .describe('A value of metadata filter.')

export type MetadataFilterValue = typeof MetadataFilterValueSchema.infer

export const MetadataFilterSchema = type({
  'scope?': type("'global' | 'enterprise' | 'enterprise_{enterprise_id}'").describe(
    'Specifies the scope of the template to filter search results by.\n\nThis will be `enterprise_{enterprise_id}` for templates defined\nfor use in this enterprise, and `global` for general templates\nthat are available to all enterprises using Box.',
  ),
  'templateKey?': type('string').describe(
    "The key of the template used to filter search results.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: https://developer.box.com/reference/get-metadata-templates-enterprise\n[file]: https://developer.box.com/reference/get-files-id-metadata\n[folder]: https://developer.box.com/reference/get-folders-id-metadata",
  ),
  'filters?': type({
    '[string]': type(type(MetadataFilterValueSchema).and('unknown')).and('unknown'),
  }).describe(
    'Specifies which fields on the template to filter the search\nresults by. When more than one field is specified, the query\nperforms a logical `AND` to ensure that the instance of the\ntemplate matches each of the fields specified.',
  ),
}).describe('A metadata template used to filter the search results.')

export type MetadataFilter = typeof MetadataFilterSchema.infer

export const MetadataInstanceValueSchema = type(
  type(type('string').or('number.integer')).or(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  ),
)
  .or('string[]')
  .describe(
    'The value to be set or tested.\n\nRequired for `add`, `replace`, and `test` operations. For `add`,\nif the value exists already the previous value will be overwritten\nby the new value. For `replace`, the value must exist before\nreplacing.\n\nFor `test`, the existing value at the `path` location must match\nthe specified value.',
  )

export type MetadataInstanceValue = typeof MetadataInstanceValueSchema.infer

export const MetadataQuerySchema = type({
  from: type('string').describe(
    'Specifies the template used in the query. Must be in the form\n`scope.templateKey`. Not all templates can be used in this field,\nmost notably the built-in, Box-provided classification templates\ncan not be used in a query.',
  ),
  'query?': type('string').describe(
    'The query to perform. A query is a logical expression that is very similar\nto a SQL `SELECT` statement. Values in the search query can be turned into\nparameters specified in the `query_param` arguments list to prevent having\nto manually insert search values into the query string.\n\nFor example, a value of `:amount` would represent the `amount` value in\n`query_params` object.',
  ),
  'query_params?': type({
    '[string]': type(
      type('unknown').and(
        type('unknown').describe(
          'The value for the argument being used in the metadata search.\n\nThe type of this parameter must match the type of the corresponding\nmetadata template field.',
        ),
      ),
    ).and('unknown'),
  }).describe(
    'Set of arguments corresponding to the parameters specified in the\n`query`. The type of each parameter used in the `query_params` must match\nthe type of the corresponding metadata template field.',
  ),
  ancestor_folder_id: type('string').describe(
    'The ID of the folder that you are restricting the query to. A\nvalue of zero will return results from all folders you have access\nto. A non-zero value will only return results found in the folder\ncorresponding to the ID or in any of its subfolders.',
  ),
  'order_by?': type(
    type({
      'field_key?': type('string').describe(
        'The metadata template field to order by.\n\nThe `field_key` represents the `key` value of a field from the\nmetadata template being searched for.',
      ),
      'direction?': type("'ASC' | 'DESC' | 'asc' | 'desc'").describe(
        'The direction to order by, either ascending or descending.\n\nThe `ordering` direction must be the same for each item in the\narray.',
      ),
    }).describe(
      'An object representing one of the metadata template fields to sort the\nmetadata query results by.',
    ),
  )
    .array()
    .describe(
      'A list of template fields and directions to sort the metadata query\nresults by.\n\nThe ordering `direction` must be the same for each item in the array.',
    ),
  'limit?': type('number.integer >= 0 & number.integer <= 100').describe(
    'A value between 0 and 100 that indicates the maximum number of results\nto return for a single request. This only specifies a maximum\nboundary and will not guarantee the minimum number of results\nreturned.',
  ),
  'marker?': type('string').describe('Marker to use for requesting the next page.'),
  'fields?': type('string[]').describe(
    'By default, this endpoint returns only the most basic info about the items for\nwhich the query matches. This attribute can be used to specify a list of\nadditional attributes to return for any item, including its metadata.\n\nThis attribute takes a list of item fields, metadata template identifiers,\nor metadata template field identifiers.\n\nFor example:\n\n* `created_by` will add the details of the user who created the item to\nthe response.\n* `metadata.<scope>.<templateKey>` will return the mini-representation\nof the metadata instance identified by the `scope` and `templateKey`.\n* `metadata.<scope>.<templateKey>.<field>` will return all the mini-representation\nof the metadata instance identified by the `scope` and `templateKey` plus\nthe field specified by the `field` name. Multiple fields for the same\n`scope` and `templateKey` can be defined.',
  ),
}).describe('Create a search using SQL-like syntax to return items that match specific\nmetadata.')

export type MetadataQuery = typeof MetadataQuerySchema.infer

export const MetadataQueryResultItemSchema = type(FileFullSchema)
  .or(FolderFullSchema)
  .describe('The mini representation of a file or folder.')

export type MetadataQueryResultItem = typeof MetadataQueryResultItemSchema.infer

export const MetadataQueryResultsSchema = type({
  'entries?': type(MetadataQueryResultItemSchema)
    .array()
    .describe(
      'The mini representation of the files and folders that match the search\nterms.\n\nBy default, this endpoint returns only the most basic info about the\nitems. To get additional fields for each item, including any of the\nmetadata, use the `fields` attribute in the query.',
    ),
  'limit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The limit that was used for this search. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
    ),
  'next_marker?': type('string').describe('The marker for the start of the next page of results.'),
}).describe('A page of files and folders that matched the metadata query.')

export type MetadataQueryResults = typeof MetadataQueryResultsSchema.infer

export const MetadatasSchema = type({
  'entries?': type(MetadataSchema)
    .array()
    .describe('A list of metadata instances, as applied to this file or folder.'),
  'limit?': type('number.integer').describe('The limit that was used for this page of results.'),
}).describe('A list of metadata instances that have been applied to a file or folder.')

export type Metadatas = typeof MetadatasSchema.infer

export const MetadataTaxonomyLevelSchema = type({
  'displayName?': type('string').describe(
    'The display name of the level as it is shown to the user.',
  ),
  'description?': type('string').describe('A description of the level.'),
  'level?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An index of the level within the taxonomy. Levels are indexed starting from 1.',
  ),
}).describe(
  'A level in the metadata taxonomy represents a hierarchical category \nwithin the taxonomy structure.',
)

export type MetadataTaxonomyLevel = typeof MetadataTaxonomyLevelSchema.infer

export const MetadataTaxonomySchema = type({
  id: type('string').describe('A unique identifier of the metadata taxonomy.'),
  'key?': type('string')
    .and(/^[a-zA-Z_][-a-zA-Z0-9_]*$/)
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'A unique identifier of the metadata taxonomy. The identifier must be unique within \nthe namespace to which it belongs.',
    ),
  displayName: type('string')
    .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
    .describe('The display name of the metadata taxonomy. This can be seen in the Box web app.'),
  namespace: type('string')
    .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
    .describe('A namespace that the metadata taxonomy is associated with.'),
  'levels?': type(MetadataTaxonomyLevelSchema).array().describe('Levels of the metadata taxonomy.'),
}).describe('A taxonomy object for metadata that can be used in metadata templates.')

export type MetadataTaxonomy = typeof MetadataTaxonomySchema.infer

export const MetadataTaxonomiesSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('string | null').describe(
      'The marker for the start of the next page of results.',
    ),
    'prev_marker?': type('string | null').describe(
      'The marker for the start of the previous page of results.',
    ),
  }).describe('The part of an API response that describes marker\nbased pagination.'),
)
  .and(
    type({
      'entries?': type(MetadataTaxonomySchema).array().describe('A list of metadata taxonomies.'),
    }),
  )
  .describe('A list of metadata taxonomies.')

export type MetadataTaxonomies = typeof MetadataTaxonomiesSchema.infer

export const MetadataTaxonomyAncestorSchema = type({
  'id?': type('string').describe('A unique identifier of the metadata taxonomy node.'),
  'displayName?': type('string').describe('The display name of the metadata taxonomy node.'),
  'level?': type('number.integer').describe('An index of the level to which the node belongs.'),
}).describe('A node object in the metadata taxonomy that represents an ancestor.')

export type MetadataTaxonomyAncestor = typeof MetadataTaxonomyAncestorSchema.infer

export const MetadataTaxonomyLevelsSchema = type({
  'entries?': type(MetadataTaxonomyLevelSchema)
    .array()
    .describe('An array of all taxonomy levels.'),
}).describe(
  'Levels in the metadata taxonomy represent hierarchical \ncategories within the taxonomy structure.',
)

export type MetadataTaxonomyLevels = typeof MetadataTaxonomyLevelsSchema.infer

export const MetadataTaxonomyNodeSchema = type({
  id: type('string').describe('A unique identifier of the metadata taxonomy node.'),
  displayName: type('string').describe('The display name of the metadata taxonomy node.'),
  level: type('number.integer').describe('An index of the level to which the node belongs.'),
  'parentId?': type('string').describe('The identifier of the parent node.'),
  'nodePath?': type('string[]').describe(
    'An array of identifiers for all ancestor nodes.  \nNot returned for root-level nodes.',
  ),
  'ancestors?': type(MetadataTaxonomyAncestorSchema)
    .array()
    .describe('An array of objects for all ancestor nodes.  \nNot returned for root-level nodes.'),
}).describe('A node object for metadata taxonomy that can be used in metadata templates.')

export type MetadataTaxonomyNode = typeof MetadataTaxonomyNodeSchema.infer

export const MetadataTaxonomyNodesSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('string | null').describe(
      'The marker for the start of the next page of results.',
    ),
    'prev_marker?': type('string | null').describe(
      'The marker for the start of the previous page of results.',
    ),
  }).describe('The part of an API response that describes marker\nbased pagination.'),
)
  .and(
    type({
      'entries?': type(MetadataTaxonomyNodeSchema)
        .array()
        .describe('A list of metadata taxonomy nodes.'),
    }),
  )
  .describe('A list of metadata taxonomy nodes.')

export type MetadataTaxonomyNodes = typeof MetadataTaxonomyNodesSchema.infer

export const MetadataTemplateSchema = type({
  id: type('string').describe('The ID of the metadata template.'),
  type: type("'metadata_template'").describe('The value will always be `metadata_template`.'),
  'scope?': type('string').describe(
    'The scope of the metadata template can either be `global` or\n`enterprise_*`. The `global` scope is used for templates that are\navailable to any Box enterprise. The `enterprise_*` scope represents\ntemplates that have been created within a specific enterprise, where `*`\nwill be the ID of that enterprise.',
  ),
  'templateKey?': type('string')
    .and(/^[a-zA-Z_][-a-zA-Z0-9_]*$/)
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'A unique identifier for the template. This identifier is unique across\nthe `scope` of the enterprise to which the metadata template is being\napplied, yet is not necessarily unique across different enterprises.',
    ),
  'displayName?': type('string')
    .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
    .describe(
      'The display name of the template. This can be seen in the Box web app\nand mobile apps.',
    ),
  'hidden?': type('boolean').describe(
    'Defines if this template is visible in the Box web app UI, or if\nit is purely intended for usage through the API.',
  ),
  'fields?': type(
    type(
      type({
        type: type(
          "'string' | 'float' | 'date' | 'enum' | 'multiSelect' | 'taxonomy' | 'integer'",
        ).describe(
          'The type of field. The basic fields are a `string` field for text, a\n`float` field for numbers, and a `date` fields to present the user with a\ndate-time picker.\n\nAdditionally, metadata templates support an `enum` field for a basic list\nof items, and `multiSelect` field for a similar list of items where the\nuser can select more than one value.\n\nMetadata taxonomies are also supported as a `taxonomy` field type \nwith a specific set of additional properties, which describe its structure.\n\n**Note**: The `integer` value is deprecated.\nIt is still present in the response,\nbut cannot be used in the POST request.',
        ),
        key: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'A unique identifier for the field. The identifier must\nbe unique within the template to which it belongs.',
          ),
        displayName: type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe(
            'The display name of the field as it is shown to the user in the web and\nmobile apps.',
          ),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('A description of the field. This is not shown to the user.'),
        'hidden?': type('boolean').describe(
          'Whether this field is hidden in the UI for the user and can only be set\nthrough the API instead.',
        ),
        'options?': type(
          type({
            key: type('string').describe(
              'The text value of the option. This represents both the display name of the\noption and the internal key used when updating templates.',
            ),
          }).describe(
            'An option for a Metadata Template Field.\n\nOptions only need to be provided for fields of type `enum` and `multiSelect`.\nOptions represent the value(s) a user can select for the field either through\nthe UI or through the API.',
          ),
        )
          .array()
          .describe(
            'A list of options for this field. This is used in combination with the\n`enum` and `multiSelect` field types.',
          ),
        'taxonomyKey?': type('string').describe(
          'The unique key of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
        ),
        'taxonomyId?': type('string').describe(
          'The unique ID of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
        ),
        'namespace?': type('string').describe(
          'The namespace of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
        ),
        'optionsRules?': type({
          'multiSelect?': type('boolean').describe(
            'Whether to allow users to select multiple values.',
          ),
          'selectableLevels?': type('number.integer[]').describe(
            'An array of integers defining which levels of the taxonomy are\nselectable by users.',
          ),
        }).describe(
          'An object defining additional rules for the options of the taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
        ),
      }).describe(
        'A field within a metadata template. Fields can be a basic text, date, or\nnumber field, a list of options, or a taxonomy.',
      ),
    )
      .and(
        type({
          'id?': type('string').describe('The unique ID of the metadata template field.'),
          'options?': type(
            type(
              type({
                key: type('string').describe(
                  'The text value of the option. This represents both the display name of the\noption and the internal key used when updating templates.',
                ),
              }).describe(
                'An option for a Metadata Template Field.\n\nOptions only need to be provided for fields of type `enum` and `multiSelect`.\nOptions represent the value(s) a user can select for the field either through\nthe UI or through the API.',
              ),
            )
              .and(
                type({
                  'id?': type('string').describe('The internal unique identifier of the option.'),
                }),
              )
              .describe(
                'An option for a Metadata Template Field.\n\nOptions are only present for fields of type `enum` and\n`multiSelect`. Options represent the value(s) a user can\nselect for the field either through the UI or through the API.',
              ),
          )
            .array()
            .describe(
              'A list of options for this field. This is used in combination\nwith the `enum` and `multiSelect` field types.',
            ),
        }),
      )
      .describe(
        'A field within a metadata template. Fields can be a basic text, date, or\nnumber field, or a list of options.',
      ),
  )
    .array()
    .describe(
      'An ordered list of template fields which are part of the template. Each\nfield can be a regular text field, date field, number field, as well as a\nsingle or multi-select list.',
    ),
  'copyInstanceOnItemCopy?': type('boolean').describe(
    'Whether or not to include the metadata when a file or folder is copied.',
  ),
}).describe('A template for metadata that can be applied to files and folders.')

export type MetadataTemplate = typeof MetadataTemplateSchema.infer

export const MetadataTemplatesSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('string | null').describe(
      'The marker for the start of the next page of results.',
    ),
    'prev_marker?': type('string | null').describe(
      'The marker for the start of the previous page of results.',
    ),
  }).describe('The part of an API response that describes marker\nbased pagination.'),
)
  .and(
    type({
      'entries?': type(MetadataTemplateSchema).array().describe('A list of metadata templates.'),
    }),
  )
  .describe('A list of metadata templates.')

export type MetadataTemplates = typeof MetadataTemplatesSchema.infer

export const OAuth2ErrorSchema = type({
  'error?': type('string').describe('The type of the error returned.'),
  'error_description?': type('string').describe('The type of the error returned.'),
}).describe('An OAuth 2.0 error.')

export type OAuth2Error = typeof OAuth2ErrorSchema.infer

export const RoleVariableSchema = type({
  type: type("'variable'").describe('Role object type.'),
  variable_type: type("'collaborator_role'").describe('The variable type used\nby the object.'),
  variable_value: type(
    type(
      "'editor' | 'viewer' | 'previewer' | 'uploader' | 'previewer uploader' | 'viewer uploader' | 'co-owner'",
    ).describe('The level of access granted.'),
  ).and(type('unknown').describe('Variable values you can use\nfor the role parameter.')),
}).describe('Determines if the\nworkflow outcome\naffects a specific\ncollaborator role.')

export type RoleVariable = typeof RoleVariableSchema.infer

export const OutcomeSchema = type({
  id: type('string').describe('ID of a specific outcome.'),
  'collaborators?': type(CollaboratorVariableSchema).and(
    type('unknown').describe('Lists collaborators\naffected by the workflow\nresult.'),
  ),
  'completion_rule?': type(CompletionRuleVariableSchema).and(
    type('unknown').describe(
      'Determines\nif an action should be completed\nby all or any assignees.',
    ),
  ),
  'file_collaborator_role?': type(RoleVariableSchema).and(
    type('unknown').describe(
      'Determines if the\nworkflow outcome for\na file\naffects a specific\ncollaborator role.',
    ),
  ),
  'task_collaborators?': type(CollaboratorVariableSchema).and(
    type('unknown').describe('Lists collaborators\naffected by the task workflow\nresult.'),
  ),
  'role?': type(RoleVariableSchema).and(
    type('unknown').describe(
      'Determines if the\nworkflow outcome\naffects a specific\ncollaborator role.',
    ),
  ),
}).describe('An instance of an outcome.')

export type Outcome = typeof OutcomeSchema.infer

export const PostOAuth2RevokeSchema = type({
  'client_id?': type('string').describe(
    'The Client ID of the application requesting to revoke the\naccess token.',
  ),
  'client_secret?': type('string').describe(
    'The client secret of the application requesting to revoke\nan access token.',
  ),
  'token?': type('string').describe('The access token to revoke.'),
  grant_type: 'unknown',
}).describe('A request to revoke an OAuth 2.0 token.')

export type PostOAuth2Revoke = typeof PostOAuth2RevokeSchema.infer

export const PostOAuth2TokenSchema = type({
  grant_type: type(
    "'authorization_code' | 'refresh_token' | 'client_credentials' | 'urn:ietf:params:oauth:grant-type:jwt-bearer' | 'urn:ietf:params:oauth:grant-type:token-exchange'",
  ).describe(
    'The type of request being made, either using a client-side obtained\nauthorization code, a refresh token, a JWT assertion, client credentials\ngrant or another access token for the purpose of downscoping a token.',
  ),
  'client_id?': type('string').describe(
    'The Client ID of the application requesting an access token.\n\nUsed in combination with `authorization_code`, `client_credentials`, or\n`urn:ietf:params:oauth:grant-type:jwt-bearer` as the `grant_type`.',
  ),
  'client_secret?': type('string').describe(
    'The client secret of the application requesting an access token.\n\nUsed in combination with `authorization_code`, `client_credentials`, or\n`urn:ietf:params:oauth:grant-type:jwt-bearer` as the `grant_type`.',
  ),
  'code?': type('string').describe(
    'The client-side authorization code passed to your application by\nBox in the browser redirect after the user has successfully\ngranted your application permission to make API calls on their\nbehalf.\n\nUsed in combination with `authorization_code` as the `grant_type`.',
  ),
  'refresh_token?': type('string').describe(
    'A refresh token used to get a new access token with.\n\nUsed in combination with `refresh_token` as the `grant_type`.',
  ),
  'assertion?': type('string').describe(
    'A JWT assertion for which to request a new access token.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:jwt-bearer`\nas the `grant_type`.',
  ),
  'subject_token?': type('string').describe(
    'The token to exchange for a downscoped token. This can be a regular\naccess token, a JWT assertion, or an app token.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
  ),
  'subject_token_type?': type("'urn:ietf:params:oauth:token-type:access_token'").describe(
    'The type of `subject_token` passed in.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
  ),
  'actor_token?': type('string').describe(
    'The token used to create an annotator token.\nThis is a JWT assertion.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
  ),
  'actor_token_type?': type("'urn:ietf:params:oauth:token-type:id_token'").describe(
    'The type of `actor_token` passed in.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
  ),
  'scope?': type('string').describe(
    'The space-delimited list of scopes that you want apply to the\nnew access token.\n\nThe `subject_token` will need to have all of these scopes or\nthe call will error with **401 Unauthorized**..',
  ),
  'resource?': type('string.url').describe(
    'Full URL for the file that the token should be generated for.',
  ),
  'box_subject_type?': type("'enterprise' | 'user'").describe(
    'Used in combination with `client_credentials` as the `grant_type`.',
  ),
  'box_subject_id?': type('string').describe(
    'Used in combination with `client_credentials` as the `grant_type`.\nValue is determined by `box_subject_type`. If `user` use user ID and if\n`enterprise` use enterprise ID.',
  ),
  'box_shared_link?': type('string.url').describe(
    'Full URL of the shared link on the file or folder\nthat the token should be generated for.',
  ),
}).describe('A request for a new OAuth 2.0 token.')

export type PostOAuth2Token = typeof PostOAuth2TokenSchema.infer

export const PostOAuth2TokenRefreshAccessTokenSchema = type({
  grant_type: type("'refresh_token'").describe(
    'The type of request being made, in this case a refresh request.',
  ),
  client_id: type('string').describe(
    'The client ID of the application requesting to refresh the token.',
  ),
  client_secret: type('string').describe(
    'The client secret of the application requesting to refresh the token.',
  ),
  refresh_token: type('string').describe('The refresh token to refresh.'),
}).describe(
  'A request to refresh an Access Token. Use this API to refresh an expired\nAccess Token using a valid Refresh Token.',
)

export type PostOAuth2TokenRefreshAccessToken = typeof PostOAuth2TokenRefreshAccessTokenSchema.infer

export const RealtimeServerSchema = type({
  'type?': type('string').describe('The value will always be `realtime_server`.'),
  'url?': type('string').describe('The URL for the server.'),
  'ttl?': type('string').describe('The time in minutes for which this server is available.'),
  'max_retries?': type('string').describe(
    'The maximum number of retries this server will\nallow before a new long poll should be started by\ngetting a [new list of server](https://developer.box.com/reference/options-events).',
  ),
  'retry_timeout?': type('number.integer').describe(
    'The maximum number of seconds without a response\nafter which you should retry the long poll connection.\n\nThis helps to overcome network issues where the long\npoll looks to be working but no packages are coming\nthrough.',
  ),
}).describe('A real-time server that can be used for\nlong polling user events.')

export type RealtimeServer = typeof RealtimeServerSchema.infer

export const RealtimeServersSchema = type({
  'chunk_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of items in this response.'),
  'entries?': type(RealtimeServerSchema).array().describe('A list of real-time servers.'),
}).describe('A list of real-time servers that can\nbe used for long-polling.')

export type RealtimeServers = typeof RealtimeServersSchema.infer

export const RecentItemResourceSchema = type(type(FileFullSchema).or(FolderFullSchema))
  .or(WebLinkSchema)
  .describe('A recently accessed item resource. This can be a file, folder, or web link.')

export type RecentItemResource = typeof RecentItemResourceSchema.infer

export const RecentItemSchema = type({
  'type?': type('string').describe('The value will always be `recent_item`.'),
  'item?': type(RecentItemResourceSchema).and(
    type('unknown').describe('The item that was recently accessed.'),
  ),
  'interaction_type?': type(
    "'item_preview' | 'item_upload' | 'item_comment' | 'item_open' | 'item_modify'",
  ).describe('The most recent type of access the user performed on\nthe item.'),
  'interacted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time of the most recent interaction.'),
  'interaction_shared_link?': type('string').describe(
    'If the item was accessed through a shared link it will appear here,\notherwise this will be null.',
  ),
}).describe('A recent item accessed by a user.')

export type RecentItem = typeof RecentItemSchema.infer

export const RecentItemsSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('string | null').describe(
      'The marker for the start of the next page of results.',
    ),
    'prev_marker?': type('string | null').describe(
      'The marker for the start of the previous page of results.',
    ),
  }).describe('The part of an API response that describes marker\nbased pagination.'),
)
  .and(type({ 'entries?': type(RecentItemSchema).array().describe('A list of recent items.') }))
  .describe('A list of recent items.')

export type RecentItems = typeof RecentItemsSchema.infer

export const RetentionPolicySchema = type(RetentionPolicyMiniSchema)
  .and(
    type({
      'description?': type('string').describe(
        'The additional text description of the retention policy.',
      ),
      'policy_type?': type("'finite' | 'indefinite'").describe(
        'The type of the retention policy. A retention\npolicy type can either be `finite`, where a\nspecific amount of time to retain the content is known\nupfront, or `indefinite`, where the amount of time\nto retain the content is still unknown.',
      ),
      'retention_type?': type("'modifiable' | 'non_modifiable'").describe(
        'Specifies the retention type:\n\n* `modifiable`: You can modify the retention policy. For example,\n you can add or remove folders, shorten or lengthen\n the policy duration, or delete the assignment.\n Use this type if your retention policy\n is not related to any regulatory purposes.\n\n* `non-modifiable`: You can modify the retention policy\n only in a limited way: add a folder, lengthen the duration,\n retire the policy, change the disposition action\n or notification settings. You cannot perform other actions,\n such as deleting the assignment or shortening the\n policy duration. Use this type to ensure\n compliance with regulatory retention policies.',
      ),
      'status?': type("'active' | 'retired'").describe(
        'The status of the retention policy. The status of\na policy will be `active`, unless explicitly retired by an\nadministrator, in which case the status will be `retired`.\nOnce a policy has been retired, it cannot become\nactive again.',
      ),
      'created_by?': type(UserMiniSchema).and(
        type('unknown').describe(
          'A mini user object representing the user that\ncreated the retention policy.',
        ),
      ),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the retention policy object was created.'),
      'modified_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the retention policy object was last modified.'),
      'can_owner_extend_retention?': type('boolean').describe(
        'Determines if the owner of items under the policy\ncan extend the retention when the original\nretention duration is about to end.',
      ),
      'are_owners_notified?': type('boolean').describe(
        'Determines if owners and co-owners of items\nunder the policy are notified when\nthe retention duration is about to end.',
      ),
      'custom_notification_recipients?': type(UserMiniSchema)
        .array()
        .describe('A list of users notified when the retention policy duration is about to end.'),
      'assignment_counts?': type({
        'enterprise?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The number of enterprise assignments this policy has. The maximum value is 1.',
          ),
        'folder?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of folder assignments this policy has.'),
        'metadata_template?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of metadata template assignments this policy has.'),
      }).describe('Counts the retention policy assignments for each item type.'),
    }),
  )
  .describe(
    'A retention policy blocks permanent deletion of content\nfor a specified amount of time. Admins can create retention\npolicies and then later assign them to specific folders, metadata\ntemplates, or their entire enterprise.  To use this feature, you must\nhave the manage retention policies scope enabled\nfor your API key via your application management console.',
  )

export type RetentionPolicy = typeof RetentionPolicySchema.infer

export const RetentionPoliciesSchema = type(
  type({
    'entries?': type(RetentionPolicySchema)
      .array()
      .describe('A list in which each entry represents a retention policy object.'),
  }),
)
  .and(
    type({
      'limit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
        ),
      'next_marker?': type('string | null').describe(
        'The marker for the start of the next page of results.',
      ),
    }).describe('The part of an API response that describes marker\nbased pagination.'),
  )
  .describe('A list of retention policies.')

export type RetentionPolicies = typeof RetentionPoliciesSchema.infer

export const RetentionPolicyAssignmentSchema = type({
  id: type('string').describe('The unique identifier for a retention policy assignment.'),
  type: type("'retention_policy_assignment'").describe(
    'The value will always be `retention_policy_assignment`.',
  ),
  'retention_policy?': type(RetentionPolicyMiniSchema).and(
    type('unknown').describe(
      'A mini representation of a retention policy object\nthat has been assigned to the content.',
    ),
  ),
  'assigned_to?': type({
    'id?': type('string | null').describe(
      'The ID of the folder, enterprise, or metadata template\nthe policy is assigned to.\nSet to null or omit when type is set to enterprise.',
    ),
    'type?': type("'folder' | 'enterprise' | 'metadata_template'").describe(
      'The type of resource the policy is assigned to.',
    ),
  }).describe(
    'The `type` and `id` of the content that is under\nretention. The `type` can either be `folder`\n`enterprise`, or `metadata_template`.',
  ),
  'filter_fields?': type(
    type(
      type(
        type({
          'field?': type('string | null').describe('The metadata attribute key id.'),
          'value?': type('string | null').describe(
            'The metadata attribute field id. For value, only\nenum and multiselect types are supported.',
          ),
        }),
      ).or('null'),
    ).array(),
  )
    .or('null')
    .describe(
      'An array of field objects. Values are only returned if the `assigned_to`\ntype is `metadata_template`. Otherwise, the array is blank.',
    ),
  'assigned_by?': type(UserMiniSchema).and(
    type('unknown').describe(
      'A mini user object representing the user that\ncreated the retention policy assignment.',
    ),
  ),
  'assigned_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the retention policy assignment object was\ncreated.'),
  'start_date_field?': type('string').describe(
    "The date the retention policy assignment begins.\nIf the `assigned_to` type is `metadata_template`,\nthis field can be a date field's metadata attribute key id.",
  ),
}).describe(
  'A retention assignment represents a rule specifying\nthe files a retention policy retains.\nAssignments can retain files based on their folder or metadata,\nor hold all files in the enterprise.',
)

export type RetentionPolicyAssignment = typeof RetentionPolicyAssignmentSchema.infer

export const RetentionPolicyAssignmentsSchema = type(
  type({
    'entries?': type(RetentionPolicyAssignmentSchema)
      .array()
      .describe('A list of retention policy assignments.'),
  }),
)
  .and(
    type({
      'limit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
        ),
      'next_marker?': type('string | null').describe(
        'The marker for the start of the next page of results.',
      ),
    }).describe('The part of an API response that describes marker\nbased pagination.'),
  )
  .describe('A list of retention policy assignments.')

export type RetentionPolicyAssignments = typeof RetentionPolicyAssignmentsSchema.infer

export const RetentionPolicyMaxExtensionLengthRequestSchema = type(
  type("'none'").or(type('string').and(/^[1-9]\d*$/)),
)
  .or(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer % 1',
  )
  .describe(
    "The maximum extension length of the retention date.\nThis value specifies the duration in days for which\nthe retention date of the file under policy can be extended.\nIt can be specified only for the 'finite' policy type\nwhere the disposition action is 'permanently delete',\notherwise the server will return status 400.\nIf this value is 'none', it won't be possible to extend\nthe retention.",
  )

export type RetentionPolicyMaxExtensionLengthRequest =
  typeof RetentionPolicyMaxExtensionLengthRequestSchema.infer

export const SearchResultItemSchema = type(type(FileFullSchema).or(FolderFullSchema))
  .or(WebLinkSchema)
  .describe('An item in search results. This can be a file, folder, or web link.')

export type SearchResultItem = typeof SearchResultItemSchema.infer

export const SearchResultsSchema = type(
  type({
    'total_count?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'One greater than the offset of the last entry in the search results.\nThe total number of entries in the collection may be less than\n`total_count`.',
      ),
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for this search. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
      ),
    'offset?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter used.',
      ),
  }),
)
  .and(
    type({
      'type?': type("'search_results_items'").describe(
        'Specifies the response as search result items without shared links.',
      ),
      'entries?': type(SearchResultItemSchema)
        .array()
        .describe('The search results for the query provided.'),
    }),
  )
  .describe('A list of files, folders and web links that matched the search query.')

export type SearchResults = typeof SearchResultsSchema.infer

export const SearchResultWithSharedLinkItemSchema = type(type(FileFullSchema).or(FolderFullSchema))
  .or(WebLinkSchema)
  .describe(
    'An item in search results with a shared link. This can be a file, folder, or web link.',
  )

export type SearchResultWithSharedLinkItem = typeof SearchResultWithSharedLinkItemSchema.infer

export const SearchResultWithSharedLinkSchema = type({
  'accessible_via_shared_link?': type('string.url').describe(
    'The optional shared link through which the user has access to this\nitem. This value is only returned for items for which the user has\nrecently accessed the file through a shared link. For all other\nitems this value will return `null`.',
  ),
  'item?': type(SearchResultWithSharedLinkItemSchema).and(
    type('unknown').describe('The file, folder or web link that matched the\nsearch query.'),
  ),
  'type?': type('string').describe('The result type. The value is always `search_result`.'),
}).describe(
  'A single of files, folder or web link that matched the search query,\nincluding the additional information about the shared link through\nwhich the item has been shared with the user.\n\nThis response format is only returned when the\n`include_recent_shared_links` query parameter has been set to `true`.',
)

export type SearchResultWithSharedLink = typeof SearchResultWithSharedLinkSchema.infer

export const SearchResultsWithSharedLinksSchema = type(
  type({
    'total_count?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'One greater than the offset of the last entry in the search results.\nThe total number of entries in the collection may be less than\n`total_count`.',
      ),
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for this search. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
      ),
    'offset?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter used.',
      ),
  }),
)
  .and(
    type({
      'type?': type("'search_results_with_shared_links'").describe(
        'Specifies the response as search result items with shared links.',
      ),
      'entries?': type(SearchResultWithSharedLinkSchema)
        .array()
        .describe(
          'The search results for the query provided, including the\nadditional information about any shared links through\nwhich the item has been shared with the user.',
        ),
    }),
  )
  .describe(
    'A list of files, folders and web links that matched the search query,\nincluding the additional information about any shared links through\nwhich the item has been shared with the user.\n\nThis response format is only returned when the `include_recent_shared_links`\nquery parameter has been set to `true`.',
  )

export type SearchResultsWithSharedLinks = typeof SearchResultsWithSharedLinksSchema.infer

export const SearchResultsResponseSchema = type(SearchResultsSchema)
  .or(SearchResultsWithSharedLinksSchema)
  .describe('Search result from the content search endpoint.')

export type SearchResultsResponse = typeof SearchResultsResponseSchema.infer

export const SessionTerminationMessageSchema = type({
  'message?': type('string').describe('The unique identifier for the termination job status.'),
}).describe('A message informing about the\ntermination job status.')

export type SessionTerminationMessage = typeof SessionTerminationMessageSchema.infer

export const SharedLinkOtpAllowlistEntryWritableSchema = type({
  type: type("'email' | 'domain'").describe(
    'The kind of allowlist entry.\n\n* `email` - The entry matches a single email address.\n* `domain` - The entry matches every email address under the\n  given domain.',
  ),
  value: type('string').describe(
    'The value of the allowlist entry.\n\n* For `email` entries, the full email address (must contain `@`).\n* For `domain` entries, the bare domain (e.g. `example.com`).',
  ),
}).describe(
  'An entry used to write the OTP allowlist for a shared link. The entry can\nmatch either a specific email address or every email address that\nbelongs to a domain.',
)

export type SharedLinkOtpAllowlistEntryWritable =
  typeof SharedLinkOtpAllowlistEntryWritableSchema.infer

export const SharedLinkOtpWritableNoneSchema = type({
  mode: type("'none'").describe('Set to `none` to disable OTP enforcement for the shared link.'),
}).describe(
  'One-time-passcode (OTP) enforcement is turned off. The shared link is\naccessible without any one-time-passcode verification.',
)

export type SharedLinkOtpWritableNone = typeof SharedLinkOtpWritableNoneSchema.infer

export const SharedLinkOtpWritableOpenSchema = type({
  mode: type("'open'").describe(
    'Set to `open` to allow any anonymous recipient to request a\none-time-passcode to any email address.',
  ),
}).describe(
  'Any anonymous recipient can request a one-time-passcode to any email\naddress and access the shared link after verifying it. Collaborators\nand registered Box users access the link without being prompted.',
)

export type SharedLinkOtpWritableOpen = typeof SharedLinkOtpWritableOpenSchema.infer

export const SharedLinkOtpWritableAllowlistSchema = type({
  mode: type("'allowlist'").describe(
    'Set to `allowlist` to restrict OTP requests to emails matching an\nentry on the `allowlist`.',
  ),
  allowlist: type(type(SharedLinkOtpAllowlistEntryWritableSchema).array())
    .and(type('unknown[] <= 1000'))
    .describe(
      'The list of email and domain entries that are permitted to access the\nshared link when `mode` is `allowlist`. Anonymous users whose\nemail matches an entry can request and verify a one-time-passcode.\n\nProviding this field replaces the entire existing allowlist; passing\nan empty array clears all entries. Required when `mode` is `allowlist`.',
    ),
}).describe(
  'Anonymous recipients can request a one-time-passcode only when they\nenter an email that matches an entry on the `allowlist`.',
)

export type SharedLinkOtpWritableAllowlist = typeof SharedLinkOtpWritableAllowlistSchema.infer

export const SharedLinkOtpWritableSchema = type(
  type(SharedLinkOtpWritableNoneSchema).or(SharedLinkOtpWritableOpenSchema),
)
  .or(SharedLinkOtpWritableAllowlistSchema)
  .describe(
    'One-time-passcode (OTP) settings for a shared link. When OTP enforcement\nis enabled, anonymous users must verify their identity via a\none-time-passcode emailed to them before the shared link will grant\naccess.\n\nOTP can only be used with shared links that have an `access` level of\n`open`. Password protection and OTP cannot be enabled at the same time.',
  )

export type SharedLinkOtpWritable = typeof SharedLinkOtpWritableSchema.infer

export const ShieldInformationBarrierSchema = type({
  'id?': type('string').describe('The unique identifier for the shield information barrier.'),
  'type?': type("'shield_information_barrier'").describe(
    'The type of the shield information barrier.',
  ),
  'enterprise?': EnterpriseBaseSchema.describe(
    'The `type` and `id` of enterprise this barrier is under.',
  ),
  'status?': type("'draft' | 'pending' | 'disabled' | 'enabled' | 'invalid'").describe(
    'Status of the shield information barrier.',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO date time string when this\nshield information barrier object was created.'),
  'created_by?': UserBaseSchema.describe('The user who created this shield information barrier.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO date time string when this shield information barrier was updated.'),
  'updated_by?': UserBaseSchema.describe('The user that updated this shield information barrier.'),
  'enabled_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO date time string when this shield information barrier was enabled.'),
  'enabled_by?': type(UserBaseSchema).and(
    type('unknown').describe('The user that enabled this shield information barrier.'),
  ),
}).describe('A standard representation of a\nshield information barrier object.')

export type ShieldInformationBarrier = typeof ShieldInformationBarrierSchema.infer

export const ShieldInformationBarrierBaseSchema = type({
  'id?': type('string').describe('The unique identifier for the shield information barrier.'),
  'type?': type("'shield_information_barrier'").describe(
    'The type of the shield information barrier.',
  ),
}).describe('A base representation of a\nshield information barrier object.')

export type ShieldInformationBarrierBase = typeof ShieldInformationBarrierBaseSchema.infer

export const ShieldInformationBarrierReferenceSchema = type({
  'shield_information_barrier?': ShieldInformationBarrierBaseSchema,
}).describe('A shield information barrier reference for requests and responses.')

export type ShieldInformationBarrierReference = typeof ShieldInformationBarrierReferenceSchema.infer

export const ShieldInformationBarrierReportBaseSchema = type({
  'id?': type('string').describe(
    'The unique identifier for the shield information barrier report.',
  ),
  'type?': type("'shield_information_barrier_report'").describe(
    'The type of the shield information barrier report.',
  ),
}).describe('A base representation of a\nshield information barrier report object.')

export type ShieldInformationBarrierReportBase =
  typeof ShieldInformationBarrierReportBaseSchema.infer

export const ShieldInformationBarrierReportDetailsSchema = type({
  'details?': type({
    'folder_id?': type('string').describe('Folder ID for locating this report.'),
  }),
}).describe(
  'Indicates which folder the report\nfile is located and any errors when generating the report.',
)

export type ShieldInformationBarrierReportDetails =
  typeof ShieldInformationBarrierReportDetailsSchema.infer

export const ShieldInformationBarrierReportSchema = type(ShieldInformationBarrierReportBaseSchema)
  .and(
    type({
      'shield_information_barrier?': ShieldInformationBarrierReferenceSchema,
      'status?': type("'pending' | 'error' | 'done' | 'cancelled'").describe(
        'Status of the shield information report.',
      ),
      'details?': ShieldInformationBarrierReportDetailsSchema,
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'ISO date time string when this\nshield information barrier report object was created.',
      ),
      'created_by?': type(UserBaseSchema).and(
        type('unknown').describe('The user who created this shield information barrier report.'),
      ),
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('ISO date time string when this\nshield information barrier report was updated.'),
    }),
  )
  .describe('A standard representation\nof a shield information barrier report object.')

export type ShieldInformationBarrierReport = typeof ShieldInformationBarrierReportSchema.infer

export const ShieldInformationBarrierReportsSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('string | null').describe(
      'The marker for the start of the next page of results.',
    ),
  }).describe('The part of an API response that describes marker\nbased pagination.'),
)
  .and(
    type({
      'entries?': type(ShieldInformationBarrierReportSchema)
        .array()
        .describe('A list of shield information\nbarrier reports.'),
    }),
  )
  .describe('A list of shield barrier reports.')

export type ShieldInformationBarrierReports = typeof ShieldInformationBarrierReportsSchema.infer

export const ShieldInformationBarriersSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('string | null').describe(
      'The marker for the start of the next page of results.',
    ),
  }).describe('The part of an API response that describes marker\nbased pagination.'),
)
  .and(
    type({
      'entries?': type(ShieldInformationBarrierSchema)
        .array()
        .describe('A list of shield information barrier objects.'),
    }),
  )
  .describe('List of Shield Information Barrier objects.')

export type ShieldInformationBarriers = typeof ShieldInformationBarriersSchema.infer

export const ShieldInformationBarrierSegmentSchema = type({
  'id?': type('string').describe(
    'The unique identifier for the shield information barrier segment.',
  ),
  'type?': type("'shield_information_barrier_segment'").describe(
    'The type of the shield information barrier segment.',
  ),
  'shield_information_barrier?': ShieldInformationBarrierBaseSchema,
  'name?': type('string').describe('Name of the shield information barrier segment.'),
  'description?': type('string').describe('Description of the shield information barrier segment.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO date time string when this shield information\nbarrier object was created.'),
  'created_by?': type(UserBaseSchema).and(
    type('unknown').describe('The user who created this shield information barrier segment.'),
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO date time string when this\nshield information barrier segment was updated.'),
  'updated_by?': type(UserBaseSchema).and(
    type('unknown').describe('The user that updated this shield information barrier segment.'),
  ),
}).describe('A shield information barrier segment object.')

export type ShieldInformationBarrierSegment = typeof ShieldInformationBarrierSegmentSchema.infer

export const ShieldInformationBarrierSegmentMemberBaseSchema = type({
  'id?': type('string').describe(
    'The unique identifier for the\nshield information barrier segment member.',
  ),
  'type?': type("'shield_information_barrier_segment_member'").describe(
    'The type of the shield information barrier segment member.',
  ),
}).describe('A base representation of a\nshield information barrier segment member object.')

export type ShieldInformationBarrierSegmentMemberBase =
  typeof ShieldInformationBarrierSegmentMemberBaseSchema.infer

export const ShieldInformationBarrierSegmentMemberMiniSchema = type(
  ShieldInformationBarrierSegmentMemberBaseSchema,
)
  .and(
    type({
      'user?': type(UserBaseSchema).and(
        type('unknown').describe(
          'The `type` and `id` of the requested shield information barrier segment member.',
        ),
      ),
    }),
  )
  .describe('A mini representation of a\nshield information barrier segment member object.')

export type ShieldInformationBarrierSegmentMemberMini =
  typeof ShieldInformationBarrierSegmentMemberMiniSchema.infer

export const ShieldInformationBarrierSegmentMemberSchema = type(
  ShieldInformationBarrierSegmentMemberMiniSchema,
)
  .and(
    type({
      'shield_information_barrier?': ShieldInformationBarrierBaseSchema,
      'shield_information_barrier_segment?': type({
        'id?': type('string').describe(
          'The ID reference of the requesting\nshield information barrier segment.',
        ),
        'type?': type("'shield_information_barrier_segment'").describe(
          'The type of the shield information barrier segment.',
        ),
      }).describe('The `type` and `id` of the requested\nshield information barrier segment.'),
      'user?': type(UserBaseSchema).and(
        type('unknown').describe(
          'The `type` and `id` of the requested shield information barrier segment member.',
        ),
      ),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('ISO date time string when this shield\ninformation barrier object was created.'),
      'created_by?': type(UserBaseSchema).and(
        type('unknown').describe(
          'The user who created this shield information barrier segment member.',
        ),
      ),
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'ISO date time string when this\nshield information barrier segment Member was updated.',
      ),
      'updated_by?': type(UserBaseSchema).and(
        type('unknown').describe(
          'The user that updated this shield information barrier segment Member.',
        ),
      ),
    }),
  )
  .describe('A standard representation of a\nshield information barrier segment member object.')

export type ShieldInformationBarrierSegmentMember =
  typeof ShieldInformationBarrierSegmentMemberSchema.infer

export const ShieldInformationBarrierSegmentMembersSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('string | null').describe(
      'The marker for the start of the next page of results.',
    ),
  }).describe('The part of an API response that describes marker\nbased pagination.'),
)
  .and(
    type({
      'entries?': type(ShieldInformationBarrierSegmentMemberSchema)
        .array()
        .describe('A list of shield information\nbarrier segment members.'),
    }),
  )
  .describe('List of Shield Information Barrier Member objects.')

export type ShieldInformationBarrierSegmentMembers =
  typeof ShieldInformationBarrierSegmentMembersSchema.infer

export const ShieldInformationBarrierSegmentRestrictionBaseSchema = type({
  'type?': type("'shield_information_barrier_segment_restriction'").describe(
    'Shield information barrier segment restriction.',
  ),
  'id?': type('string').describe(
    'The unique identifier for the\nshield information barrier segment restriction.',
  ),
  shield_information_barrier_segment: 'unknown',
  restricted_segment: 'unknown',
}).describe(
  'A base representation of\na segment restriction object for\nthe shield information barrier.',
)

export type ShieldInformationBarrierSegmentRestrictionBase =
  typeof ShieldInformationBarrierSegmentRestrictionBaseSchema.infer

export const ShieldInformationBarrierSegmentRestrictionMiniSchema = type(
  ShieldInformationBarrierSegmentRestrictionBaseSchema,
)
  .and(
    type({
      'shield_information_barrier_segment?': type({
        'id?': type('string').describe(
          'The ID reference of the\nrequesting shield information barrier segment.',
        ),
        'type?': type("'shield_information_barrier_segment'").describe(
          'The type of the shield information barrier segment.',
        ),
      }).describe('The `type` and `id` of the\nrequested shield information barrier segment.'),
      'restricted_segment?': type({
        'id?': type('string').describe(
          'The ID reference of the\nrestricted shield information barrier segment.',
        ),
        'type?': type("'shield_information_barrier_segment'").describe(
          'The type of the shield information segment.',
        ),
      }).describe('The `type` and `id` of the\nrestricted shield information barrier segment.'),
    }),
  )
  .describe(
    'A mini representation of\na segment restriction object for\nthe shield information barrier.',
  )

export type ShieldInformationBarrierSegmentRestrictionMini =
  typeof ShieldInformationBarrierSegmentRestrictionMiniSchema.infer

export const ShieldInformationBarrierSegmentRestrictionSchema = type(
  ShieldInformationBarrierSegmentRestrictionMiniSchema,
)
  .and(
    type({
      'shield_information_barrier?': ShieldInformationBarrierBaseSchema,
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'ISO date time string when this\nshield information barrier\nSegment Restriction object was created.',
      ),
      'created_by?': type(UserBaseSchema).and(
        type('unknown').describe(
          'The user who created this shield information barrier segment Restriction.',
        ),
      ),
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'ISO date time string when this\nshield information barrier segment\nRestriction was updated.',
      ),
      'updated_by?': type(UserBaseSchema).and(
        type('unknown').describe(
          'The user that updated this shield information barrier segment Restriction.',
        ),
      ),
    }),
  )
  .describe(
    'A standard representation of a\nsegment restriction of a shield information barrier\nobject.',
  )

export type ShieldInformationBarrierSegmentRestriction =
  typeof ShieldInformationBarrierSegmentRestrictionSchema.infer

export const ShieldInformationBarrierSegmentRestrictionsSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('string | null').describe(
      'The marker for the start of the next page of results.',
    ),
  }).describe('The part of an API response that describes marker\nbased pagination.'),
)
  .and(
    type({
      'entries?': type(ShieldInformationBarrierSegmentRestrictionSchema)
        .array()
        .describe('A list of shield information barrier\nsegment restriction objects.'),
    }),
  )
  .describe('List of shield information barrier segment restriction objects.')

export type ShieldInformationBarrierSegmentRestrictions =
  typeof ShieldInformationBarrierSegmentRestrictionsSchema.infer

export const ShieldInformationBarrierSegmentsSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('string | null').describe(
      'The marker for the start of the next page of results.',
    ),
  }).describe('The part of an API response that describes marker\nbased pagination.'),
)
  .and(
    type({
      'entries?': type(ShieldInformationBarrierSegmentSchema)
        .array()
        .describe('A list of shield information barrier\nsegments.'),
    }),
  )
  .describe('List of Shield Information Barrier Segment objects.')

export type ShieldInformationBarrierSegments = typeof ShieldInformationBarrierSegmentsSchema.infer

export const SignRequestPrefillTagSchema = type({
  'document_tag_id?': type('string | null').describe(
    'This references the ID of a specific tag contained in a file of the signature request.',
  ),
  'text_value?': type('string | null').describe('Text prefill value.'),
  'checkbox_value?': type('boolean | null').describe('Checkbox prefill value.'),
  'date_value?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('Date prefill value.'),
}).describe(
  'Prefill tags are used to prefill placeholders with signer input data. Only\none value field can be included.',
)

export type SignRequestPrefillTag = typeof SignRequestPrefillTagSchema.infer

export const SignRequestBaseSchema = type({
  'is_document_preparation_needed?': type('boolean').describe(
    'Indicates if the sender should receive a `prepare_url` in the response to complete document preparation using the UI.',
  ),
  'redirect_url?': type('string | null').describe(
    'When specified, the signature request will be redirected to this url when a document is signed.',
  ),
  'declined_redirect_url?': type('string | null').describe(
    'The uri that a signer will be redirected to after declining to sign a document.',
  ),
  'are_text_signatures_enabled?': type('boolean').describe(
    'Disables the usage of signatures generated by typing (text).',
  ),
  'email_subject?': type('string | null').describe(
    'Subject of sign request email. This is cleaned by sign request. If this field is not passed, a default subject will be used.',
  ),
  'email_message?': type('string | null').describe(
    'Message to include in sign request email. The field is cleaned through sanitization of specific characters. However, some html tags are allowed. Links included in the message are also converted to hyperlinks in the email. The message may contain the following html tags including `a`, `abbr`, `b`, `blockquote`, `code`, `em`, `i`, `ul`, `li`, `ol`, and `strong`. Be aware that when the text to html ratio is too high, the email may end up in spam filters. Custom styles on these tags are not allowed. If this field is not passed, a default message will be used.',
  ),
  'are_reminders_enabled?': type('boolean').describe(
    'Reminds signers to sign a document on day 3, 8, 13 and 18. Reminders are only sent to outstanding signers.',
  ),
  'name?': type('string').describe('Name of the signature request.'),
  'prefill_tags?': type(SignRequestPrefillTagSchema)
    .array()
    .describe(
      "When a document contains sign-related tags in the content, you can prefill them using this `prefill_tags` by referencing the 'id' of the tag as the `external_id` field of the prefill tag.",
    ),
  'days_valid?': type('number.integer >= 0 & number.integer <= 730 | null').describe(
    'Set the number of days after which the created signature request will automatically expire if not completed. By default, we do not apply any expiration date on signature requests, and the signature request does not expire.',
  ),
  'external_id?': type('string | null').describe(
    'This can be used to reference an ID in an external system that the sign request is related to.',
  ),
  'template_id?': type('string | null').describe(
    'When a signature request is created from a template this field will indicate the id of that template.',
  ),
  'external_system_name?': type('string | null').describe(
    'Used as an optional system name to appear in the signature log next to the signers who have been assigned the `embed_url_external_id`.',
  ),
  'request_flow?': type('string | null').describe(
    'The flow type of the sign request. Values can include `standard` or `cfr11`.\nWhen not specified during creation, a default is chosen based on admin settings.',
  ),
}).describe('A standard representation of a signature request object.')

export type SignRequestBase = typeof SignRequestBaseSchema.infer

export const SignRequestSignerVerificationMethodLoginSchema = type({
  type: type("'login'").describe('The type of verification method.'),
}).describe(
  'When used as a verification method the signer will need to \nlog in to a Box account before signing the request. If the \nsigner does not have an existing account, they will have the \noption to create a free Box account.',
)

export type SignRequestSignerVerificationMethodLogin =
  typeof SignRequestSignerVerificationMethodLoginSchema.infer

export const SignRequestSignerVerificationMethodPhoneSMSSchema = type({
  type: type("'phone'").describe('The type of verification method.'),
  phone_number: type('string').describe('The phone number to where the message will be sent.'),
}).describe(
  'When used as a verification method, prior to signing the document, \nthe signer will have to verify themselves using two-factor \nauthentication by receiving an SMS message on their phone.',
)

export type SignRequestSignerVerificationMethodPhoneSMS =
  typeof SignRequestSignerVerificationMethodPhoneSMSSchema.infer

export const SignRequestSignerVerificationMethodCacPivSchema = type({
  type: type("'cac_piv'").describe('The type of verification method.'),
}).describe(
  'The verification method to be used when user has to verify themselves using a CAC/PIV smart-card.',
)

export type SignRequestSignerVerificationMethodCacPiv =
  typeof SignRequestSignerVerificationMethodCacPivSchema.infer

export const SignRequestSignerVerificationMethodSchema = type(
  type(SignRequestSignerVerificationMethodLoginSchema).or(
    SignRequestSignerVerificationMethodPhoneSMSSchema,
  ),
)
  .or(SignRequestSignerVerificationMethodCacPivSchema)
  .describe(
    'A verification method for a signer in a Sign Request. \nThis property can be used instead of the `login_required` and `verification_phone_number` properties.\nIf this property is used, the `login_required` and `verification_phone_number` properties will be ignored.',
  )

export type SignRequestSignerVerificationMethod =
  typeof SignRequestSignerVerificationMethodSchema.infer

export const SignRequestCreateSignerSchema = type({
  'email?': type('string | null').describe(
    'Email address of the signer.\nThe email address of the signer is required when making signature requests, except when using templates that are configured to include emails.',
  ),
  'role?': type("'signer' | 'approver' | 'final_copy_reader'").describe(
    'Defines the role of the signer in the signature request. A `signer`\nmust sign the document and an `approver` must approve the document. A\n`final_copy_reader` only receives the final signed document and signing\nlog.',
  ),
  'is_in_person?': type('boolean').describe(
    'Used in combination with an embed URL for a sender. After the\nsender signs, they are redirected to the next `in_person` signer.',
  ),
  'order?': type('number.integer >= 0').describe('Order of the signer.'),
  'embed_url_external_user_id?': type('string | null').describe(
    'User ID for the signer in an external application responsible\nfor authentication when accessing the embed URL.',
  ),
  'redirect_url?': type('string | null').describe(
    'The URL that a signer will be redirected\nto after signing a document. Defining this URL\noverrides default or global redirect URL\nsettings for a specific signer.\nIf no declined redirect URL is specified,\nthis URL will be used for decline actions as well.',
  ),
  'declined_redirect_url?': type('string | null').describe(
    'The URL that a signer will be redirect\nto after declining to sign a document.\nDefining this URL overrides default or global\ndeclined redirect URL settings for a specific signer.',
  ),
  'login_required?': type('boolean | null').describe(
    'If set to true, the signer will need to log in to a Box account\nbefore signing the request. If the signer does not have\nan existing account, they will have the option to create\na free Box account.',
  ),
  'verification_phone_number?': type('string | null').describe(
    'If set, this phone number will be used to verify the signer\nvia two-factor authentication before they are able to sign the document.\nCannot be selected in combination with `login_required`.',
  ),
  'password?': type('string | null').describe(
    'If set, the signer is required to enter the password before they are able\nto sign a document. This field is write only.',
  ),
  'signer_group_id?': type('string | null').describe(
    'If set, signers who have the same value will be assigned to the same input and to the same signer group.\nA signer group is not a Box Group. It is an entity that belongs to a Sign Request and can only be\nused/accessed within this Sign Request. A signer group is expected to have more than one signer.\nIf the provided value is only used for one signer, this value will be ignored and request will be handled\nas it was intended for an individual signer. The value provided can be any string and only used to\ndetermine which signers belongs to same group. A successful response will provide a generated UUID value\ninstead for signers in the same signer group.',
  ),
  'suppress_notifications?': type('boolean | null').describe(
    'If true, no emails about the sign request are sent.\nThe `embed_url_external_user_id` parameter is required when using\n`suppress_notifications` for a signer.',
  ),
  'language?': type('string | null').describe(
    'The language of the user, formatted in modified version of the\n[ISO 639-1](https://developer.box.com/guides/api-calls/language-codes) format.',
  ),
  'verification_method?': type(SignRequestSignerVerificationMethodSchema)
    .or(
      type(type({ '+': 'reject' }))
        .or('null')
        .describe('The definition for a null schema type in OpenAPI `3.0`.'),
    )
    .describe('The verification method for the signer.'),
}).describe('The schema for a Signer object used in\nfor creating a Box Sign request object.')

export type SignRequestCreateSigner = typeof SignRequestCreateSignerSchema.infer

export const SignRequestSignerInputEmailValidationSchema = type({
  validation_type: type("'email'").describe('Validates that the text input is an email address.'),
}).describe(
  'Specifies the formatting rules that signers must follow for text field inputs.\nIf set, this validation is mandatory.',
)

export type SignRequestSignerInputEmailValidation =
  typeof SignRequestSignerInputEmailValidationSchema.infer

export const SignRequestSignerInputCustomValidationSchema = type({
  validation_type: type("'custom'").describe(
    'Defines the validation format for the text input as custom.\nA custom regular expression is used for validation.',
  ),
  custom_regex: type('string | null').describe('Regular expression used for validation.'),
  custom_error_message: type('string | null').describe(
    'Error message shown if input fails custom regular expression validation.',
  ),
}).describe(
  'Specifies the custom validation rules for a text field input by the signer.\nIf set, this validation is mandatory.',
)

export type SignRequestSignerInputCustomValidation =
  typeof SignRequestSignerInputCustomValidationSchema.infer

export const SignRequestSignerInputZIPValidationSchema = type({
  validation_type: type("'zip'").describe('Validates that the text input is a ZIP code.'),
}).describe(
  'Specifies the validation rules for a text field input by the signer.\nIf set, this validation is mandatory.',
)

export type SignRequestSignerInputZIPValidation =
  typeof SignRequestSignerInputZIPValidationSchema.infer

export const SignRequestSignerInputZIP4ValidationSchema = type({
  validation_type: type("'zip_4'").describe('Validates that the text input is a ZIP+4 code.'),
}).describe(
  'Specifies the validation rules for a text field input by the signer.\nIf set, this validation is mandatory.',
)

export type SignRequestSignerInputZIP4Validation =
  typeof SignRequestSignerInputZIP4ValidationSchema.infer

export const SignRequestSignerInputZIPJPValidationSchema = type({
  validation_type: type("'zip_jp'").describe(
    'Validates that the text input is a Japanese ZIP code.',
  ),
}).describe(
  'Specifies the validation rules for a text field input by the signer.\nIf set, this validation is mandatory.',
)

export type SignRequestSignerInputZIPJPValidation =
  typeof SignRequestSignerInputZIPJPValidationSchema.infer

export const SignRequestSignerInputSSNValidationSchema = type({
  validation_type: type("'ssn'").describe(
    'Validates that the text input is a Social Security Number (SSN).',
  ),
}).describe(
  'Specifies the validation rules for a text field input by the signer.\nIf set, this validation is mandatory.',
)

export type SignRequestSignerInputSSNValidation =
  typeof SignRequestSignerInputSSNValidationSchema.infer

export const SignRequestSignerInputNumberWithPeriodValidationSchema = type({
  'validation_type?': type("'number_with_period'").describe(
    'Validates that the text input uses a number format with a period as the decimal separator (for example, 1.23).',
  ),
}).describe(
  'Specifies the number with period formatting rules for a text field input by the signer.\nIf set, this validation is mandatory.',
)

export type SignRequestSignerInputNumberWithPeriodValidation =
  typeof SignRequestSignerInputNumberWithPeriodValidationSchema.infer

export const SignRequestSignerInputNumberWithCommaValidationSchema = type({
  'validation_type?': type("'number_with_comma'").describe(
    'Validates that the text input uses a number format with a comma as the decimal separator (for example, 1,23).',
  ),
}).describe(
  'Specifies the number with comma formatting rules for a text field input by the signer.\nIf set, this validation is mandatory.',
)

export type SignRequestSignerInputNumberWithCommaValidation =
  typeof SignRequestSignerInputNumberWithCommaValidationSchema.infer

export const SignRequestSignerInputDateISOValidationSchema = type({
  'validation_type?': type("'date_iso'").describe(
    'Validates that the text input uses the ISO date format `YYYY-MM-DD`.',
  ),
}).describe(
  'Specifies the ISO date formatting rules for a text field input by the signer. \nIf set, this validation is mandatory. \nThe date format follows `YYYY-MM-DD` pattern.',
)

export type SignRequestSignerInputDateISOValidation =
  typeof SignRequestSignerInputDateISOValidationSchema.infer

export const SignRequestSignerInputDateUSValidationSchema = type({
  'validation_type?': type("'date_us'").describe(
    'Validates that the text input uses the US date format `MM/DD/YYYY`.',
  ),
}).describe(
  'Specifies the US date formatting rules for a text field input by the signer. \nIf set, this validation is mandatory. \nThe date format follows `MM/DD/YYYY` pattern.',
)

export type SignRequestSignerInputDateUSValidation =
  typeof SignRequestSignerInputDateUSValidationSchema.infer

export const SignRequestSignerInputDateEUValidationSchema = type({
  'validation_type?': type("'date_eu'").describe(
    'Validates that the text input uses the European date format `DD/MM/YYYY`.',
  ),
}).describe(
  'Specifies the date formatting rules used in Europe for a text field input by the signer. \nIf set, this validation is mandatory. \nThe date format follows `DD/MM/YYYY` pattern.',
)

export type SignRequestSignerInputDateEUValidation =
  typeof SignRequestSignerInputDateEUValidationSchema.infer

export const SignRequestSignerInputDateAsiaValidationSchema = type({
  'validation_type?': type("'date_asia'").describe(
    'Validates that the text input uses the Asian date format `YYYY/MM/DD`.',
  ),
}).describe(
  'Specifies the date formatting rules used in Asia for a text field input by the signer. \nIf set, this validation is mandatory. \nThe date format follows `YYYY/MM/DD` pattern.',
)

export type SignRequestSignerInputDateAsiaValidation =
  typeof SignRequestSignerInputDateAsiaValidationSchema.infer

export const SignRequestSignerInputValidationSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(SignRequestSignerInputEmailValidationSchema).or(
                      SignRequestSignerInputCustomValidationSchema,
                    ),
                  ).or(SignRequestSignerInputZIPValidationSchema),
                ).or(SignRequestSignerInputZIP4ValidationSchema),
              ).or(SignRequestSignerInputZIPJPValidationSchema),
            ).or(SignRequestSignerInputSSNValidationSchema),
          ).or(SignRequestSignerInputNumberWithPeriodValidationSchema),
        ).or(SignRequestSignerInputNumberWithCommaValidationSchema),
      ).or(SignRequestSignerInputDateISOValidationSchema),
    ).or(SignRequestSignerInputDateUSValidationSchema),
  ).or(SignRequestSignerInputDateEUValidationSchema),
)
  .or(SignRequestSignerInputDateAsiaValidationSchema)
  .describe(
    'Specifies the formatting rules that signers must follow for text field inputs.\nIf set, this validation is mandatory. \nThe format can be selected from a predefined list of options (e.g., email, phone number, date) or\ndefined using a custom regular expression.',
  )

export type SignRequestSignerInputValidation = typeof SignRequestSignerInputValidationSchema.infer

export const SignRequestSignerInputSchema = type(SignRequestPrefillTagSchema)
  .and(
    type({
      'type?': type("'signature' | 'date' | 'text' | 'checkbox' | 'radio' | 'dropdown'").describe(
        'Type of input.',
      ),
      'content_type?': type(
        "'signature' | 'initial' | 'stamp' | 'date' | 'checkbox' | 'text' | 'full_name' | 'first_name' | 'last_name' | 'company' | 'title' | 'email' | 'attachment' | 'radio' | 'dropdown'",
      ).describe('Content type of input.'),
      'page_index?': type('number.integer').describe('Index of page that the input is on.'),
      'read_only?': type('boolean').describe(
        'Indicates whether this input is read-only (cannot be modified by signers).',
      ),
      'validation?': type(SignRequestSignerInputValidationSchema)
        .or(
          type(type({ '+': 'reject' }))
            .or('null')
            .describe('The definition for a null schema type in OpenAPI `3.0`.'),
        )
        .describe(
          'Specifies the formatting rules that signers must follow for text field inputs.\nIf set, this validation is mandatory.',
        ),
      'reason?': type('string | null').describe(
        "The reason for the signer's input, applicable to signature or initial content types\nin a `cfr11` request flow. The value is `null` when not applicable.",
      ),
      'is_validated?': type('boolean | null').describe(
        "Indicates whether the signer's input has been validated through re-authentication.\nApplicable only for signature or initial content types in a `cfr11` request flow.\nThe value is `null` for standard request flows or non-applicable input types.",
      ),
    }),
  )
  .describe('Input created by a Signer on a Sign Request.')

export type SignRequestSignerInput = typeof SignRequestSignerInputSchema.infer

export const SignRequestSignerAttachmentSchema = type({
  'id?': type('string | null').describe('Identifier of the attachment file.'),
  'name?': type('string | null').describe('Display name of the attachment file.'),
}).describe('Metadata describing a file uploaded by a signer as an attachment.')

export type SignRequestSignerAttachment = typeof SignRequestSignerAttachmentSchema.infer

export const SignRequestSignerSchema = type(SignRequestCreateSignerSchema)
  .and(
    type({
      'has_viewed_document?': type('boolean').describe(
        'Set to `true` if the signer views the document.',
      ),
      'signer_decision?': type(
        type({
          'type?': type("'signed' | 'declined'").describe('Type of decision made by the signer.'),
          'finalized_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Date and Time that the decision was made.'),
          'additional_info?': type('string | null').describe(
            'Additional info about the decision, such as the decline reason from the signer.',
          ),
        }),
      )
        .or('null')
        .describe('Final decision made by the signer.'),
      'inputs?': type(SignRequestSignerInputSchema).array(),
      'embed_url?': type('string | null').describe('URL to direct a signer to for signing.'),
      'iframeable_embed_url?': type('string | null').describe(
        'This URL is specifically designed for\nsigning documents within an HTML `iframe` tag.\nIt will be returned in the response\nonly if the `embed_url_external_user_id`\nparameter was passed in the\n`create Box Sign request` call.',
      ),
      'attachments?': type(type(SignRequestSignerAttachmentSchema).array())
        .or('null')
        .describe('Attachments that the signer uploaded.'),
    }),
  )
  .describe('The schema for a Signer object used\non the body of a Box Sign request object.')

export type SignRequestSigner = typeof SignRequestSignerSchema.infer

export const SignRequestSchema = type(SignRequestBaseSchema)
  .and(
    type({
      'type?': type("'sign-request'").describe('The value will always be `sign-request`.'),
      'source_files?': type(FileBaseSchema)
        .array()
        .describe(
          'List of files to create a signing document from. This is currently limited to ten files. Only the ID and type fields are required for each file.',
        ),
      'signers?': type(SignRequestSignerSchema)
        .array()
        .describe('Array of signers for the signature request.'),
      'signature_color?': type('string | null').describe(
        'Force a specific color for the signature (blue, black, or red).',
      ),
      'id?': type('string').describe('Box Sign request ID.'),
      'prepare_url?': type('string | null').describe(
        'This URL is returned if `is_document_preparation_needed` is\nset to `true` in the request. The parameter is used to prepare\nthe signature request\nusing the UI. The signature request is not\nsent until the preparation\nphase is complete.',
      ),
      'signing_log?': type(FileMiniSchema).and(
        type('unknown').describe(
          'Reference to a file that holds a log of all signer activity for\nthe request.',
        ),
      ),
      'status?': type(
        "'converting' | 'created' | 'sent' | 'viewed' | 'signed' | 'cancelled' | 'declined' | 'error' | 'error_converting' | 'error_sending' | 'expired' | 'finalizing' | 'error_finalizing'",
      ).describe('Describes the status of the signature request.'),
      'sign_files?': type({
        'files?': type(FileMiniSchema).array(),
        'is_ready_for_download?': type('boolean').describe(
          'Indicates whether the `sign_files` documents are processing\nand the PDFs may be out of date. A change to any document\nrequires processing on all `sign_files`. We\nrecommended waiting until processing is finished\n(and this value is true) before downloading the PDFs.',
        ),
      }).describe(
        'List of files that will be signed, which are copies of the original\nsource files. A new version of these files are created as signers sign\nand can be downloaded at any point in the signing process.',
      ),
      'auto_expire_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'Uses `days_valid` to calculate the date and time, in GMT, the sign request will expire if unsigned.',
        ),
      'parent_folder?': type(FolderMiniSchema).and(
        type('unknown').describe(
          'The destination folder to place final, signed document and signing\nlog.\n\nWhen this value was not passed in when the signature request was\ncreated, then we will use a default folder which is either the parent\nfolder of the first source file in the payload if we have the permission\nto upload to that folder or a folder called "My Sign Requests".',
        ),
      ),
      'collaborator_level?': type('string | null').describe(
        'The collaborator level of the user to the sign request. Values can include "owner", "editor", and "viewer".',
      ),
      'short_id?': type('string').describe('Short identifier for the sign request.'),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Timestamp marking when the sign request was created.'),
      'finished_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Timestamp indicating when all signing actions completed.'),
      'error_code?': type('string | null').describe(
        'When the sign request is in an error state, identifies the specific\nreason. Null when no error code applies.',
      ),
      'sender_email?': type('string | null').describe(
        'The email address of the sender of the sign request.',
      ),
      'sender_id?': type('number.integer | null').describe(
        'The user ID of the sender of the sign request.',
      ),
    }),
  )
  .describe('A Box Sign request object.')

export type SignRequest = typeof SignRequestSchema.infer

export const SignRequestCancelRequestSchema = type({
  'reason?': type('string').describe('An optional reason for cancelling the sign request.'),
}).describe('Request body for cancelling a sign request.')

export type SignRequestCancelRequest = typeof SignRequestCancelRequestSchema.infer

export const SignRequestCreateRequestSchema = type(SignRequestBaseSchema)
  .and(
    type({
      'source_files?': type(type(type(FileBaseSchema).array()).and(type('unknown[] <= 10')))
        .or('null')
        .describe(
          'List of files to create a signing document from. This is currently limited to ten files. Only the ID and type fields are required for each file.',
        ),
      'signature_color?': type("'blue' | 'black' | 'red' | null").describe(
        'Force a specific color for the signature (blue, black, or red).',
      ),
      'signers?': type(SignRequestCreateSignerSchema)
        .array()
        .describe(
          'Array of signers for the signature request. 35 is the\nmax number of signers permitted.\n\n**Note**: It may happen that some signers belong to conflicting [segments](https://developer.box.com/reference/resources/shield-information-barrier-segment-member) (user groups).\nThis means that due to the security policies, users are assigned to segments to prevent exchanges or communication that could lead to ethical conflicts.\nIn such a case, an attempt to send the sign request will result in an error.\n\nRead more about [segments and ethical walls](https://support.box.com/hc/en-us/articles/9920431507603-Understanding-Information-Barriers#h_01GFVJEHQA06N7XEZ4GCZ9GFAQ).',
        ),
      'parent_folder?': type(FolderMiniSchema).and(
        type('unknown').describe(
          'The destination folder to place final, signed document and signing\nlog. Only `ID` and `type` fields are required. The root folder,\nfolder ID `0`, cannot be used and can also not be null.\n\nWhen this value is not passed in when the signature request, then\nwe will use a default folder which is either the parent folder of\nthe first source file in the payload if we have the permission to\nupload to that folder or a folder called "My Sign Requests".',
        ),
      ),
    }),
  )
  .describe('Creates a Box Sign request object.')

export type SignRequestCreateRequest = typeof SignRequestCreateRequestSchema.infer

export const SignRequestsSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('string | null').describe(
      'The marker for the start of the next page of results.',
    ),
  }).describe('The part of an API response that describes marker\nbased pagination.'),
)
  .and(
    type({ 'entries?': type(SignRequestSchema).array().describe('A list of Box Sign requests.') }),
  )
  .describe(
    'A standard representation of a signature request, as returned from any Box Sign\nAPI endpoints by default.',
  )

export type SignRequests = typeof SignRequestsSchema.infer

export const TemplateSignerInputSchema = type(SignRequestPrefillTagSchema)
  .and(
    type({
      'type?': type(
        "'signature' | 'date' | 'text' | 'checkbox' | 'attachment' | 'radio' | 'dropdown'",
      ).describe('Type of input.'),
      'content_type?': type(
        "'signature' | 'initial' | 'stamp' | 'date' | 'checkbox' | 'text' | 'full_name' | 'first_name' | 'last_name' | 'company' | 'title' | 'email' | 'attachment' | 'radio' | 'dropdown'",
      ).describe('Content type of input.'),
      'is_required?': type('boolean').describe('Whether or not the input is required.'),
      'page_index?': type('number.integer').describe('Index of page that the input is on.'),
      'document_id?': type('string | null').describe('Document identifier.'),
      'dropdown_choices?': type('string[] | null').describe(
        'When the input is of the type `dropdown` this\nvalues will be filled with all the\ndropdown options.',
      ),
      'group_id?': type('string | null').describe(
        'When the input is of type `radio` they can be\ngrouped to gather with this identifier.',
      ),
      'coordinates?': type({
        'x?': type('number').describe(
          'Relative x coordinate to the page the input is on, ranging from 0 to 1.',
        ),
        'y?': type('number').describe(
          'Relative y coordinate to the page the input is on, ranging from 0 to 1.',
        ),
      }).describe('Where the input is located on a page.'),
      'dimensions?': type({
        'width?': type('number').describe(
          'Relative width to the page the input is on, ranging from 0 to 1.',
        ),
        'height?': type('number').describe(
          'Relative height to the page the input is on, ranging from 0 to 1.',
        ),
      }).describe('The size of the input.'),
      'label?': type('string | null').describe(
        'The label field is used especially for text, attachment, radio, and checkbox type inputs.',
      ),
      'read_only?': type('boolean').describe(
        'Indicates whether this input is read-only (cannot be modified by signers).',
      ),
      'validation?': type(SignRequestSignerInputValidationSchema)
        .or(
          type(type({ '+': 'reject' }))
            .or('null')
            .describe('The definition for a null schema type in OpenAPI `3.0`.'),
        )
        .describe(
          'Specifies the formatting rules that signers must follow for text field inputs.\nIf set, this validation is mandatory.',
        ),
    }),
  )
  .describe('Input created by a Signer on a Template.')

export type TemplateSignerInput = typeof TemplateSignerInputSchema.infer

export const TemplateSignerVerificationMethodLoginSchema = type({
  type: type("'login'").describe('The type of verification method.'),
}).describe(
  'When used as a verification method the signer will need to \nlog in to a Box account before signing the request. If the \nsigner does not have an existing account, they will have the \noption to create a free Box account.',
)

export type TemplateSignerVerificationMethodLogin =
  typeof TemplateSignerVerificationMethodLoginSchema.infer

export const TemplateSignerVerificationMethodPhoneSMSSchema = type({
  type: type("'phone'").describe('The type of verification method.'),
}).describe(
  'When used as a verification method, prior to signing the document, \nthe signer will have to verify themselves using two-factor \nauthentication by receiving an SMS message on their phone.',
)

export type TemplateSignerVerificationMethodPhoneSMS =
  typeof TemplateSignerVerificationMethodPhoneSMSSchema.infer

export const TemplateSignerVerificationMethodCacPivSchema = type({
  type: type("'cac_piv'").describe('The type of verification method.'),
}).describe(
  'The verification method to be used when user has to verify themselves using a CAC/PIV smart-card.',
)

export type TemplateSignerVerificationMethodCacPiv =
  typeof TemplateSignerVerificationMethodCacPivSchema.infer

export const TemplateSignerVerificationMethodSchema = type(
  type(TemplateSignerVerificationMethodLoginSchema).or(
    TemplateSignerVerificationMethodPhoneSMSSchema,
  ),
)
  .or(TemplateSignerVerificationMethodCacPivSchema)
  .describe(
    'A verification method for a signer in a Sign Request Template.\nThis property can be used instead of the `login_required`, `is_phone_number_required` properties.\nIf this property is used, the `login_required` and `is_phone_number_required` properties will be ignored.',
  )

export type TemplateSignerVerificationMethod = typeof TemplateSignerVerificationMethodSchema.infer

export const TemplateSignerSchema = type({
  'inputs?': type(TemplateSignerInputSchema).array(),
  'email?': type('string | null').describe('Email address of the signer.'),
  'role?': type("'signer' | 'approver' | 'final_copy_reader'").describe(
    'Defines the role of the signer in the signature request. A role of\n`signer` needs to sign the document, a role `approver`\napproves the document and\na `final_copy_reader` role only\nreceives the final signed document and signing log.',
  ),
  'is_in_person?': type('boolean').describe(
    'Used in combination with an embed URL for a sender.\nAfter the sender signs, they will be\nredirected to the next `in_person` signer.',
  ),
  'order?': type('number.integer >= 0').describe('Order of the signer.'),
  'signer_group_id?': type('string | null').describe(
    'If provided, this value points signers that are assigned the same inputs and belongs to same signer group.\nA signer group is not a Box Group. It is an entity that belongs to the template itself and can only be used\nwithin Box Sign requests created from it.',
  ),
  'label?': type('string | null').describe(
    'A placeholder label for the signer set by the template creator to differentiate between signers.',
  ),
  'public_id?': type('string').describe(
    'An identifier for the signer. This can be used to identify a signer within the template.',
  ),
  'is_password_required?': type('boolean | null').describe(
    'If true for signers with a defined email, the password provided when the template was created is used by default. \nIf true for signers without a specified / defined email, the creator needs to provide a password when using the template.',
  ),
  'is_phone_number_required?': type('boolean | null').describe(
    'If true for signers with a defined email, the phone number provided when the template was created is used by default. \nIf true for signers without a specified / defined email, the template creator needs to provide a phone number when creating a request.',
  ),
  'login_required?': type('boolean | null').describe(
    'If true, the signer is required to login to access the document.',
  ),
  'verification_method?': type(TemplateSignerVerificationMethodSchema)
    .or(
      type(type({ '+': 'reject' }))
        .or('null')
        .describe('The definition for a null schema type in OpenAPI `3.0`.'),
    )
    .describe('The verification method for the signer.'),
}).describe('The schema for a Signer for Templates.')

export type TemplateSigner = typeof TemplateSignerSchema.infer

export const SignTemplateSchema = type({
  'type?': type("'sign-template'").describe('The value will always be `sign-template`.'),
  'id?': type('string').describe('Template identifier.'),
  'name?': type('string | null').describe('The name of the template.'),
  'email_subject?': type('string | null').describe(
    'Subject of signature request email. This is cleaned by sign\nrequest. If this field is not passed, a default subject will be used.',
  ),
  'email_message?': type('string | null').describe(
    'Message to include in signature request email. The field\nis cleaned through sanitization of specific characters. However,\nsome html tags are allowed. Links included in the\nmessage are also converted to hyperlinks in the email. The\nmessage may contain the following html tags including `a`, `abbr`,\n`acronym`, `b`, `blockquote`, `code`, `em`, `i`, `ul`, `li`, `ol`, and\n`strong`. Be aware that when the text\nto html ratio is too high, the email\nmay end up in spam filters. Custom styles on\nthese tags are not allowed.\nIf this field is not passed, a default message will be used.',
  ),
  'days_valid?': type('number.integer >= 0 & number.integer <= 730 | null').describe(
    'Set the number of days after which the\ncreated signature request will automatically\nexpire if not completed. By default, we do\nnot apply any expiration date on signature\nrequests, and the signature request does not expire.',
  ),
  'parent_folder?': type(FolderMiniSchema).and(
    type('unknown').describe(
      'The destination folder to place final, signed document and signing\nlog. Only `ID` and `type` fields are required. The root folder,\nfolder ID `0`, cannot be used.',
    ),
  ),
  'source_files?': type(FileMiniSchema)
    .array()
    .describe(
      'List of files to create a signing document from.\nOnly the ID and type fields are required\nfor each file.',
    ),
  'are_fields_locked?': type('boolean').describe(
    'Indicates if the template input\nfields are editable or not.',
  ),
  'are_options_locked?': type('boolean').describe(
    'Indicates if the template document options\nare editable or not,\nfor example renaming the document.',
  ),
  'are_recipients_locked?': type('boolean').describe(
    'Indicates if the template signers are editable or not.',
  ),
  'are_email_settings_locked?': type('boolean').describe(
    'Indicates if the template email settings are editable or not.',
  ),
  'are_files_locked?': type('boolean').describe(
    'Indicates if the template files are editable or not.\nThis includes deleting or renaming template files.',
  ),
  'signers?': type(TemplateSignerSchema)
    .array()
    .describe(
      'Array of signers for the template.\n\n**Note**: It may happen that some signers specified in the template belong to conflicting [segments](https://developer.box.com/reference/resources/shield-information-barrier-segment-member) (user groups).\nThis means that due to the security policies, users are assigned to segments to prevent exchanges or communication that could lead to ethical conflicts.\nIn such a case, an attempt to send a sign request based on a template that lists signers in conflicting segments will result in an error.\n\nRead more about [segments and ethical walls](https://support.box.com/hc/en-us/articles/9920431507603-Understanding-Information-Barriers#h_01GFVJEHQA06N7XEZ4GCZ9GFAQ).',
    ),
  'additional_info?': type({
    'non_editable?': type(
      "'email_subject' | 'email_message' | 'name' | 'days_valid' | 'signers' | 'source_files'",
    )
      .array()
      .describe('Non editable fields.'),
    'required?': type({
      'signers?': type("'email'[][]").describe('Required signer fields.'),
    }).describe('Required fields.'),
  }).describe(
    'Additional information on which fields are\nrequired and which fields are not editable.',
  ),
  'ready_sign_link?': type(
    type({
      'url?': type('string').describe('The URL that can be sent to signers.'),
      'name?': type('string | null').describe('Request name.'),
      'instructions?': type('string | null').describe('Extra instructions for all signers.'),
      'folder_id?': type('string | null').describe(
        'The destination folder to place final,\nsigned document and signing\nlog. Only `ID` and `type` fields are required.\nThe root folder,\nfolder ID `0`, cannot be used.',
      ),
      'is_notification_disabled?': type('boolean').describe(
        'Whether to disable notifications when\na signer has signed.',
      ),
      'is_active?': type('boolean').describe('Whether the ready sign link is enabled or not.'),
    }),
  )
    .or('null')
    .describe(
      "Box's ready-sign link feature enables you to create a\nlink to a signature request that\nyou've created from a template. Use this link\nwhen you want to post a signature request\non a public form — such as an email, social media post,\nor web page — without knowing who the signers will be.\nNote: The ready-sign link feature is\nlimited to Enterprise Plus customers and not\navailable to Box Verified Enterprises.",
    ),
  'custom_branding?': type(
    type({
      'company_name?': type('string | null').describe('Name of the company.'),
      'logo_uri?': type('string | null').describe(
        'Custom branding logo URI in the form of a base64 image.',
      ),
      'branding_color?': type('string | null').describe('Custom branding color in hex.'),
      'email_footer_text?': type('string | null').describe('Content of the email footer.'),
    }),
  )
    .or('null')
    .describe('Custom branding applied to notifications\nand signature requests.'),
  'request_flow?': type('string | null').describe(
    'The sign flow of sign requests created from the template. Values can include `standard` or `cfr11`.',
  ),
}).describe('A Box Sign template object.')

export type SignTemplate = typeof SignTemplateSchema.infer

export const SignTemplatesSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('string | null').describe(
      'The marker for the start of the next page of results.',
    ),
    'prev_marker?': type('string | null').describe(
      'The marker for the start of the previous page of results.',
    ),
  }).describe('The part of an API response that describes marker\nbased pagination.'),
)
  .and(type({ 'entries?': type(SignTemplateSchema).array().describe('A list of templates.') }))
  .describe('A list of templates, as returned from any Box Sign\nAPI endpoints by default.')

export type SignTemplates = typeof SignTemplatesSchema.infer

export const TimelineSkillCardSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The optional date and time this card was created at.'),
  type: type("'skill_card'").describe('The value will always be `skill_card`.'),
  skill_card_type: type("'timeline'").describe('The value will always be `timeline`.'),
  'skill_card_title?': type({
    'code?': type('string').describe('An optional identifier for the title.'),
    message: type('string').describe('The actual title to show in the UI.'),
  }).describe('The title of the card.'),
  skill: type({
    type: type("'service'").describe('The value will always be `service`.'),
    id: type('string').describe(
      'A custom identifier that represent the service that\napplied this metadata.',
    ),
  }).describe('The service that applied this metadata.'),
  invocation: type({
    type: type("'skill_invocation'").describe('The value will always be `skill_invocation`.'),
    id: type('string').describe(
      'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
    ),
  }).describe(
    'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
  ),
  'duration?': type('number.integer').describe('An total duration in seconds of the timeline.'),
  entries: type(
    type({
      'text?': type('string').describe(
        'The text of the entry. This would be the display\nname for an item being placed on the timeline, for example the name\nof the person who was detected in a video.',
      ),
      'appears?': type(
        type({
          'start?': type('number.integer').describe(
            'The time in seconds when an\nentry should start appearing on a timeline.',
          ),
          'end?': type('number.integer').describe(
            'The time in seconds when an\nentry should stop appearing on a timeline.',
          ),
        }).describe('The timestamp for an entry.'),
      )
        .array()
        .describe(
          'Defines a list of timestamps for when this item should appear on the\ntimeline.',
        ),
      'image_url?': type('string').describe(
        'The image to show on a for an entry that appears\non a timeline. This image URL is required for every entry.\n\nThe image will be shown in a\nlist of items (for example faces), and clicking\nthe image will show the user where that entry\nappears during the duration of this entry.',
      ),
    }).describe("An single item that's placed on multiple items on the timeline."),
  )
    .array()
    .describe('A list of entries on the timeline.'),
}).describe('A Box Skill metadata card that places a list of images on a\ntimeline.')

export type TimelineSkillCard = typeof TimelineSkillCardSchema.infer

export const TranscriptSkillCardSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The optional date and time this card was created at.'),
  type: type("'skill_card'").describe('The value will always be `skill_card`.'),
  skill_card_type: type("'transcript'").describe('The value will always be `transcript`.'),
  'skill_card_title?': type({
    'code?': type('string').describe('An optional identifier for the title.'),
    message: type('string').describe('The actual title to show in the UI.'),
  }).describe('The title of the card.'),
  skill: type({
    type: type("'service'").describe('The value will always be `service`.'),
    id: type('string').describe(
      'A custom identifier that represent the service that\napplied this metadata.',
    ),
  }).describe('The service that applied this metadata.'),
  invocation: type({
    type: type("'skill_invocation'").describe('The value will always be `skill_invocation`.'),
    id: type('string').describe(
      'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
    ),
  }).describe(
    'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
  ),
  'duration?': type('number.integer').describe(
    'An optional total duration in seconds.\n\nUsed with a `skill_card_type` of `transcript` or\n`timeline`.',
  ),
  entries: type(
    type({
      'text?': type('string').describe(
        'The text of the entry. This would be the transcribed text assigned\nto the entry on the timeline.',
      ),
      'appears?': type(
        type({
          'start?': type('number.integer').describe(
            'The time in seconds when an\nentry should start appearing on a timeline.',
          ),
        }).describe('The timestamp for an entry.'),
      )
        .array()
        .describe(
          'Defines when a transcribed bit of text appears. This only includes a\nstart time and no end time.',
        ),
    }).describe('An entry in the `entries` attribute of a metadata card.'),
  )
    .array()
    .describe(
      'A list of entries for the card. This represents the individual entries of\nthe transcription.',
    ),
}).describe('A Box Skill metadata card that adds a transcript to a file.')

export type TranscriptSkillCard = typeof TranscriptSkillCardSchema.infer

export const StatusSkillCardSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The optional date and time this card was created at.'),
  type: type("'skill_card'").describe('The value will always be `skill_card`.'),
  skill_card_type: type("'status'").describe('The value will always be `status`.'),
  'skill_card_title?': type({
    'code?': type('string').describe('An optional identifier for the title.'),
    message: type('string').describe('The actual title to show in the UI.'),
  }).describe('The title of the card.'),
  status: type({
    code: type(
      "'invoked' | 'processing' | 'success' | 'transient_failure' | 'permanent_failure'",
    ).describe(
      'A code for the status of this Skill invocation. By\ndefault each of these will have their own accompanied\nmessages. These can be adjusted by setting the `message`\nvalue on this object.',
    ),
    'message?': type('string').describe(
      'A custom message that can be provided with this status.\nThis will be shown in the web app to the end user.',
    ),
  }).describe(
    'Sets the status of the skill. This can be used to show a message to the user while the Skill is processing the data, or if it was not able to process the file.',
  ),
  skill: type({
    type: type("'service'").describe('The value will always be `service`.'),
    id: type('string').describe(
      'A custom identifier that represent the service that\napplied this metadata.',
    ),
  }).describe('The service that applied this metadata.'),
  invocation: type({
    type: type("'skill_invocation'").describe('The value will always be `skill_invocation`.'),
    id: type('string').describe(
      'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
    ),
  }).describe(
    'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
  ),
}).describe('A Box Skill metadata card that puts a status message in the metadata sidebar.')

export type StatusSkillCard = typeof StatusSkillCardSchema.infer

export const SkillCardSchema = type(
  type(type(KeywordSkillCardSchema).or(TimelineSkillCardSchema)).or(TranscriptSkillCardSchema),
)
  .or(StatusSkillCardSchema)
  .describe('Box Skill card.')

export type SkillCard = typeof SkillCardSchema.infer

export const SkillCardsMetadataSchema = type({
  '$canEdit?': type('boolean').describe('Whether the user can edit this metadata.'),
  '$id?': type('string.uuid')
    .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
    .describe('A UUID to identify the metadata object.'),
  '$parent?': type('string').describe('An ID for the parent folder.'),
  '$scope?': type('string').describe(
    'An ID for the scope in which this template\nhas been applied.',
  ),
  '$template?': type('string').describe('The name of the template.'),
  '$type?': type('string').describe(
    'A unique identifier for the "type" of this instance. This is an internal\nsystem property and should not be used by a client application.',
  ),
  '$typeVersion?': type('number.integer').describe(
    'The last-known version of the template of the object. This is an internal\nsystem property and should not be used by a client application.',
  ),
  '$version?': type('number.integer').describe(
    'The version of the metadata object. Starts at 0 and increases every time\na user-defined property is modified.',
  ),
  'cards?': type(SkillCardSchema)
    .array()
    .describe('A list of Box Skill cards that have been applied to this file.'),
}).describe('The metadata assigned to a using for Box skills.')

export type SkillCardsMetadata = typeof SkillCardsMetadataSchema.infer

export const StoragePolicyMiniSchema = type({
  id: type('string').describe('The unique identifier for this storage policy.'),
  type: type("'storage_policy'").describe('The value will always be `storage_policy`.'),
}).describe('A mini description of a Storage Policy object.')

export type StoragePolicyMini = typeof StoragePolicyMiniSchema.infer

export const StoragePolicySchema = type(StoragePolicyMiniSchema)
  .and(type({ 'name?': type('string').describe('A descriptive name of the region.') }))
  .describe('The Storage Policy object describes the storage zone.')

export type StoragePolicy = typeof StoragePolicySchema.infer

export const StoragePoliciesSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('string | null').describe(
      'The marker for the start of the next page of results.',
    ),
    'prev_marker?': type('string | null').describe(
      'The marker for the start of the previous page of results.',
    ),
  }).describe('The part of an API response that describes marker\nbased pagination.'),
)
  .and(
    type({ 'entries?': type(StoragePolicySchema).array().describe('A list of storage policies.') }),
  )
  .describe('A list of storage policies.')

export type StoragePolicies = typeof StoragePoliciesSchema.infer

export const StoragePolicyAssignmentSchema = type({
  id: type('string').describe('The unique identifier for a storage policy assignment.'),
  type: type("'storage_policy_assignment'").describe(
    'The value will always be `storage_policy_assignment`.',
  ),
  'storage_policy?': type(StoragePolicyMiniSchema).and(
    type('unknown').describe('The assigned storage policy.'),
  ),
  'assigned_to?': type(
    type({
      'id?': type('string').describe('The unique identifier for this object.'),
      'type?': type('string').describe('The type for this object.'),
    }).describe('The bare basic reference for an object.'),
  ).and(type('unknown').describe('The enterprise or use the policy is assigned to.')),
}).describe('The assignment of a storage policy to a user or enterprise.')

export type StoragePolicyAssignment = typeof StoragePolicyAssignmentSchema.infer

export const StoragePolicyAssignmentsSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('string | null').describe(
      'The marker for the start of the next page of results.',
    ),
    'prev_marker?': type('string | null').describe(
      'The marker for the start of the previous page of results.',
    ),
  }).describe('The part of an API response that describes marker\nbased pagination.'),
)
  .and(
    type({
      'entries?': type(StoragePolicyAssignmentSchema)
        .array()
        .describe('A list of storage policy assignments.'),
    }),
  )
  .describe('A list of storage policy assignments.')

export type StoragePolicyAssignments = typeof StoragePolicyAssignmentsSchema.infer

export const TaskAssignmentSchema = type({
  'id?': type('string').describe('The unique identifier for this task assignment.'),
  'type?': type("'task_assignment'").describe('The value will always be `task_assignment`.'),
  'item?': type(FileMiniSchema).and(
    type('unknown').describe('The file that the task has been assigned to.'),
  ),
  'assigned_to?': type(UserMiniSchema).and(
    type('unknown').describe('The user that the task has been assigned to.'),
  ),
  'message?': type('string').describe(
    'A message that will is included with the task\nassignment. This is visible to the assigned user in the web and mobile\nUI.',
  ),
  'completed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date at which this task assignment was\ncompleted. This will be `null` if the task is not completed yet.',
  ),
  'assigned_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date at which this task was assigned to the user.'),
  'reminded_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date at which the assigned user was reminded of this task\nassignment.'),
  'resolution_state?': type("'completed' | 'incomplete' | 'approved' | 'rejected'").describe(
    'The current state of the assignment. The available states depend on\nthe `action` value of the task object.',
  ),
  'assigned_by?': type(UserMiniSchema).and(
    type('unknown').describe('The user who assigned this task.'),
  ),
}).describe('A task assignment defines which task is assigned to which user to complete.')

export type TaskAssignment = typeof TaskAssignmentSchema.infer

export const TaskAssignmentsSchema = type({
  'total_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The total number of items in this collection.'),
  'entries?': type(TaskAssignmentSchema).array().describe('A list of task assignments.'),
}).describe('A list of task assignments.')

export type TaskAssignments = typeof TaskAssignmentsSchema.infer

export const TaskSchema = type({
  'id?': type('string').describe('The unique identifier for this task.'),
  'type?': type("'task'").describe('The value will always be `task`.'),
  'item?': type(FileMiniSchema).and(type('unknown').describe('The file associated with the task.')),
  'due_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the task is due.'),
  'action?': type("'review' | 'complete'").describe(
    'The type of task the task assignee will be prompted to\nperform.',
  ),
  'message?': type('string').describe('A message that will be included with the task.'),
  'task_assignment_collection?': type(TaskAssignmentsSchema).and(
    type('unknown').describe('A collection of task assignment objects\nassociated with the task.'),
  ),
  'is_completed?': type('boolean').describe('Whether the task has been completed.'),
  'created_by?': type(UserMiniSchema).and(
    type('unknown').describe('The user who created the task.'),
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the task object was created.'),
  'completion_rule?': type("'all_assignees' | 'any_assignee'").describe(
    'Defines which assignees need to complete this task before the task\nis considered completed.\n\n* `all_assignees` requires all assignees to review or\napprove the task in order for it to be considered completed.\n* `any_assignee` accepts any one assignee to review or\napprove the task in order for it to be considered completed.',
  ),
}).describe(
  'A task allows for file-centric workflows within Box. Users can\ncreate tasks on files and assign them to other users for them to complete the\ntasks.',
)

export type Task = typeof TaskSchema.infer

export const TasksSchema = type({
  'total_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.',
    ),
  'entries?': type(TaskSchema).array().describe('A list of tasks.'),
}).describe('A list of tasks.')

export type Tasks = typeof TasksSchema.infer

export const TermsOfServiceSchema = type(TermsOfServiceBaseSchema)
  .and(
    type({
      'status?': type("'enabled' | 'disabled'").describe('Whether these terms are enabled or not.'),
      'enterprise?': type(
        type({
          'id?': type('string').describe('The unique identifier for this enterprise.'),
          'type?': type("'enterprise'").describe('The value will always be `enterprise`.'),
          'name?': type('string').describe('The name of the enterprise.'),
        }).describe('A representation of a Box enterprise.'),
      ).and(type('unknown').describe('The enterprise these terms apply to.')),
      'tos_type?': type("'managed' | 'external'").describe(
        'Whether to apply these terms to managed users or external users.',
      ),
      'text?': type('string').describe(
        'The text for your terms and conditions. This text could be\nempty if the `status` is set to `disabled`.',
      ),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the legal item was created.'),
      'modified_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the legal item was modified.'),
    }),
  )
  .describe('The root-level record that is supposed to represent a\nsingle Terms of Service.')

export type TermsOfService = typeof TermsOfServiceSchema.infer

export const TermsOfServicesSchema = type({
  'total_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The total number of objects.'),
  'entries?': type(TermsOfServiceSchema).array().describe('A list of terms of service objects.'),
}).describe('A list of terms of services.')

export type TermsOfServices = typeof TermsOfServicesSchema.infer

export const TermsOfServiceUserStatusSchema = type({
  id: type('string').describe('The unique identifier for this terms of service user status.'),
  type: type("'terms_of_service_user_status'").describe(
    'The value will always be `terms_of_service_user_status`.',
  ),
  'tos?': type(TermsOfServiceBaseSchema).and(type('unknown').describe('The terms of service.')),
  'user?': type(UserMiniSchema).and(type('unknown').describe('The user.')),
  'is_accepted?': type('boolean').describe('If the user has accepted the terms of services.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the legal item was created.'),
  'modified_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the legal item was modified.'),
}).describe('The association between a Terms of Service and a user.')

export type TermsOfServiceUserStatus = typeof TermsOfServiceUserStatusSchema.infer

export const TermsOfServiceUserStatusesSchema = type({
  'total_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The total number of objects.'),
  'entries?': type(TermsOfServiceUserStatusSchema)
    .array()
    .describe('A list of terms of service user statuses.'),
}).describe('A list of terms of service user statuses.')

export type TermsOfServiceUserStatuses = typeof TermsOfServiceUserStatusesSchema.infer

export const TrackingCodeSchema = type({
  'type?': type("'tracking_code'").describe('The value will always be `tracking_code`.'),
  'name?': type('string').describe(
    'The name of the tracking code, which must be preconfigured in\nthe Admin Console.',
  ),
  'value?': type('string').describe('The value of the tracking code.'),
}).describe(
  'Tracking codes allow an admin to generate reports from the admin console\nand assign an attribute to a specific group of users.\nThis setting must be enabled for an enterprise before it can be used.',
)

export type TrackingCode = typeof TrackingCodeSchema.infer

export const TrashFileSchema = type({
  id: type('string').describe(
    'The unique identifier that represent a file.\n\nThe ID for any file can be determined\nby visiting a file in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/files/123`\nthe `file_id` is `123`.',
  ),
  'etag?': type('string | null').describe(
    'The HTTP `etag` of this file. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the file if (no) changes have happened.',
  ),
  type: type("'file'").describe('The value will always be `file`.'),
  sequence_id: type(
    type('string | null').describe(
      'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
    ),
  ).and('unknown'),
  'name?': type('string').describe('The name of the file.'),
  sha1: type('string').describe(
    'The SHA1 hash of the file. This can be used to compare the contents\nof a file on Box with a local file.',
  ),
  'file_version?': type(FileVersionMiniSchema).and(
    type('unknown').describe('The information about the current version of the file.'),
  ),
  description: type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('The optional description of this file.'),
  size: type('number.integer').describe(
    'The file size in bytes. Be careful parsing this integer as it can\nget very large and cause an integer overflow.',
  ),
  path_collection: type(
    type(
      type({
        total_count: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of folders in this list.'),
        entries: type(
          type({
            'type?': type("'folder'").describe('The value will always be `folder`.'),
            'id?': type('string').describe('The unique identifier that represent a folder.'),
            'sequence_id?': type('string | null').describe(
              'This field is null for the Trash folder.',
            ),
            'etag?': type('string | null').describe('This field is null for the Trash folder.'),
            'name?': type('string').describe('The name of the Trash folder.'),
          }).describe('The parent folder for this item.'),
        )
          .array()
          .describe("Array of folders for this item's path collection."),
      }).describe('A list of parent folders for an item in the trash.'),
    ).and(
      type('unknown').describe(
        'The tree of folders that this file is contained in,\nstarting at the root.',
      ),
    ),
  ).and('unknown'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the file was created on Box.'),
  modified_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the file was last updated on Box.'),
  'trashed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The time at which this file was put in the trash.'),
  'purged_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The time at which this file is expected to be purged\nfrom the trash.'),
  'content_created_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date and time at which this file was originally\ncreated, which might be before it was uploaded to Box.',
    ),
  'content_modified_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date and time at which this file was last updated,\nwhich might be before it was uploaded to Box.',
    ),
  'created_by?': type(UserMiniSchema).and(
    type('unknown').describe('The user who created this file.'),
  ),
  modified_by: type(
    type(UserMiniSchema).and(type('unknown').describe('The user who last modified this file.')),
  ).and('unknown'),
  owned_by: type(
    type(UserMiniSchema).and(type('unknown').describe('The user who owns this file.')),
  ).and('unknown'),
  'shared_link?': type('string | null').describe(
    'The shared link for this file. This will\nbe `null` if a file has been trashed, since the link will no longer\nbe active.',
  ),
  'parent?': type(
    type(FolderMiniSchema).and(
      type('unknown').describe('The folder that this file is located within.'),
    ),
  ).or('null'),
  item_status: type("'active' | 'trashed' | 'deleted'").describe(
    'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
  ),
}).describe('Represents a trashed file.')

export type TrashFile = typeof TrashFileSchema.infer

export const TrashFileRestoredSchema = type({
  id: type('string').describe(
    'The unique identifier that represent a file.\n\nThe ID for any file can be determined\nby visiting a file in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/files/123`\nthe `file_id` is `123`.',
  ),
  'etag?': type('string | null').describe(
    'The HTTP `etag` of this file. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the file if (no) changes have happened.',
  ),
  type: type("'file'").describe('The value will always be `file`.'),
  sequence_id: type(
    type('string | null').describe(
      'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
    ),
  ).and('unknown'),
  'name?': type('string').describe('The name of the file.'),
  sha1: type('string').describe(
    'The SHA1 hash of the file. This can be used to compare the contents\nof a file on Box with a local file.',
  ),
  'file_version?': type(FileVersionMiniSchema).and(
    type('unknown').describe('The information about the current version of the file.'),
  ),
  description: type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('The optional description of this file.'),
  size: type('number.integer').describe(
    'The file size in bytes. Be careful parsing this integer as it can\nget very large and cause an integer overflow.',
  ),
  path_collection: type(
    type(
      type({
        total_count: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of folders in this list.'),
        entries: type(FolderMiniSchema).array().describe('The parent folders for this item.'),
      }).describe('A list of parent folders for an item.'),
    ).and(
      type('unknown').describe(
        'The tree of folders that this file is contained in,\nstarting at the root.',
      ),
    ),
  ).and('unknown'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the file was created on Box.'),
  modified_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the file was last updated on Box.'),
  'trashed_at?': type('string | null').describe(
    'The time at which this file was put in the\ntrash - becomes `null` after restore.',
  ),
  'purged_at?': type('string | null').describe(
    'The time at which this file is expected to be purged\nfrom the trash  - becomes `null` after restore.',
  ),
  'content_created_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date and time at which this file was originally\ncreated, which might be before it was uploaded to Box.',
    ),
  'content_modified_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date and time at which this file was last updated,\nwhich might be before it was uploaded to Box.',
    ),
  'created_by?': type(UserMiniSchema).and(
    type('unknown').describe('The user who created this file.'),
  ),
  modified_by: type(
    type(UserMiniSchema).and(type('unknown').describe('The user who last modified this file.')),
  ).and('unknown'),
  owned_by: type(
    type(UserMiniSchema).and(type('unknown').describe('The user who owns this file.')),
  ).and('unknown'),
  'shared_link?': type('string | null').describe(
    'The shared link for this file. This will\nbe `null` if a file had been trashed, even though the original shared\nlink does become active again.',
  ),
  'parent?': type(
    type(FolderMiniSchema).and(
      type('unknown').describe('The folder that this file is located within.'),
    ),
  ).or('null'),
  item_status: type("'active' | 'trashed' | 'deleted'").describe(
    'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
  ),
}).describe('Represents a file restored from the trash.')

export type TrashFileRestored = typeof TrashFileRestoredSchema.infer

export const TrashFolderSchema = type({
  id: type('string').describe(
    'The unique identifier that represent a folder.\n\nThe ID for any folder can be determined\nby visiting a folder in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/folders/123`\nthe `folder_id` is `123`.',
  ),
  'etag?': type('string | null').describe(
    'The HTTP `etag` of this folder. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the folder if (no) changes have happened.',
  ),
  type: type("'folder'").describe('The value will always be `folder`.'),
  'sequence_id?': type(
    type('string | null').describe(
      'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
    ),
  ).and('unknown'),
  name: type('string').describe('The name of the folder.'),
  'created_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date and time when the folder was created. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
    ),
  'modified_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date and time when the folder was last updated. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
    ),
  description: type(
    type('string')
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
      .describe('The optional description of this folder.'),
  ).and('unknown'),
  size: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The folder size in bytes.\n\nBe careful parsing this integer as its\nvalue can get very large.',
    ),
  path_collection: type(
    type(
      type({
        total_count: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of folders in this list.'),
        entries: type(
          type({
            'type?': type("'folder'").describe('The value will always be `folder`.'),
            'id?': type('string').describe('The unique identifier that represent a folder.'),
            'sequence_id?': type('string | null').describe(
              'This field is null for the Trash folder.',
            ),
            'etag?': type('string | null').describe('This field is null for the Trash folder.'),
            'name?': type('string').describe('The name of the Trash folder.'),
          }).describe('The parent folder for this item.'),
        )
          .array()
          .describe("Array of folders for this item's path collection."),
      }).describe('A list of parent folders for an item in the trash.'),
    ).and(
      type('unknown').describe(
        'The tree of folders that this file is contained in,\nstarting at the root.',
      ),
    ),
  ).and('unknown'),
  created_by: type(
    type(UserMiniSchema).and(type('unknown').describe('The user who created this folder.')),
  ).and('unknown'),
  modified_by: type(
    type(UserMiniSchema).and(type('unknown').describe('The user who last modified this folder.')),
  ).and('unknown'),
  'trashed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The time at which this folder was put in the trash.'),
  'purged_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The time at which this folder is expected to be purged\nfrom the trash.'),
  'content_created_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time at which this folder was originally\ncreated.'),
  'content_modified_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time at which this folder was last updated.'),
  owned_by: type(
    type(UserMiniSchema).and(type('unknown').describe('The user who owns this folder.')),
  ).and('unknown'),
  'shared_link?': type('string | null').describe(
    'The shared link for this folder. This will\nbe `null` if a folder has been trashed, since the link will no longer\nbe active.',
  ),
  'folder_upload_email?': type('string | null').describe(
    'The folder upload email for this folder. This will\nbe `null` if a folder has been trashed, since the upload will no longer\nwork.',
  ),
  'parent?': type(
    type(FolderMiniSchema).and(
      type('unknown').describe(
        'The optional folder that this folder is located within.\n\nThis value may be `null` for some folders such as the\nroot folder or the trash folder.',
      ),
    ),
  ).or('null'),
  item_status: type("'active' | 'trashed' | 'deleted'").describe(
    'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
  ),
}).describe('Represents a trashed folder.')

export type TrashFolder = typeof TrashFolderSchema.infer

export const TrashFolderRestoredSchema = type({
  'id?': type('string').describe(
    'The unique identifier that represent a folder.\n\nThe ID for any folder can be determined\nby visiting a folder in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/folders/123`\nthe `folder_id` is `123`.',
  ),
  'etag?': type('string | null').describe(
    'The HTTP `etag` of this folder. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the folder if (no) changes have happened.',
  ),
  'type?': type("'folder'").describe('The value will always be `folder`.'),
  'sequence_id?': type(
    type('string | null').describe(
      'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
    ),
  ).and('unknown'),
  'name?': type('string').describe('The name of the folder.'),
  'created_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date and time when the folder was created. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
    ),
  'modified_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date and time when the folder was last updated. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
    ),
  'description?': type(
    type('string')
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
      .describe('The optional description of this folder.'),
  ).and('unknown'),
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The folder size in bytes.\n\nBe careful parsing this integer as its\nvalue can get very large.',
    ),
  'path_collection?': type(
    type(
      type({
        total_count: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of folders in this list.'),
        entries: type(FolderMiniSchema).array().describe('The parent folders for this item.'),
      }).describe('A list of parent folders for an item.'),
    ).and(
      type('unknown').describe(
        'The tree of folders that this file is contained in,\nstarting at the root.',
      ),
    ),
  ).and('unknown'),
  'created_by?': type(
    type(UserMiniSchema).and(type('unknown').describe('The user who created this folder.')),
  ).and('unknown'),
  'modified_by?': type(
    type(UserMiniSchema).and(type('unknown').describe('The user who last modified this folder.')),
  ).and('unknown'),
  'trashed_at?': type('string | null').describe(
    'The time at which this folder was put in the\ntrash - becomes `null` after restore.',
  ),
  'purged_at?': type('string | null').describe(
    'The time at which this folder is expected to be purged\nfrom the trash  - becomes `null` after restore.',
  ),
  'content_created_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time at which this folder was originally\ncreated.'),
  'content_modified_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time at which this folder was last updated.'),
  'owned_by?': type(
    type(UserMiniSchema).and(type('unknown').describe('The user who owns this folder.')),
  ).and('unknown'),
  'shared_link?': type('string | null').describe(
    'The shared link for this file. This will\nbe `null` if a folder had been trashed, even though the original shared\nlink does become active again.',
  ),
  'folder_upload_email?': type('string | null').describe(
    'The folder upload email for this folder. This will\nbe `null` if a folder has been trashed, even though the original upload\nemail does become active again.',
  ),
  'parent?': type(
    type(FolderMiniSchema).and(
      type('unknown').describe(
        'The optional folder that this folder is located within.\n\nThis value may be `null` for some folders such as the\nroot folder or the trash folder.',
      ),
    ),
  ).or('null'),
  'item_status?': type("'active' | 'trashed' | 'deleted'").describe(
    'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash,\n* `trashed` when the item has been moved to the trash but not deleted,\n* `deleted` when the item has been permanently deleted.',
  ),
}).describe('Represents a folder restored from the trash.')

export type TrashFolderRestored = typeof TrashFolderRestoredSchema.infer

export const TrashWebLinkSchema = type({
  'type?': type("'web_link'").describe('The value will always be `web_link`.'),
  'id?': type('string').describe('The unique identifier for this web link.'),
  'sequence_id?': type(
    type('string | null').describe(
      'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
    ),
  ).and('unknown'),
  'etag?': type('string').describe(
    'The entity tag of this web link. Used with `If-Match`\nheaders.',
  ),
  'name?': type('string').describe('The name of the web link.'),
  'url?': type('string').describe('The URL this web link points to.'),
  'parent?': type(FolderMiniSchema).and(
    type('unknown').describe('The parent object the web link belongs to.'),
  ),
  'description?': type('string').describe(
    'The description accompanying the web link. This is\nvisible within the Box web application.',
  ),
  'path_collection?': type(
    type(
      type({
        total_count: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of folders in this list.'),
        entries: type(
          type({
            'type?': type("'folder'").describe('The value will always be `folder`.'),
            'id?': type('string').describe('The unique identifier that represent a folder.'),
            'sequence_id?': type('string | null').describe(
              'This field is null for the Trash folder.',
            ),
            'etag?': type('string | null').describe('This field is null for the Trash folder.'),
            'name?': type('string').describe('The name of the Trash folder.'),
          }).describe('The parent folder for this item.'),
        )
          .array()
          .describe("Array of folders for this item's path collection."),
      }).describe('A list of parent folders for an item in the trash.'),
    ).and(
      type('unknown').describe(
        'The tree of folders that this web link is contained in,\nstarting at the root.',
      ),
    ),
  ).and('unknown'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this file was created on Box’s servers.'),
  'modified_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this file was last updated on the Box\nservers.'),
  'trashed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When this file was last moved to the trash.'),
  'purged_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When this file will be permanently deleted.'),
  'created_by?': type(UserMiniSchema).and(
    type('unknown').describe('The user who created this web link.'),
  ),
  'modified_by?': type(UserMiniSchema).and(
    type('unknown').describe('The user who last modified this web link.'),
  ),
  'owned_by?': type(UserMiniSchema).and(
    type('unknown').describe('The user who owns this web link.'),
  ),
  'shared_link?': type('string | null').describe(
    'The shared link for this bookmark. This will\nbe `null` if a bookmark has been trashed, since the link will no longer\nbe active.',
  ),
  'item_status?': type("'active' | 'trashed' | 'deleted'").describe(
    'Whether this item is deleted or not. Values include `active`,\n`trashed` if the file has been moved to the trash, and `deleted` if\nthe file has been permanently deleted.',
  ),
}).describe('Represents a trashed web link.')

export type TrashWebLink = typeof TrashWebLinkSchema.infer

export const TrashWebLinkRestoredSchema = type({
  'type?': type("'web_link'").describe('The value will always be `web_link`.'),
  'id?': type('string').describe('The unique identifier for this web link.'),
  sequence_id: type(
    type('string | null').describe(
      'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
    ),
  ).and('unknown'),
  'etag?': type('string').describe(
    'The entity tag of this web link. Used with `If-Match`\nheaders.',
  ),
  'name?': type('string').describe('The name of the web link.'),
  'url?': type('string').describe('The URL this web link points to.'),
  'parent?': type(FolderMiniSchema).and(
    type('unknown').describe('The parent object the web link belongs to.'),
  ),
  'description?': type('string').describe(
    'The description accompanying the web link. This is\nvisible within the Box web application.',
  ),
  path_collection: type(
    type(
      type({
        total_count: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of folders in this list.'),
        entries: type(FolderMiniSchema).array().describe('The parent folders for this item.'),
      }).describe('A list of parent folders for an item.'),
    ).and(
      type('unknown').describe(
        'The tree of folders that this web link is contained in,\nstarting at the root.',
      ),
    ),
  ).and('unknown'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this file was created on Box’s servers.'),
  'modified_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this file was last updated on the Box\nservers.'),
  'trashed_at?': type('string | null').describe(
    'The time at which this bookmark was put in the\ntrash - becomes `null` after restore.',
  ),
  'purged_at?': type('string | null').describe(
    'The time at which this bookmark will be permanently\ndeleted - becomes `null` after restore.',
  ),
  'created_by?': type(UserMiniSchema).and(
    type('unknown').describe('The user who created this web link.'),
  ),
  'modified_by?': type(UserMiniSchema).and(
    type('unknown').describe('The user who last modified this web link.'),
  ),
  'owned_by?': type(UserMiniSchema).and(
    type('unknown').describe('The user who owns this web link.'),
  ),
  'shared_link?': type('string | null').describe(
    'The shared link for this bookmark. This will\nbe `null` if a bookmark had been trashed, even though the original shared\nlink does become active again.',
  ),
  'item_status?': type("'active' | 'trashed' | 'deleted'").describe(
    'Whether this item is deleted or not. Values include `active`,\n`trashed` if the file has been moved to the trash, and `deleted` if\nthe file has been permanently deleted.',
  ),
}).describe('Represents a web link restored from the trash.')

export type TrashWebLinkRestored = typeof TrashWebLinkRestoredSchema.infer

export const UploadPartMiniSchema = type({
  'part_id?': type('string').describe('The unique ID of the chunk.'),
  'offset?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The offset of the chunk within the file\nin bytes. The lower bound of the position\nof the chunk within the file.',
    ),
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The size of the chunk in bytes.'),
}).describe('The basic representation of an upload\nsession chunk.')

export type UploadPartMini = typeof UploadPartMiniSchema.infer

export const UploadPartSchema = type(UploadPartMiniSchema)
  .and(
    type({
      'sha1?': type('string').describe('The SHA1 hash of the chunk.'),
      'sha512?': type('string').describe(
        'The `SHA-512` hash of the chunk, as a hex string\nof 128 lower case characters.',
      ),
    }),
  )
  .describe('The representation of an upload\nsession chunk.')

export type UploadPart = typeof UploadPartSchema.infer

export const UploadedPartSchema = type({ 'part?': UploadPartSchema }).describe(
  'A chunk of a file uploaded as part of\nan upload session, as returned by some endpoints.',
)

export type UploadedPart = typeof UploadedPartSchema.infer

export const UploadPartPlanSchema = type({
  offset: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The offset of the chunk within the file\nin bytes. The lower bound of the position\nof the chunk within the file.',
    ),
  size: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The size of the chunk in bytes.'),
  sha512: type('string').describe(
    'The `SHA-512` hash of the chunk, as a hex string\nof 128 lower case characters.',
  ),
}).describe('Represents a planned upload part with `SHA-512` hash\nfor upload session planning.')

export type UploadPartPlan = typeof UploadPartPlanSchema.infer

export const UploadPartPlanHitSchema = type({
  offset: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The offset of the chunk within the file\nin bytes. The lower bound of the position\nof the chunk within the file.',
    ),
  size: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The size of the chunk in bytes.'),
  sha512: type('string').describe(
    'The `SHA-512` hash of the chunk, as a hex string\nof 128 lower case characters.',
  ),
  part_id: type('string').describe('The unique ID of the chunk.'),
}).describe('Represents a planned upload part that already exists\non the server (cache hit).')

export type UploadPartPlanHit = typeof UploadPartPlanHitSchema.infer

export const UploadPartsSchema = type(
  type({
    'total_count?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'offset?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
    'order?': type(
      type({
        'by?': type('string').describe('The field to order by.'),
        'direction?': type("'ASC' | 'DESC'").describe(
          'The direction to order by, either ascending or descending.',
        ),
      }).describe('The order in which a pagination is ordered.'),
    )
      .array()
      .describe(
        'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
      ),
  }).describe('The part of an API response that describes pagination.'),
)
  .and(
    type({
      'entries?': type(UploadPartSchema)
        .array()
        .describe('A list of uploaded chunks for an upload\nsession.'),
    }),
  )
  .describe('A list of uploaded chunks for an upload\nsession.')

export type UploadParts = typeof UploadPartsSchema.infer

export const UploadSessionSchema = type({
  'id?': type('string').describe('The unique identifier for this session.'),
  'type?': type("'upload_session'").describe('The value will always be `upload_session`.'),
  'session_expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this session expires.'),
  'part_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The size in bytes that must be used for all parts of the\nupload.\n\nOnly the last part is allowed to be of a smaller size.',
    ),
  'total_parts?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of parts expected in this upload session,\nas determined by the file size and part size.',
  ),
  'num_parts_processed?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The number of parts that have been uploaded and processed\nby the server. This starts at `0`.\n\nWhen committing a file, inspecting this property can\nprovide insight if all parts have been uploaded correctly.',
  ),
  'session_endpoints?': type(
    type({
      'plan?': type('string').describe(
        'The URL used to plan the upload session by checking which parts\nalready exist on the server.',
      ),
      'upload_part?': type('string').describe('The URL to upload parts to.'),
      'commit?': type('string').describe('The URL used to commit the file.'),
      'abort?': type('string').describe('The URL for used to abort the session.'),
      'list_parts?': type('string').describe('The URL users to list all parts.'),
      'status?': type('string').describe('The URL used to get the status of the upload.'),
      'log_event?': type('string').describe('The URL used to get the upload log from.'),
    }).describe('A list of endpoints for a chunked upload session.'),
  ).and(type('unknown').describe('A list of endpoints for this session.')),
}).describe('An upload session for chunk uploading a file.')

export type UploadSession = typeof UploadSessionSchema.infer

export const UploadSessionPlanRequestSchema = type({
  parts: type(type(UploadPartPlanSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('The list of parts to check for existence.'),
}).describe(
  'Request body for planning an upload session.\nThis allows checking which parts already exist\non the server before uploading.',
)

export type UploadSessionPlanRequest = typeof UploadSessionPlanRequestSchema.infer

export const UploadSessionPlanResponseSchema = type({
  upload_session_id: type('string').describe('The unique identifier for this upload session.'),
  hits: type(UploadPartPlanHitSchema)
    .array()
    .describe('Parts that already exist on the server and\ndo not need to be uploaded again.'),
  misses: type(UploadPartPlanSchema)
    .array()
    .describe('Parts that do not exist on the server and\nneed to be uploaded.'),
}).describe(
  'Response from planning an upload session.\nContains information about which parts already\nexist (hits) and which need to be uploaded (misses).',
)

export type UploadSessionPlanResponse = typeof UploadSessionPlanResponseSchema.infer

export const UploadUrlSchema = type({
  'upload_url?': type('string').describe(
    'A URL for an upload session that can be used to upload\nthe file.',
  ),
  'upload_token?': type('string').describe('An optional access token to use to upload the file.'),
}).describe('The details for the upload session for the file.')

export type UploadUrl = typeof UploadUrlSchema.infer

export const UserFullSchema = type(UserSchema)
  .and(
    type({
      'role?': type("'admin' | 'coadmin' | 'user'").describe('The user’s enterprise role.'),
      'tracking_codes?': type(TrackingCodeSchema)
        .array()
        .describe(
          'Tracking codes allow an admin to generate reports from the\nadmin console and assign an attribute to a specific group\nof users. This setting must be enabled for an enterprise\nbefore it can be used.',
        ),
      'can_see_managed_users?': type('boolean').describe(
        'Whether the user can see other enterprise users in their contact list.',
      ),
      'is_sync_enabled?': type('boolean').describe('Whether the user can use Box Sync.'),
      'is_external_collab_restricted?': type('boolean').describe(
        'Whether the user is allowed to collaborate with users outside their\nenterprise.',
      ),
      'is_exempt_from_device_limits?': type('boolean').describe(
        'Whether to exempt the user from Enterprise device limits.',
      ),
      'is_exempt_from_login_verification?': type('boolean').describe(
        'Whether the user must use two-factor authentication.',
      ),
      'is_collaborated_content_available_when_owner_inactive?': type('boolean').describe(
        'Whether collaborators can access content owned by the user when the\nuser is inactive. This setting preserves existing collaborator access\nand does not grant new permissions.',
      ),
      'enterprise?': type(
        type({
          'id?': type('string').describe('The unique identifier for this enterprise.'),
          'type?': type("'enterprise'").describe('The value will always be `enterprise`.'),
          'name?': type('string').describe('The name of the enterprise.'),
        }).describe('A representation of a Box enterprise.'),
      ).and(type('unknown').describe('Representation of the user’s enterprise.')),
      'my_tags?': type('string[]').describe(
        'Tags for all files and folders owned by the user. Values returned\nwill only contain tags that were set by the requester.',
      ),
      'hostname?': type('string').describe(
        'The root (protocol, subdomain, domain) of any links that need to be\ngenerated for the user.',
      ),
      'is_platform_access_only?': type('boolean').describe('Whether the user is an App User.'),
      'external_app_user_id?': type('string').describe(
        'An external identifier for an app user, which can be used to look up\nthe user. This can be used to tie user IDs from external identity\nproviders to Box users.',
      ),
    }),
  )
  .describe('A full representation of a user, as can be returned from any\nuser API endpoint.')

export type UserFull = typeof UserFullSchema.infer

export const UserAvatarSchema = type({
  'pic_urls?': type({
    'small?': type('string').describe('The location of a small-sized avatar.'),
    'large?': type('string').describe('The location of a large-sized avatar.'),
    'preview?': type('string').describe('The location of the avatar preview.'),
  }).describe('Represents an object with user avatar URLs.'),
}).describe('A resource holding URLs to the\navatar uploaded to a Box application.')

export type UserAvatar = typeof UserAvatarSchema.infer

export const UsersSchema = type(
  type(
    type({
      'limit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
        ),
      'next_marker?': type('string | null').describe(
        'The marker for the start of the next page of results.',
      ),
      'prev_marker?': type('string | null').describe(
        'The marker for the start of the previous page of results.',
      ),
    }).describe('The part of an API response that describes marker\nbased pagination.'),
  ).and(
    type({
      'total_count?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
        ),
      'limit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
        ),
      'offset?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
        ),
      'order?': type(
        type({
          'by?': type('string').describe('The field to order by.'),
          'direction?': type("'ASC' | 'DESC'").describe(
            'The direction to order by, either ascending or descending.',
          ),
        }).describe('The order in which a pagination is ordered.'),
      )
        .array()
        .describe(
          'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
        ),
    }).describe('The part of an API response that describes pagination.'),
  ),
)
  .and(type({ 'entries?': type(UserFullSchema).array().describe('A list of users.') }))
  .describe('A list of users.')

export type Users = typeof UsersSchema.infer

export const WatermarkSchema = type({
  'watermark?': type({
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('When this watermark was created.'),
    'modified_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('When this task was modified.'),
  }),
}).describe(
  "A watermark is a semi-transparent overlay on an embedded file\npreview that displays a viewer's email address or user ID\nand the time of access over a file's content.",
)

export type Watermark = typeof WatermarkSchema.infer

export const WebhookMiniSchema = type({
  'id?': type('string').describe('The unique identifier for this webhook.'),
  'type?': type("'webhook'").describe('The value will always be `webhook`.'),
  'target?': type({
    'id?': type('string').describe('The ID of the item to trigger a webhook.'),
    'type?': type("'file' | 'folder'").describe('The type of item to trigger a webhook.'),
  }).describe('The item that will trigger the webhook.'),
}).describe('Represents a configured webhook.')

export type WebhookMini = typeof WebhookMiniSchema.infer

export const WebhookSchema = type(WebhookMiniSchema)
  .and(
    type({
      'created_by?': type(UserMiniSchema).and(
        type('unknown').describe('The user who created the webhook.'),
      ),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('A timestamp identifying the time that\nthe webhook was created.'),
      'address?': type('string').describe('The URL that is notified by this webhook.'),
      'triggers?': type(
        type
          .enumerated(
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
          )
          .describe('The event name that triggered this webhook.'),
      )
        .array()
        .describe('An array of event names that this webhook is\nto be triggered for.'),
    }),
  )
  .describe('Represents a configured webhook.')

export type Webhook = typeof WebhookSchema.infer

export const WebhooksSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('string | null').describe(
      'The marker for the start of the next page of results.',
    ),
    'prev_marker?': type('string | null').describe(
      'The marker for the start of the previous page of results.',
    ),
  }).describe('The part of an API response that describes marker\nbased pagination.'),
)
  .and(type({ 'entries?': type(WebhookMiniSchema).array().describe('A list of webhooks.') }))
  .describe('A list of webhooks.')

export type Webhooks = typeof WebhooksSchema.infer

export const WorkflowMiniSchema = type({
  'id?': type('string').describe('The unique identifier for the workflow.'),
  'type?': type("'workflow'").describe('The value will always be `workflow`.'),
  'name?': type('string').describe('The name of the workflow.'),
  'description?': type('string').describe('The description for a workflow.'),
  'is_enabled?': type('boolean').describe('Specifies if this workflow is enabled.'),
}).describe(
  'Box Relay Workflows are objects that represent a named collection of flows.\n\nYou application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in order to use this resource.',
)

export type WorkflowMini = typeof WorkflowMiniSchema.infer

export const WorkflowSchema = type(WorkflowMiniSchema)
  .and(
    type({
      'flows?': type(
        type({
          'id?': type('string').describe('The identifier of the flow.'),
          'type?': type("'flow'").describe("The flow's resource type."),
          'trigger?': type(
            type({
              'type?': type("'trigger'").describe("The trigger's resource type."),
              'trigger_type?': type("'WORKFLOW_MANUAL_START'").describe(
                'The type of trigger selected for this flow.',
              ),
              'scope?': type(
                type({
                  'type?': type("'trigger_scope'").describe("The trigger scope's resource type."),
                  'ref?': type('string').describe(
                    'Indicates the path of the condition value to check.',
                  ),
                  'object?': type({
                    'type?': type("'folder'").describe('The type of the object.'),
                    'id?': type('string').describe('The id of the object.'),
                  }).describe('The object the `ref` points to.'),
                }).describe('Object that describes where and how a Trigger condition is met.'),
              )
                .array()
                .describe('List of trigger scopes.'),
            }),
          ).and(type('unknown').describe('Trigger that initiates flow.')),
          'outcomes?': type(
            type(
              type({
                'id?': type('string').describe('The identifier of the outcome.'),
                'type?': type("'outcome'").describe('The outcomes resource type.'),
                'name?': type('string').describe('The name of the outcome.'),
                'action_type?': type(
                  type
                    .enumerated(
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
                    )
                    .describe('The type of outcome.'),
                ).and(type('unknown').describe('The type of outcome.')),
                'if_rejected?': type(
                  type({
                    'id?': type('string').describe('The identifier of the outcome.'),
                    'type?': type("'outcome'").describe('The outcomes resource type.'),
                    'name?': type('string').describe('The name of the outcome.'),
                    'action_type?': type(
                      type
                        .enumerated(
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
                        )
                        .describe('The type of outcome.'),
                    ).and(type('unknown').describe('The type of outcome.')),
                  }),
                )
                  .array()
                  .describe(
                    'If `action_type` is `assign_task` and the task is rejected, returns a\nlist of outcomes to complete.',
                  ),
              }).describe('List of outcomes to perform once the conditions of trigger are met.'),
            ).array(),
          ).and(type('unknown').describe('Actions that are completed once the flow is triggered.')),
          'created_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('When this flow was created.'),
          'created_by?': type(UserBaseSchema).and(
            type('unknown').describe('The user who created this flow.'),
          ),
        }).describe(
          'A step in a Box Relay Workflow. Each flow contains a `Trigger` and\na collection of Outcomes to perform once the conditions of a\n`Trigger` are met.',
        ),
      )
        .array()
        .describe('A list of flows assigned to a workflow.'),
    }),
  )
  .describe(
    'Box Relay Workflows are objects that represent a named collection of flows.\n\nYour application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in order to use this resource.',
  )

export type Workflow = typeof WorkflowSchema.infer

export const WorkflowsSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('string | null').describe(
      'The marker for the start of the next page of results.',
    ),
    'prev_marker?': type('string | null').describe(
      'The marker for the start of the previous page of results.',
    ),
  }).describe('The part of an API response that describes marker\nbased pagination.'),
)
  .and(type({ 'entries?': type(WorkflowSchema).array().describe('A list of workflows.') }))
  .describe(
    'A list of workflows.\n\nYou application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in order to use this resource.',
  )

export type Workflows = typeof WorkflowsSchema.infer

export const ZipDownloadSchema = type({
  'download_url?': type('string').describe(
    "The URL that can be used to download the `zip` archive. A `Get` request to\nthis URL will start streaming the items requested. By default, this URL\nis only valid for a few seconds, until the `expires_at` time, unless a\ndownload is started after which it is valid for the duration of the\ndownload.\n\nIt is important to note that the domain and path of this URL might change\nbetween API calls, and therefore it's important to use this URL as-is.",
  ),
  'status_url?': type('string').describe(
    "The URL that can be used to get the status of the `zip` archive being\ndownloaded. A `Get` request to this URL will return the number of files\nin the archive as well as the number of items already downloaded or\nskipped. By default, this URL is only valid for a few seconds, until the\n`expires_at` time, unless a download is started after which the URL is\nvalid for 12 hours from the start of the download.\n\nIt is important to note that the domain and path of this URL might change\nbetween API calls, and therefore it's important to use this URL as-is.",
  ),
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time and date when this archive will expire. After this time the\n`status_url` and `download_url` will return an error.\n\nBy default, these URLs are only valid for a few seconds, unless a download\nis started after which the `download_url` is valid for the duration of the\ndownload, and the `status_url` is valid for 12 hours from the start of the\ndownload.',
  ),
  'name_conflicts?': type(
    type(
      type({
        'id?': type('string').describe('The identifier of the item.'),
        'type?': type("'file' | 'folder'").describe('The type of this item.'),
        'original_name?': type('string').describe('Box Developer Documentation.'),
        'download_name?': type('string').describe(
          'The new name of this item as it will appear in the\ndownloaded `zip` archive.',
        ),
      }).describe(
        "A file or folder for which a conflict was encountered, This object provides the type and identifier of the original item, as well as a mapping between its original name and it's new name as it will appear in the archive.",
      ),
    )
      .array()
      .describe(
        'An individual conflict that occurred when trying to create the archive.\nThis includes an array of 2 objects, each containing the original name\nand the renamed filename of a file or folder for which the names\nconflicted.',
      ),
  )
    .array()
    .describe(
      "A list of conflicts that occurred when trying to create the archive. This\nwould occur when multiple items have been requested with the\nsame name.\n\nTo solve these conflicts, the API will automatically rename an item\nand return a mapping between the original item's name and its new\nname.\n\nFor every conflict, both files will be renamed and therefore this list\nwill always be a multiple of 2.",
    ),
}).describe(
  'Represents a successful request to create a `zip` archive of a list of files\nand folders.',
)

export type ZipDownload = typeof ZipDownloadSchema.infer

export const ZipDownloadRequestSchema = type({
  items: type(
    type({
      type: type("'file' | 'folder'").describe('The type of the item to add to the archive.'),
      id: type('string').describe(
        'The identifier of the item to add to the archive. When this item is\na folder then this can not be the root folder with ID `0`.',
      ),
    }).describe('An item to add to the `zip` archive. This can be a file or a folder.'),
  )
    .array()
    .describe('A list of items to add to the `zip` archive. These can\nbe folders or files.'),
  'download_file_name?': type('string').describe(
    'The optional name of the `zip` archive. This name will be appended by the\n`.zip` file extension, for example `January Financials.zip`.',
  ),
}).describe('A request to create a `zip` archive to download.')

export type ZipDownloadRequest = typeof ZipDownloadRequestSchema.infer

export const ZipDownloadStatusSchema = type({
  'total_file_count?': type('number.integer >= 0 & number.integer <= 10000').describe(
    'The total number of files in the archive.',
  ),
  'downloaded_file_count?': type('number.integer >= 0').describe(
    'The number of files that have already been downloaded.',
  ),
  'skipped_file_count?': type('number.integer >= 0').describe(
    'The number of files that have been skipped as they could not be\ndownloaded. In many cases this is due to permission issues that have\nsurfaced between the creation of the request for the archive and the\narchive being downloaded.',
  ),
  'skipped_folder_count?': type('number.integer >= 0').describe(
    'The number of folders that have been skipped as they could not be\ndownloaded. In many cases this is due to permission issues that have\nsurfaced between the creation of the request for the archive and the\narchive being downloaded.',
  ),
  'state?': type("'in_progress' | 'failed' | 'succeeded'").describe(
    'The state of the archive being downloaded.',
  ),
}).describe('The status of a `zip` archive being downloaded.')

export type ZipDownloadStatus = typeof ZipDownloadStatusSchema.infer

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

export const getAuthorizeHandler = defineHandler({
  query: {
    '~standard': type({
      response_type: "'code'",
      client_id: 'string',
      'redirect_uri?': 'string.url',
      'state?': 'string',
      'scope?': 'string',
    })['~standard'],
  },
})

export const postOauth2TokenHandler = defineHandler({
  form: { '~standard': PostOAuth2TokenSchema['~standard'] },
  response: { '~standard': AccessTokenSchema['~standard'] },
})

export const postOauth2TokenRefreshHandler = defineHandler({
  form: { '~standard': PostOAuth2TokenRefreshAccessTokenSchema['~standard'] },
  response: { '~standard': AccessTokenSchema['~standard'] },
})

export const postOauth2RevokeHandler = defineHandler({
  form: { '~standard': PostOAuth2RevokeSchema['~standard'] },
})

export const getFilesFileIdHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'if-none-match?': 'string',
      'boxapi?': 'string',
      'x-rep-hints?': 'string | null',
    })['~standard'],
  },
  response: { '~standard': FileFullSchema['~standard'] },
})

export const putFilesFileIdHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: { '~standard': type({ 'if-match?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'name?': type('string').describe(
        'An optional different name for the file. This can be used to\nrename the file.\n\nFile names must be unique within their parent folder. The name check is case-insensitive, so a file\nnamed `New File` cannot be created in a parent folder that already contains a folder named `new file`.',
      ),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'The description for a file. This can be seen in the right-hand sidebar panel\nwhen viewing a file in the Box web app. Additionally, this index is used in\nthe search index of the file, allowing users to find the file by the content\nin the description.',
        ),
      'parent?': type(
        type({
          'id?': type('string').describe('The ID of parent item.'),
          'user_id?': type('string').describe(
            'The input for `user_id` is optional. Moving to non-root folder is not allowed when `user_id` is present. Parent folder id should be zero when `user_id` is provided.',
          ),
        }).describe('The parent for this item.'),
      ).and(
        type('unknown').describe(
          'An optional new parent folder for the file. This can be used\nto move the file to a new folder.',
        ),
      ),
      'shared_link?': type(
        type(
          type({
            'access?': type("'open' | 'company' | 'collaborators'").describe(
              'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
            ),
            'password?': type('string | null').describe(
              'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
            ),
            'vanity_name?': type('string').describe(
              'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared links.',
            ),
            'unshared_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts.',
            ),
            'permissions?': type({
              'can_download?': type('boolean').describe(
                'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
              ),
            }),
            'one_time_passcode?': type(SharedLinkOtpWritableSchema).and(
              type('unknown').describe('One-time-passcode (OTP) settings for the shared link.'),
            ),
          }).describe(
            'Defines a shared link for an item. Set this to `null` to remove\nthe shared link.',
          ),
        ).and(
          type('unknown').describe(
            'Defines a shared link for a file. Set this to `null` to remove\nthe shared link.',
          ),
        ),
      ).or('null'),
      'lock?': type(
        type({
          'access?': type("'lock'").describe('The type of this object.'),
          'expires_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Defines the time at which the lock expires.'),
          'is_download_prevented?': type('boolean').describe(
            'Defines if the file can be downloaded while it is locked.',
          ),
          type: 'unknown',
        }),
      )
        .or('null')
        .describe(
          'Defines a lock on an item. This prevents the item from being\nmoved, renamed, or otherwise changed by anyone other than the user\nwho created the lock.\n\nSet this to `null` to remove the lock.',
        ),
      'disposition_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The retention expiration timestamp for the given file. This\ndate cannot be shortened once set on a file.',
      ),
      'permissions?': type({
        'can_download?': type("'open' | 'company'").describe(
          "Defines who is allowed to download this file. The possible\nvalues are either `open` for everyone or `company` for\nthe other members of the user's enterprise.\n\nThis setting overrides the download permissions that are\nnormally part of the `role` of a collaboration. When set to\n`company`, this essentially removes the download option for\nexternal users with `viewer` or `editor` a roles.",
        ),
      }).describe('Defines who can download a file.'),
      'collections?': type(
        type(
          type({
            'id?': type('string').describe('The unique identifier for this object.'),
            'type?': type('string').describe('The type for this object.'),
          }).describe('The bare basic reference for an object.'),
        ).array(),
      )
        .or('null')
        .describe(
          'An array of collections to make this file\na member of. Currently\nwe only support the `favorites` collection.\n\nTo get the ID for a collection, use the\n[List all collections][1] endpoint.\n\nPassing an empty array `[]` or `null` will remove\nthe file from all collections.\n\n[1]: https://developer.box.com/reference/get-collections',
        ),
      'tags?': type('string[]')
        .and(type('1 <= unknown[] <= 100'))
        .describe(
          "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
        ),
    })['~standard'],
  },
  response: { '~standard': FileFullSchema['~standard'] },
})

export const postFilesFileIdHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'name?': type('string').describe('An optional new name for the file.'),
      'parent?': type(
        type({ 'id?': type('string').describe('The ID of parent item.') }).describe(
          'The parent for this item.',
        ),
      ).and(
        type('unknown').describe(
          'Specifies an optional ID of a folder to restore the file to\nwhen the original folder no longer exists.\n\nPlease be aware that this ID will only be used if the original\nfolder no longer exists. Use this ID to provide a fallback\nlocation to restore the file to if the original location\nhas been deleted.',
        ),
      ),
    })['~standard'],
  },
  response: { '~standard': TrashFileRestoredSchema['~standard'] },
})

export const deleteFilesFileIdHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-match?': 'string' })['~standard'] },
})

export const getFilesFileIdAppItemAssociationsHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'marker?': 'string',
      'application_type?': 'string',
    })['~standard'],
  },
  response: { '~standard': AppItemAssociationsSchema['~standard'] },
})

export const getFilesFileIdContentHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'version?': 'string', 'access_token?': 'string' })['~standard'] },
  header: { '~standard': type({ 'range?': 'string', 'boxapi?': 'string' })['~standard'] },
})

export const postFilesFileIdContentHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: { '~standard': type({ 'if-match?': 'string', 'content-md5?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      attributes: type({
        name: type('string').describe(
          'An optional new name for the file. If specified, the file\nwill be renamed when the new version is uploaded.',
        ),
        'content_modified_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Defines the time the file was last modified at.\n\nIf not set, the upload time will be used.',
        ),
      }).describe(
        'The additional attributes of the file being uploaded. Mainly the\nname and the parent folder. These attributes are part of the multi\npart request body and are in JSON format.\n\n<Message warning>\n\n  The `attributes` part of the body must come **before** the\n  `file` part. Requests that do not follow this format when\n  uploading the file will receive a HTTP `400` error with a\n  `metadata_after_file_contents` error code.\n\n</Message>',
      ),
      file: type('File').describe(
        'The content of the file to upload to Box.\n\n<Message warning>\n\n  The `attributes` part of the body must come **before** the\n  `file` part. Requests that do not follow this format when\n  uploading the file will receive a HTTP `400` error with a\n  `metadata_after_file_contents` error code.\n\n</Message>',
      ),
    })['~standard'],
  },
  response: { '~standard': FilesSchema['~standard'] },
})

export const postFilesContentHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-md5?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      attributes: type({
        name: type('string').describe(
          'The name of the file.\n\nFile names must be unique within their parent folder. The name check is case-insensitive, so a file\nnamed `New File` cannot be created in a parent folder that already contains a folder named `new file`.',
        ),
        parent: type({
          id: type('string').describe(
            "The id of the parent folder. Use\n`0` for the user's root folder.",
          ),
        }).describe('The parent folder to upload the file to.'),
        'content_created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Defines the time the file was originally created at.\n\nIf not set, the upload time will be used.',
        ),
        'content_modified_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Defines the time the file was last modified at.\n\nIf not set, the upload time will be used.',
        ),
      }).describe(
        'The additional attributes of the file being uploaded. Mainly the\nname and the parent folder. These attributes are part of the multi\npart request body and are in JSON format.\n\n<Message warning>\n\n  The `attributes` part of the body must come **before** the\n  `file` part. Requests that do not follow this format when\n  uploading the file will receive a HTTP `400` error with a\n  `metadata_after_file_contents` error code.\n\n</Message>',
      ),
      file: type('File').describe(
        'The content of the file to upload to Box.\n\n<Message warning>\n\n  The `attributes` part of the body must come **before** the\n  `file` part. Requests that do not follow this format when\n  uploading the file will receive a HTTP `400` error with a\n  `metadata_after_file_contents` error code.\n\n</Message>',
      ),
    })['~standard'],
  },
  response: { '~standard': FilesSchema['~standard'] },
})

export const optionsFilesContentHandler = defineHandler({
  json: {
    '~standard': type({
      'name?': type('string').describe('The name for the file.'),
      'size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'The size of the file in bytes.',
      ),
      'parent?': type(
        type({ 'id?': type('string').describe('The ID of parent item.') }).describe(
          'The parent for this item.',
        ),
      ).and(type('unknown').describe('The parent folder to upload the file to.')),
    })['~standard'],
  },
  response: { '~standard': UploadUrlSchema['~standard'] },
})

export const postFilesUploadSessionsHandler = defineHandler({
  json: {
    '~standard': type({
      folder_id: type('string').describe('The ID of the folder to upload the new file to.'),
      file_size: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The total number of bytes of the file to be uploaded.'),
      file_name: type('string').describe('The name of new file.'),
    })['~standard'],
  },
  response: { '~standard': UploadSessionSchema['~standard'] },
})

export const postFilesFileIdUploadSessionsHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      file_size: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The total number of bytes of the file to be uploaded.'),
      'file_name?': type('string').describe('The optional new name of new file.'),
    })['~standard'],
  },
  response: { '~standard': UploadSessionSchema['~standard'] },
})

export const getFilesUploadSessionsUploadSessionIdHandler = defineHandler({
  param: { '~standard': type({ upload_session_id: 'string' })['~standard'] },
  response: { '~standard': UploadSessionSchema['~standard'] },
})

export const putFilesUploadSessionsUploadSessionIdHandler = defineHandler({
  param: { '~standard': type({ upload_session_id: 'string' })['~standard'] },
  header: { '~standard': type({ digest: 'string', 'content-range': 'string' })['~standard'] },
  response: { '~standard': UploadedPartSchema['~standard'] },
})

export const deleteFilesUploadSessionsUploadSessionIdHandler = defineHandler({
  param: { '~standard': type({ upload_session_id: 'string' })['~standard'] },
})

export const getFilesUploadSessionsUploadSessionIdPartsHandler = defineHandler({
  param: { '~standard': type({ upload_session_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  response: { '~standard': UploadPartsSchema['~standard'] },
})

export const postFilesUploadSessionsUploadSessionIdPlanHandler = defineHandler({
  param: { '~standard': type({ upload_session_id: 'string' })['~standard'] },
  json: { '~standard': UploadSessionPlanRequestSchema['~standard'] },
  response: { '~standard': UploadSessionPlanResponseSchema['~standard'] },
})

export const postFilesUploadSessionsUploadSessionIdCommitHandler = defineHandler({
  param: { '~standard': type({ upload_session_id: 'string' })['~standard'] },
  header: {
    '~standard': type({ digest: 'string', 'if-match?': 'string', 'if-none-match?': 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type({
      parts: type(UploadPartSchema)
        .array()
        .describe(
          'The list details for the uploaded parts.\n\nEach entry can include `sha1` or `sha512`. Include `sha512`\non every entry or on none of them. A request where only\nsome entries include `sha512` is rejected.\n\nInclude parts that the server already has, returned as\n`hits` by the [`Plan upload session`](https://developer.box.com/reference/post-files-upload-sessions-id-plan)\nendpoint. Use the `part_id`, `offset`, and `size` from the\nplan response. If the other entries include `sha512`,\ninclude the `sha512` value from the plan response.\nOtherwise, leave the hash out of these entries.',
        ),
    })['~standard'],
  },
  response: { '~standard': FilesSchema['~standard'] },
})

export const postFilesFileIdCopyHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'An optional new name for the copied file.\n\nThere are some restrictions to the file name. Names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), and protected names like `.` and `..` are\nautomatically sanitized by removing the non-allowed\ncharacters.',
        ),
      'version?': type('string').describe('An optional ID of the specific file version to copy.'),
      parent: type({
        id: type('string').describe('The ID of folder to copy the file to.'),
      }).describe('The destination folder to copy the file to.'),
    })['~standard'],
  },
  response: { '~standard': FileFullSchema['~standard'] },
})

export const getFilesFileIdThumbnailExtensionHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string', extension: "'png' | 'jpg'" })['~standard'] },
  query: {
    '~standard': type({
      'min_height?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 32 & number.integer <= 320'),
      'min_width?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 32 & number.integer <= 320'),
      'max_height?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 32 & number.integer <= 320'),
      'max_width?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 32 & number.integer <= 320'),
    })['~standard'],
  },
})

export const getFilesFileIdCollaborationsHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'marker?': 'string',
    })['~standard'],
  },
  response: { '~standard': CollaborationsSchema['~standard'] },
})

export const getFilesFileIdCommentsHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': CommentsSchema['~standard'] },
})

export const getFilesFileIdTasksHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  response: { '~standard': TasksSchema['~standard'] },
})

export const getFilesFileIdTrashHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': TrashFileSchema['~standard'] },
})

export const deleteFilesFileIdTrashHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
})

export const getFilesFileIdVersionsHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': FileVersionsSchema['~standard'] },
})

export const getFilesFileIdVersionsFileVersionIdHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string', file_version_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': FileVersionFullSchema['~standard'] },
})

export const putFilesFileIdVersionsFileVersionIdHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string', file_version_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'trashed_at?': type('string | null').describe(
        'Set this to `null` to clear\nthe date and restore the file.',
      ),
    }).describe('The file version to be\nrestored.')['~standard'],
  },
  response: { '~standard': FileVersionFullSchema['~standard'] },
})

export const deleteFilesFileIdVersionsFileVersionIdHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string', file_version_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-match?': 'string' })['~standard'] },
})

export const postFilesFileIdVersionsCurrentHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'id?': type('string').describe('The file version ID.'),
      'type?': type("'file_version'").describe('The type to promote.'),
    }).describe('The file version to promote.')['~standard'],
  },
  response: { '~standard': FileVersionFullSchema['~standard'] },
})

export const getFilesFileIdMetadataHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'view?': 'string' })['~standard'] },
  response: { '~standard': MetadatasSchema['~standard'] },
})

export const getFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler =
  defineHandler({
    param: { '~standard': type({ file_id: 'string' })['~standard'] },
    response: { '~standard': ClassificationSchema['~standard'] },
  })

export const putFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler =
  defineHandler({
    param: { '~standard': type({ file_id: 'string' })['~standard'] },
    json: {
      '~standard': type(
        type({
          op: type("'replace'").describe('The value will always be `replace`.'),
          path: type("'/Box__Security__Classification__Key'").describe(
            'Defines classifications\navailable in the enterprise.',
          ),
          value: type('string').describe(
            'The name of the classification to apply to this file.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](https://developer.box.com/reference/get-metadata-templates-enterprise-securityClassification-6VMVochwUWo-schema)\nwhich lists all available classification keys.',
          ),
        }).describe(
          'The operation to perform on the classification\nmetadata template instance. In this case, it use\nused to replace the value stored for the\n`Box__Security__Classification__Key` field with a new\nvalue.',
        ),
      )
        .array()
        .describe('A list containing the one change to make, to\nupdate the classification label.')[
        '~standard'
      ],
    },
    response: { '~standard': ClassificationSchema['~standard'] },
  })

export const postFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler =
  defineHandler({
    param: { '~standard': type({ file_id: 'string' })['~standard'] },
    json: {
      '~standard': type({
        'Box__Security__Classification__Key?': type('string').describe(
          'The name of the classification to apply to this file.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](https://developer.box.com/reference/get-metadata-templates-enterprise-securityClassification-6VMVochwUWo-schema)\nwhich lists all available classification keys.',
        ),
      })['~standard'],
    },
    response: { '~standard': ClassificationSchema['~standard'] },
  })

export const deleteFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler =
  defineHandler({ param: { '~standard': type({ file_id: 'string' })['~standard'] } })

export const getFilesFileIdMetadataScopeTemplateKeyHandler = defineHandler({
  param: {
    '~standard': type({
      file_id: 'string',
      scope: "'global' | 'enterprise'",
      template_key: 'string',
    })['~standard'],
  },
  query: { '~standard': type({ 'view?': 'string' })['~standard'] },
  response: { '~standard': MetadataFullSchema['~standard'] },
})

export const putFilesFileIdMetadataScopeTemplateKeyHandler = defineHandler({
  param: {
    '~standard': type({
      file_id: 'string',
      scope: "'global' | 'enterprise'",
      template_key: 'string',
    })['~standard'],
  },
  json: {
    '~standard': type(
      type({
        'op?': type("'add' | 'replace' | 'remove' | 'test' | 'move' | 'copy'").describe(
          'The type of change to perform on the template. Some\nof these are hazardous as they will change existing templates.',
        ),
        'path?': type('string').describe(
          'The location in the metadata JSON object\nto apply the changes to, in the format of a\n[JSON-Pointer](https://tools.ietf.org/html/rfc6901).\n\nThe path must always be prefixed with a `/` to represent the root\nof the template. The characters `~` and `/` are reserved\ncharacters and must be escaped in the key.',
        ),
        'value?': MetadataInstanceValueSchema,
        'from?': type('string').describe(
          'The location in the metadata JSON object to move or copy a value\nfrom. Required for `move` or `copy` operations and must be in the\nformat of a [JSON-Pointer](https://tools.ietf.org/html/rfc6901).',
        ),
      }).describe(
        'A [JSON-Patch](https://tools.ietf.org/html/rfc6902) operation for a\nchange to make to the metadata instance.',
      ),
    )
      .array()
      .describe(
        'A [JSON-Patch](https://tools.ietf.org/html/rfc6902)\nspecification for the changes to make to the metadata\ninstance.\n\nThe changes are represented as a JSON array of\noperation objects.',
      )['~standard'],
  },
  response: { '~standard': MetadataFullSchema['~standard'] },
})

export const postFilesFileIdMetadataScopeTemplateKeyHandler = defineHandler({
  param: {
    '~standard': type({
      file_id: 'string',
      scope: "'global' | 'enterprise'",
      template_key: 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      '[string]': type(type('unknown').and('unknown')).and(
        type('unknown').describe(
          'A value for each of the fields that are present\non the metadata template.\nFor the `global.properties` template this can be\na list of zero or more fields,\nas this template allows for any generic key-value pairs \nto be stored stored in the template.\nFor a taxonomy field, the value should be a list of the node identifiers\nof the selected taxonomy nodes, since taxonomy fields support multi-select.\nIf a single select taxonomy field is being set, the list should contain a \nsingle node identifier.',
        ),
      ),
    })['~standard'],
  },
  response: { '~standard': MetadataFullSchema['~standard'] },
})

export const deleteFilesFileIdMetadataScopeTemplateKeyHandler = defineHandler({
  param: {
    '~standard': type({
      file_id: 'string',
      scope: "'global' | 'enterprise'",
      template_key: 'string',
    })['~standard'],
  },
})

export const getFilesFileIdMetadataGlobalBoxSkillsCardsHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  response: { '~standard': SkillCardsMetadataSchema['~standard'] },
})

export const putFilesFileIdMetadataGlobalBoxSkillsCardsHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  json: {
    '~standard': type(
      type({
        'op?': type("'replace'").describe('The value will always be `replace`.'),
        'path?': type('string').describe(
          'The JSON Path that represents the card to replace. In most cases\nthis will be in the format `/cards/{index}` where `index` is the\nzero-indexed position of the card in the list of cards.',
        ),
        'value?': type(SkillCardSchema).and(
          type('unknown').describe(
            'The card to insert into the list of cards at the\nposition defined by `path`.',
          ),
        ),
      }).describe('An operation that replaces an existing card.'),
    )
      .array()
      .describe(
        'A [JSON-Patch](https://tools.ietf.org/html/rfc6902)\nspecification for the changes to make to the metadata\ntemplate.\n\nThe changes are represented as a JSON array of\noperation objects.',
      )['~standard'],
  },
  response: { '~standard': SkillCardsMetadataSchema['~standard'] },
})

export const postFilesFileIdMetadataGlobalBoxSkillsCardsHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      cards: type(SkillCardSchema)
        .array()
        .describe('A list of Box Skill cards to apply to this file.'),
    })['~standard'],
  },
  response: { '~standard': SkillCardsMetadataSchema['~standard'] },
})

export const deleteFilesFileIdMetadataGlobalBoxSkillsCardsHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
})

export const getFilesFileIdWatermarkHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  response: { '~standard': WatermarkSchema['~standard'] },
})

export const putFilesFileIdWatermarkHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      watermark: type({
        imprint: type("'default'").describe(
          'The type of watermark to apply.\n\nCurrently only supports one option.',
        ),
      }).describe('The watermark to imprint on the file.'),
    })['~standard'],
  },
  response: { '~standard': WatermarkSchema['~standard'] },
})

export const deleteFilesFileIdWatermarkHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
})

export const getFilesFileIdGetSharedLinkHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  query: { '~standard': type({ fields: 'string' })['~standard'] },
  response: { '~standard': FileFullSchema['~standard'] },
})

export const putFilesFileIdAddSharedLinkHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  query: { '~standard': type({ fields: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'shared_link?': type({
        'access?': type("'open' | 'company' | 'collaborators'").describe(
          'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the file (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
        ),
        'password?': type('string | null').describe(
          'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
        ),
        'vanity_name?': type('string')
          .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
          .describe(
            'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
          ),
        'unshared_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
        ),
        'permissions?': type({
          'can_download?': type('boolean').describe(
            'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
          ),
          'can_preview?': type('boolean').describe(
            'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
          ),
          'can_edit?': type('boolean').describe(
            'If the shared link allows for editing of files.\nThis can only be set when `access` is set to\n`open` or `company`.\nThis value can only be `true` is `can_download` is\nalso `true`.',
          ),
        }),
        'one_time_passcode?': type(SharedLinkOtpWritableSchema).and(
          type('unknown').describe('One-time-passcode (OTP) settings for the shared link.'),
        ),
      }).describe(
        'The settings for the shared link to create on the file.\nUse an empty object (`{}`) to use the default settings for shared\nlinks.',
      ),
    })['~standard'],
  },
  response: { '~standard': FileFullSchema['~standard'] },
})

export const putFilesFileIdUpdateSharedLinkHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  query: { '~standard': type({ fields: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'shared_link?': type({
        'access?': type("'open' | 'company' | 'collaborators'").describe(
          'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
        ),
        'password?': type('string | null').describe(
          'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
        ),
        'vanity_name?': type('string')
          .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
          .describe(
            'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
          ),
        'unshared_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
        ),
        'permissions?': type({
          'can_download?': type('boolean').describe(
            'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
          ),
          'can_preview?': type('boolean').describe(
            'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
          ),
          'can_edit?': type('boolean').describe(
            'If the shared link allows for editing of files.\nThis can only be set when `access` is set to\n`open` or `company`.\nThis value can only be `true` is `can_download` is\nalso `true`.',
          ),
        }),
        'one_time_passcode?': type(SharedLinkOtpWritableSchema).and(
          type('unknown').describe('One-time-passcode (OTP) settings for the shared link.'),
        ),
      }).describe('The settings for the shared link to update.'),
    })['~standard'],
  },
  response: { '~standard': FileFullSchema['~standard'] },
})

export const putFilesFileIdRemoveSharedLinkHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  query: { '~standard': type({ fields: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'shared_link?': type(type({}))
        .or('null')
        .describe('By setting this value to `null`, the shared link\nis removed from the file.'),
    })['~standard'],
  },
  response: { '~standard': FileFullSchema['~standard'] },
})

export const getFileRequestsFileRequestIdHandler = defineHandler({
  param: { '~standard': type({ file_request_id: 'string' })['~standard'] },
  response: { '~standard': FileRequestSchema['~standard'] },
})

export const putFileRequestsFileRequestIdHandler = defineHandler({
  param: { '~standard': type({ file_request_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-match?': 'string' })['~standard'] },
  json: { '~standard': FileRequestUpdateRequestSchema['~standard'] },
  response: { '~standard': FileRequestSchema['~standard'] },
})

export const deleteFileRequestsFileRequestIdHandler = defineHandler({
  param: { '~standard': type({ file_request_id: 'string' })['~standard'] },
})

export const postFileRequestsFileRequestIdCopyHandler = defineHandler({
  param: { '~standard': type({ file_request_id: 'string' })['~standard'] },
  json: { '~standard': FileRequestCopyRequestSchema['~standard'] },
  response: { '~standard': FileRequestSchema['~standard'] },
})

export const getFoldersFolderIdHandler = defineHandler({
  param: { '~standard': type({ folder_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort?': "'id' | 'name' | 'date' | 'size'",
      'direction?': "'ASC' | 'DESC'",
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  header: { '~standard': type({ 'if-none-match?': 'string', 'boxapi?': 'string' })['~standard'] },
  response: { '~standard': FolderFullSchema['~standard'] },
})

export const putFoldersFolderIdHandler = defineHandler({
  param: { '~standard': type({ folder_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: { '~standard': type({ 'if-match?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'name?': type('string').describe(
        'The optional new name for this folder.\n\nThe following restrictions to folder names apply: names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), names with trailing spaces, and names `.` and `..` are\nnot allowed.\n\nFolder names must be unique within their parent folder. The name check is case-insensitive,\nso a folder named `New Folder` cannot be created in a parent folder that already contains\na folder named `new folder`.',
      ),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The optional description of this folder.'),
      'sync_state?': type("'synced' | 'not_synced' | 'partially_synced'").describe(
        "Specifies whether a folder should be synced to a\nuser's device or not. This is used by Box Sync\n(discontinued) and is not used by Box Drive.",
      ),
      'can_non_owners_invite?': type('boolean').describe(
        'Specifies if users who are not the owner\nof the folder can invite new collaborators to the folder.',
      ),
      'parent?': type(
        type({
          'id?': type('string').describe('The ID of parent item.'),
          'user_id?': type('string').describe(
            'The input for `user_id` is optional. Moving to non-root folder is not allowed when `user_id` is present. Parent folder id should be zero when `user_id` is provided.',
          ),
        }).describe('The parent for this item.'),
      ).and(
        type('unknown').describe(
          'The parent folder for this folder. Use this to move\nthe folder or to restore it out of the trash.',
        ),
      ),
      'shared_link?': type(
        type({
          'access?': type("'open' | 'company' | 'collaborators'").describe(
            'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
          ),
          'password?': type('string | null').describe(
            'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
          ),
          'vanity_name?': type('string').describe(
            'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared links.',
          ),
          'unshared_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts.',
          ),
          'permissions?': type({
            'can_download?': type('boolean').describe(
              'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
            ),
          }),
          'one_time_passcode?': type(SharedLinkOtpWritableSchema).and(
            type('unknown').describe('One-time-passcode (OTP) settings for the shared link.'),
          ),
        }).describe(
          'Defines a shared link for an item. Set this to `null` to remove\nthe shared link.',
        ),
      ).and(type('unknown').describe('Enables the creation of a shared link for a folder.')),
      'folder_upload_email?': type(
        type(
          type({
            'access?': type("'open' | 'collaborators'").describe(
              'When this parameter has been set, users can email files\nto the email address that has been automatically\ncreated for this folder.\n\nTo create an email address, set this property either when\ncreating or updating the folder.\n\nWhen set to `collaborators`, only emails from registered email\naddresses for collaborators will be accepted. This includes\nany email aliases a user might have registered.\n\nWhen set to `open` it will accept emails from any email\naddress.',
            ),
          }).describe('The Write Folder Upload Email object.'),
        ).and(
          type('unknown').describe(
            'Setting this object enables the upload email address.\n\nThis email address can be used by users to directly\nupload files directly to the folder via email.\n\nSetting the value to `null` will disable the email address.',
          ),
        ),
      ).or('null'),
      'tags?': type('string[]')
        .and(type('1 <= unknown[] <= 100'))
        .describe(
          "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
        ),
      'is_collaboration_restricted_to_enterprise?': type('boolean').describe(
        'Specifies if new invites to this folder are restricted to users\nwithin the enterprise. This does not affect existing\ncollaborations.',
      ),
      'collections?': type(
        type(
          type({
            'id?': type('string').describe('The unique identifier for this object.'),
            'type?': type('string').describe('The type for this object.'),
          }).describe('The bare basic reference for an object.'),
        ).array(),
      )
        .or('null')
        .describe(
          'An array of collections to make this folder\na member of. Currently\nwe only support the `favorites` collection.\n\nTo get the ID for a collection, use the\n[List all collections][1] endpoint.\n\nPassing an empty array `[]` or `null` will remove\nthe folder from all collections.\n\n[1]: https://developer.box.com/reference/get-collections',
        ),
      'can_non_owners_view_collaborators?': type('boolean').describe(
        'Restricts collaborators who are not the owner of\nthis folder from viewing other collaborations on\nthis folder.\n\nIt also restricts non-owners from inviting new\ncollaborators.\n\nWhen setting this field to `false`, it is required\nto also set `can_non_owners_invite_collaborators` to\n`false` if it has not already been set.',
      ),
    })['~standard'],
  },
  response: { '~standard': FolderFullSchema['~standard'] },
})

export const postFoldersFolderIdHandler = defineHandler({
  param: { '~standard': type({ folder_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'name?': type('string').describe('An optional new name for the folder.'),
      'parent?': type(
        type({ 'id?': type('string').describe('The ID of parent item.') }).describe(
          'The parent for this item.',
        ),
      ).and(
        type('unknown').describe(
          'Specifies an optional ID of a folder to restore the folder\nto when the original folder no longer exists.\n\nPlease be aware that this ID will only be used if the original\nfolder no longer exists. Use this ID to provide a fallback\nlocation to restore the folder to if the original location\nhas been deleted.',
        ),
      ),
    })['~standard'],
  },
  response: { '~standard': TrashFolderRestoredSchema['~standard'] },
})

export const deleteFoldersFolderIdHandler = defineHandler({
  param: { '~standard': type({ folder_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'recursive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'if-match?': 'string' })['~standard'] },
})

export const getFoldersFolderIdAppItemAssociationsHandler = defineHandler({
  param: { '~standard': type({ folder_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'marker?': 'string',
      'application_type?': 'string',
    })['~standard'],
  },
  response: { '~standard': AppItemAssociationsSchema['~standard'] },
})

export const getFoldersFolderIdItemsHandler = defineHandler({
  param: { '~standard': type({ folder_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'usemarker?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'marker?': 'string',
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'sort?': "'id' | 'name' | 'date' | 'size'",
      'direction?': "'ASC' | 'DESC'",
    })['~standard'],
  },
  header: { '~standard': type({ 'boxapi?': 'string' })['~standard'] },
  response: { '~standard': ItemsSchema['~standard'] },
})

export const postFoldersHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The name for the new folder.\n\nThe following restrictions to folder names apply: names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), names with trailing spaces, and names `.` and `..` are\nnot allowed.\n\nFolder names must be unique within their parent folder. The name check is case-insensitive,\nso a folder named `New Folder` cannot be created in a parent folder that already contains\na folder named `new folder`.',
        ),
      parent: type({ id: type('string').describe('The ID of parent folder.') }).describe(
        'The parent folder to create the new folder within.',
      ),
      'folder_upload_email?': type(
        type({
          'access?': type("'open' | 'collaborators'").describe(
            'When this parameter has been set, users can email files\nto the email address that has been automatically\ncreated for this folder.\n\nTo create an email address, set this property either when\ncreating or updating the folder.\n\nWhen set to `collaborators`, only emails from registered email\naddresses for collaborators will be accepted. This includes\nany email aliases a user might have registered.\n\nWhen set to `open` it will accept emails from any email\naddress.',
          ),
        }).describe('The Write Folder Upload Email object.'),
      ).and(
        type('unknown').describe(
          'Setting this object enables the upload email address.\n\nThis email address can be used by users to directly\nupload files directly to the folder via email.',
        ),
      ),
      'sync_state?': type("'synced' | 'not_synced' | 'partially_synced'").describe(
        "Specifies whether a folder should be synced to a\nuser's device or not. This is used by Box Sync\n(discontinued) and is not used by Box Drive.",
      ),
    })['~standard'],
  },
  response: { '~standard': FolderFullSchema['~standard'] },
})

export const postFoldersFolderIdCopyHandler = defineHandler({
  param: { '~standard': type({ folder_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'An optional new name for the copied folder.\n\nThere are some restrictions to the file name. Names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), as well as names with trailing spaces are\nprohibited.\n\nAdditionally, the names `.` and `..` are\nnot allowed either.',
        ),
      parent: type({ id: type('string').describe('The ID of parent folder.') }).describe(
        'The destination folder to copy the folder to.',
      ),
    })['~standard'],
  },
  response: { '~standard': FolderFullSchema['~standard'] },
})

export const getFoldersFolderIdCollaborationsHandler = defineHandler({
  param: { '~standard': type({ folder_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'marker?': 'string',
    })['~standard'],
  },
  response: { '~standard': CollaborationsSchema['~standard'] },
})

export const getFoldersFolderIdTrashHandler = defineHandler({
  param: { '~standard': type({ folder_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': TrashFolderSchema['~standard'] },
})

export const deleteFoldersFolderIdTrashHandler = defineHandler({
  param: { '~standard': type({ folder_id: 'string' })['~standard'] },
})

export const getFoldersFolderIdMetadataHandler = defineHandler({
  param: { '~standard': type({ folder_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'view?': 'string' })['~standard'] },
  response: { '~standard': MetadatasSchema['~standard'] },
})

export const getFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler =
  defineHandler({
    param: { '~standard': type({ folder_id: 'string' })['~standard'] },
    response: { '~standard': ClassificationSchema['~standard'] },
  })

export const putFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler =
  defineHandler({
    param: { '~standard': type({ folder_id: 'string' })['~standard'] },
    json: {
      '~standard': type(
        type({
          op: type("'replace'").describe('The value will always be `replace`.'),
          path: type("'/Box__Security__Classification__Key'").describe(
            'Defines classifications\navailable in the enterprise.',
          ),
          value: type('string').describe(
            'The name of the classification to apply to this folder.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](https://developer.box.com/reference/get-metadata-templates-enterprise-securityClassification-6VMVochwUWo-schema)\nwhich lists all available classification keys.',
          ),
        }).describe(
          'The operation to perform on the classification\nmetadata template instance. In this case, it use\nused to replace the value stored for the\n`Box__Security__Classification__Key` field with a new\nvalue.',
        ),
      )
        .array()
        .describe('A list containing the one change to make, to\nupdate the classification label.')[
        '~standard'
      ],
    },
    response: { '~standard': ClassificationSchema['~standard'] },
  })

export const postFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler =
  defineHandler({
    param: { '~standard': type({ folder_id: 'string' })['~standard'] },
    json: {
      '~standard': type({
        'Box__Security__Classification__Key?': type('string').describe(
          'The name of the classification to apply to this folder.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](https://developer.box.com/reference/get-metadata-templates-enterprise-securityClassification-6VMVochwUWo-schema)\nwhich lists all available classification keys.',
        ),
      })['~standard'],
    },
    response: { '~standard': ClassificationSchema['~standard'] },
  })

export const deleteFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWoHandler =
  defineHandler({ param: { '~standard': type({ folder_id: 'string' })['~standard'] } })

export const getFoldersFolderIdMetadataScopeTemplateKeyHandler = defineHandler({
  param: {
    '~standard': type({
      folder_id: 'string',
      scope: "'global' | 'enterprise'",
      template_key: 'string',
    })['~standard'],
  },
  response: { '~standard': MetadataFullSchema['~standard'] },
})

export const putFoldersFolderIdMetadataScopeTemplateKeyHandler = defineHandler({
  param: {
    '~standard': type({
      folder_id: 'string',
      scope: "'global' | 'enterprise'",
      template_key: 'string',
    })['~standard'],
  },
  json: {
    '~standard': type(
      type({
        'op?': type("'add' | 'replace' | 'remove' | 'test' | 'move' | 'copy'").describe(
          'The type of change to perform on the template. Some\nof these are hazardous as they will change existing templates.',
        ),
        'path?': type('string').describe(
          'The location in the metadata JSON object\nto apply the changes to, in the format of a\n[JSON-Pointer](https://tools.ietf.org/html/rfc6901).\n\nThe path must always be prefixed with a `/` to represent the root\nof the template. The characters `~` and `/` are reserved\ncharacters and must be escaped in the key.',
        ),
        'value?': MetadataInstanceValueSchema,
        'from?': type('string').describe(
          'The location in the metadata JSON object to move or copy a value\nfrom. Required for `move` or `copy` operations and must be in the\nformat of a [JSON-Pointer](https://tools.ietf.org/html/rfc6901).',
        ),
      }).describe(
        'A [JSON-Patch](https://tools.ietf.org/html/rfc6902) operation for a\nchange to make to the metadata instance.',
      ),
    )
      .array()
      .describe(
        'A [JSON-Patch](https://tools.ietf.org/html/rfc6902)\nspecification for the changes to make to the metadata\ninstance.\n\nThe changes are represented as a JSON array of\noperation objects.',
      )['~standard'],
  },
  response: { '~standard': MetadataFullSchema['~standard'] },
})

export const postFoldersFolderIdMetadataScopeTemplateKeyHandler = defineHandler({
  param: {
    '~standard': type({
      folder_id: 'string',
      scope: "'global' | 'enterprise'",
      template_key: 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      '[string]': type(type('unknown').and('unknown')).and(
        type('unknown').describe(
          'A value for each of the fields that are present on the metadata\ntemplate.\nFor the `global.properties` template this can be a list of zero\nor more fields, as this template allows for any generic key-value\npairs to be stored in the template.\nFor a taxonomy field, the value should be a list of the node identifiers\nof the selected taxonomy nodes, since taxonomy fields support multi-select.\nIf a single select taxonomy field is being set, the list should contain a\nsingle node identifier.',
        ),
      ),
    })['~standard'],
  },
  response: { '~standard': MetadataFullSchema['~standard'] },
})

export const deleteFoldersFolderIdMetadataScopeTemplateKeyHandler = defineHandler({
  param: {
    '~standard': type({
      folder_id: 'string',
      scope: "'global' | 'enterprise'",
      template_key: 'string',
    })['~standard'],
  },
})

export const getFoldersTrashItemsHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'usemarker?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'marker?': 'string',
      'direction?': "'ASC' | 'DESC'",
      'sort?': "'name' | 'date' | 'size'",
    })['~standard'],
  },
  response: { '~standard': ItemsSchema['~standard'] },
})

export const getFoldersFolderIdWatermarkHandler = defineHandler({
  param: { '~standard': type({ folder_id: 'string' })['~standard'] },
  response: { '~standard': WatermarkSchema['~standard'] },
})

export const putFoldersFolderIdWatermarkHandler = defineHandler({
  param: { '~standard': type({ folder_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      watermark: type({
        imprint: type("'default'").describe(
          'The type of watermark to apply.\n\nCurrently only supports one option.',
        ),
      }).describe('The watermark to imprint on the folder.'),
    })['~standard'],
  },
  response: { '~standard': WatermarkSchema['~standard'] },
})

export const deleteFoldersFolderIdWatermarkHandler = defineHandler({
  param: { '~standard': type({ folder_id: 'string' })['~standard'] },
})

export const getFoldersFolderIdGetSharedLinkHandler = defineHandler({
  param: { '~standard': type({ folder_id: 'string' })['~standard'] },
  query: { '~standard': type({ fields: 'string' })['~standard'] },
  response: { '~standard': FolderFullSchema['~standard'] },
})

export const putFoldersFolderIdAddSharedLinkHandler = defineHandler({
  param: { '~standard': type({ folder_id: 'string' })['~standard'] },
  query: { '~standard': type({ fields: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'shared_link?': type({
        'access?': type("'open' | 'company' | 'collaborators'").describe(
          'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
        ),
        'password?': type('string | null').describe(
          'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
        ),
        'vanity_name?': type('string')
          .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
          .describe(
            'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
          ),
        'unshared_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
        ),
        'permissions?': type({
          'can_download?': type('boolean').describe(
            'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
          ),
          'can_preview?': type('boolean').describe(
            'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
          ),
          'can_edit?': type('boolean').describe(
            'This value can only be `false` for items\nwith a `type` of `folder`.',
          ),
        }),
        'one_time_passcode?': type(SharedLinkOtpWritableSchema).and(
          type('unknown').describe('One-time-passcode (OTP) settings for the shared link.'),
        ),
      }).describe(
        'The settings for the shared link to create on the folder.\n\nUse an empty object (`{}`) to use the default settings for shared\nlinks.',
      ),
    })['~standard'],
  },
  response: { '~standard': FolderFullSchema['~standard'] },
})

export const putFoldersFolderIdUpdateSharedLinkHandler = defineHandler({
  param: { '~standard': type({ folder_id: 'string' })['~standard'] },
  query: { '~standard': type({ fields: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'shared_link?': type({
        'access?': type("'open' | 'company' | 'collaborators'").describe(
          'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
        ),
        'password?': type('string').describe(
          'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
        ),
        'vanity_name?': type('string')
          .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
          .describe(
            'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
          ),
        'unshared_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
        ),
        'permissions?': type({
          'can_download?': type('boolean').describe(
            'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
          ),
          'can_preview?': type('boolean').describe(
            'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
          ),
          'can_edit?': type('boolean').describe(
            'This value can only be `false` for items\nwith a `type` of `folder`.',
          ),
        }),
        'one_time_passcode?': type(SharedLinkOtpWritableSchema).and(
          type('unknown').describe('One-time-passcode (OTP) settings for the shared link.'),
        ),
      }).describe('The settings for the shared link to update.'),
    })['~standard'],
  },
  response: { '~standard': FolderFullSchema['~standard'] },
})

export const putFoldersFolderIdRemoveSharedLinkHandler = defineHandler({
  param: { '~standard': type({ folder_id: 'string' })['~standard'] },
  query: { '~standard': type({ fields: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'shared_link?': type(type({}))
        .or('null')
        .describe('By setting this value to `null`, the shared link\nis removed from the folder.'),
    })['~standard'],
  },
  response: { '~standard': FolderFullSchema['~standard'] },
})

export const getFolderLocksHandler = defineHandler({
  query: { '~standard': type({ folder_id: 'string' })['~standard'] },
  response: { '~standard': FolderLocksSchema['~standard'] },
})

export const postFolderLocksHandler = defineHandler({
  json: {
    '~standard': type({
      'locked_operations?': type({
        move: type('boolean').describe('Whether moving the folder should be locked.'),
        delete: type('boolean').describe('Whether deleting the folder should be locked.'),
      }).describe(
        'The operations to lock for the folder. If `locked_operations` is\nincluded in the request, both `move` and `delete` must also be\nincluded and both set to `true`.',
      ),
      folder: type({
        type: type('string').describe(
          'The content type the lock is being applied to. Only `folder`\nis supported.',
        ),
        id: type('string').describe('The ID of the folder.'),
      }).describe('The folder to apply the lock to.'),
    })['~standard'],
  },
  response: { '~standard': FolderLockSchema['~standard'] },
})

export const deleteFolderLocksFolderLockIdHandler = defineHandler({
  param: { '~standard': type({ folder_lock_id: 'string' })['~standard'] },
})

export const getMetadataTemplatesHandler = defineHandler({
  query: {
    '~standard': type({
      metadata_instance_id: 'string.uuid',
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  response: { '~standard': MetadataTemplatesSchema['~standard'] },
})

export const getMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaHandler =
  defineHandler({ response: { '~standard': ClassificationTemplateSchema['~standard'] } })

export const putMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaAddHandler =
  defineHandler({
    json: {
      '~standard': type(
        type({
          op: type("'addEnumOption'").describe(
            'The type of change to perform on the classification\nobject.',
          ),
          fieldKey: type("'Box__Security__Classification__Key'").describe(
            'Defines classifications \navailable in the enterprise.',
          ),
          data: type({
            key: type('string').describe(
              'The label of the classification as shown in the web and\nmobile interfaces. This is the only field required to\nadd a classification.',
            ),
            'staticConfig?': type({
              'classification?': type({
                'classificationDefinition?': type('string').describe(
                  'A longer description of the classification.',
                ),
                'colorID?': type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .describe(
                    'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow.\n* `1`: Orange.\n* `2`: Watermelon red.\n* `3`: Purple rain.\n* `4`: Light blue.\n* `5`: Dark blue.\n* `6`: Light green.\n* `7`: Gray.',
                  ),
              }).describe('Additional details for the classification.'),
            }).describe('A static configuration for the classification.'),
          }).describe('The details of the classification to add.'),
        }).describe('A single classification to add to the enterprise.'),
      )
        .array()
        .describe(
          "An array that contains one or more classifications to add to\nthe enterprise's list of classifications.",
        )['~standard'],
    },
    response: { '~standard': ClassificationTemplateSchema['~standard'] },
  })

export const putMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaUpdateHandler =
  defineHandler({
    json: {
      '~standard': type(
        type({
          op: type("'editEnumOption'").describe(
            'The type of change to perform on the classification\nobject.',
          ),
          fieldKey: type("'Box__Security__Classification__Key'").describe(
            'Defines classifications \navailable in the enterprise.',
          ),
          enumOptionKey: type('string').describe(
            'The original label of the classification to change.',
          ),
          data: type({
            key: type('string').describe(
              'A new label for the classification, as it will be\nshown in the web and mobile interfaces.',
            ),
            'staticConfig?': type({
              'classification?': type({
                'classificationDefinition?': type('string').describe(
                  'A longer description of the classification.',
                ),
                'colorID?': type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .describe(
                    'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow.\n* `1`: Orange.\n* `2`: Watermelon red.\n* `3`: Purple rain.\n* `4`: Light blue.\n* `5`: Dark blue.\n* `6`: Light green.\n* `7`: Gray.',
                  ),
              }).describe('Additional details for the classification.'),
            }).describe('A static configuration for the classification.'),
          }).describe('The details of the updated classification.'),
        }).describe('A single classification to update.'),
      )
        .array()
        .describe('An array that contains one or more classifications to update.')['~standard'],
    },
    response: { '~standard': ClassificationTemplateSchema['~standard'] },
  })

export const getMetadataTemplatesScopeTemplateKeySchemaHandler = defineHandler({
  param: {
    '~standard': type({ scope: "'global' | 'enterprise'", template_key: 'string' })['~standard'],
  },
  response: { '~standard': MetadataTemplateSchema['~standard'] },
})

export const putMetadataTemplatesScopeTemplateKeySchemaHandler = defineHandler({
  param: {
    '~standard': type({ scope: "'global' | 'enterprise'", template_key: 'string' })['~standard'],
  },
  json: {
    '~standard': type(
      type({
        op: type(
          "'editTemplate' | 'addField' | 'reorderFields' | 'addEnumOption' | 'reorderEnumOptions' | 'reorderMultiSelectOptions' | 'addMultiSelectOption' | 'editField' | 'removeField' | 'editEnumOption' | 'removeEnumOption' | 'editMultiSelectOption' | 'removeMultiSelectOption'",
        ).describe(
          'The type of change to perform on the template. Some\nof these are hazardous as they will change existing templates.',
        ),
        'data?': type({
          '[string]': type(type('unknown').and('unknown')).and(
            type('unknown').describe(
              'A value for each of the fields that are present\non the metadata template.\nFor the `global.properties` template this can be\na list of zero or more fields,\nas this template allows for any generic key-value pairs \nto be stored stored in the template.',
            ),
          ),
        }).describe(
          'The data for the operation. This will vary depending on the\noperation being performed.',
        ),
        'fieldKey?': type('string').describe(
          'For operations that affect a single field this defines the key of\nthe field that is affected.',
        ),
        'fieldKeys?': type('string[]').describe(
          'For operations that affect multiple fields this defines the keys\nof the fields that are affected.',
        ),
        'enumOptionKey?': type('string').describe(
          'For operations that affect a single `enum` option this defines\nthe key of the option that is affected.',
        ),
        'enumOptionKeys?': type('string[]').describe(
          'For operations that affect multiple `enum` options this defines\nthe keys of the options that are affected.',
        ),
        'multiSelectOptionKey?': type('string').describe(
          'For operations that affect a single multi select option this\ndefines the key of the option that is affected.',
        ),
        'multiSelectOptionKeys?': type('string[]').describe(
          'For operations that affect multiple multi select options this\ndefines the keys of the options that are affected.',
        ),
      }).describe(
        'A [JSON-Patch](https://tools.ietf.org/html/rfc6902) operation for a\nchange to make to the metadata instance.',
      ),
    )
      .array()
      .describe(
        'A [JSON-Patch](https://tools.ietf.org/html/rfc6902)\nspecification for the changes to make to the metadata\ntemplate.\n\nThe changes are represented as a JSON array of\noperation objects.',
      )['~standard'],
  },
  response: { '~standard': MetadataTemplateSchema['~standard'] },
})

export const deleteMetadataTemplatesScopeTemplateKeySchemaHandler = defineHandler({
  param: {
    '~standard': type({ scope: "'global' | 'enterprise'", template_key: 'string' })['~standard'],
  },
})

export const getMetadataTemplatesTemplateIdHandler = defineHandler({
  param: { '~standard': type({ template_id: 'string' })['~standard'] },
  response: { '~standard': MetadataTemplateSchema['~standard'] },
})

export const getMetadataTemplatesGlobalHandler = defineHandler({
  query: {
    '~standard': type({
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  response: { '~standard': MetadataTemplatesSchema['~standard'] },
})

export const getMetadataTemplatesEnterpriseHandler = defineHandler({
  query: {
    '~standard': type({
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  response: { '~standard': MetadataTemplatesSchema['~standard'] },
})

export const postMetadataTemplatesSchemaHandler = defineHandler({
  json: {
    '~standard': type({
      scope: type('string').describe(
        "The scope of the metadata template to create. Applications can\nonly create templates for use within the authenticated user's\nenterprise.\n\nThis value needs to be set to `enterprise`, as `global` scopes can\nnot be created by applications.",
      ),
      'templateKey?': type('string')
        .and(/^[a-zA-Z_][-a-zA-Z0-9_]*$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'A unique identifier for the template. This identifier needs to be\nunique across the enterprise for which the metadata template is\nbeing created.\n\nWhen not provided, the API will create a unique `templateKey`\nbased on the value of the `displayName`.',
        ),
      displayName: type('string')
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
        .describe('The display name of the template.'),
      'hidden?': type('boolean').describe(
        'Defines if this template is visible in the Box web app UI, or if\nit is purely intended for usage through the API.',
      ),
      'fields?': type(
        type({
          type: type("'string' | 'float' | 'date' | 'enum' | 'multiSelect' | 'taxonomy'").describe(
            'The type of field. The basic fields are a `string` field for text, a\n`float` field for numbers, and a `date` field to present the user with a\ndate-time picker.\n\nAdditionally, metadata templates support an `enum` field for a basic list\nof items, and `multiSelect` field for a similar list of items where the\nuser can select more than one value.\n\nMetadata taxonomies are also supported as a `taxonomy` field type \nwith a specific set of additional properties, which describe its structure.',
          ),
          key: type('string')
            .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
            .describe(
              'A unique identifier for the field. The identifier must\nbe unique within the template to which it belongs.',
            ),
          displayName: type('string')
            .narrow(
              (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
            )
            .describe(
              'The display name of the field as it is shown to the user in the web and\nmobile apps.',
            ),
          'description?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
            )
            .describe('A description of the field. This is not shown to the user.'),
          'hidden?': type('boolean').describe(
            'Whether this field is hidden in the UI for the user and can only be set\nthrough the API instead.',
          ),
          'options?': type(
            type({
              key: type('string').describe(
                'The text value of the option. This represents both the display name of the\noption and the internal key used when updating templates.',
              ),
            }).describe(
              'An option for a Metadata Template Field.\n\nOptions only need to be provided for fields of type `enum` and `multiSelect`.\nOptions represent the value(s) a user can select for the field either through\nthe UI or through the API.',
            ),
          )
            .array()
            .describe(
              'A list of options for this field. This is used in combination with the\n`enum` and `multiSelect` field types.',
            ),
          'taxonomyKey?': type('string').describe(
            'The unique key of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
          ),
          'taxonomyId?': type('string').describe(
            'The unique ID of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
          ),
          'namespace?': type('string').describe(
            'The namespace of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
          ),
          'optionsRules?': type({
            'multiSelect?': type('boolean').describe(
              'Whether to allow users to select multiple values.',
            ),
            'selectableLevels?': type('number.integer[]').describe(
              'An array of integers defining which levels of the taxonomy are\nselectable by users.',
            ),
          }).describe(
            'An object defining additional rules for the options of the taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
          ),
        }).describe(
          'A field within a metadata template. Fields can be a basic text, date, or\nnumber field, a list of options, or a taxonomy.',
        ),
      )
        .array()
        .describe(
          'An ordered list of template fields which are part of the template.\nEach field can be a regular text field, date field, number field,\nas well as a single or multi-select list.',
        ),
      'copyInstanceOnItemCopy?': type('boolean').describe(
        'Whether or not to copy any metadata attached to a file or folder\nwhen it is copied. By default, metadata is not copied along with a\nfile or folder when it is copied.',
      ),
    })['~standard'],
  },
  response: { '~standard': MetadataTemplateSchema['~standard'] },
})

export const postMetadataTemplatesSchemaClassificationsHandler = defineHandler({
  json: {
    '~standard': type({
      scope: type("'enterprise'").describe(
        'The scope in which to create the classifications. This should\nbe `enterprise` or `enterprise_{id}` where `id` is the unique\nID of the enterprise.',
      ),
      templateKey: type("'securityClassification-6VMVochwUWo'").describe(
        'Defines the list of metadata templates.',
      ),
      displayName: type("'Classification'").describe(
        'The name of the\ntemplate as shown in web and mobile interfaces.',
      ),
      'hidden?': type('boolean').describe(
        'Determines if the classification template is\nhidden or available on web and mobile\ndevices.',
      ),
      'copyInstanceOnItemCopy?': type('boolean').describe(
        'Determines if classifications are\ncopied along when the file or folder is\ncopied.',
      ),
      fields: type(
        type({
          type: type("'enum'").describe('The type of the field\nthat is always enum.'),
          key: type("'Box__Security__Classification__Key'").describe(
            'Defines classifications \navailable in the enterprise.',
          ),
          displayName: type("'Classification'").describe('A display name for the classification.'),
          'hidden?': type('boolean').describe(
            'Determines if the classification\ntemplate is\nhidden or available on\nweb and mobile\ndevices.',
          ),
          options: type(
            type({
              key: type('string').describe(
                'The display name and key this classification. This\nwill be show in the Box UI.',
              ),
              'staticConfig?': type({
                'classification?': type({
                  'classificationDefinition?': type('string').describe(
                    'A longer description of the classification.',
                  ),
                  'colorID?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe(
                      'An identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may\nchange without notice. Currently, the color\nmappings are as follows.\n\n* `0`: Yellow.\n* `1`: Orange.\n* `2`: Watermelon red.\n* `3`: Purple rain.\n* `4`: Light blue.\n* `5`: Dark blue.\n* `6`: Light green.\n* `7`: Gray.',
                    ),
                }).describe('Additional information about the classification.'),
              }).describe('Additional information about the classification.'),
            }).describe('An individual classification.'),
          )
            .array()
            .describe('The actual list of classifications that are present on\nthis template.'),
        }).describe('The `enum` field which holds all the valid classification\nvalues.'),
      )
        .array()
        .describe(
          'The classification template requires exactly\none field, which holds\nall the valid classification values.',
        ),
    })['~standard'],
  },
  response: { '~standard': ClassificationTemplateSchema['~standard'] },
})

export const getMetadataTemplatesNamespaceTemplateKeyFieldsFieldKeyOptionsHandler = defineHandler({
  param: {
    '~standard': type({ namespace: 'string', template_key: 'string', field_key: 'string' })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'level?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'parent?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ancestor?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'query?': 'string',
      'include-total-result-count?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'only-selectable-options?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  response: { '~standard': MetadataTaxonomyNodesSchema['~standard'] },
})

export const getMetadataCascadePoliciesHandler = defineHandler({
  query: {
    '~standard': type({
      folder_id: 'string',
      'owner_enterprise_id?': 'string',
      'marker?': 'string',
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': MetadataCascadePoliciesSchema['~standard'] },
})

export const postMetadataCascadePoliciesHandler = defineHandler({
  json: {
    '~standard': type({
      folder_id: type('string').describe(
        'The ID of the folder to apply the policy to. This folder will\nneed to already have an instance of the targeted metadata\ntemplate applied to it.',
      ),
      scope: type("'global' | 'enterprise'").describe(
        'The scope of the targeted metadata template. This template will\nneed to already have an instance applied to the targeted folder.',
      ),
      templateKey: type('string').describe(
        "The key of the targeted metadata template. This template will\nneed to already have an instance applied to the targeted folder.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: https://developer.box.com/reference/get-metadata-templates-enterprise\n[file]: https://developer.box.com/reference/get-files-id-metadata\n[folder]: https://developer.box.com/reference/get-folders-id-metadata",
      ),
    })['~standard'],
  },
  response: { '~standard': MetadataCascadePolicySchema['~standard'] },
})

export const getMetadataCascadePoliciesMetadataCascadePolicyIdHandler = defineHandler({
  param: { '~standard': type({ metadata_cascade_policy_id: 'string' })['~standard'] },
  response: { '~standard': MetadataCascadePolicySchema['~standard'] },
})

export const deleteMetadataCascadePoliciesMetadataCascadePolicyIdHandler = defineHandler({
  param: { '~standard': type({ metadata_cascade_policy_id: 'string' })['~standard'] },
})

export const postMetadataCascadePoliciesMetadataCascadePolicyIdApplyHandler = defineHandler({
  param: { '~standard': type({ metadata_cascade_policy_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      conflict_resolution: type("'none' | 'overwrite'").describe(
        'Describes the desired behavior when dealing with the conflict\nwhere a metadata template already has an instance applied\nto a child.\n\n* `none` will preserve the existing value on the file\n* `overwrite` will force-apply the templates values over\n  any existing values.',
      ),
    })['~standard'],
  },
})

export const postMetadataQueriesExecuteReadHandler = defineHandler({
  json: { '~standard': MetadataQuerySchema['~standard'] },
  response: { '~standard': MetadataQueryResultsSchema['~standard'] },
})

export const getCommentsCommentIdHandler = defineHandler({
  param: { '~standard': type({ comment_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': CommentFullSchema['~standard'] },
})

export const putCommentsCommentIdHandler = defineHandler({
  param: { '~standard': type({ comment_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'message?': type('string').describe('The text of the comment to update.'),
    })['~standard'],
  },
  response: { '~standard': CommentFullSchema['~standard'] },
})

export const deleteCommentsCommentIdHandler = defineHandler({
  param: { '~standard': type({ comment_id: 'string' })['~standard'] },
})

export const postCommentsHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      message: type('string').describe(
        'The text of the comment.\n\nTo mention a user, use the `tagged_message`\nparameter instead.',
      ),
      'tagged_message?': type('string').describe(
        "The text of the comment, including `@[user_id:name]`\nsomewhere in the message to mention another user, which\nwill send them an email notification, letting them know\nthey have been mentioned.\n\nThe `user_id` is the target user's ID, where the `name`\ncan be any custom phrase. In the Box UI this name will\nlink to the user's profile.\n\nIf you are not mentioning another user, use `message`\ninstead.",
      ),
      item: type({
        id: type('string').describe('The ID of the item.'),
        type: type("'file' | 'comment'").describe(
          'The type of the item that this comment will be placed on.',
        ),
      }).describe('The item to attach the comment to.'),
    })['~standard'],
  },
  response: { '~standard': CommentFullSchema['~standard'] },
})

export const getCollaborationsCollaborationIdHandler = defineHandler({
  param: { '~standard': type({ collaboration_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': CollaborationSchema['~standard'] },
})

export const putCollaborationsCollaborationIdHandler = defineHandler({
  param: { '~standard': type({ collaboration_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'role?': type(
        "'editor' | 'viewer' | 'previewer' | 'uploader' | 'previewer uploader' | 'viewer uploader' | 'co-owner' | 'owner'",
      ).describe('The level of access granted.'),
      'status?': type("'pending' | 'accepted' | 'rejected'").describe(
        'Set the status of a `pending` collaboration invitation,\neffectively accepting, or rejecting the invite.',
      ),
      'expires_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Update the expiration date for the collaboration. At this date,\nthe collaboration will be automatically removed from the item.\n\nThis feature will only work if the **Automatically remove invited\ncollaborators: Allow folder owners to extend the expiry date**\nsetting has been enabled in the **Enterprise Settings**\nof the **Admin Console**. When the setting is not enabled,\ncollaborations can not have an expiry date and a value for this\nfield will be result in an error.\n\nAdditionally, a collaboration can only be given an\nexpiration if it was created after the **Automatically remove\ninvited collaborator** setting was enabled.',
      ),
      'can_view_path?': type('boolean').describe(
        "Determines if the invited users can see the entire parent path to\nthe associated folder. The user will not gain privileges in any\nparent folder and therefore can not see content the user is not\ncollaborated on.\n\nBe aware that this meaningfully increases the time required to load the\ninvitee's **All Files** page. We recommend you limit the number of\ncollaborations with `can_view_path` enabled to 1,000 per user.\n\nOnly an owner or co-owners can invite collaborators with a `can_view_path` of\n`true`. Only an owner can update `can_view_path` on existing collaborations.\n\n`can_view_path` can only be used for folder collaborations.\n\nWhen you delete a folder with `can_view_path=true`, collaborators may still see the parent path. \nFor instructions on how to remove this, see \n[Even though a folder invited via can_view_path is deleted, the path remains displayed](https://support.box.com/hc/en-us/articles/37472814319891-Even-though-a-folder-invited-via-can-view-path-is-deleted-the-path-remains-displayed).",
      ),
    })['~standard'],
  },
  response: { '~standard': CollaborationSchema['~standard'] },
})

export const deleteCollaborationsCollaborationIdHandler = defineHandler({
  param: { '~standard': type({ collaboration_id: 'string' })['~standard'] },
})

export const getCollaborationsHandler = defineHandler({
  query: {
    '~standard': type({
      status: "'pending'",
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  response: { '~standard': CollaborationsOffsetPaginatedSchema['~standard'] },
})

export const postCollaborationsHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'notify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      item: type({
        'type?': type("'file' | 'folder'").describe(
          'The type of the item that this collaboration will be\ngranted access to.',
        ),
        'id?': type('string').describe('The ID of the item that will be granted access to.'),
      }).describe('The item to attach the comment to.'),
      accessible_by: type({
        type: type("'user' | 'group'").describe('The type of collaborator to invite.'),
        'id?': type('string').describe(
          'The ID of the user or group.\n\nAlternatively, use `login` to specify a user by email\naddress.',
        ),
        'login?': type('string').describe(
          'The email address of the user to grant access to the item.\n\nAlternatively, use `id` to specify a user by user ID.',
        ),
      }).describe('The user or group to give access to the item.'),
      role: type(
        "'editor' | 'viewer' | 'previewer' | 'uploader' | 'previewer uploader' | 'viewer uploader' | 'co-owner'",
      ).describe('The level of access granted.'),
      'is_access_only?': type('boolean').describe(
        "If set to `true`, collaborators have access to\nshared items, but such items won't be visible in the\nAll Files list. Additionally, collaborators won't\nsee the path to the root folder for the\nshared item.",
      ),
      'can_view_path?': type('boolean').describe(
        "Determines if the invited users can see the entire parent path to\nthe associated folder. The user will not gain privileges in any\nparent folder and therefore can not see content the user is not\ncollaborated on.\n\nBe aware that this meaningfully increases the time required to load the\ninvitee's **All Files** page. We recommend you limit the number of\ncollaborations with `can_view_path` enabled to 1,000 per user.\n\nOnly an owner or co-owners can invite collaborators with a `can_view_path` of\n`true`. Only an owner can update `can_view_path` on existing collaborations.\n\n`can_view_path` can only be used for folder collaborations.\n\nWhen you delete a folder with `can_view_path=true`, collaborators may still see the parent path. \nFor instructions on how to remove this, see \n[Even though a folder invited via can_view_path is deleted, the path remains displayed](https://support.box.com/hc/en-us/articles/37472814319891-Even-though-a-folder-invited-via-can-view-path-is-deleted-the-path-remains-displayed).",
      ),
      'expires_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Set the expiration date for the collaboration. At this date, the\ncollaboration will be automatically removed from the item.\n\nThis feature will only work if the **Automatically remove invited\ncollaborators: Allow folder owners to extend the expiry date**\nsetting has been enabled in the **Enterprise Settings**\nof the **Admin Console**. When the setting is not enabled,\ncollaborations can not have an expiry date and a value for this\nfield will be result in an error.',
      ),
    })['~standard'],
  },
  response: { '~standard': CollaborationSchema['~standard'] },
})

export const getSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'scope?': "'user_content' | 'enterprise_content'",
      'file_extensions?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'created_at_range?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'updated_at_range?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'size_range?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'owner_user_ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'recent_updater_user_ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ancestor_folder_ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'content_types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'name' | 'description' | 'file_content' | 'comments' | 'tags'").array(),
      ),
      'type?': "'file' | 'folder' | 'web_link'",
      'trash_content?': "'non_trashed_only' | 'trashed_only' | 'all_items'",
      'mdfilters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type({
              'scope?': type("'global' | 'enterprise' | 'enterprise_{enterprise_id}'").describe(
                'Specifies the scope of the template to filter search results by.\n\nThis will be `enterprise_{enterprise_id}` for templates defined\nfor use in this enterprise, and `global` for general templates\nthat are available to all enterprises using Box.',
              ),
              'templateKey?': type('string').describe(
                "The key of the template used to filter search results.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: https://developer.box.com/reference/get-metadata-templates-enterprise\n[file]: https://developer.box.com/reference/get-files-id-metadata\n[folder]: https://developer.box.com/reference/get-folders-id-metadata",
              ),
              'filters?': type({
                '[string]': type(
                  type(
                    type('unknown')
                      .pipe((data, ctx) => {
                        for (const branch of [
                          type('string'),
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isFinite(value) ? value : ctx.error('a number')
                          }),
                          type('unknown')
                            .pipe((data) =>
                              data === undefined || Array.isArray(data) ? data : [data],
                            )
                            .to('string[]')
                            .describe(
                              'Specifies the values to match for a `multiSelect` metadata\nfield. When performing a search, the query will essentially\nperform an `OR` operation to match any template where any of\nthe provided values match this field.',
                            ),
                          type({
                            'lt?': type('string')
                              .pipe((data, ctx) => {
                                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                  data,
                                )
                                  ? Number(data)
                                  : Number.NaN
                                return Number.isFinite(value) ? value : ctx.error('a number')
                              })
                              .describe(
                                'Specifies the (inclusive) upper bound for the metadata field\nvalue. The value of a field must be lower than (`lt`) or\nequal to this value for the search query to match this\ntemplate.',
                              ),
                            'gt?': type('string')
                              .pipe((data, ctx) => {
                                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                  data,
                                )
                                  ? Number(data)
                                  : Number.NaN
                                return Number.isFinite(value) ? value : ctx.error('a number')
                              })
                              .describe(
                                'Specifies the (inclusive) lower bound for the metadata field\nvalue. The value of a field must be greater than (`gt`) or\nequal to this value for the search query to match this\ntemplate.',
                              ),
                          }).describe(
                            'Specifies which `float` field on the template to filter the search\nresults by, specifying a range of values that can match.',
                          ),
                          MetadataFieldFilterDateRangeSchema,
                        ]) {
                          const out = branch(data)
                          if (!(out instanceof type.errors)) return out
                        }
                        return ctx.error('one of the members')
                      })
                      .describe('A value of metadata filter.'),
                  ).and('unknown'),
                ).and('unknown'),
              }).describe(
                'Specifies which fields on the template to filter the search\nresults by. When more than one field is specified, the query\nperforms a logical `AND` to ensure that the instance of the\ntemplate matches each of the fields specified.',
              ),
            }).describe('A metadata template used to filter the search results.'),
          ).array(),
        ).and(type('unknown[] == 1')),
      ),
      'sort?': "'modified_at' | 'relevance'",
      'direction?': "'DESC' | 'ASC'",
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 200n || ctx.mustBe('at most 200')),
      'include_recent_shared_links?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'deleter_user_ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'deleted_at_range?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': SearchResultsResponseSchema['~standard'] },
})

export const postTasksHandler = defineHandler({
  json: {
    '~standard': type({
      item: type({
        'id?': type('string').describe('The ID of the file.'),
        'type?': type("'file'").describe('The value will always be `file`.'),
      }).describe('The file to attach the task to.'),
      'action?': type("'review' | 'complete'").describe(
        'The action the task assignee will be prompted to do. Must be\n\n* `review` defines an approval task that can be approved or,\nrejected\n* `complete` defines a general task which can be completed.',
      ),
      'message?': type('string').describe('An optional message to include with the task.'),
      'due_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Defines when the task is due. Defaults to `null` if not\nprovided.'),
      'completion_rule?': type("'all_assignees' | 'any_assignee'").describe(
        'Defines which assignees need to complete this task before the task\nis considered completed.\n\n* `all_assignees` (default) requires all assignees to review or\napprove the task in order for it to be considered completed.\n* `any_assignee` accepts any one assignee to review or\napprove the task in order for it to be considered completed.',
      ),
    })['~standard'],
  },
  response: { '~standard': TaskSchema['~standard'] },
})

export const getTasksTaskIdHandler = defineHandler({
  param: { '~standard': type({ task_id: 'string' })['~standard'] },
  response: { '~standard': TaskSchema['~standard'] },
})

export const putTasksTaskIdHandler = defineHandler({
  param: { '~standard': type({ task_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'action?': type("'review' | 'complete'").describe(
        'The action the task assignee will be prompted to do. Must be\n\n* `review` defines an approval task that can be approved or\nrejected,\n* `complete` defines a general task which can be completed.',
      ),
      'message?': type('string').describe('The message included with the task.'),
      'due_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the task is due at.'),
      'completion_rule?': type("'all_assignees' | 'any_assignee'").describe(
        'Defines which assignees need to complete this task before the task\nis considered completed.\n\n* `all_assignees` (default) requires all assignees to review or\napprove the task in order for it to be considered completed.\n* `any_assignee` accepts any one assignee to review or\napprove the task in order for it to be considered completed.',
      ),
    })['~standard'],
  },
  response: { '~standard': TaskSchema['~standard'] },
})

export const deleteTasksTaskIdHandler = defineHandler({
  param: { '~standard': type({ task_id: 'string' })['~standard'] },
})

export const getTasksTaskIdAssignmentsHandler = defineHandler({
  param: { '~standard': type({ task_id: 'string' })['~standard'] },
  response: { '~standard': TaskAssignmentsSchema['~standard'] },
})

export const postTaskAssignmentsHandler = defineHandler({
  json: {
    '~standard': type({
      task: type({
        id: type('string').describe('The ID of the task.'),
        type: type("'task'").describe('The type of the item to assign.'),
      }).describe('The task to assign to a user.'),
      assign_to: type({
        'id?': type('string').describe(
          'The ID of the user to assign to the\ntask.\n\nTo specify a user by their email\naddress use the `login` parameter.',
        ),
        'login?': type('string').describe(
          'The email address of the user to assign to the task.\nTo specify a user by their user ID please use the `id` parameter.',
        ),
      }).describe('The user to assign the task to.'),
    })['~standard'],
  },
  response: { '~standard': TaskAssignmentSchema['~standard'] },
})

export const getTaskAssignmentsTaskAssignmentIdHandler = defineHandler({
  param: { '~standard': type({ task_assignment_id: 'string' })['~standard'] },
  response: { '~standard': TaskAssignmentSchema['~standard'] },
})

export const putTaskAssignmentsTaskAssignmentIdHandler = defineHandler({
  param: { '~standard': type({ task_assignment_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'message?': type('string').describe(
        'An optional message by the assignee that can be added to the task.',
      ),
      'resolution_state?': type("'completed' | 'incomplete' | 'approved' | 'rejected'").describe(
        'The state of the task assigned to the user.\n\n* For a task with an `action` value of `complete` this can be\n`incomplete` or `completed`.\n* For a task with an `action` of `review` this can be\n`incomplete`, `approved`, or `rejected`.',
      ),
    })['~standard'],
  },
  response: { '~standard': TaskAssignmentSchema['~standard'] },
})

export const deleteTaskAssignmentsTaskAssignmentIdHandler = defineHandler({
  param: { '~standard': type({ task_assignment_id: 'string' })['~standard'] },
})

export const getSharedItemsHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: { '~standard': type({ 'if-none-match?': 'string', boxapi: 'string' })['~standard'] },
  response: { '~standard': FileFullSchema['~standard'] },
})

export const getSharedItemsFoldersHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: { '~standard': type({ 'if-none-match?': 'string', boxapi: 'string' })['~standard'] },
  response: { '~standard': FolderFullSchema['~standard'] },
})

export const postWebLinksHandler = defineHandler({
  json: {
    '~standard': type({
      url: type('string').describe(
        'The URL that this web link links to. Must start with\n`"http://"` or `"https://"`.',
      ),
      parent: type({ id: type('string').describe('The ID of parent folder.') }).describe(
        'The parent folder to create the web link within.',
      ),
      'name?': type('string').describe('Name of the web link. Defaults to the URL if not set.'),
      'description?': type('string').describe('Description of the web link.'),
    })['~standard'],
  },
  response: { '~standard': WebLinkSchema['~standard'] },
})

export const getWebLinksWebLinkIdHandler = defineHandler({
  param: { '~standard': type({ web_link_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'boxapi?': 'string' })['~standard'] },
  response: { '~standard': WebLinkSchema['~standard'] },
})

export const putWebLinksWebLinkIdHandler = defineHandler({
  param: { '~standard': type({ web_link_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'url?': type('string').describe(
        'The new URL that the web link links to. Must start with\n`"http://"` or `"https://"`.',
      ),
      'parent?': type(
        type({
          'id?': type('string').describe('The ID of parent item.'),
          'user_id?': type('string').describe(
            'The input for `user_id` is optional. Moving to non-root folder is not allowed when `user_id` is present. Parent folder id should be zero when `user_id` is provided.',
          ),
        }).describe('The parent for this item.'),
      ).and(
        type('unknown').describe(
          'The new parent folder to put the web link in.\nUse this to move the web link to a different folder.',
        ),
      ),
      'name?': type('string').describe(
        'A new name for the web link. Defaults to the URL if not set.',
      ),
      'description?': type('string').describe('A new description of the web link.'),
      'shared_link?': type({
        'access?': type("'open' | 'company' | 'collaborators'").describe(
          'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
        ),
        'password?': type('string | null').describe(
          'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
        ),
        'vanity_name?': type('string')
          .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
          .describe(
            'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
          ),
        'unshared_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
        ),
        'one_time_passcode?': type(SharedLinkOtpWritableSchema).and(
          type('unknown').describe('One-time-passcode (OTP) settings for the shared link.'),
        ),
      }).describe('The settings for the shared link to update.'),
    })['~standard'],
  },
  response: { '~standard': WebLinkSchema['~standard'] },
})

export const postWebLinksWebLinkIdHandler = defineHandler({
  param: { '~standard': type({ web_link_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'name?': type('string').describe('An optional new name for the web link.'),
      'parent?': type(
        type({ 'id?': type('string').describe('The ID of parent item.') }).describe(
          'The parent for this item.',
        ),
      ).and(
        type('unknown').describe(
          'Specifies an optional ID of a folder to restore the web link\nto when the original folder no longer exists.\n\nPlease be aware that this ID will only be used if the original\nfolder no longer exists. Use this ID to provide a fallback\nlocation to restore the web link to if the original location\nhas been deleted.',
        ),
      ),
    })['~standard'],
  },
  response: { '~standard': TrashWebLinkRestoredSchema['~standard'] },
})

export const deleteWebLinksWebLinkIdHandler = defineHandler({
  param: { '~standard': type({ web_link_id: 'string' })['~standard'] },
})

export const getWebLinksWebLinkIdTrashHandler = defineHandler({
  param: { '~standard': type({ web_link_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': TrashWebLinkSchema['~standard'] },
})

export const deleteWebLinksWebLinkIdTrashHandler = defineHandler({
  param: { '~standard': type({ web_link_id: 'string' })['~standard'] },
})

export const getWebLinksWebLinkIdGetSharedLinkHandler = defineHandler({
  param: { '~standard': type({ web_link_id: 'string' })['~standard'] },
  query: { '~standard': type({ fields: 'string' })['~standard'] },
  response: { '~standard': WebLinkSchema['~standard'] },
})

export const putWebLinksWebLinkIdAddSharedLinkHandler = defineHandler({
  param: { '~standard': type({ web_link_id: 'string' })['~standard'] },
  query: { '~standard': type({ fields: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'shared_link?': type({
        'access?': type("'open' | 'company' | 'collaborators'").describe(
          'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the file (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
        ),
        'password?': type('string | null').describe(
          'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
        ),
        'vanity_name?': type('string')
          .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
          .describe(
            'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
          ),
        'unshared_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
        ),
        'permissions?': type({
          'can_download?': type('boolean').describe(
            'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
          ),
          'can_preview?': type('boolean').describe(
            'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
          ),
          'can_edit?': type('boolean').describe(
            'This value can only be `true` is `type` is `file`.',
          ),
        }),
        'one_time_passcode?': type(SharedLinkOtpWritableSchema).and(
          type('unknown').describe('One-time-passcode (OTP) settings for the shared link.'),
        ),
      }).describe(
        'The settings for the shared link to create on the web link.\n\nUse an empty object (`{}`) to use the default settings for shared\nlinks.',
      ),
    })['~standard'],
  },
  response: { '~standard': WebLinkSchema['~standard'] },
})

export const putWebLinksWebLinkIdUpdateSharedLinkHandler = defineHandler({
  param: { '~standard': type({ web_link_id: 'string' })['~standard'] },
  query: { '~standard': type({ fields: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'shared_link?': type({
        'access?': type("'open' | 'company' | 'collaborators'").describe(
          'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
        ),
        'password?': type('string | null').describe(
          'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
        ),
        'vanity_name?': type('string')
          .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
          .describe(
            'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
          ),
        'unshared_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
        ),
        'permissions?': type({
          'can_download?': type('boolean').describe(
            'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
          ),
          'can_preview?': type('boolean').describe(
            'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
          ),
          'can_edit?': type('boolean').describe(
            'This value can only be `true` is `type` is `file`.',
          ),
        }),
        'one_time_passcode?': type(SharedLinkOtpWritableSchema).and(
          type('unknown').describe('One-time-passcode (OTP) settings for the shared link.'),
        ),
      }).describe('The settings for the shared link to update.'),
    })['~standard'],
  },
  response: { '~standard': WebLinkSchema['~standard'] },
})

export const putWebLinksWebLinkIdRemoveSharedLinkHandler = defineHandler({
  param: { '~standard': type({ web_link_id: 'string' })['~standard'] },
  query: { '~standard': type({ fields: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'shared_link?': type(type({}))
        .or('null')
        .describe(
          'By setting this value to `null`, the shared link\nis removed from the web link.',
        ),
    })['~standard'],
  },
  response: { '~standard': WebLinkSchema['~standard'] },
})

export const getSharedItemsWebLinksHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: { '~standard': type({ 'if-none-match?': 'string', boxapi: 'string' })['~standard'] },
  response: { '~standard': WebLinkSchema['~standard'] },
})

export const getSharedItemsAppItemsHandler = defineHandler({
  header: { '~standard': type({ boxapi: 'string' })['~standard'] },
  response: { '~standard': AppItemSchema['~standard'] },
})

export const getUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'filter_term?': 'string',
      'user_type?': "'all' | 'managed' | 'external'",
      'external_app_user_id?': 'string',
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'usemarker?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'marker?': 'string',
    })['~standard'],
  },
  response: { '~standard': UsersSchema['~standard'] },
})

export const postUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('The name of the user.'),
      'login?': type('string').describe(
        'The email address the user uses to log in\n\nRequired, unless `is_platform_access_only`\nis set to `true`.',
      ),
      'is_platform_access_only?': type('boolean').describe(
        'Specifies that the user is an app user.',
      ),
      'role?': type("'coadmin' | 'user'").describe('The user’s enterprise role.'),
      'language?': type('string').describe(
        'The language of the user, formatted in modified version of the\n[ISO 639-1](https://developer.box.com/guides/api-calls/language-codes) format.',
      ),
      'is_sync_enabled?': type('boolean').describe('Whether the user can use Box Sync.'),
      'job_title?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The user’s job title.'),
      'phone?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The user’s phone number.'),
      'address?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The user’s address.'),
      'space_amount?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The user’s total available space in bytes. Set this to `-1` to\nindicate unlimited storage.',
        ),
      'tracking_codes?': type(TrackingCodeSchema)
        .array()
        .describe(
          'Tracking codes allow an admin to generate reports from the\nadmin console and assign an attribute to a specific group\nof users. This setting must be enabled for an enterprise before it\ncan be used.',
        ),
      'can_see_managed_users?': type('boolean').describe(
        'Whether the user can see other enterprise users in their\ncontact list.',
      ),
      'timezone?': type('string').describe("The user's timezone."),
      'is_external_collab_restricted?': type('boolean').describe(
        'Whether the user is allowed to collaborate with users outside\ntheir enterprise.',
      ),
      'is_exempt_from_device_limits?': type('boolean').describe(
        'Whether to exempt the user from enterprise device limits.',
      ),
      'is_exempt_from_login_verification?': type('boolean').describe(
        'Whether the user must use two-factor authentication.',
      ),
      'status?': type(
        "'active' | 'inactive' | 'cannot_delete_edit' | 'cannot_delete_edit_upload'",
      ).describe("The user's account status."),
      'external_app_user_id?': type('string').describe(
        'An external identifier for an app user, which can be used to look\nup the user. This can be used to tie user IDs from external\nidentity providers to Box users.',
      ),
    })['~standard'],
  },
  response: { '~standard': UserFullSchema['~standard'] },
})

export const getUsersMeHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': UserFullSchema['~standard'] },
})

export const postUsersTerminateSessionsHandler = defineHandler({
  json: {
    '~standard': type({
      user_ids: type('string[]').describe('A list of user IDs.'),
      user_logins: type('string[]').describe('A list of user logins.'),
    })['~standard'],
  },
  response: { '~standard': SessionTerminationMessageSchema['~standard'] },
})

export const getUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': UserFullSchema['~standard'] },
})

export const putUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'enterprise?': type('string | null').describe(
        'Set this to `null` to roll the user out of the enterprise\nand make them a free user.',
      ),
      'notify?': type('boolean').describe(
        'Whether the user should receive an email when they\nare rolled out of an enterprise.',
      ),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('The name of the user.'),
      'login?': type('string').describe(
        "The email address the user uses to log in\n\nNote: If the target user's email is not confirmed, then the\nprimary login address cannot be changed.",
      ),
      'role?': type("'coadmin' | 'user'").describe('The user’s enterprise role.'),
      'language?': type('string').describe(
        'The language of the user, formatted in modified version of the\n[ISO 639-1](https://developer.box.com/guides/api-calls/language-codes) format.',
      ),
      'is_sync_enabled?': type('boolean').describe('Whether the user can use Box Sync.'),
      'job_title?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The user’s job title.'),
      'phone?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The user’s phone number.'),
      'address?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The user’s address.'),
      'tracking_codes?': type(TrackingCodeSchema)
        .array()
        .describe(
          'Tracking codes allow an admin to generate reports from the\nadmin console and assign an attribute to a specific group\nof users. This setting must be enabled for an enterprise before it\ncan be used.',
        ),
      'can_see_managed_users?': type('boolean').describe(
        'Whether the user can see other enterprise users in their\ncontact list.',
      ),
      'timezone?': type('string').describe("The user's timezone."),
      'is_external_collab_restricted?': type('boolean').describe(
        'Whether the user is allowed to collaborate with users outside\ntheir enterprise.',
      ),
      'is_exempt_from_device_limits?': type('boolean').describe(
        'Whether to exempt the user from enterprise device limits.',
      ),
      'is_exempt_from_login_verification?': type('boolean').describe(
        'Whether the user must use two-factor authentication.',
      ),
      'is_password_reset_required?': type('boolean').describe(
        'Whether the user is required to reset their password.',
      ),
      'is_collaborated_content_available_when_owner_inactive?': type('boolean').describe(
        'Whether collaborators can access content owned by the user when\nthe user is inactive. This setting preserves existing\ncollaborator access and does not grant new permissions.',
      ),
      'status?': type(
        "'active' | 'inactive' | 'cannot_delete_edit' | 'cannot_delete_edit_upload'",
      ).describe("The user's account status."),
      'space_amount?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The user’s total available space in bytes. Set this to `-1` to\nindicate unlimited storage.',
        ),
      'notification_email?': type(
        type({
          'email?': type('string').describe('The email address to send the notifications to.'),
        }),
      )
        .or('null')
        .describe(
          "An alternate notification email address to which email\nnotifications are sent. When it's confirmed, this will be\nthe email address to which notifications are sent instead of\nto the primary email address.\n\nSet this value to `null` to remove the notification email.",
        ),
      'external_app_user_id?': type('string').describe(
        'An external identifier for an app user, which can be used to look\nup the user. This can be used to tie user IDs from external\nidentity providers to Box users.\n\nNote: In order to update this field, you need to request a token\nusing the application that created the app user.',
      ),
    })['~standard'],
  },
  response: { '~standard': UserFullSchema['~standard'] },
})

export const deleteUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'notify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getUsersUserIdAvatarHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
})

export const postUsersUserIdAvatarHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  form: {
    '~standard': type({
      pic: type('File').describe(
        'The image file to be uploaded to Box.\nAccepted file extensions are `.jpg` or `.png`.\nThe maximum file size is 1MB.',
      ),
    })['~standard'],
  },
  response: { '~standard': UserAvatarSchema['~standard'] },
})

export const deleteUsersUserIdAvatarHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
})

export const putUsersUserIdFolders0Handler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'notify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      owned_by: type({
        id: type('string').describe('The ID of the user who the folder will be\ntransferred to.'),
      }).describe('The user who the folder will be transferred to.'),
    })['~standard'],
  },
  response: { '~standard': FolderFullSchema['~standard'] },
})

export const getUsersUserIdEmailAliasesHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  response: { '~standard': EmailAliasesSchema['~standard'] },
})

export const postUsersUserIdEmailAliasesHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      email: type('string').describe(
        'The email address to add to the account as an alias.\n\nNote: The domain of the email alias needs to be registered\n to your enterprise.\nSee the [domain verification guide](\n  https://support.box.com/hc/en-us/articles/4408619650579-Domain-Verification\n  ) for steps to add a new domain.',
      ),
    })['~standard'],
  },
  response: { '~standard': EmailAliasSchema['~standard'] },
})

export const deleteUsersUserIdEmailAliasesEmailAliasIdHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string', email_alias_id: 'string' })['~standard'] },
})

export const getUsersUserIdMembershipsHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GroupMembershipsSchema['~standard'] },
})

export const postInvitesHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      enterprise: type({ id: type('string').describe('The ID of the enterprise.') }).describe(
        'The enterprise to invite the user to.',
      ),
      actionable_by: type({
        'login?': type('string').describe('The login of the invited user.'),
        id: 'unknown',
      }).describe('The user to invite.'),
      'is_auto_roll_in_enabled?': type('boolean').describe(
        "If set to `true`, the user is added to the enterprise\nautomatically after 14 days instead of having to accept the\ninvite. Only unmanaged users can be invited this way.\nAvailability depends on the enterprise's plan.",
      ),
    })['~standard'],
  },
  response: { '~standard': InviteSchema['~standard'] },
})

export const getInvitesInviteIdHandler = defineHandler({
  param: { '~standard': type({ invite_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': InviteSchema['~standard'] },
})

export const getGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'filter_term?': 'string',
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GroupsSchema['~standard'] },
})

export const postGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      name: type('string').describe(
        'The name of the new group to be created. This name must be unique\nwithin the enterprise.',
      ),
      'provenance?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'Keeps track of which external source this group is\ncoming, for example `Active Directory`, or `Okta`.\n\nSetting this will also prevent Box admins from editing\nthe group name and its members directly via the Box\nweb application.\n\nThis is desirable for one-way syncing of groups.',
        ),
      'external_sync_identifier?': type('string').describe(
        'An arbitrary identifier that can be used by\nexternal group sync tools to link this Box Group to\nan external group.\n\nExample values of this field\ncould be an **Active Directory Object ID** or a **Google\nGroup ID**.\n\nWe recommend you use of this field in\norder to avoid issues when group names are updated in\neither Box or external systems.',
      ),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('A human readable description of the group.'),
      'invitability_level?': type(
        "'admins_only' | 'admins_and_members' | 'all_managed_users'",
      ).describe(
        "Specifies who can invite the group to collaborate\non folders.\n\nWhen set to `admins_only` the enterprise admin, co-admins,\nand the group's admin can invite the group.\n\nWhen set to `admins_and_members` all the admins listed\nabove and group members can invite the group.\n\nWhen set to `all_managed_users` all managed users in the\nenterprise can invite the group.",
      ),
      'member_viewability_level?': type(
        "'admins_only' | 'admins_and_members' | 'all_managed_users'",
      ).describe(
        "Specifies who can see the members of the group.\n\n* `admins_only` - the enterprise admin, co-admins, group's\n  group admin.\n* `admins_and_members` - all admins and group members.\n* `all_managed_users` - all managed users in the\n  enterprise.",
      ),
    })['~standard'],
  },
  response: { '~standard': GroupFullSchema['~standard'] },
})

export const postGroupsTerminateSessionsHandler = defineHandler({
  json: {
    '~standard': type({ group_ids: type('string[]').describe('A list of group IDs.') })[
      '~standard'
    ],
  },
  response: { '~standard': SessionTerminationMessageSchema['~standard'] },
})

export const getGroupsGroupIdHandler = defineHandler({
  param: { '~standard': type({ group_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': GroupFullSchema['~standard'] },
})

export const putGroupsGroupIdHandler = defineHandler({
  param: { '~standard': type({ group_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'name?': type('string').describe(
        'The name of the new group to be created. Must be unique within the\nenterprise.',
      ),
      'provenance?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'Keeps track of which external source this group is\ncoming, for example `Active Directory`, or `Okta`.\n\nSetting this will also prevent Box admins from editing\nthe group name and its members directly via the Box\nweb application.\n\nThis is desirable for one-way syncing of groups.',
        ),
      'external_sync_identifier?': type('string').describe(
        'An arbitrary identifier that can be used by\nexternal group sync tools to link this Box Group to\nan external group.\n\nExample values of this field\ncould be an **Active Directory Object ID** or a **Google\nGroup ID**.\n\nWe recommend you use of this field in\norder to avoid issues when group names are updated in\neither Box or external systems.',
      ),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('A human readable description of the group.'),
      'invitability_level?': type(
        "'admins_only' | 'admins_and_members' | 'all_managed_users'",
      ).describe(
        "Specifies who can invite the group to collaborate\non folders.\n\nWhen set to `admins_only` the enterprise admin, co-admins,\nand the group's admin can invite the group.\n\nWhen set to `admins_and_members` all the admins listed\nabove and group members can invite the group.\n\nWhen set to `all_managed_users` all managed users in the\nenterprise can invite the group.",
      ),
      'member_viewability_level?': type(
        "'admins_only' | 'admins_and_members' | 'all_managed_users'",
      ).describe(
        "Specifies who can see the members of the group.\n\n* `admins_only` - the enterprise admin, co-admins, group's\n  group admin.\n* `admins_and_members` - all admins and group members.\n* `all_managed_users` - all managed users in the\n  enterprise.",
      ),
    })['~standard'],
  },
  response: { '~standard': GroupFullSchema['~standard'] },
})

export const deleteGroupsGroupIdHandler = defineHandler({
  param: { '~standard': type({ group_id: 'string' })['~standard'] },
})

export const getGroupsGroupIdMembershipsHandler = defineHandler({
  param: { '~standard': type({ group_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GroupMembershipsSchema['~standard'] },
})

export const getGroupsGroupIdCollaborationsHandler = defineHandler({
  param: { '~standard': type({ group_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': CollaborationsOffsetPaginatedSchema['~standard'] },
})

export const postGroupMembershipsHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      user: type({
        id: type('string').describe('The ID of the user to add to the group.'),
      }).describe('The user to add to the group.'),
      group: type({
        id: type('string').describe('The ID of the group to add the user to.'),
      }).describe('The group to add the user to.'),
      'role?': type("'member' | 'admin'").describe('The role of the user in the group.'),
      'configurable_permissions?': type(
        type({ '[string]': type('boolean').describe('A key value pair of custom permissions.') }),
      )
        .or('null')
        .describe(
          'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of `null` for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
        ),
    })['~standard'],
  },
  response: { '~standard': GroupMembershipSchema['~standard'] },
})

export const getGroupMembershipsGroupMembershipIdHandler = defineHandler({
  param: { '~standard': type({ group_membership_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': GroupMembershipSchema['~standard'] },
})

export const putGroupMembershipsGroupMembershipIdHandler = defineHandler({
  param: { '~standard': type({ group_membership_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'role?': type("'member' | 'admin'").describe('The role of the user in the group.'),
      'configurable_permissions?': type(
        type({ '[string]': type('boolean').describe('A key value pair of custom permissions.') }),
      )
        .or('null')
        .describe(
          'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of `null` for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
        ),
    })['~standard'],
  },
  response: { '~standard': GroupMembershipSchema['~standard'] },
})

export const deleteGroupMembershipsGroupMembershipIdHandler = defineHandler({
  param: { '~standard': type({ group_membership_id: 'string' })['~standard'] },
})

export const getWebhooksHandler = defineHandler({
  query: {
    '~standard': type({
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  response: { '~standard': WebhooksSchema['~standard'] },
})

export const postWebhooksHandler = defineHandler({
  json: {
    '~standard': type({
      target: type({
        'id?': type('string').describe('The ID of the item to trigger a webhook.'),
        'type?': type("'file' | 'folder'").describe('The type of item to trigger a webhook.'),
      }).describe('The item that will trigger the webhook.'),
      address: type('string').describe('The URL that is notified by this webhook.'),
      triggers: type(
        type
          .enumerated(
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
          )
          .describe('The event name that triggered this webhook.'),
      )
        .array()
        .describe('An array of event names that this webhook is\nto be triggered for.'),
    })['~standard'],
  },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const getWebhooksWebhookIdHandler = defineHandler({
  param: { '~standard': type({ webhook_id: 'string' })['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const putWebhooksWebhookIdHandler = defineHandler({
  param: { '~standard': type({ webhook_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'target?': type({
        'id?': type('string').describe('The ID of the item to trigger a webhook.'),
        'type?': type("'file' | 'folder'").describe('The type of item to trigger a webhook.'),
      }).describe('The item that will trigger the webhook.'),
      'address?': type('string').describe('The URL that is notified by this webhook.'),
      'triggers?': type(
        type
          .enumerated(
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
          )
          .describe('The event name that triggered this webhook.'),
      )
        .array()
        .describe('An array of event names that this webhook is\nto be triggered for.'),
    })['~standard'],
  },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const deleteWebhooksWebhookIdHandler = defineHandler({
  param: { '~standard': type({ webhook_id: 'string' })['~standard'] },
})

export const putSkillInvocationsSkillIdHandler = defineHandler({
  param: { '~standard': type({ skill_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      status: type(
        "'invoked' | 'processing' | 'success' | 'transient_failure' | 'permanent_failure'",
      ).describe(
        'Defines the status of this invocation. Set this to `success` when setting Skill cards.',
      ),
      metadata: type({
        'cards?': type(SkillCardSchema)
          .array()
          .describe('A list of Box Skill cards to apply to this file.'),
      }).describe(
        'The metadata to set for this skill. This is a list of\nBox Skills cards. These cards will overwrite any existing Box\nskill cards on the file.',
      ),
      file: type({
        'type?': type("'file'").describe('The value will always be `file`.'),
        'id?': type('string').describe('The ID of the file.'),
      }).describe('The file to assign the cards to.'),
      'file_version?': type({
        'type?': type("'file_version'").describe('The value will always be `file_version`.'),
        'id?': type('string').describe('The ID of the file version.'),
      }).describe('The optional file version to assign the cards to.'),
      'usage?': type({
        'unit?': type('string').describe('The value will always be `file`.'),
        'value?': type('number').describe('Number of resources affected.'),
      }).describe(
        'A descriptor that defines what items are affected by this call.\n\nSet this to the default values when setting a card to a `success`\nstate, and leave it out in most other situations.',
      ),
    })['~standard'],
  },
})

export const getEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'stream_type?': "'all' | 'changes' | 'sync' | 'admin_logs' | 'admin_logs_streaming'",
      'stream_position?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 500n || ctx.mustBe('at most 500')),
      'event_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type
            .enumerated(
              'ACCESS_GRANTED',
              'ACCESS_REVOKED',
              'ADD_DEVICE_ASSOCIATION',
              'ADD_LOGIN_ACTIVITY_DEVICE',
              'ADMIN_LOGIN',
              'ADVANCED_FOLDER_SETTINGS_UPDATE',
              'APPLICATION_CREATED',
              'APPLICATION_PUBLIC_KEY_ADDED',
              'APPLICATION_PUBLIC_KEY_DELETED',
              'CHANGE_ADMIN_ROLE',
              'CHANGE_FOLDER_PERMISSION',
              'COLLABORATION_ACCEPT',
              'COLLABORATION_EXPIRATION',
              'COLLABORATION_INVITE',
              'COLLABORATION_REMOVE',
              'COLLABORATION_ROLE_CHANGE',
              'COMMENT_CREATE',
              'COMMENT_DELETE',
              'COMMENT_EDIT',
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
              'DOWNLOAD',
              'EDIT',
              'EDIT_USER',
              'EMAIL_ALIAS_CONFIRM',
              'EMAIL_ALIAS_PRIMARY',
              'EMAIL_ALIAS_REMOVE',
              'EMAIL_UPLOAD_DISABLED',
              'EMAIL_UPLOAD_ENABLED',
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
              'GROUP_CREATION',
              'GROUP_DELETION',
              'GROUP_EDITED',
              'GROUP_REMOVE_ITEM',
              'GROUP_REMOVE_USER',
              'ILLEGAL_ITEM_OWNERSHIP_TRANSFER_BY_USER',
              'ITEM_EMAIL_SEND',
              'ITEM_MODIFY',
              'ITEM_OPEN',
              'ITEM_SHARED_UPDATE',
              'ITEM_SYNC',
              'ITEM_UNSYNC',
              'LEGAL_HOLD_ASSIGNMENT_CREATE',
              'LEGAL_HOLD_ASSIGNMENT_DELETE',
              'LEGAL_HOLD_POLICY_CREATE',
              'LEGAL_HOLD_POLICY_DELETE',
              'LEGAL_HOLD_POLICY_UPDATE',
              'LOCK',
              'LOGIN',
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
              'SHARED_LINK_SEND',
              'SHARE_EXPIRATION',
              'SHIELD_ALERT',
              'SHIELD_DOWNLOAD_BLOCKED',
              'SHIELD_EXTERNAL_COLLAB_ACCESS_BLOCKED',
              'SHIELD_EXTERNAL_COLLAB_ACCESS_BLOCKED_MISSING_JUSTIFICATION',
              'SHIELD_EXTERNAL_COLLAB_ACCESS_JUSTIFIED',
              'SHIELD_EXTERNAL_COLLAB_INVITE_BLOCKED',
              'SHIELD_EXTERNAL_COLLAB_INVITE_BLOCKED_MISSING_JUSTIFICATION',
              'SHIELD_EXTERNAL_COLLAB_INVITE_JUSTIFIED',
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
              'SIGNER_DOWNLOADED',
              'SIGNER_FORWARDED',
              'STORAGE_EXPIRATION',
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
            )
            .describe('An event type that can be filtered by.'),
        ).array(),
      ),
      'created_after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'created_before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': EventsSchema['~standard'] },
})

export const optionsEventsHandler = defineHandler({
  response: { '~standard': RealtimeServersSchema['~standard'] },
})

export const getCollectionsHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  response: { '~standard': CollectionsSchema['~standard'] },
})

export const getCollectionsCollectionIdItemsHandler = defineHandler({
  param: { '~standard': type({ collection_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  response: { '~standard': ItemsOffsetPaginatedSchema['~standard'] },
})

export const getCollectionsCollectionIdHandler = defineHandler({
  param: { '~standard': type({ collection_id: 'string' })['~standard'] },
  response: { '~standard': CollectionSchema['~standard'] },
})

export const getRecentItemsHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'marker?': 'string',
    })['~standard'],
  },
  response: { '~standard': RecentItemsSchema['~standard'] },
})

export const getRetentionPoliciesHandler = defineHandler({
  query: {
    '~standard': type({
      'policy_name?': 'string',
      'policy_type?': "'finite' | 'indefinite'",
      'created_by_user_id?': 'string',
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'marker?': 'string',
    })['~standard'],
  },
  response: { '~standard': RetentionPoliciesSchema['~standard'] },
})

export const postRetentionPoliciesHandler = defineHandler({
  json: {
    '~standard': type({
      policy_name: type('string').describe('The name for the retention policy.'),
      'description?': type('string').describe(
        'The additional text description of the retention policy.',
      ),
      policy_type: type("'finite' | 'indefinite'").describe(
        'The type of the retention policy. A retention\npolicy type can either be `finite`, where a\nspecific amount of time to retain the content is known\nupfront, or `indefinite`, where the amount of time\nto retain the content is still unknown.',
      ),
      disposition_action: type("'permanently_delete' | 'remove_retention'").describe(
        'The disposition action of the retention policy.\n`permanently_delete` deletes the content\nretained by the policy permanently.\n`remove_retention` lifts retention policy\nfrom the content, allowing it to be deleted\nby users once the retention policy has expired.',
      ),
      'retention_length?': type('string | null | number').describe(
        'The length of the retention policy. This value\nspecifies the duration in days that the retention\npolicy will be active for after being assigned to\ncontent.  If the policy has a `policy_type` of\n`indefinite`, the `retention_length` will also be\n`indefinite`.',
      ),
      'retention_type?': type("'modifiable' | 'non_modifiable'").describe(
        'Specifies the retention type:\n\n* `modifiable`: You can modify the retention policy. For example,\nyou can add or remove folders, shorten or lengthen\nthe policy duration, or delete the assignment.\nUse this type if your retention policy\nis not related to any regulatory purposes.\n\n* `non_modifiable`: You can modify the retention policy\nonly in a limited way: add a folder, lengthen the duration,\nretire the policy, change the disposition action\nor notification settings. You cannot perform other actions,\nsuch as deleting the assignment or shortening the\npolicy duration. Use this type to ensure\ncompliance with regulatory retention policies.',
      ),
      'can_owner_extend_retention?': type('boolean').describe(
        'Whether the owner of a file will be allowed to\nextend the retention.',
      ),
      'max_extension_length?': RetentionPolicyMaxExtensionLengthRequestSchema,
      'are_owners_notified?': type('boolean').describe(
        'Whether owner and co-owners of a file are notified\nwhen the policy nears expiration.',
      ),
      'custom_notification_recipients?': type(UserMiniSchema)
        .array()
        .describe('A list of users notified when\nthe retention policy duration is about to end.'),
    })['~standard'],
  },
  response: { '~standard': RetentionPolicySchema['~standard'] },
})

export const getRetentionPoliciesRetentionPolicyIdHandler = defineHandler({
  param: { '~standard': type({ retention_policy_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': RetentionPolicySchema['~standard'] },
})

export const putRetentionPoliciesRetentionPolicyIdHandler = defineHandler({
  param: { '~standard': type({ retention_policy_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'policy_name?': type('string | null').describe('The name for the retention policy.'),
      'description?': type('string | null').describe(
        'The additional text description of the retention policy.',
      ),
      'disposition_action?': type("'permanently_delete' | 'remove_retention'")
        .or(type(type('string').and(/.^/)).or('null'))
        .describe(
          "The disposition action of the retention policy.\nThis action can be `permanently_delete`, which\nwill cause the content retained by the policy\nto be permanently deleted, or `remove_retention`,\nwhich will lift the retention policy from the content,\nallowing it to be deleted by users,\nonce the retention policy has expired.\nYou can use `null` if you don't want to change `disposition_action`.",
        ),
      'retention_type?': type('string | null').describe(
        'Specifies the retention type:\n\n* `modifiable`: You can modify the retention policy. For example,\nyou can add or remove folders, shorten or lengthen\nthe policy duration, or delete the assignment.\nUse this type if your retention policy\nis not related to any regulatory purposes.\n* `non-modifiable`: You can modify the retention policy\nonly in a limited way: add a folder, lengthen the duration,\nretire the policy, change the disposition action\nor notification settings. You cannot perform other actions,\nsuch as deleting the assignment or shortening the\npolicy duration. Use this type to ensure\ncompliance with regulatory retention policies.\n\nWhen updating a retention policy, you can use\n`non-modifiable` type only. You can convert a\n`modifiable` policy to `non-modifiable`, but\nnot the other way around.',
      ),
      'retention_length?': type('string | null | number').describe(
        'The length of the retention policy. This value\nspecifies the duration in days that the retention\npolicy will be active for after being assigned to\ncontent.  If the policy has a `policy_type` of\n`indefinite`, the `retention_length` will also be\n`indefinite`.',
      ),
      'status?': type('string | null').describe(
        'Used to retire a retention policy.\n\nIf not retiring a policy, do not include this parameter\nor set it to `null`.',
      ),
      'can_owner_extend_retention?': type('boolean | null').describe(
        'Determines if the owner of items under the policy\ncan extend the retention when the original retention\nduration is about to end.',
      ),
      'max_extension_length?': RetentionPolicyMaxExtensionLengthRequestSchema,
      'are_owners_notified?': type('boolean | null').describe(
        'Determines if owners and co-owners of items\nunder the policy are notified when\nthe retention duration is about to end.',
      ),
      'custom_notification_recipients?': type(type(UserBaseSchema).array())
        .or('null')
        .describe('A list of users notified when the retention duration is about to end.'),
    })['~standard'],
  },
  response: { '~standard': RetentionPolicySchema['~standard'] },
})

export const deleteRetentionPoliciesRetentionPolicyIdHandler = defineHandler({
  param: { '~standard': type({ retention_policy_id: 'string' })['~standard'] },
})

export const getRetentionPoliciesRetentionPolicyIdAssignmentsHandler = defineHandler({
  param: { '~standard': type({ retention_policy_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'type?': "'folder' | 'enterprise' | 'metadata_template'",
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  response: { '~standard': RetentionPolicyAssignmentsSchema['~standard'] },
})

export const postRetentionPolicyAssignmentsHandler = defineHandler({
  json: {
    '~standard': type({
      policy_id: type('string').describe('The ID of the retention policy to assign.'),
      assign_to: type({
        type: type("'enterprise' | 'folder' | 'metadata_template'").describe(
          'The type of item to assign the policy to.',
        ),
        'id?': type('string | null').describe(
          'The ID of item to assign the policy to.\nSet to `null` or omit when `type` is set to\n`enterprise`.',
        ),
      }).describe('The item to assign the policy to.'),
      'filter_fields?': type(
        type({
          'field?': type('string').describe('The metadata attribute key id.'),
          'value?': type('string').describe(
            'The metadata attribute field id. For value, only\nenum and multiselect types are supported.',
          ),
        }),
      )
        .array()
        .describe(
          'If the `assign_to` type is `metadata_template`,\nthen optionally add the `filter_fields` parameter which will\nrequire an array of objects with a field entry and a value entry.\nCurrently only one object of `field` and `value` is supported.',
        ),
      'start_date_field?': type('string').describe(
        "The date the retention policy assignment begins.\n\nIf the `assigned_to` type is `metadata_template`,\nthis field can be a date field's metadata attribute key id.",
      ),
    })['~standard'],
  },
  response: { '~standard': RetentionPolicyAssignmentSchema['~standard'] },
})

export const getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdHandler = defineHandler({
  param: { '~standard': type({ retention_policy_assignment_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': RetentionPolicyAssignmentSchema['~standard'] },
})

export const deleteRetentionPolicyAssignmentsRetentionPolicyAssignmentIdHandler = defineHandler({
  param: { '~standard': type({ retention_policy_assignment_id: 'string' })['~standard'] },
})

export const getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFilesUnderRetentionHandler =
  defineHandler({
    param: { '~standard': type({ retention_policy_assignment_id: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'marker?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      })['~standard'],
    },
    response: { '~standard': FilesUnderRetentionSchema['~standard'] },
  })

export const getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFileVersionsUnderRetentionHandler =
  defineHandler({
    param: { '~standard': type({ retention_policy_assignment_id: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'marker?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      })['~standard'],
    },
    response: { '~standard': FilesUnderRetentionSchema['~standard'] },
  })

export const getLegalHoldPoliciesHandler = defineHandler({
  query: {
    '~standard': type({
      'policy_name?': 'string',
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  response: { '~standard': LegalHoldPoliciesSchema['~standard'] },
})

export const postLegalHoldPoliciesHandler = defineHandler({
  json: {
    '~standard': type({
      policy_name: type('string')
        .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
        .describe('The name of the policy.'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe('A description for the policy.'),
      'filter_started_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      )
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe(
          'The filter start date.\n\nWhen this policy is applied using a `custodian` legal\nhold assignments, it will only apply to file versions\ncreated or uploaded inside of the\ndate range. Other assignment types, such as folders and\nfiles, will ignore the date filter.\n\nRequired if `is_ongoing` is set to `false`.',
        ),
      'filter_ended_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      )
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe(
          'The filter end date.\n\nWhen this policy is applied using a `custodian` legal\nhold assignments, it will only apply to file versions\ncreated or uploaded inside of the\ndate range. Other assignment types, such as folders and\nfiles, will ignore the date filter.\n\nRequired if `is_ongoing` is set to `false`.',
        ),
      'is_ongoing?': type('boolean').describe(
        'Whether new assignments under this policy should\ncontinue applying to files even after initialization.\n\nWhen this policy is applied using a legal hold assignment,\nit will continue applying the policy to any new file versions\neven after it has been applied.\n\nFor example, if a legal hold assignment is placed on a user\ntoday, and that user uploads a file tomorrow, that file will\nget held. This will continue until the policy is retired.\n\nRequired if no filter dates are set.',
      ),
    })['~standard'],
  },
  response: { '~standard': LegalHoldPolicySchema['~standard'] },
})

export const getLegalHoldPoliciesLegalHoldPolicyIdHandler = defineHandler({
  param: { '~standard': type({ legal_hold_policy_id: 'string' })['~standard'] },
  response: { '~standard': LegalHoldPolicySchema['~standard'] },
})

export const putLegalHoldPoliciesLegalHoldPolicyIdHandler = defineHandler({
  param: { '~standard': type({ legal_hold_policy_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'policy_name?': type('string')
        .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
        .describe('The name of the policy.'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe('A description for the policy.'),
      'release_notes?': type('string')
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe('Notes around why the policy was released.'),
    })['~standard'],
  },
  response: { '~standard': LegalHoldPolicySchema['~standard'] },
})

export const deleteLegalHoldPoliciesLegalHoldPolicyIdHandler = defineHandler({
  param: { '~standard': type({ legal_hold_policy_id: 'string' })['~standard'] },
})

export const getLegalHoldPolicyAssignmentsHandler = defineHandler({
  query: {
    '~standard': type({
      policy_id: 'string',
      'assign_to_type?':
        "'file' | 'file_version' | 'folder' | 'user' | 'ownership' | 'interactions' | 'metadata_template'",
      'assign_to_id?': 'string',
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': LegalHoldPolicyAssignmentsSchema['~standard'] },
})

export const postLegalHoldPolicyAssignmentsHandler = defineHandler({
  json: {
    '~standard': type({
      policy_id: type('string').describe('The ID of the policy to assign.'),
      assign_to: type({
        type: type(
          "'file' | 'file_version' | 'folder' | 'user' | 'ownership' | 'interactions' | 'metadata_template'",
        ).describe('The type of item to assign the policy to.'),
        id: type('string').describe('The ID of item to assign the policy to.'),
      }).describe('The item to assign the policy to.'),
      'filter_fields?': type(LegalHoldPolicyAssignmentFilterFieldSchema)
        .array()
        .describe(
          'List of metadata template field filters. Only required when `assign_to.type` is `metadata_template`.',
        ),
    })['~standard'],
  },
  response: { '~standard': LegalHoldPolicyAssignmentSchema['~standard'] },
})

export const getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdHandler = defineHandler({
  param: { '~standard': type({ legal_hold_policy_assignment_id: 'string' })['~standard'] },
  response: { '~standard': LegalHoldPolicyAssignmentSchema['~standard'] },
})

export const deleteLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdHandler = defineHandler({
  param: { '~standard': type({ legal_hold_policy_assignment_id: 'string' })['~standard'] },
})

export const getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFilesOnHoldHandler =
  defineHandler({
    param: { '~standard': type({ legal_hold_policy_assignment_id: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'marker?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      })['~standard'],
    },
    response: { '~standard': FilesOnHoldSchema['~standard'] },
  })

export const getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFileVersionsOnHoldHandler =
  defineHandler({
    param: { '~standard': type({ legal_hold_policy_assignment_id: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'marker?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      })['~standard'],
    },
    response: { '~standard': FileVersionsOnHoldSchema['~standard'] },
  })

export const getFileVersionRetentionsHandler = defineHandler({
  query: {
    '~standard': type({
      'file_id?': 'string',
      'file_version_id?': 'string',
      'policy_id?': 'string',
      'disposition_action?': "'permanently_delete' | 'remove_retention'",
      'disposition_before?': 'string',
      'disposition_after?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'marker?': 'string',
    })['~standard'],
  },
  response: { '~standard': FileVersionRetentionsSchema['~standard'] },
})

export const getFileVersionRetentionsFileVersionRetentionIdHandler = defineHandler({
  param: { '~standard': type({ file_version_retention_id: 'string' })['~standard'] },
  response: { '~standard': FileVersionRetentionSchema['~standard'] },
})

export const getFileVersionLegalHoldsFileVersionLegalHoldIdHandler = defineHandler({
  param: { '~standard': type({ file_version_legal_hold_id: 'string' })['~standard'] },
  response: { '~standard': FileVersionLegalHoldSchema['~standard'] },
})

export const getFileVersionLegalHoldsHandler = defineHandler({
  query: {
    '~standard': type({
      policy_id: 'string',
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  response: { '~standard': FileVersionLegalHoldsSchema['~standard'] },
})

export const getShieldInformationBarriersShieldInformationBarrierIdHandler = defineHandler({
  param: { '~standard': type({ shield_information_barrier_id: 'string' })['~standard'] },
  response: { '~standard': ShieldInformationBarrierSchema['~standard'] },
})

export const postShieldInformationBarriersChangeStatusHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string').describe('The ID of the shield information barrier.'),
      status: type("'pending' | 'disabled'").describe(
        'The desired status for the shield information barrier.',
      ),
    })['~standard'],
  },
  response: { '~standard': ShieldInformationBarrierSchema['~standard'] },
})

export const getShieldInformationBarriersHandler = defineHandler({
  query: {
    '~standard': type({
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  response: { '~standard': ShieldInformationBarriersSchema['~standard'] },
})

export const postShieldInformationBarriersHandler = defineHandler({
  json: {
    '~standard': type({
      enterprise: EnterpriseBaseSchema.describe(
        'The `type` and `id` of enterprise this barrier is under.',
      ),
    })['~standard'],
  },
  response: { '~standard': ShieldInformationBarrierSchema['~standard'] },
})

export const getShieldInformationBarrierReportsHandler = defineHandler({
  query: {
    '~standard': type({
      shield_information_barrier_id: 'string',
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  response: { '~standard': ShieldInformationBarrierReportsSchema['~standard'] },
})

export const postShieldInformationBarrierReportsHandler = defineHandler({
  json: { '~standard': ShieldInformationBarrierReferenceSchema['~standard'] },
  response: { '~standard': ShieldInformationBarrierReportSchema['~standard'] },
})

export const getShieldInformationBarrierReportsShieldInformationBarrierReportIdHandler =
  defineHandler({
    param: { '~standard': type({ shield_information_barrier_report_id: 'string' })['~standard'] },
    response: { '~standard': ShieldInformationBarrierReportSchema['~standard'] },
  })

export const getShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdHandler =
  defineHandler({
    param: { '~standard': type({ shield_information_barrier_segment_id: 'string' })['~standard'] },
    response: { '~standard': ShieldInformationBarrierSegmentSchema['~standard'] },
  })

export const putShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdHandler =
  defineHandler({
    param: { '~standard': type({ shield_information_barrier_segment_id: 'string' })['~standard'] },
    json: {
      '~standard': type({
        'name?': type('string')
          .and(/\S+/)
          .describe('The updated name for the shield information barrier segment.'),
        'description?': type('string | null').describe(
          'The updated description for\nthe shield information barrier segment.',
        ),
      }).describe(
        "An object containing update(s) to be made on the Shield\nInformation Barrier Segment. Possible properties include\n'name' and 'description', the value in object is the update.",
      )['~standard'],
    },
    response: { '~standard': ShieldInformationBarrierSegmentSchema['~standard'] },
  })

export const deleteShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdHandler =
  defineHandler({
    param: { '~standard': type({ shield_information_barrier_segment_id: 'string' })['~standard'] },
  })

export const getShieldInformationBarrierSegmentsHandler = defineHandler({
  query: {
    '~standard': type({
      shield_information_barrier_id: 'string',
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  response: { '~standard': ShieldInformationBarrierSegmentsSchema['~standard'] },
})

export const postShieldInformationBarrierSegmentsHandler = defineHandler({
  json: {
    '~standard': type({
      shield_information_barrier: ShieldInformationBarrierBaseSchema,
      name: type('string').describe('Name of the shield information barrier segment.'),
      'description?': type('string').describe(
        'Description of the shield information barrier segment.',
      ),
    })['~standard'],
  },
  response: { '~standard': ShieldInformationBarrierSegmentSchema['~standard'] },
})

export const getShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberIdHandler =
  defineHandler({
    param: {
      '~standard': type({ shield_information_barrier_segment_member_id: 'string' })['~standard'],
    },
    response: { '~standard': ShieldInformationBarrierSegmentMemberSchema['~standard'] },
  })

export const deleteShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberIdHandler =
  defineHandler({
    param: {
      '~standard': type({ shield_information_barrier_segment_member_id: 'string' })['~standard'],
    },
  })

export const getShieldInformationBarrierSegmentMembersHandler = defineHandler({
  query: {
    '~standard': type({
      shield_information_barrier_segment_id: 'string',
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  response: { '~standard': ShieldInformationBarrierSegmentMembersSchema['~standard'] },
})

export const postShieldInformationBarrierSegmentMembersHandler = defineHandler({
  json: {
    '~standard': type({
      'type?': type("'shield_information_barrier_segment_member'").describe(
        'A type of the shield barrier segment member.',
      ),
      'shield_information_barrier?': ShieldInformationBarrierBaseSchema,
      shield_information_barrier_segment: type({
        'id?': type('string').describe(
          'The ID reference of the\nrequesting shield information barrier segment.',
        ),
        'type?': type("'shield_information_barrier_segment'").describe(
          'The type of the shield barrier segment for this member.',
        ),
      }).describe('The `type` and `id` of the\nrequested shield information barrier segment.'),
      user: UserBaseSchema.describe('User to which restriction will be applied.'),
    })['~standard'],
  },
  response: { '~standard': ShieldInformationBarrierSegmentMemberSchema['~standard'] },
})

export const getShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionIdHandler =
  defineHandler({
    param: {
      '~standard': type({ shield_information_barrier_segment_restriction_id: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': ShieldInformationBarrierSegmentRestrictionSchema['~standard'] },
  })

export const deleteShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionIdHandler =
  defineHandler({
    param: {
      '~standard': type({ shield_information_barrier_segment_restriction_id: 'string' })[
        '~standard'
      ],
    },
  })

export const getShieldInformationBarrierSegmentRestrictionsHandler = defineHandler({
  query: {
    '~standard': type({
      shield_information_barrier_segment_id: 'string',
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  response: { '~standard': ShieldInformationBarrierSegmentRestrictionsSchema['~standard'] },
})

export const postShieldInformationBarrierSegmentRestrictionsHandler = defineHandler({
  json: {
    '~standard': type({
      type: type("'shield_information_barrier_segment_restriction'").describe(
        'The type of the shield barrier segment\nrestriction for this member.',
      ),
      'shield_information_barrier?': ShieldInformationBarrierBaseSchema,
      shield_information_barrier_segment: type({
        'id?': type('string').describe(
          'The ID reference of the requesting\nshield information barrier segment.',
        ),
        'type?': type("'shield_information_barrier_segment'").describe(
          'The type of the shield barrier segment for this member.',
        ),
      }).describe('The `type` and `id` of the requested\nshield information barrier segment.'),
      restricted_segment: type({
        'id?': type('string').describe(
          'The ID reference of the restricted\nshield information barrier segment.',
        ),
        'type?': type("'shield_information_barrier_segment'").describe(
          'The type of the restricted shield\ninformation barrier segment.',
        ),
      }).describe('The `type` and `id` of the restricted\nshield information barrier segment.'),
    })['~standard'],
  },
  response: { '~standard': ShieldInformationBarrierSegmentRestrictionSchema['~standard'] },
})

export const getDevicePinnersDevicePinnerIdHandler = defineHandler({
  param: { '~standard': type({ device_pinner_id: 'string' })['~standard'] },
  response: { '~standard': DevicePinnerSchema['~standard'] },
})

export const deleteDevicePinnersDevicePinnerIdHandler = defineHandler({
  param: { '~standard': type({ device_pinner_id: 'string' })['~standard'] },
})

export const getEnterprisesEnterpriseIdDevicePinnersHandler = defineHandler({
  param: { '~standard': type({ enterprise_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'direction?': "'ASC' | 'DESC'",
    })['~standard'],
  },
  response: { '~standard': DevicePinnersSchema['~standard'] },
})

export const getTermsOfServicesHandler = defineHandler({
  query: { '~standard': type({ 'tos_type?': "'external' | 'managed'" })['~standard'] },
  response: { '~standard': TermsOfServicesSchema['~standard'] },
})

export const postTermsOfServicesHandler = defineHandler({
  json: {
    '~standard': type({
      status: type("'enabled' | 'disabled'").describe('Whether this terms of service is active.'),
      'tos_type?': type("'external' | 'managed'").describe(
        'The type of user to set the terms of\nservice for.',
      ),
      text: type('string').describe(
        'The terms of service text to display to users.\n\nThe text can be set to empty if the `status` is set to `disabled`.',
      ),
    })['~standard'],
  },
  response: { '~standard': TermsOfServiceSchema['~standard'] },
})

export const getTermsOfServicesTermsOfServiceIdHandler = defineHandler({
  param: { '~standard': type({ terms_of_service_id: 'string' })['~standard'] },
  response: { '~standard': TermsOfServiceSchema['~standard'] },
})

export const putTermsOfServicesTermsOfServiceIdHandler = defineHandler({
  param: { '~standard': type({ terms_of_service_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      status: type("'enabled' | 'disabled'").describe('Whether this terms of service is active.'),
      text: type('string').describe(
        'The terms of service text to display to users.\n\nThe text can be set to empty if the `status` is set to `disabled`.',
      ),
    })['~standard'],
  },
  response: { '~standard': TermsOfServiceSchema['~standard'] },
})

export const getTermsOfServiceUserStatusesHandler = defineHandler({
  query: { '~standard': type({ tos_id: 'string', 'user_id?': 'string' })['~standard'] },
  response: { '~standard': TermsOfServiceUserStatusesSchema['~standard'] },
})

export const postTermsOfServiceUserStatusesHandler = defineHandler({
  json: {
    '~standard': type({
      tos: type({
        type: type("'terms_of_service'").describe('The type of object.'),
        id: type('string').describe('The ID of terms of service.'),
      }).describe('The terms of service to set the status for.'),
      user: type({
        type: type("'user'").describe('The type of object.'),
        id: type('string').describe('The ID of user.'),
      }).describe('The user to set the status for.'),
      is_accepted: type('boolean').describe('Whether the user has accepted the terms.'),
    })['~standard'],
  },
  response: { '~standard': TermsOfServiceUserStatusSchema['~standard'] },
})

export const putTermsOfServiceUserStatusesTermsOfServiceUserStatusIdHandler = defineHandler({
  param: { '~standard': type({ terms_of_service_user_status_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      is_accepted: type('boolean').describe('Whether the user has accepted the terms.'),
    })['~standard'],
  },
  response: { '~standard': TermsOfServiceUserStatusSchema['~standard'] },
})

export const getCollaborationWhitelistEntriesHandler = defineHandler({
  query: {
    '~standard': type({
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  response: { '~standard': CollaborationAllowlistEntriesSchema['~standard'] },
})

export const postCollaborationWhitelistEntriesHandler = defineHandler({
  json: {
    '~standard': type({
      domain: type('string').describe('The domain to add to the list of allowed domains.'),
      direction: type("'inbound' | 'outbound' | 'both'").describe(
        'The direction in which to allow collaborations.',
      ),
    })['~standard'],
  },
  response: { '~standard': CollaborationAllowlistEntrySchema['~standard'] },
})

export const getCollaborationWhitelistEntriesCollaborationWhitelistEntryIdHandler = defineHandler({
  param: { '~standard': type({ collaboration_whitelist_entry_id: 'string' })['~standard'] },
  response: { '~standard': CollaborationAllowlistEntrySchema['~standard'] },
})

export const deleteCollaborationWhitelistEntriesCollaborationWhitelistEntryIdHandler =
  defineHandler({
    param: { '~standard': type({ collaboration_whitelist_entry_id: 'string' })['~standard'] },
  })

export const getCollaborationWhitelistExemptTargetsHandler = defineHandler({
  query: {
    '~standard': type({
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  response: { '~standard': CollaborationAllowlistExemptTargetsSchema['~standard'] },
})

export const postCollaborationWhitelistExemptTargetsHandler = defineHandler({
  json: {
    '~standard': type({
      user: type({ id: type('string').describe('The ID of the user to exempt.') }).describe(
        'The user to exempt.',
      ),
    })['~standard'],
  },
  response: { '~standard': CollaborationAllowlistExemptTargetSchema['~standard'] },
})

export const getCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetIdHandler =
  defineHandler({
    param: {
      '~standard': type({ collaboration_whitelist_exempt_target_id: 'string' })['~standard'],
    },
    response: { '~standard': CollaborationAllowlistExemptTargetSchema['~standard'] },
  })

export const deleteCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetIdHandler =
  defineHandler({
    param: {
      '~standard': type({ collaboration_whitelist_exempt_target_id: 'string' })['~standard'],
    },
  })

export const getStoragePoliciesHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  response: { '~standard': StoragePoliciesSchema['~standard'] },
})

export const getStoragePoliciesStoragePolicyIdHandler = defineHandler({
  param: { '~standard': type({ storage_policy_id: 'string' })['~standard'] },
  response: { '~standard': StoragePolicySchema['~standard'] },
})

export const getStoragePolicyAssignmentsHandler = defineHandler({
  query: {
    '~standard': type({
      'marker?': 'string',
      resolved_for_type: "'user' | 'enterprise'",
      resolved_for_id: 'string',
    })['~standard'],
  },
  response: { '~standard': StoragePolicyAssignmentsSchema['~standard'] },
})

export const postStoragePolicyAssignmentsHandler = defineHandler({
  json: {
    '~standard': type({
      storage_policy: type({
        type: type("'storage_policy'").describe('The type to assign.'),
        id: type('string').describe('The ID of the storage policy to assign.'),
      }).describe('The storage policy to assign to the user or\nenterprise.'),
      assigned_to: type({
        type: type("'user' | 'enterprise'").describe('The type to assign the policy to.'),
        id: type('string').describe('The ID of the user or enterprise.'),
      }).describe('The user or enterprise to assign the storage\npolicy to.'),
    })['~standard'],
  },
  response: { '~standard': StoragePolicyAssignmentSchema['~standard'] },
})

export const getStoragePolicyAssignmentsStoragePolicyAssignmentIdHandler = defineHandler({
  param: { '~standard': type({ storage_policy_assignment_id: 'string' })['~standard'] },
  response: { '~standard': StoragePolicyAssignmentSchema['~standard'] },
})

export const putStoragePolicyAssignmentsStoragePolicyAssignmentIdHandler = defineHandler({
  param: { '~standard': type({ storage_policy_assignment_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      storage_policy: type({
        type: type("'storage_policy'").describe('The type to assign.'),
        id: type('string').describe('The ID of the storage policy to assign.'),
      }).describe('The storage policy to assign to the user or\nenterprise.'),
    })['~standard'],
  },
  response: { '~standard': StoragePolicyAssignmentSchema['~standard'] },
})

export const deleteStoragePolicyAssignmentsStoragePolicyAssignmentIdHandler = defineHandler({
  param: { '~standard': type({ storage_policy_assignment_id: 'string' })['~standard'] },
})

export const postZipDownloadsHandler = defineHandler({
  json: { '~standard': ZipDownloadRequestSchema['~standard'] },
  response: { '~standard': ZipDownloadSchema['~standard'] },
})

export const getZipDownloadsZipDownloadIdContentHandler = defineHandler({
  param: { '~standard': type({ zip_download_id: 'string' })['~standard'] },
})

export const getZipDownloadsZipDownloadIdStatusHandler = defineHandler({
  param: { '~standard': type({ zip_download_id: 'string' })['~standard'] },
  response: { '~standard': ZipDownloadStatusSchema['~standard'] },
})

export const postSignRequestsSignRequestIdCancelHandler = defineHandler({
  param: { '~standard': type({ sign_request_id: 'string' })['~standard'] },
  json: { '~standard': SignRequestCancelRequestSchema['~standard'] },
  response: { '~standard': SignRequestSchema['~standard'] },
})

export const postSignRequestsSignRequestIdResendHandler = defineHandler({
  param: { '~standard': type({ sign_request_id: 'string' })['~standard'] },
})

export const getSignRequestsSignRequestIdHandler = defineHandler({
  param: { '~standard': type({ sign_request_id: 'string' })['~standard'] },
  response: { '~standard': SignRequestSchema['~standard'] },
})

export const getSignRequestsHandler = defineHandler({
  query: {
    '~standard': type({
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'senders?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'shared_requests?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': SignRequestsSchema['~standard'] },
})

export const postSignRequestsHandler = defineHandler({
  json: { '~standard': SignRequestCreateRequestSchema['~standard'] },
  response: { '~standard': SignRequestSchema['~standard'] },
})

export const getWorkflowsHandler = defineHandler({
  query: {
    '~standard': type({
      folder_id: 'string',
      'trigger_type?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'marker?': 'string',
    })['~standard'],
  },
  response: { '~standard': WorkflowsSchema['~standard'] },
})

export const postWorkflowsWorkflowIdStartHandler = defineHandler({
  param: { '~standard': type({ workflow_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'type?': type("'workflow_parameters'").describe('The type of the parameters object.'),
      flow: type({
        'type?': type('string').describe('The type of the flow object.'),
        'id?': type('string').describe('The id of the flow.'),
      }).describe('The flow that will be triggered.'),
      files: type(
        type({
          'type?': type("'file'").describe('The type of the file object.'),
          'id?': type('string').describe('The id of the file.'),
        }).describe('A file the workflow should start for.'),
      )
        .array()
        .describe(
          "The array of files for which the workflow should start. All files\nmust be in the workflow's configured folder.",
        ),
      folder: type({
        'type?': type("'folder'").describe('The type of the folder object.'),
        'id?': type('string').describe('The id of the folder.'),
      }).describe('The folder object for which the workflow is configured.'),
      'outcomes?': type(OutcomeSchema)
        .array()
        .describe('A configurable outcome the workflow should complete.'),
    })['~standard'],
  },
})

export const getSignTemplatesHandler = defineHandler({
  query: {
    '~standard': type({
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  response: { '~standard': SignTemplatesSchema['~standard'] },
})

export const getSignTemplatesTemplateIdHandler = defineHandler({
  param: { '~standard': type({ template_id: 'string' })['~standard'] },
  response: { '~standard': SignTemplateSchema['~standard'] },
})

export const getIntegrationMappingsSlackHandler = defineHandler({
  query: {
    '~standard': type({
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'partner_item_type?': "'channel'",
      'partner_item_id?': 'string',
      'box_item_id?': 'string',
      'box_item_type?': "'folder'",
      'is_manually_created?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IntegrationMappingsSchema['~standard'] },
})

export const postIntegrationMappingsSlackHandler = defineHandler({
  json: { '~standard': IntegrationMappingSlackCreateRequestSchema['~standard'] },
  response: { '~standard': IntegrationMappingSchema['~standard'] },
})

export const putIntegrationMappingsSlackIntegrationMappingIdHandler = defineHandler({
  param: { '~standard': type({ integration_mapping_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'box_item?': IntegrationMappingBoxItemSlackSchema,
      'options?': IntegrationMappingSlackOptionsSchema,
    })['~standard'],
  },
  response: { '~standard': IntegrationMappingSchema['~standard'] },
})

export const deleteIntegrationMappingsSlackIntegrationMappingIdHandler = defineHandler({
  param: { '~standard': type({ integration_mapping_id: 'string' })['~standard'] },
})

export const getIntegrationMappingsTeamsHandler = defineHandler({
  query: {
    '~standard': type({
      'partner_item_type?': "'channel' | 'team'",
      'partner_item_id?': 'string',
      'box_item_id?': 'string',
      'box_item_type?': "'folder'",
    })['~standard'],
  },
  response: { '~standard': IntegrationMappingsTeamsSchema['~standard'] },
})

export const postIntegrationMappingsTeamsHandler = defineHandler({
  json: { '~standard': IntegrationMappingTeamsCreateRequestSchema['~standard'] },
  response: { '~standard': IntegrationMappingTeamsSchema['~standard'] },
})

export const putIntegrationMappingsTeamsIntegrationMappingIdHandler = defineHandler({
  param: { '~standard': type({ integration_mapping_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'box_item?': type(FolderReferenceSchema).and(
        type('unknown').describe(
          'The Box folder, to which the object from the partner app domain is mapped.',
        ),
      ),
    })['~standard'],
  },
  response: { '~standard': IntegrationMappingTeamsSchema['~standard'] },
})

export const deleteIntegrationMappingsTeamsIntegrationMappingIdHandler = defineHandler({
  param: { '~standard': type({ integration_mapping_id: 'string' })['~standard'] },
})

export const postAiAskHandler = defineHandler({
  json: { '~standard': AiAskSchema['~standard'] },
  response: { '~standard': AiResponseFullSchema['~standard'] },
})

export const postAiTextGenHandler = defineHandler({
  json: { '~standard': AiTextGenSchema['~standard'] },
  response: { '~standard': AiResponseSchema['~standard'] },
})

export const postAiExtractHandler = defineHandler({
  json: { '~standard': AiExtractSchema['~standard'] },
  response: { '~standard': AiResponseSchema['~standard'] },
})

export const postAiExtractStructuredHandler = defineHandler({
  json: { '~standard': AiExtractStructuredSchema['~standard'] },
  response: { '~standard': AiExtractStructuredResponseSchema['~standard'] },
})

export const getAiAgentDefaultHandler = defineHandler({
  query: {
    '~standard': type({
      mode: "'ask' | 'text_gen' | 'extract' | 'extract_structured'",
      'language?': 'string',
      'model?': 'string',
    })['~standard'],
  },
  response: { '~standard': AiAgentSchema['~standard'] },
})

export const getAiAgentsHandler = defineHandler({
  query: {
    '~standard': type({
      'mode?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'agent_state?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'include_box_default?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  response: { '~standard': AiMultipleAgentResponseSchema['~standard'] },
})

export const postAiAgentsHandler = defineHandler({
  json: { '~standard': CreateAiAgentSchema['~standard'] },
  response: { '~standard': AiSingleAgentResponseFullSchema['~standard'] },
})

export const getAiAgentsAgentIdHandler = defineHandler({
  param: { '~standard': type({ agent_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': AiSingleAgentResponseFullSchema['~standard'] },
})

export const putAiAgentsAgentIdHandler = defineHandler({
  param: { '~standard': type({ agent_id: 'string' })['~standard'] },
  json: { '~standard': CreateAiAgentSchema['~standard'] },
  response: { '~standard': AiSingleAgentResponseFullSchema['~standard'] },
})

export const deleteAiAgentsAgentIdHandler = defineHandler({
  param: { '~standard': type({ agent_id: 'string' })['~standard'] },
})

export const postMetadataTaxonomiesHandler = defineHandler({
  json: {
    '~standard': type({
      'key?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'The taxonomy key. If it is not provided in the request body, it will be \ngenerated from the `displayName`. The `displayName` would be converted \nto lower case, and all spaces and non-alphanumeric characters replaced \nwith underscores.',
        ),
      displayName: type('string')
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
        .describe('The display name of the taxonomy.'),
      namespace: type('string')
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
        .describe('The namespace of the metadata taxonomy to create.'),
    })['~standard'],
  },
  response: { '~standard': MetadataTaxonomySchema['~standard'] },
})

export const getMetadataTaxonomiesNamespaceHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  response: { '~standard': MetadataTaxonomiesSchema['~standard'] },
})

export const getMetadataTaxonomiesNamespaceTaxonomyKeyHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', taxonomy_key: 'string' })['~standard'] },
  response: { '~standard': MetadataTaxonomySchema['~standard'] },
})

export const deleteMetadataTaxonomiesNamespaceTaxonomyKeyHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', taxonomy_key: 'string' })['~standard'] },
})

export const patchMetadataTaxonomiesNamespaceTaxonomyKeyHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', taxonomy_key: 'string' })['~standard'] },
  json: {
    '~standard': type({
      displayName: type('string')
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
        .describe('The display name of the taxonomy.'),
    })['~standard'],
  },
  response: { '~standard': MetadataTaxonomySchema['~standard'] },
})

export const postMetadataTaxonomiesNamespaceTaxonomyKeyLevelsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', taxonomy_key: 'string' })['~standard'] },
  json: {
    '~standard': type(MetadataTaxonomyLevelSchema)
      .array()
      .describe('An array of metadata taxonomy levels to be created.')['~standard'],
  },
  response: { '~standard': MetadataTaxonomyLevelsSchema['~standard'] },
})

export const patchMetadataTaxonomiesNamespaceTaxonomyKeyLevelsLevelIndexHandler = defineHandler({
  param: {
    '~standard': type({
      namespace: 'string',
      taxonomy_key: 'string',
      level_index: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      displayName: type('string').describe('The display name of the taxonomy level.'),
      'description?': type('string').describe('The description of the taxonomy level.'),
    })['~standard'],
  },
  response: { '~standard': MetadataTaxonomyLevelSchema['~standard'] },
})

export const postMetadataTaxonomiesNamespaceTaxonomyKeyLevelsAppendHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', taxonomy_key: 'string' })['~standard'] },
  json: {
    '~standard': type({
      displayName: type('string').describe('The display name of the taxonomy level.'),
      'description?': type('string').describe('The description of the taxonomy level.'),
    })['~standard'],
  },
  response: { '~standard': MetadataTaxonomyLevelsSchema['~standard'] },
})

export const postMetadataTaxonomiesNamespaceTaxonomyKeyLevelsTrimHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', taxonomy_key: 'string' })['~standard'] },
  response: { '~standard': MetadataTaxonomyLevelsSchema['~standard'] },
})

export const getMetadataTaxonomiesNamespaceTaxonomyKeyNodesHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', taxonomy_key: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'level?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'parent?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ancestor?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'query?': 'string',
      'include-total-result-count?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  response: { '~standard': MetadataTaxonomyNodesSchema['~standard'] },
})

export const postMetadataTaxonomiesNamespaceTaxonomyKeyNodesHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string', taxonomy_key: 'string' })['~standard'] },
  json: {
    '~standard': type({
      displayName: type('string').describe('The display name of the taxonomy node.'),
      level: type('number.integer').describe('The level of the taxonomy node.'),
      'parentId?': type('string').describe(
        'The identifier of the parent taxonomy node. \nOmit this field for root-level nodes.',
      ),
    })['~standard'],
  },
  response: { '~standard': MetadataTaxonomyNodeSchema['~standard'] },
})

export const getMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdHandler = defineHandler({
  param: {
    '~standard': type({ namespace: 'string', taxonomy_key: 'string', node_id: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': MetadataTaxonomyNodeSchema['~standard'] },
})

export const deleteMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdHandler = defineHandler({
  param: {
    '~standard': type({ namespace: 'string', taxonomy_key: 'string', node_id: 'string' })[
      '~standard'
    ],
  },
})

export const patchMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdHandler = defineHandler({
  param: {
    '~standard': type({ namespace: 'string', taxonomy_key: 'string', node_id: 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type({
      'displayName?': type('string').describe('The display name of the taxonomy node.'),
    })['~standard'],
  },
  response: { '~standard': MetadataTaxonomyNodeSchema['~standard'] },
})
