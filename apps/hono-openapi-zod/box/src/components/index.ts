import * as z from 'zod'

export const FolderBaseSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'The unique identifier that represent a folder.\n\nThe ID for any folder can be determined\nby visiting a folder in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/folders/123`\nthe `folder_id` is `123`.',
        examples: ['12345'],
      }),
    etag: z
      .string()
      .nullable()
      .meta({
        description:
          'The HTTP `etag` of this folder. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the folder if (no) changes have happened.',
        examples: ['1'],
      })
      .exactOptional(),
    type: z
      .literal('folder')
      .meta({ description: 'The value will always be `folder`.', examples: ['folder'] }),
  })
  .meta({
    description:
      'The bare basic representation of a folder, the minimal\namount of fields returned when using the `fields` query\nparameter.',
  })
  .meta({ ref: 'Folder--Base' })

export type FolderBase = z.infer<typeof FolderBaseSchema>

export const FolderMiniSchema = z
  .intersection(
    FolderBaseSchema,
    z.object({
      sequence_id: z
        .intersection(
          z
            .string()
            .nullable()
            .meta({
              description:
                'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
              examples: ['3'],
            }),
          z.any(),
        )
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'The name of the folder.', examples: ['Contracts'] })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'A mini representation of a file version, used when\nnested under another resource.',
  })
  .meta({ ref: 'Folder--Mini' })

export type FolderMini = z.infer<typeof FolderMiniSchema>

export const FileBaseSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'The unique identifier that represent a file.\n\nThe ID for any file can be determined\nby visiting a file in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/files/123`\nthe `file_id` is `123`.',
        examples: ['12345'],
      }),
    etag: z
      .string()
      .nullable()
      .meta({
        description:
          'The HTTP `etag` of this file. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the file if (no) changes have happened.',
        examples: ['1'],
      })
      .exactOptional(),
    type: z
      .literal('file')
      .meta({ description: 'The value will always be `file`.', examples: ['file'] }),
  })
  .nullable()
  .meta({
    description:
      'The bare basic representation of a file, the minimal\namount of fields returned when using the `fields` query\nparameter.',
  })
  .meta({ ref: 'File--Base' })

export type FileBase = z.infer<typeof FileBaseSchema>

export const FileVersionBaseSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier that represent a file version.',
        examples: ['12345'],
      }),
    type: z
      .literal('file_version')
      .meta({
        description: 'The value will always be `file_version`.',
        examples: ['file_version'],
      }),
  })
  .meta({
    description:
      'The bare basic representation of a file version, the minimal\namount of fields returned when using the `fields` query\nparameter.',
  })
  .meta({ ref: 'FileVersion--Base' })

export type FileVersionBase = z.infer<typeof FileVersionBaseSchema>

export const FileVersionMiniSchema = z
  .intersection(
    FileVersionBaseSchema,
    z.object({
      sha1: z
        .string()
        .meta({
          description: 'The SHA1 hash of this version of the file.',
          examples: ['134b65991ed521fcfe4724b7d814ab8ded5185dc'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'A mini representation of a file version, used when\nnested within another resource.',
  })
  .meta({ ref: 'FileVersion--Mini' })

export type FileVersionMini = z.infer<typeof FileVersionMiniSchema>

export const FileMiniSchema = z
  .intersection(
    FileBaseSchema,
    z.object({
      sequence_id: z
        .intersection(
          z
            .string()
            .nullable()
            .meta({
              description:
                'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
              examples: ['3'],
            }),
          z.any(),
        )
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'The name of the file.', examples: ['Contract.pdf'] })
        .exactOptional(),
      sha1: z
        .string()
        .meta({
          description:
            'The SHA1 hash of the file. This can be used to compare the contents\nof a file on Box with a local file.',
          examples: ['85136C79CBF9FE36BB9D05D0639C70C265C18D37'],
        })
        .exactOptional(),
      file_version: z
        .intersection(
          FileVersionMiniSchema,
          z.any().meta({ description: 'The information about the current version of the file.' }),
        )
        .exactOptional(),
    }),
  )
  .nullable()
  .meta({
    description: 'A mini representation of a file, used when\nnested under another resource.',
  })
  .meta({ ref: 'File--Mini' })

export type FileMini = z.infer<typeof FileMiniSchema>

export const ResourceSchema = z
  .xor([FolderMiniSchema, FileMiniSchema])
  .meta({ description: 'The file or folder resource.' })
  .meta({ ref: 'Resource' })

export type Resource = z.infer<typeof ResourceSchema>

export const ResourceScopeSchema = z
  .object({
    scope: z
      .enum([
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
      ])
      .meta({ description: 'The scopes for the resource access.', examples: ['item_download'] })
      .exactOptional(),
    object: ResourceSchema.exactOptional(),
  })
  .meta({
    description:
      'A relation between a resource (file or folder) and the scopes for which the resource can be accessed.',
  })
  .meta({ ref: 'ResourceScope' })

export type ResourceScope = z.infer<typeof ResourceScopeSchema>

export const AccessTokenSchema = z
  .object({
    access_token: z
      .string()
      .meta({
        description: 'The requested access token.',
        examples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
      })
      .exactOptional(),
    expires_in: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The time in seconds by which this token will expire.',
        examples: [3600],
      })
      .exactOptional(),
    token_type: z
      .literal('bearer')
      .meta({ description: 'The type of access token returned.', examples: ['bearer'] })
      .exactOptional(),
    restricted_to: z
      .array(ResourceScopeSchema)
      .meta({
        description:
          'The permissions that this access token permits,\nproviding a list of resources (files, folders, etc)\nand the scopes permitted for each of those resources.',
      })
      .exactOptional(),
    refresh_token: z
      .string()
      .meta({
        description:
          'The refresh token for this access token, which can be used\nto request a new access token when the current one expires.',
        examples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
      })
      .exactOptional(),
    issued_token_type: z
      .literal('urn:ietf:params:oauth:token-type:access_token')
      .meta({
        description:
          'The type of downscoped access token returned. This is only\nreturned if an access token has been downscoped.',
        examples: ['urn:ietf:params:oauth:token-type:access_token'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A token that can be used to make authenticated API calls.' })
  .meta({ ref: 'AccessToken' })

export type AccessToken = z.infer<typeof AccessTokenSchema>

export const AiLlmEndpointParamsOpenAiSchema = z
  .object({
    type: z
      .literal('openai_params')
      .meta({
        description:
          'The type of the AI LLM endpoint params object for OpenAI.\nThis parameter is **required**.',
        examples: ['openai_params'],
      }),
    temperature: z
      .number()
      .min(0)
      .max(2)
      .nullable()
      .meta({
        description:
          'What sampling temperature to use, between 0 and 2. Higher values like 0.8 will make the output more random, \nwhile lower values like 0.2 will make it more focused and deterministic. \nWe generally recommend altering this or `top_p` but not both.',
        examples: [0],
      })
      .exactOptional(),
    top_p: z
      .number()
      .min(0.1)
      .max(1)
      .nullable()
      .meta({
        description:
          'An alternative to sampling with temperature, called nucleus sampling, where the model considers the results \nof the tokens with `top_p` probability mass. So 0.1 means only the tokens comprising the top 10% probability \nmass are considered. We generally recommend altering this or temperature but not both.',
        examples: [1],
      })
      .exactOptional(),
    frequency_penalty: z
      .number()
      .min(-2)
      .max(2)
      .nullable()
      .meta({
        description:
          "A number between -2.0 and 2.0. Positive values penalize new tokens based on their existing frequency in the \ntext so far, decreasing the model's likelihood to repeat the same line verbatim.",
        examples: [1.5],
      })
      .exactOptional(),
    presence_penalty: z
      .number()
      .min(-2)
      .max(2)
      .nullable()
      .meta({
        description:
          "A number between -2.0 and 2.0. Positive values penalize new tokens based on whether they appear in the text so far, increasing the model's likelihood to talk about new topics.",
        examples: [1.5],
      })
      .exactOptional(),
    stop: z
      .string()
      .nullable()
      .meta({
        description: 'Up to 4 sequences where the API will stop generating further tokens.',
        examples: ['<|im_end|>'],
      })
      .exactOptional(),
  })
  .meta({ description: 'AI LLM endpoint params OpenAI object.' })
  .meta({ ref: 'AiLlmEndpointParamsOpenAi' })

export type AiLlmEndpointParamsOpenAi = z.infer<typeof AiLlmEndpointParamsOpenAiSchema>

export const AiLlmEndpointParamsGoogleSchema = z
  .object({
    type: z
      .literal('google_params')
      .meta({
        description:
          'The type of the AI LLM endpoint params object for Google.\nThis parameter is **required**.',
        examples: ['google_params'],
      }),
    temperature: z
      .number()
      .min(0)
      .max(2)
      .nullable()
      .meta({
        description:
          'The temperature is used for sampling during response generation, which occurs when `top-P` and `top-K` are applied. Temperature controls the degree of randomness in the token selection.',
        examples: [0],
      })
      .exactOptional(),
    top_p: z
      .number()
      .min(0.1)
      .max(2)
      .nullable()
      .meta({
        description:
          '`Top-P` changes how the model selects tokens for output. Tokens are selected from the most (see `top-K`) to least probable until the sum of their probabilities equals the `top-P` value.',
        examples: [1],
      })
      .exactOptional(),
    top_k: z
      .number()
      .min(0.1)
      .max(2)
      .nullable()
      .meta({
        description:
          "`Top-K` changes how the model selects tokens for output. A low `top-K` means the next selected token is\nthe most probable among all tokens in the model's vocabulary (also called greedy decoding),\nwhile a high `top-K` means that the next token is selected from among the three most probable tokens by using temperature.",
        examples: [1],
      })
      .exactOptional(),
  })
  .meta({ description: 'AI LLM endpoint params Google object.' })
  .meta({ ref: 'AiLlmEndpointParamsGoogle' })

export type AiLlmEndpointParamsGoogle = z.infer<typeof AiLlmEndpointParamsGoogleSchema>

export const AiLlmEndpointParamsAWSSchema = z
  .object({
    type: z
      .literal('aws_params')
      .meta({
        description:
          'The type of the AI LLM endpoint params object for AWS.\nThis parameter is **required**.',
        examples: ['aws_params'],
      }),
    temperature: z
      .number()
      .min(0)
      .max(1)
      .nullable()
      .meta({
        description:
          'What sampling temperature to use, between 0 and 1. Higher values like 0.8 will make the output more random, \nwhile lower values like 0.2 will make it more focused and deterministic. \nWe generally recommend altering this or `top_p` but not both.',
        examples: [0.5],
      })
      .exactOptional(),
    top_p: z
      .number()
      .min(0)
      .max(1)
      .nullable()
      .meta({
        description:
          'An alternative to sampling with temperature, called nucleus sampling, where the model considers the results \nof the tokens with `top_p` probability mass. So 0.1 means only the tokens comprising the top 10% probability \nmass are considered. We generally recommend altering this or temperature but not both.',
        examples: [0.5],
      })
      .exactOptional(),
  })
  .meta({ description: 'AI LLM endpoint params AWS object.' })
  .meta({ ref: 'AiLlmEndpointParamsAWS' })

export type AiLlmEndpointParamsAWS = z.infer<typeof AiLlmEndpointParamsAWSSchema>

export const AiLlmEndpointParamsIBMSchema = z
  .object({
    type: z
      .literal('ibm_params')
      .meta({
        description:
          'The type of the AI LLM endpoint params object for IBM.\nThis parameter is **required**.',
        examples: ['ibm_params'],
      }),
    temperature: z
      .number()
      .nullable()
      .meta({
        description:
          'What sampling temperature to use, between 0 and 1. Higher values like 0.8 will make the output more random, \nwhile lower values like 0.2 will make it more focused and deterministic. \nWe generally recommend altering this or `top_p` but not both.',
        examples: [0.5],
      })
      .exactOptional(),
    top_p: z
      .number()
      .min(0.1)
      .max(1)
      .nullable()
      .meta({
        description:
          'An alternative to sampling with temperature, called nucleus sampling, where the model considers the results \nof the tokens with `top_p` probability mass. So 0.1 means only the tokens comprising the top 10% probability \nmass are considered. We generally recommend altering this or temperature but not both.',
        examples: [0.5],
      })
      .exactOptional(),
    top_k: z
      .number()
      .nullable()
      .meta({
        description:
          "`Top-K` changes how the model selects tokens for output. A low `top-K` means the next selected token is\nthe most probable among all tokens in the model's vocabulary (also called greedy decoding),\nwhile a high `top-K` means that the next token is selected from among the three most probable tokens by using temperature.",
        examples: [1],
      })
      .exactOptional(),
  })
  .meta({ description: 'AI LLM endpoint params IBM object.' })
  .meta({ ref: 'AiLlmEndpointParamsIBM' })

export type AiLlmEndpointParamsIBM = z.infer<typeof AiLlmEndpointParamsIBMSchema>

export const AiLlmEndpointParamsSchema = z
  .xor([
    AiLlmEndpointParamsOpenAiSchema,
    AiLlmEndpointParamsGoogleSchema,
    AiLlmEndpointParamsAWSSchema,
    AiLlmEndpointParamsIBMSchema,
  ])
  .meta({ description: 'The parameters for the LLM endpoint specific to a model.' })
  .meta({ ref: 'AiLlmEndpointParams' })

export type AiLlmEndpointParams = z.infer<typeof AiLlmEndpointParamsSchema>

export const AiAgentBasicTextToolBaseSchema = z
  .object({
    model: z
      .string()
      .meta({
        description:
          'The model used for the AI agent for basic text. For specific model values, see the [available models list](https://developer.box.com/guides/box-ai/ai-models).',
        examples: ['azure__openai__gpt_4o_mini'],
      })
      .exactOptional(),
    num_tokens_for_completion: z
      .int()
      .min(1)
      .meta({ description: 'The number of tokens for completion.', examples: [8400] })
      .exactOptional(),
    llm_endpoint_params: AiLlmEndpointParamsSchema.exactOptional(),
  })
  .meta({ description: 'AI agent processor used to handle basic text.' })
  .meta({ ref: 'AiAgentBasicTextToolBase' })

export type AiAgentBasicTextToolBase = z.infer<typeof AiAgentBasicTextToolBaseSchema>

export const AiAgentBasicTextToolSchema = z
  .intersection(
    AiAgentBasicTextToolBaseSchema,
    z.object({
      system_message: z
        .string()
        .meta({
          description:
            'System messages try to help the LLM "understand" its role and what it is supposed to do.',
          examples: ['You are a helpful travel assistant specialized in budget travel'],
        })
        .exactOptional(),
      prompt_template: z
        .string()
        .regex(/(\{user_question\}[\s\S]*?\{content\}|\{content\}[\s\S]*?\{user_question\})/)
        .max(10000)
        .meta({
          description:
            'The prompt template contains contextual information of the request and the user prompt.\nWhen passing `prompt_template` parameters, you **must include** inputs for `{user_question}` and `{content}`.\n`{current_date}` is optional, depending on the use.',
          examples: [
            'It is `{current_date}`, consider these travel options `{content}` and answer the `{user_question}`.',
          ],
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'AI agent processor used to handle basic text.' })
  .meta({ ref: 'AiAgentBasicTextTool' })

export type AiAgentBasicTextTool = z.infer<typeof AiAgentBasicTextToolSchema>

export const AiAgentLongTextToolSchema = z
  .intersection(
    AiAgentBasicTextToolSchema,
    z.object({
      embeddings: z
        .object({
          model: z
            .string()
            .meta({
              description: 'The model used for the AI agent for calculating embeddings.',
              examples: ['azure__openai__text_embedding_ada_002'],
            })
            .exactOptional(),
          strategy: z
            .object({
              id: z
                .string()
                .meta({
                  description: 'The strategy used for the AI agent for calculating embeddings.',
                  examples: ['basic'],
                })
                .exactOptional(),
              num_tokens_per_chunk: z
                .int()
                .min(1)
                .max(512)
                .meta({ description: 'The number of tokens per chunk.', examples: [64] })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'AI agent processor used to to handle longer text.' })
  .meta({ ref: 'AiAgentLongTextTool' })

export type AiAgentLongTextTool = z.infer<typeof AiAgentLongTextToolSchema>

export const AiAgentSpreadsheetToolSchema = z
  .object({
    model: z
      .string()
      .meta({
        description:
          'The model used for the AI agent for spreadsheets. For specific model values, see the [available models list](https://developer.box.com/guides/box-ai/ai-models).',
        examples: ['azure__openai__gpt_4o_mini'],
      })
      .exactOptional(),
    num_tokens_for_completion: z
      .int()
      .min(1)
      .meta({ description: 'The number of tokens for completion.', examples: [8400] })
      .exactOptional(),
    llm_endpoint_params: AiLlmEndpointParamsSchema.exactOptional(),
  })
  .meta({ description: 'The AI agent tool used to handle spreadsheets and tabular data.' })
  .meta({ ref: 'AiAgentSpreadsheetTool' })

export type AiAgentSpreadsheetTool = z.infer<typeof AiAgentSpreadsheetToolSchema>

export const AiAgentAskSchema = z
  .object({
    type: z
      .literal('ai_agent_ask')
      .meta({
        description: 'The type of AI agent used to handle queries.',
        examples: ['ai_agent_ask'],
      }),
    long_text: AiAgentLongTextToolSchema.exactOptional(),
    basic_text: AiAgentBasicTextToolSchema.exactOptional(),
    spreadsheet: AiAgentSpreadsheetToolSchema.exactOptional(),
    long_text_multi: AiAgentLongTextToolSchema.exactOptional(),
    basic_text_multi: AiAgentBasicTextToolSchema.exactOptional(),
    basic_image: AiAgentBasicTextToolSchema.exactOptional(),
    basic_image_multi: AiAgentBasicTextToolSchema.exactOptional(),
  })
  .meta({ description: 'The AI agent used to handle queries.' })
  .meta({ ref: 'AiAgentAsk' })

export type AiAgentAsk = z.infer<typeof AiAgentAskSchema>

export const AiAgentBasicTextToolTextGenSchema = z
  .intersection(
    AiAgentBasicTextToolBaseSchema,
    z.object({
      system_message: z
        .string()
        .meta({
          description:
            'System messages aim at helping the LLM understand its role and what it is supposed to do.\nThe input for `{current_date}` is optional, depending on the use.',
          examples: ['You are a helpful travel assistant specialized in budget travel'],
        })
        .exactOptional(),
      prompt_template: z
        .string()
        .regex(/\{user_question\}/)
        .max(10000)
        .meta({
          description:
            'The prompt template contains contextual information of the request and the user prompt.\n\nWhen using the `prompt_template` parameter, you **must include** input for `{user_question}`.\nInputs for `{current_date}` and `{content}` are optional, depending on the use.',
          examples: [
            'It is `{current_date}`, and I have $8000 and want to spend a week in the Azores. `{user_question}`',
          ],
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'AI agent processor used to handle basic text.' })
  .meta({ ref: 'AiAgentBasicTextToolTextGen' })

export type AiAgentBasicTextToolTextGen = z.infer<typeof AiAgentBasicTextToolTextGenSchema>

export const AiAgentLongTextToolTextGenSchema = z
  .intersection(
    AiAgentBasicTextToolTextGenSchema,
    z.object({
      embeddings: z
        .object({
          model: z
            .string()
            .meta({
              description: 'The model used for the AI agent for calculating embeddings.',
              examples: ['azure__openai__text_embedding_ada_002'],
            })
            .exactOptional(),
          strategy: z
            .object({
              id: z
                .string()
                .meta({
                  description: 'The strategy used for the AI agent for calculating embeddings.',
                  examples: ['basic'],
                })
                .exactOptional(),
              num_tokens_per_chunk: z
                .int()
                .min(1)
                .max(512)
                .meta({ description: 'The number of tokens per chunk.', examples: [64] })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'AI agent processor used to to handle longer text.' })
  .meta({ ref: 'AiAgentLongTextToolTextGen' })

export type AiAgentLongTextToolTextGen = z.infer<typeof AiAgentLongTextToolTextGenSchema>

export const AiAgentBasicGenToolSchema = z
  .intersection(
    AiAgentLongTextToolTextGenSchema,
    z.object({
      content_template: z
        .string()
        .meta({
          description:
            'How the content should be included in a request to the LLM.\nInput for `{content}` is optional, depending on the use.',
          examples: ['---{content}---'],
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'AI agent basic tool used to generate text.' })
  .meta({ ref: 'AiAgentBasicGenTool' })

export type AiAgentBasicGenTool = z.infer<typeof AiAgentBasicGenToolSchema>

export const AiAgentTextGenSchema = z
  .object({
    type: z
      .literal('ai_agent_text_gen')
      .meta({
        description: 'The type of AI agent used for generating text.',
        examples: ['ai_agent_text_gen'],
      }),
    basic_gen: AiAgentBasicGenToolSchema.exactOptional(),
  })
  .meta({ description: 'The AI agent used for generating text.' })
  .meta({ ref: 'AiAgentTextGen' })

export type AiAgentTextGen = z.infer<typeof AiAgentTextGenSchema>

export const AiAgentExtractSchema = z
  .object({
    type: z
      .literal('ai_agent_extract')
      .meta({
        description: 'The type of AI agent to be used for extraction.',
        examples: ['ai_agent_extract'],
      }),
    long_text: AiAgentLongTextToolSchema.exactOptional(),
    basic_text: AiAgentBasicTextToolSchema.exactOptional(),
    basic_image: AiAgentBasicTextToolSchema.exactOptional(),
  })
  .meta({ description: 'The AI agent to be used for extraction.' })
  .meta({ ref: 'AiAgentExtract' })

export type AiAgentExtract = z.infer<typeof AiAgentExtractSchema>

export const AiAgentExtractStructuredSchema = z
  .object({
    type: z
      .literal('ai_agent_extract_structured')
      .meta({
        description: 'The type of AI agent to be used for extraction.',
        examples: ['ai_agent_extract_structured'],
      }),
    long_text: AiAgentLongTextToolSchema.exactOptional(),
    basic_text: AiAgentBasicTextToolSchema.exactOptional(),
    basic_image: AiAgentBasicTextToolSchema.exactOptional(),
  })
  .meta({ description: 'The AI agent to be used for structured extraction.' })
  .meta({ ref: 'AiAgentExtractStructured' })

export type AiAgentExtractStructured = z.infer<typeof AiAgentExtractStructuredSchema>

export const AiAgentSchema = z
  .xor([
    AiAgentAskSchema,
    AiAgentTextGenSchema,
    AiAgentExtractSchema,
    AiAgentExtractStructuredSchema,
  ])
  .meta({
    description:
      'Can be one of the following objects:\n  * AI agent for questions\n  * AI agent for text generation\n  * AI agent for freeform metadata extraction\n  * AI agent for structured metadata extraction.',
  })
  .meta({ ref: 'AiAgent' })

export type AiAgent = z.infer<typeof AiAgentSchema>

export const UserBaseSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The unique identifier for this user.', examples: ['11446498'] }),
    type: z
      .literal('user')
      .meta({ description: 'The value will always be `user`.', examples: ['user'] }),
  })
  .meta({
    description: 'A mini representation of a user, used when\nnested within another resource.',
  })
  .meta({ ref: 'User--Base' })

export type UserBase = z.infer<typeof UserBaseSchema>

export const GroupBaseSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The unique identifier for this object.', examples: ['11446498'] }),
    type: z
      .literal('group')
      .meta({ description: 'The value will always be `group`.', examples: ['group'] }),
  })
  .meta({ description: 'A base representation of a group.' })
  .meta({ ref: 'Group--Base' })

export type GroupBase = z.infer<typeof GroupBaseSchema>

export const AiAgentAllowedEntitySchema = z
  .xor([UserBaseSchema, GroupBaseSchema])
  .meta({ description: 'The entity with type and ID.' })
  .meta({ ref: 'AiAgentAllowedEntity' })

export type AiAgentAllowedEntity = z.infer<typeof AiAgentAllowedEntitySchema>

export const AiAgentInfoSchema = z
  .object({
    models: z
      .array(
        z.object({
          name: z
            .string()
            .meta({
              description: 'The name of the model used for the request.',
              examples: ['azure__openai__text_embedding_ada_002'],
            })
            .exactOptional(),
          provider: z
            .string()
            .meta({
              description: 'The provider that owns the model used for the request.',
              examples: ['azure'],
            })
            .exactOptional(),
          supported_purpose: z
            .string()
            .meta({
              description: 'The supported purpose utilized by the model used for the request.',
              examples: ['embedding'],
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The models used for the request.' })
      .exactOptional(),
    processor: z
      .string()
      .meta({ description: 'The processor used for the request.', examples: ['basic_text'] })
      .exactOptional(),
  })
  .meta({ description: 'The information on the models and processors used in the request.' })
  .meta({ ref: 'AiAgentInfo' })

export type AiAgentInfo = z.infer<typeof AiAgentInfoSchema>

export const AiAgentReferenceSchema = z
  .object({
    type: z
      .literal('ai_agent_id')
      .meta({
        description: 'The type of AI agent used to handle queries.',
        examples: ['ai_agent_id'],
      }),
    id: z
      .string()
      .meta({
        description:
          'The ID of an Agent. This can be a numeric ID for custom agents (for example, `14031`)\nor a unique identifier for pre-built agents (for example, `enhanced_extract_agent`\nfor the [Enhanced Extract Agent](https://developer.box.com/guides/box-ai/ai-tutorials/extract-metadata-structured#enhanced-extract-agent)).',
        examples: ['14031'],
      }),
  })
  .meta({ description: 'The AI agent used to handle queries.' })
  .meta({ ref: 'AiAgentReference' })

export type AiAgentReference = z.infer<typeof AiAgentReferenceSchema>

export const AiItemAskSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The ID of the file, or the ID of the Box Hub when `type` is `hubs`.',
        examples: ['123'],
      }),
    type: z
      .enum(['file', 'hubs'])
      .meta({
        description:
          'The type of the item. Use `file` to ask a question about a file, or `hubs` to\nsearch across and ask a question about the entire contents of a Box Hub.\nA `hubs` item must be the only item in the request.',
        examples: ['file'],
      }),
    content: z
      .string()
      .meta({
        description: 'The content of the item, often the text representation.',
        examples: ['This is file content.'],
      })
      .exactOptional(),
  })
  .meta({ description: 'The item to be processed by the LLM for ask requests.' })
  .meta({ ref: 'AiItemAsk' })

export type AiItemAsk = z.infer<typeof AiItemAskSchema>

export const AiDialogueHistorySchema = z
  .object({
    prompt: z
      .string()
      .meta({
        description: 'The prompt previously provided by the client and answered by the LLM.',
        examples: ['Make my email about public APIs sound more professional.'],
      })
      .exactOptional(),
    answer: z
      .string()
      .meta({
        description: 'The answer previously provided by the LLM.',
        examples: ['Here is the first draft of your professional email about public APIs.'],
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The ISO date formatted timestamp of when the previous answer to the prompt was created.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A context object that can hold prior prompts and answers.' })
  .meta({ ref: 'AiDialogueHistory' })

export type AiDialogueHistory = z.infer<typeof AiDialogueHistorySchema>

export const AiAskAgentSchema = z
  .xor([AiAgentReferenceSchema, AiAgentAskSchema])
  .meta({ description: 'The AI agent to be used to handle the AI ask request.' })
  .meta({ ref: 'AiAskAgent' })

export type AiAskAgent = z.infer<typeof AiAskAgentSchema>

export const AiAskSchema = z
  .object({
    mode: z
      .enum(['multiple_item_qa', 'single_item_qa'])
      .meta({
        description:
          'Box AI handles text documents with text representations up to 2MB in size, or a maximum of 25 files,\nwhichever comes first. If the text file size exceeds 2MB, the first 2MB of text representation will be processed.\nBox AI handles image documents with a resolution of 1024 x 1024 pixels, with a maximum of 5 images or 5 pages\nfor multi-page images. If the number of image or image pages exceeds 5, the first 5 images or pages will\nbe processed. If you set mode parameter to `single_item_qa`, the items array can have one element only.\nCurrently Box AI does not support multi-modal requests. If both images and text are sent Box AI will only\nprocess the text.',
        examples: ['multiple_item_qa'],
      }),
    prompt: z
      .string()
      .meta({
        description:
          "The prompt provided by the client to be answered by the LLM.\nThe prompt's length is limited to 10000 characters.",
        examples: ['What is the value provided by public APIs based on this document?'],
      }),
    items: z
      .array(AiItemAskSchema)
      .min(1)
      .max(25)
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'The items to be processed by the LLM, often files.\nTo search across and ask questions about the contents of a Box Hub,\npass a single item with `type` set to `hubs`. See the item `type`\nproperty for details.',
      }),
    dialogue_history: z
      .array(AiDialogueHistorySchema)
      .meta({
        description:
          'The history of prompts and answers previously passed to the LLM. This provides additional context to the LLM in generating the response.',
      })
      .exactOptional(),
    include_citations: z
      .boolean()
      .meta({
        description: 'A flag to indicate whether citations should be returned.',
        examples: [true],
      })
      .exactOptional(),
    ai_agent: z
      .intersection(
        AiAskAgentSchema,
        z.any().meta({ description: 'The AI agent to be used to handle the request.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'AI ask request object.' })
  .meta({ ref: 'AiAsk' })

export type AiAsk = z.infer<typeof AiAskSchema>

export const AiCitationSchema = z
  .object({
    content: z
      .string()
      .meta({
        description: 'The specific content from where the answer was referenced.',
        examples: ['Public APIs are key drivers of innovation and growth.'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The id of the item.', examples: ['123'] })
      .exactOptional(),
    type: z
      .literal('file')
      .meta({ description: 'The type of the item.', examples: ['file'] })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The name of the item.',
        examples: ['The importance of public APIs.pdf'],
      })
      .exactOptional(),
  })
  .meta({ description: "The citation of the LLM's answer reference." })
  .meta({ ref: 'AiCitation' })

export type AiCitation = z.infer<typeof AiCitationSchema>

export const AiItemBaseSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the file.', examples: ['123'] }),
    type: z
      .literal('file')
      .meta({
        description: 'The type of the item. Currently the value can be `file` only.',
        examples: ['file'],
      }),
    content: z
      .string()
      .meta({
        description: 'The content of the item, often the text representation.',
        examples: ['This is file content.'],
      })
      .exactOptional(),
  })
  .meta({ description: 'The item to be processed by the LLM.' })
  .meta({ ref: 'AiItem--Base' })

export type AiItemBase = z.infer<typeof AiItemBaseSchema>

export const AiExtractAgentSchema = z
  .xor([AiAgentReferenceSchema, AiAgentExtractSchema])
  .meta({
    description: 'The AI agent to be used to handle the AI metadata freeform extraction request.',
  })
  .meta({ ref: 'AiExtractAgent' })

export type AiExtractAgent = z.infer<typeof AiExtractAgentSchema>

export const AiExtractSchema = z
  .object({
    prompt: z
      .string()
      .meta({
        description:
          'The prompt provided to a Large Language Model (LLM) in the request. The prompt can be up to 10000 characters long and it can be an XML or a JSON schema.',
        examples: [
          '\\"fields\\":[{\\"type\\":\\"string\\",\\"key\\":\\"name\\",\\"displayName\\":\\"Name\\",\\"description\\":\\"The customer name\\",\\"prompt\\":\\"Name is always the first word in the document\\"},{\\"type\\":\\"date\\",\\"key\\":\\"last_contacted_at\\",\\"displayName\\":\\"Last Contacted At\\",\\"description\\":\\"When this customer was last contacted at\\"}]',
        ],
      }),
    items: z
      .array(AiItemBaseSchema)
      .min(1)
      .max(25)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'The items that LLM will process. Currently, you can use files only.' }),
    ai_agent: z
      .intersection(
        AiExtractAgentSchema,
        z.any().meta({ description: 'The AI agent to be used for the extraction.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'AI metadata freeform extraction request object.' })
  .meta({ ref: 'AiExtract' })

export type AiExtract = z.infer<typeof AiExtractSchema>

export const AiExtractFieldOptionSchema = z
  .object({
    key: z
      .string()
      .meta({ description: 'A unique identifier for the option.', examples: ['First Name'] }),
  })
  .meta({ description: 'An option for an AI extract field.' })
  .meta({ ref: 'AiExtractFieldOption' })

export type AiExtractFieldOption = z.infer<typeof AiExtractFieldOptionSchema>

export const AiExtractResponseSchema = z
  .record(z.string(), z.any())
  .meta({
    description:
      'AI extract response.\nThe content of this response may vary depending on\nthe requested configuration.',
  })
  .meta({ ref: 'AiExtractResponse' })

export type AiExtractResponse = z.infer<typeof AiExtractResponseSchema>

export const AiExtractSubFieldSchema = z
  .object({
    key: z
      .string()
      .meta({
        description: 'A unique identifier for the nested field.',
        examples: ['street_name'],
      }),
    description: z
      .string()
      .meta({
        description: 'A description of the nested field.',
        examples: ['The street name of the address.'],
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'The display name of the nested field.', examples: ['Street Name'] })
      .exactOptional(),
    prompt: z
      .string()
      .meta({
        description:
          'Context about the nested field that may include how to find and how to format it.',
        examples: ['The street name from the address section'],
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The type of the nested field. Allowed types include `string`, `float`, `date`, `number`, `text`, `boolean`, `enum` and `multiSelect`.',
        examples: ['string'],
      })
      .exactOptional(),
    options: z
      .array(AiExtractFieldOptionSchema)
      .meta({
        description:
          'A list of options for this nested field. Used with `enum` and `multiSelect` types.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A nested field definition for structured and table field types used in AI extraction.',
  })
  .meta({ ref: 'AiExtractSubField' })

export type AiExtractSubField = z.infer<typeof AiExtractSubFieldSchema>

export const AiOptionsRulesSchema = z
  .object({
    multi_select: z
      .boolean()
      .meta({
        description:
          'Indicates whether the field is a multi-select field.\nIf true, the field can have multiple values.',
        examples: [true],
      })
      .exactOptional(),
    selectable_levels: z
      .array(
        z
          .int()
          .meta({ description: 'The level of the taxonomy that can be selected.', examples: [1] }),
      )
      .meta({
        description:
          'The selectable levels for the field.\nThis is used to limit the levels of the taxonomy that can be selected.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An object for a `taxonomy` type template field containing configuration for taxonomy options. Required if using `taxonomy` type field.',
  })
  .meta({ ref: 'AiOptionsRules' })

export type AiOptionsRules = z.infer<typeof AiOptionsRulesSchema>

export const AiExtractStructuredAgentSchema = z
  .xor([AiAgentReferenceSchema, AiAgentExtractStructuredSchema])
  .meta({ description: 'The AI agent to be used to handle the AI extract structured request.' })
  .meta({ ref: 'AiExtractStructuredAgent' })

export type AiExtractStructuredAgent = z.infer<typeof AiExtractStructuredAgentSchema>

export const AiTaxonomyReferenceSchema = z
  .object({
    type: z
      .literal('taxonomy')
      .meta({ description: 'The type of the taxonomy source.', examples: ['taxonomy'] })
      .exactOptional(),
    taxonomy_key: z
      .string()
      .meta({
        description:
          'The identifier for a taxonomy, which corresponds to the `taxonomy_key` of the taxonomy source.',
        examples: ['certification_taxonomy'],
      })
      .exactOptional(),
    namespace: z
      .string()
      .meta({ description: 'The namespace of the taxonomy source.', examples: ['enterprise_123'] })
      .exactOptional(),
  })
  .meta({
    description:
      'A taxonomy source to be used for the structured extraction. For your request to work, `fields` must also be provided.',
  })
  .meta({ ref: 'AiTaxonomyReference' })

export type AiTaxonomyReference = z.infer<typeof AiTaxonomyReferenceSchema>

export const AiTaxonomyFileReferenceSchema = z
  .object({
    type: z
      .literal('file')
      .meta({ description: 'The type of the taxonomy source.', examples: ['file'] })
      .exactOptional(),
    taxonomy_key: z
      .string()
      .meta({
        description:
          'The identifier for a taxonomy, which corresponds to the `taxonomy_key` of the taxonomy source.',
        examples: ['certification_taxonomy'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The ID of the taxonomy source. Required if the type is `file` and unsupported if the type is `taxonomy`.',
        examples: ['1234567890'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A taxonomy `.csv` file to be used for the structured extraction. For your request to work, `fields` must also be provided.',
  })
  .meta({ ref: 'AiTaxonomyFileReference' })

export type AiTaxonomyFileReference = z.infer<typeof AiTaxonomyFileReferenceSchema>

export const AiTaxonomySourceSchema = z
  .xor([AiTaxonomyReferenceSchema, AiTaxonomyFileReferenceSchema])
  .meta({
    description:
      'A taxonomy source to be used for the structured extraction. It can either be an existing CSV file or a taxonomy.',
  })
  .meta({ ref: 'AiTaxonomySource' })

export type AiTaxonomySource = z.infer<typeof AiTaxonomySourceSchema>

export const AiExtractStructuredSchema = z
  .object({
    items: z
      .array(AiItemBaseSchema)
      .min(1)
      .max(25)
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description: 'The items to be processed by the LLM. Currently you can use files only.',
      }),
    metadata_template: z
      .object({
        template_key: z
          .string()
          .meta({
            description: 'The name of the metadata template.',
            examples: ['invoiceTemplate'],
          })
          .exactOptional(),
        type: z
          .literal('metadata_template')
          .meta({
            description: 'Value is always `metadata_template`.',
            examples: ['metadata_template'],
          })
          .exactOptional(),
        scope: z
          .string()
          .max(40)
          .meta({
            description:
              'The scope of the metadata template that can either be global or\nenterprise.\n* The **global** scope is used for templates that are\navailable to any Box enterprise.\n* The **enterprise** scope represents templates created within a specific enterprise,\n  containing the ID of that enterprise.',
            examples: ['enterprise_12345'],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'The metadata template containing the fields to extract.\nFor your request to work, you must provide either `metadata_template` or `fields`, but not both.',
      })
      .exactOptional(),
    fields: z
      .array(
        z
          .object({
            key: z
              .string()
              .meta({ description: 'A unique identifier for the field.', examples: ['name'] }),
            description: z
              .string()
              .meta({
                description: 'A description of the field.',
                examples: ['The name of the person.'],
              })
              .exactOptional(),
            displayName: z
              .string()
              .meta({ description: 'The display name of the field.', examples: ['Name'] })
              .exactOptional(),
            prompt: z
              .string()
              .meta({
                description:
                  'The context about the key that may include how to find and format it.',
                examples: ['Name is the first and last name from the email address'],
              })
              .exactOptional(),
            type: z
              .string()
              .meta({
                description:
                  'The type of the field. It can include but is not limited to `string`, `float`, `date`, `enum`, `multiSelect`,`taxonomy`, `struct`, and `table`.',
                examples: ['enum'],
              })
              .exactOptional(),
            options: z
              .array(
                z.object({
                  key: z
                    .string()
                    .meta({
                      description: 'A unique identifier for the option.',
                      examples: ['First Name'],
                    }),
                }),
              )
              .meta({
                description:
                  'A list of options for this field. This is most often used in combination with the `enum` and `multiSelect` field types.',
                examples: [[{ key: 'First Name' }, { key: 'Last Name' }]],
              })
              .exactOptional(),
            fields: z
              .array(AiExtractSubFieldSchema)
              .meta({
                description:
                  'The nested fields for this field. Used with `struct` and `table` field types to define the nested structure.',
              })
              .exactOptional(),
            taxonomy_key: z
              .string()
              .meta({
                description:
                  'The identifier for a taxonomy, which corresponds to the `key` of the taxonomy source. Required if using `taxonomy` type field.',
                examples: ['certification_taxonomy'],
              })
              .exactOptional(),
            namespace: z
              .string()
              .meta({
                description:
                  'The namespace of the taxonomy source. Required if using `taxonomy` type field from an existing taxonomy.',
                examples: ['enterprise_123'],
              })
              .exactOptional(),
            options_rules: AiOptionsRulesSchema.meta({
              examples: [{ multiSelect: false, selectableLevels: [1, 2] }],
            }).exactOptional(),
          })
          .meta({ description: 'The fields to be extracted from the provided items.' }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'The fields to be extracted from the provided items.\nFor your request to work, you must provide either `metadata_template` or `fields`, but not both.',
      })
      .exactOptional(),
    ai_agent: z
      .intersection(
        AiExtractStructuredAgentSchema,
        z
          .any()
          .meta({
            description:
              'The AI agent to be used for the structured extraction. Defaults to the Standard Agent if not specified. If you want to use Enhanced Extract Agent, see [Enhanced Extract Agent](https://developer.box.com/guides/box-ai/ai-tutorials/extract-metadata-structured#enhanced-extract-agent) for details.',
          }),
      )
      .exactOptional(),
    include_confidence_score: z
      .boolean()
      .meta({
        description:
          'A flag to indicate whether confidence scores for every extracted field should be returned. Estimates the likelihood that an extracted metadata field value is accurate and correct. Displays a numerical and categorical confidence score to help users and automated systems quickly determine extraction reliability.',
        examples: [true],
      })
      .exactOptional(),
    include_reference: z
      .boolean()
      .meta({
        description:
          'A flag to indicate whether references for every extracted field should be returned. References and bounding boxes show where the agent extracted the metadata from. They help you check for accuracy and fix any mistakes. References are short, exact quotes from the original document used to verify results. Bounding boxes highlight the specific areas on the page where that text is found.',
        examples: [true],
      })
      .exactOptional(),
    taxonomy_sources: z
      .array(AiTaxonomySourceSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({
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
      })
      .exactOptional(),
  })
  .meta({ description: 'AI Extract Structured Request object.' })
  .meta({ ref: 'AiExtractStructured' })

export type AiExtractStructured = z.infer<typeof AiExtractStructuredSchema>

export const AiExtractStructuredResponseSchema = z
  .object({
    answer: AiExtractResponseSchema,
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The ISO date formatted timestamp of when the answer to the prompt was created.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    completion_reason: z
      .string()
      .meta({ description: 'The reason the response finishes.', examples: ['done'] })
      .exactOptional(),
    confidence_score: z
      .record(z.string(), z.any())
      .meta({
        description:
          'The confidence score levels and numeric values for each extracted field as a JSON dictionary. This can be empty if no field could be extracted.',
      })
      .exactOptional(),
    reference: z
      .record(z.string(), z.any())
      .meta({
        description:
          'The reference for each extracted field as a JSON dictionary. This can be empty if no field could be extracted.',
      })
      .exactOptional(),
    ai_agent_info: AiAgentInfoSchema.exactOptional(),
  })
  .meta({ description: 'AI extract structured response.' })
  .meta({ ref: 'AiExtractStructuredResponse' })

export type AiExtractStructuredResponse = z.infer<typeof AiExtractStructuredResponseSchema>

export const AiSingleAgentResponseSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The unique identifier of the AI Agent.', examples: ['1234567890'] }),
    type: z
      .literal('ai_agent')
      .meta({ description: 'The type of agent used to handle queries.', examples: ['ai_agent'] })
      .exactOptional(),
    origin: z.string().meta({ description: 'The provider of the AI Agent.', examples: ['CUSTOM'] }),
    name: z
      .string()
      .meta({ description: 'The name of the AI Agent.', examples: ['This is my Agent'] }),
    access_state: z
      .string()
      .meta({
        description:
          'The state of the AI Agent. Possible values are: `enabled`, `disabled`, and `enabled_for_selected_users`.',
        examples: ['enabled'],
      }),
    created_by: UserBaseSchema.meta({
      description: 'The user who created this agent.',
    }).exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The ISO date-time formatted timestamp of when this AI agent was created.',
        examples: ['2022-01-01T00:00:00Z'],
      })
      .exactOptional(),
    modified_by: UserBaseSchema.meta({
      description: 'The user who most recently modified this agent.',
    }).exactOptional(),
    modified_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The ISO date-time formatted timestamp of when this AI agent was recently modified.',
        examples: ['2022-01-01T00:00:00Z'],
      })
      .exactOptional(),
    icon_reference: z
      .string()
      .min(1)
      .meta({
        description: 'The icon reference of the AI Agent.',
        examples: ['https://cdn01.boxcdn.net/app-assets/aistudio/avatars/logo_analytics.svg'],
      })
      .exactOptional(),
    allowed_entities: z
      .array(AiAgentAllowedEntitySchema)
      .meta({ description: 'List of allowed users or groups.' })
      .exactOptional(),
  })
  .meta({ description: 'Standard representation of an AI Agent instance.' })
  .meta({ ref: 'AiSingleAgentResponse' })

export type AiSingleAgentResponse = z.infer<typeof AiSingleAgentResponseSchema>

export const AiStudioAgentLongTextToolSchema = z
  .intersection(
    AiAgentLongTextToolSchema,
    z.object({
      is_custom_instructions_included: z
        .boolean()
        .meta({
          description:
            'True if system message contains custom instructions placeholder, false otherwise.',
          examples: [false],
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'AI agent processor used to to handle longer text.' })
  .meta({ ref: 'AiStudioAgentLongTextTool' })

export type AiStudioAgentLongTextTool = z.infer<typeof AiStudioAgentLongTextToolSchema>

export const AiStudioAgentLongTextToolResponseSchema = z
  .intersection(
    AiStudioAgentLongTextToolSchema,
    z.object({
      warnings: z
        .array(z.string())
        .meta({ description: 'Warnings concerning tool.', examples: [['MODEL_INACTIVE']] })
        .exactOptional(),
    }),
  )
  .meta({ description: 'AI agent processor used to to handle longer text.' })
  .meta({ ref: 'AiStudioAgentLongTextToolResponse' })

export type AiStudioAgentLongTextToolResponse = z.infer<
  typeof AiStudioAgentLongTextToolResponseSchema
>

export const AiStudioAgentBasicTextToolSchema = z
  .intersection(
    AiAgentBasicTextToolSchema,
    z.object({
      is_custom_instructions_included: z
        .boolean()
        .meta({
          description:
            'True if system message contains custom instructions placeholder, false otherwise.',
          examples: [false],
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'AI agent processor used to handle basic text.' })
  .meta({ ref: 'AiStudioAgentBasicTextTool' })

export type AiStudioAgentBasicTextTool = z.infer<typeof AiStudioAgentBasicTextToolSchema>

export const AiStudioAgentBasicTextToolResponseSchema = z
  .intersection(
    AiStudioAgentBasicTextToolSchema,
    z.object({
      warnings: z
        .array(z.string())
        .meta({ description: 'Warnings concerning tool.', examples: [['MODEL_INACTIVE']] })
        .exactOptional(),
    }),
  )
  .meta({ description: 'AI agent processor used to handle basic text.' })
  .meta({ ref: 'AiStudioAgentBasicTextToolResponse' })

export type AiStudioAgentBasicTextToolResponse = z.infer<
  typeof AiStudioAgentBasicTextToolResponseSchema
>

export const AiStudioAgentSpreadsheetToolSchema = z
  .intersection(AiAgentSpreadsheetToolSchema, z.object({}))
  .meta({ description: 'The AI agent tool used to handle spreadsheets and tabular data.' })
  .meta({ ref: 'AiStudioAgentSpreadsheetTool' })

export type AiStudioAgentSpreadsheetTool = z.infer<typeof AiStudioAgentSpreadsheetToolSchema>

export const AiStudioAgentSpreadsheetToolResponseSchema = z
  .intersection(
    AiStudioAgentSpreadsheetToolSchema,
    z.object({
      warnings: z
        .array(z.string())
        .meta({ description: 'Warnings concerning tool.', examples: [['MODEL_INACTIVE']] })
        .exactOptional(),
    }),
  )
  .meta({ description: 'The AI agent tool used to handle spreadsheets and tabular data.' })
  .meta({ ref: 'AiStudioAgentSpreadsheetToolResponse' })

export type AiStudioAgentSpreadsheetToolResponse = z.infer<
  typeof AiStudioAgentSpreadsheetToolResponseSchema
>

export const AiStudioAgentAskResponseSchema = z
  .object({
    type: z
      .literal('ai_agent_ask')
      .meta({
        description: 'The type of AI agent used to ask questions.',
        examples: ['ai_agent_ask'],
      }),
    access_state: z
      .string()
      .meta({
        description:
          'The state of the AI Agent capability. Possible values are: `enabled` and `disabled`.',
        examples: ['enabled'],
      }),
    description: z
      .string()
      .meta({ description: 'The description of the AI agent.', examples: ['This is ASK Agent'] }),
    custom_instructions: z
      .string()
      .nullable()
      .meta({
        description: 'Custom instructions for the AI agent.',
        examples: ['This is a custom instruction'],
      })
      .exactOptional(),
    suggested_questions: z
      .array(z.string())
      .max(4)
      .meta({
        description:
          'Suggested questions for the AI agent. If null, suggested question will be generated. If empty, no suggested questions will be displayed.',
        examples: [['What is in this file?', 'What are the main highlights of this document?']],
      })
      .exactOptional(),
    long_text: AiStudioAgentLongTextToolResponseSchema.exactOptional(),
    basic_text: AiStudioAgentBasicTextToolResponseSchema.exactOptional(),
    basic_image: AiStudioAgentBasicTextToolResponseSchema.exactOptional(),
    spreadsheet: AiStudioAgentSpreadsheetToolResponseSchema.exactOptional(),
    long_text_multi: AiStudioAgentLongTextToolResponseSchema.exactOptional(),
    basic_text_multi: AiStudioAgentBasicTextToolResponseSchema.exactOptional(),
    basic_image_multi: AiStudioAgentBasicTextToolResponseSchema.exactOptional(),
  })
  .meta({ description: 'The AI agent to be used to ask questions.' })
  .meta({ ref: 'AiStudioAgentAskResponse' })

export type AiStudioAgentAskResponse = z.infer<typeof AiStudioAgentAskResponseSchema>

export const AiStudioAgentBasicGenToolSchema = z
  .intersection(
    AiAgentBasicGenToolSchema,
    z.object({
      is_custom_instructions_included: z
        .boolean()
        .meta({
          description:
            'True if system message contains custom instructions placeholder, false otherwise.',
          examples: [false],
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'AI agent basic tool used to generate text.' })
  .meta({ ref: 'AiStudioAgentBasicGenTool' })

export type AiStudioAgentBasicGenTool = z.infer<typeof AiStudioAgentBasicGenToolSchema>

export const AiStudioAgentBasicGenToolResponseSchema = z
  .intersection(
    AiStudioAgentBasicGenToolSchema,
    z.object({
      warnings: z
        .array(z.string())
        .meta({ description: 'Warnings concerning tool.', examples: [['MODEL_INACTIVE']] })
        .exactOptional(),
    }),
  )
  .meta({ description: 'AI agent basic tool used to generate text.' })
  .meta({ ref: 'AiStudioAgentBasicGenToolResponse' })

export type AiStudioAgentBasicGenToolResponse = z.infer<
  typeof AiStudioAgentBasicGenToolResponseSchema
>

export const AiStudioAgentTextGenResponseSchema = z
  .object({
    type: z
      .literal('ai_agent_text_gen')
      .meta({
        description: 'The type of AI agent used for generating text.',
        examples: ['ai_agent_text_gen'],
      }),
    access_state: z
      .string()
      .meta({
        description:
          'The state of the AI Agent capability. Possible values are: `enabled` and `disabled`.',
        examples: ['enabled'],
      }),
    description: z
      .string()
      .meta({ description: 'The description of the AI agent.', examples: ['This is ASK Agent'] }),
    custom_instructions: z
      .string()
      .nullable()
      .meta({
        description: 'Custom instructions for the AI agent.',
        examples: ['This is a custom instruction'],
      })
      .exactOptional(),
    suggested_questions: z
      .array(z.string())
      .max(4)
      .meta({
        description:
          'Suggested questions for the AI agent. If null, suggested question will be generated. If empty, no suggested questions will be displayed.',
        examples: [['What is in this file?', 'What are the main highlights of this document?']],
      })
      .exactOptional(),
    basic_gen: AiStudioAgentBasicGenToolResponseSchema.exactOptional(),
  })
  .meta({ description: 'The AI agent to be used to generate text.' })
  .meta({ ref: 'AiStudioAgentTextGenResponse' })

export type AiStudioAgentTextGenResponse = z.infer<typeof AiStudioAgentTextGenResponseSchema>

export const AiStudioAgentExtractResponseSchema = z
  .object({
    type: z
      .literal('ai_agent_extract')
      .meta({
        description: 'The type of AI agent to be used for metadata extraction.',
        examples: ['ai_agent_extract'],
      }),
    access_state: z
      .string()
      .meta({
        description:
          'The state of the AI Agent capability. Possible values are: `enabled` and `disabled`.',
        examples: ['enabled'],
      }),
    description: z
      .string()
      .meta({ description: 'The description of the AI agent.', examples: ['This is ASK Agent'] }),
    custom_instructions: z
      .string()
      .nullable()
      .meta({
        description: 'Custom instructions for the AI agent.',
        examples: ['This is a custom instruction'],
      })
      .exactOptional(),
    long_text: AiStudioAgentLongTextToolResponseSchema.exactOptional(),
    basic_text: AiStudioAgentBasicTextToolResponseSchema.exactOptional(),
    basic_image: AiStudioAgentBasicTextToolResponseSchema.exactOptional(),
  })
  .meta({ description: 'The AI agent to be used for metadata extraction.' })
  .meta({ ref: 'AiStudioAgentExtractResponse' })

export type AiStudioAgentExtractResponse = z.infer<typeof AiStudioAgentExtractResponseSchema>

export const AiSingleAgentResponseFullSchema = z
  .intersection(
    AiSingleAgentResponseSchema,
    z.object({
      ask: AiStudioAgentAskResponseSchema.exactOptional(),
      text_gen: AiStudioAgentTextGenResponseSchema.exactOptional(),
      extract: AiStudioAgentExtractResponseSchema.exactOptional(),
    }),
  )
  .meta({ description: 'Full representation of an AI Agent instance.' })
  .meta({ ref: 'AiSingleAgentResponse--Full' })

export type AiSingleAgentResponseFull = z.infer<typeof AiSingleAgentResponseFullSchema>

export const AiMultipleAgentResponseSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
        prev_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the previous page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The part of an API response that describes marker\nbased pagination.',
      }),
    z.object({
      entries: z
        .array(AiSingleAgentResponseFullSchema)
        .meta({ description: 'The list of AI Agents.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'List of AI Agents with pagination.' })
  .meta({ ref: 'AiMultipleAgentResponse' })

export type AiMultipleAgentResponse = z.infer<typeof AiMultipleAgentResponseSchema>

export const AiResponseSchema = z
  .object({
    answer: z
      .string()
      .meta({
        description: 'The answer provided by the LLM.',
        examples: ['Public APIs are important because of key and important reasons.'],
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The ISO date formatted timestamp of when the answer to the prompt was created.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    completion_reason: z
      .string()
      .meta({ description: 'The reason the response finishes.', examples: ['done'] })
      .exactOptional(),
    ai_agent_info: AiAgentInfoSchema.exactOptional(),
  })
  .meta({ description: 'AI response.' })
  .meta({ ref: 'AiResponse' })

export type AiResponse = z.infer<typeof AiResponseSchema>

export const AiResponseFullSchema = z
  .intersection(
    AiResponseSchema,
    z.object({
      citations: z
        .array(AiCitationSchema)
        .meta({ description: "The citations of the LLM's answer reference." })
        .exactOptional(),
    }),
  )
  .meta({ description: 'AI ask response.' })
  .meta({ ref: 'AiResponse--Full' })

export type AiResponseFull = z.infer<typeof AiResponseFullSchema>

export const AiStudioAgentAskSchema = z
  .object({
    type: z
      .literal('ai_agent_ask')
      .meta({
        description: 'The type of AI agent used to handle queries.',
        examples: ['ai_agent_ask'],
      }),
    access_state: z
      .string()
      .meta({
        description:
          'The state of the AI Agent capability. Possible values are: `enabled` and `disabled`.',
        examples: ['enabled'],
      }),
    description: z
      .string()
      .meta({ description: 'The description of the AI agent.', examples: ['This is ASK Agent'] }),
    custom_instructions: z
      .string()
      .nullable()
      .meta({
        description: 'Custom instructions for the AI agent.',
        examples: ['This is a custom instruction'],
      })
      .exactOptional(),
    suggested_questions: z
      .array(z.string())
      .max(4)
      .meta({
        description:
          'Suggested questions for the AI agent. If null, suggested question will be generated. If empty, no suggested questions will be displayed.',
        examples: [['What is in this file?', 'What are the main highlights of this document?']],
      })
      .exactOptional(),
    long_text: AiStudioAgentLongTextToolSchema.exactOptional(),
    basic_text: AiStudioAgentBasicTextToolSchema.exactOptional(),
    basic_image: AiStudioAgentBasicTextToolSchema.exactOptional(),
    spreadsheet: AiStudioAgentSpreadsheetToolSchema.exactOptional(),
    long_text_multi: AiStudioAgentLongTextToolSchema.exactOptional(),
    basic_text_multi: AiStudioAgentBasicTextToolSchema.exactOptional(),
    basic_image_multi: AiStudioAgentBasicTextToolSchema.exactOptional(),
  })
  .meta({ description: 'The AI agent to be used to handle queries.' })
  .meta({ ref: 'AiStudioAgentAsk' })

export type AiStudioAgentAsk = z.infer<typeof AiStudioAgentAskSchema>

export const AiStudioAgentExtractSchema = z
  .object({
    type: z
      .literal('ai_agent_extract')
      .meta({
        description: 'The type of AI agent to be used for metadata extraction.',
        examples: ['ai_agent_extract'],
      }),
    access_state: z
      .string()
      .meta({
        description:
          'The state of the AI Agent capability. Possible values are: `enabled` and `disabled`.',
        examples: ['enabled'],
      }),
    description: z
      .string()
      .meta({ description: 'The description of the AI agent.', examples: ['This is ASK Agent'] }),
    custom_instructions: z
      .string()
      .nullable()
      .meta({
        description: 'Custom instructions for the AI agent.',
        examples: ['This is a custom instruction'],
      })
      .exactOptional(),
    long_text: AiStudioAgentLongTextToolSchema.exactOptional(),
    basic_text: AiStudioAgentBasicTextToolSchema.exactOptional(),
    basic_image: AiStudioAgentBasicTextToolSchema.exactOptional(),
  })
  .meta({ description: 'The AI agent to be used for metadata extraction.' })
  .meta({ ref: 'AiStudioAgentExtract' })

export type AiStudioAgentExtract = z.infer<typeof AiStudioAgentExtractSchema>

export const AiStudioAgentTextGenSchema = z
  .object({
    type: z
      .literal('ai_agent_text_gen')
      .meta({
        description: 'The type of AI agent used for generating text.',
        examples: ['ai_agent_text_gen'],
      }),
    access_state: z
      .string()
      .meta({
        description:
          'The state of the AI Agent capability. Possible values are: `enabled` and `disabled`.',
        examples: ['enabled'],
      }),
    description: z
      .string()
      .meta({ description: 'The description of the AI agent.', examples: ['This is ASK Agent'] }),
    custom_instructions: z
      .string()
      .nullable()
      .meta({
        description: 'Custom instructions for the AI agent.',
        examples: ['This is a custom instruction'],
      })
      .exactOptional(),
    suggested_questions: z
      .array(z.string())
      .max(4)
      .meta({
        description:
          'Suggested questions for the AI agent. If null, suggested question will be generated. If empty, no suggested questions will be displayed.',
        examples: [['What is in this file?', 'What are the main highlights of this document?']],
      })
      .exactOptional(),
    basic_gen: AiStudioAgentBasicGenToolSchema.exactOptional(),
  })
  .meta({ description: 'The AI agent to be used to generate text.' })
  .meta({ ref: 'AiStudioAgentTextGen' })

export type AiStudioAgentTextGen = z.infer<typeof AiStudioAgentTextGenSchema>

export const AiTextGenAgentSchema = z
  .xor([AiAgentReferenceSchema, AiAgentTextGenSchema])
  .meta({ description: 'The AI agent to be used to handle the AI text generation request.' })
  .meta({ ref: 'AiTextGenAgent' })

export type AiTextGenAgent = z.infer<typeof AiTextGenAgentSchema>

export const AiTextGenSchema = z
  .object({
    prompt: z
      .string()
      .meta({
        description:
          "The prompt provided by the client to be answered by the LLM. The prompt's length is limited to 10000 characters.",
        examples: ['Write an email to a client about the importance of public APIs.'],
      }),
    items: z
      .array(
        z
          .object({
            id: z.string().meta({ description: 'The ID of the item.', examples: ['123'] }),
            type: z
              .literal('file')
              .meta({ description: 'The type of the item.', examples: ['file'] }),
            content: z
              .string()
              .meta({
                description:
                  'The content to use as context for generating new text or editing existing text.',
                examples: ['This is file content that is relevant to the text gen request.'],
              })
              .exactOptional(),
          })
          .meta({ description: 'The item to be processed by the LLM.' }),
      )
      .length(1)
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'The items to be processed by the LLM, often files.\nThe array can include **exactly one** element.\n\n**Note**: Box AI handles documents with text representations up to 2MB in size.\nIf the file size exceeds 2MB, the first 2MB of text representation will be processed.',
      }),
    dialogue_history: z
      .array(AiDialogueHistorySchema)
      .meta({
        description:
          'The history of prompts and answers previously passed to the LLM. This parameter provides the additional context to the LLM when generating the response.',
      })
      .exactOptional(),
    ai_agent: z
      .intersection(
        AiTextGenAgentSchema,
        z.any().meta({ description: 'The AI agent to be used for generating text.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'AI text gen request object.' })
  .meta({ ref: 'AiTextGen' })

export type AiTextGen = z.infer<typeof AiTextGenSchema>

export const AppItemSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The unique identifier for this app item.', examples: ['12345678'] }),
    type: z
      .literal('app_item')
      .meta({ description: 'The value will always be `app_item`.', examples: ['app_item'] }),
    application_type: z
      .string()
      .meta({ description: 'The type of the app that owns this app item.', examples: ['hubs'] }),
  })
  .meta({
    description:
      'An app item represents an content object owned by an application. It can\ngroup files and folders together from different paths. That set can be shared\nvia a collaboration.',
  })
  .meta({ ref: 'AppItem' })

export type AppItem = z.infer<typeof AppItemSchema>

export const WebLinkBaseSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The unique identifier for this web link.', examples: ['11446498'] }),
    type: z
      .literal('web_link')
      .meta({ description: 'The value will always be `web_link`.', examples: ['web_link'] }),
    etag: z
      .string()
      .meta({
        description: 'The entity tag of this web link. Used with `If-Match`\nheaders.',
        examples: ['1'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Web links are objects that point to URLs. These objects\nare also known as bookmarks within the Box web application.\n\nWeb link objects are treated similarly to file objects,\nthey will also support most actions that apply to regular files.',
  })
  .meta({ ref: 'WebLink--Base' })

export type WebLinkBase = z.infer<typeof WebLinkBaseSchema>

export const AppItemAssociatedItemSchema = z
  .xor([FileBaseSchema, FolderBaseSchema, WebLinkBaseSchema])
  .meta({ description: 'The file, folder or web link which is associated with the app item.' })
  .meta({ ref: 'AppItemAssociatedItem' })

export type AppItemAssociatedItem = z.infer<typeof AppItemAssociatedItemSchema>

export const AppItemAssociationSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this app item association.',
        examples: ['12345678'],
      }),
    type: z
      .literal('app_item_association')
      .meta({
        description: 'The value will always be `app_item_association`.',
        examples: ['app_item_association'],
      }),
    app_item: z.intersection(
      AppItemSchema,
      z.any().meta({ description: 'The app item which is associated with the file or folder.' }),
    ),
    item: AppItemAssociatedItemSchema,
  })
  .meta({
    description:
      'An app item association represents an association between a file or\nfolder and an app item. Associations between a folder and an app item\ncascade down to all descendants of the folder.',
  })
  .meta({ ref: 'AppItemAssociation' })

export type AppItemAssociation = z.infer<typeof AppItemAssociationSchema>

export const AppItemAssociationsSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
        prev_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the previous page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The part of an API response that describes marker\nbased pagination.',
      }),
    z.object({ entries: z.array(AppItemAssociationSchema).exactOptional() }),
  )
  .meta({ description: 'A list of app item associations.' })
  .meta({ ref: 'AppItemAssociations' })

export type AppItemAssociations = z.infer<typeof AppItemAssociationsSchema>

export const UserMiniSchema = z
  .intersection(
    UserBaseSchema,
    z.object({
      name: z
        .string()
        .max(50)
        .meta({ description: 'The display name of this user.', examples: ['Aaron Levie'] })
        .exactOptional(),
      login: z
        .email()
        .meta({
          description: 'The primary email address of this user.',
          examples: ['ceo@example.com'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'A mini representation of a user, as can be returned when nested within other\nresources.',
  })
  .meta({ ref: 'User--Mini' })

export type UserMini = z.infer<typeof UserMiniSchema>

export const GroupMiniSchema = z
  .intersection(
    GroupBaseSchema,
    z.object({
      name: z
        .string()
        .meta({ description: 'The name of the group.', examples: ['Support'] })
        .exactOptional(),
      group_type: z
        .enum(['managed_group', 'all_users_group'])
        .meta({ description: 'The type of the group.', examples: ['managed_group'] })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Mini representation of a group, including id and name of\ngroup.' })
  .meta({ ref: 'Group--Mini' })

export type GroupMini = z.infer<typeof GroupMiniSchema>

export const AppItemEventSourceSchema = z
  .object({
    id: z.string().meta({ description: 'The id of the `AppItem`.', examples: ['6374669741'] }),
    type: z
      .literal('app_item')
      .meta({
        description: 'The type of the source that this event represents. Can only be `app_item`.',
        examples: ['app_item'],
      }),
    app_item_type: z
      .string()
      .meta({ description: 'The type of the `AppItem`.', examples: ['hubs'] }),
    user: z
      .intersection(
        UserMiniSchema,
        z.any().meta({ description: 'The user that triggered the event.' }),
      )
      .exactOptional(),
    group: z
      .intersection(
        GroupMiniSchema,
        z.any().meta({ description: 'The group that triggered the event.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The AppItem that triggered an event in the event stream.' })
  .meta({ ref: 'AppItemEventSource' })

export type AppItemEventSource = z.infer<typeof AppItemEventSourceSchema>

export const ClassificationSchema = z
  .object({
    Box__Security__Classification__Key: z
      .string()
      .meta({
        description: 'The name of the classification applied to the item.',
        examples: ['Sensitive'],
      })
      .exactOptional(),
    $parent: z
      .string()
      .meta({
        description:
          'The identifier of the item that this metadata instance\nhas been attached to. This combines the `type` and the `id`\nof the parent in the form `{type}_{id}`.',
        examples: ['folder_59449484661,'],
      })
      .exactOptional(),
    $template: z
      .literal('securityClassification-6VMVochwUWo')
      .meta({
        description: 'The value will always be `securityClassification-6VMVochwUWo`.',
        examples: ['securityClassification-6VMVochwUWo'],
      })
      .exactOptional(),
    $scope: z
      .string()
      .meta({
        description:
          'The scope of the enterprise that this classification has been\napplied for.\n\nThis will be in the format `enterprise_{enterprise_id}`.',
        examples: ['enterprise_27335'],
      })
      .exactOptional(),
    $version: z
      .int()
      .meta({
        description:
          'The version of the metadata instance. This version starts at 0 and\nincreases every time a classification is updated.',
        examples: [1],
      })
      .exactOptional(),
    $type: z
      .string()
      .meta({
        description:
          'The unique ID of this classification instance. This will be include\nthe name of the classification template and a unique ID.',
        examples: ['securityClassification-6VMVochwUWo-fd31537a-0f95-4d86-9f2b-5974a29978f8'],
      })
      .exactOptional(),
    $typeVersion: z
      .number()
      .meta({
        description:
          'The version of the metadata template. This version starts at 0 and\nincreases every time the template is updated. This is mostly for internal\nuse.',
        examples: [5],
      })
      .exactOptional(),
    $canEdit: z
      .boolean()
      .meta({ description: 'Whether an end user can change the classification.', examples: [true] })
      .exactOptional(),
  })
  .meta({
    description:
      'An instance of the classification metadata template, containing\nthe classification applied to the file or folder.\n\nTo get more details about the classification applied to an item,\nrequest the classification metadata template.',
  })
  .meta({ ref: 'Classification' })

export type Classification = z.infer<typeof ClassificationSchema>

export const ClassificationTemplateSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The ID of the classification template.',
        examples: ['58063d82-4128-7b43-bba9-92f706befcdf'],
      }),
    type: z
      .literal('metadata_template')
      .meta({
        description: 'The value will always be `metadata_template`.',
        examples: ['metadata_template'],
      }),
    scope: z
      .string()
      .meta({
        description:
          'The scope of the classification template. This is in the format\n`enterprise_{id}` where the `id` is the enterprise ID.',
        examples: ['enterprise_123456'],
      }),
    templateKey: z
      .literal('securityClassification-6VMVochwUWo')
      .meta({
        description: 'The value will always be `securityClassification-6VMVochwUWo`.',
        examples: ['securityClassification-6VMVochwUWo'],
      }),
    displayName: z
      .literal('Classification')
      .meta({
        description: 'The name of this template as shown in web and mobile interfaces.',
        examples: ['Classification'],
      }),
    hidden: z
      .boolean()
      .meta({
        description:
          'Determines if the\ntemplate is always available in web and mobile interfaces.',
        examples: [false],
      })
      .exactOptional(),
    copyInstanceOnItemCopy: z
      .boolean()
      .meta({
        description:
          'Determines if \nclassifications are\ncopied along when the file or folder is\ncopied.',
        examples: [true],
      })
      .exactOptional(),
    fields: z
      .array(
        z
          .object({
            id: z
              .string()
              .meta({
                description: 'The unique ID of the field.',
                examples: ['822227e0-47a5-921b-88a8-494760b2e6d2'],
              }),
            type: z
              .literal('enum')
              .meta({ description: 'The array item type.', examples: ['enum'] }),
            key: z
              .literal('Box__Security__Classification__Key')
              .meta({
                description: 'Defines classifications \navailable in the enterprise.',
                examples: ['Box__Security__Classification__Key'],
              }),
            displayName: z
              .literal('Classification')
              .meta({
                description: 'The value will always be `Classification`.',
                examples: ['Classification'],
              }),
            hidden: z
              .boolean()
              .meta({
                description: 'Classifications are always visible to web and mobile users.',
                examples: [false],
              })
              .exactOptional(),
            options: z
              .array(
                z
                  .object({
                    id: z
                      .string()
                      .meta({
                        description: 'The unique ID of this classification.',
                        examples: ['46aea176-3483-4431-856c-6b5b13d1cc50'],
                      }),
                    key: z
                      .string()
                      .meta({
                        description: 'The display name and key for this classification.',
                        examples: ['Sensitive'],
                      }),
                    staticConfig: z
                      .object({
                        classification: z
                          .object({
                            classificationDefinition: z
                              .string()
                              .meta({
                                description: 'A longer description of the classification.',
                                examples: ['Sensitive information'],
                              })
                              .exactOptional(),
                            colorID: z
                              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                              .transform((val) => BigInt(val))
                              .pipe(z.int64())
                              .meta({
                                description:
                                  'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow.\n* `1`: Orange.\n* `2`: Watermelon red.\n* `3`: Purple rain.\n* `4`: Light blue.\n* `5`: Dark blue.\n* `6`: Light green.\n* `7`: Gray.',
                                examples: [4],
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Additional information about the classification.\n\nThis is not an exclusive list of properties, and\nmore object fields might be returned. These fields\nare used for internal Box Shield and Box Governance\npurposes and no additional value must be derived from\nthese fields.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Additional information about the classification.' })
                      .exactOptional(),
                  })
                  .meta({ description: 'A single classification available in this enterprise.' }),
              )
              .min(1)
              .meta({ description: 'A list of classifications available in this enterprise.' }),
          })
          .meta({
            description:
              'The metadata template field that represents the available\nclassifications.',
          }),
      )
      .length(1)
      .meta({
        description:
          'A list of fields for this classification template. This includes\nonly one field, the `Box__Security__Classification__Key`, which defines\nthe different classifications available in this enterprise.',
      }),
  })
  .meta({
    description:
      'A metadata template that holds the security classifications\ndefined by an enterprise.',
  })
  .meta({ ref: 'ClassificationTemplate' })

export type ClassificationTemplate = z.infer<typeof ClassificationTemplateSchema>

export const ClientErrorSchema = z
  .object({
    type: z
      .literal('error')
      .meta({ description: 'The value will always be `error`.', examples: ['error'] })
      .exactOptional(),
    status: z
      .int32()
      .meta({ description: 'The HTTP status of the response.', examples: [400] })
      .exactOptional(),
    code: z
      .enum([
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
      ])
      .meta({ description: 'A Box-specific error code.', examples: ['item_name_invalid'] })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'A short message describing the error.',
        examples: ['Method Not Allowed'],
      })
      .exactOptional(),
    context_info: z
      .record(z.string(), z.any())
      .nullable()
      .meta({
        description:
          'A free-form object that contains additional context\nabout the error. The possible fields are defined on\na per-endpoint basis. `message` is only one example.',
        examples: [{ message: 'Something went wrong' }],
      })
      .exactOptional(),
    help_url: z
      .string()
      .meta({
        description: 'A URL that links to more information about why this error occurred.',
        examples: [
          'https://developer.box.com/guides/api-calls/permissions-and-errors/common-errors/',
        ],
      })
      .exactOptional(),
    request_id: z
      .string()
      .meta({
        description:
          'A unique identifier for this response, which can be used\nwhen contacting Box support.',
        examples: ['abcdef123456'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A generic error.' })
  .meta({ ref: 'ClientError' })

export type ClientError = z.infer<typeof ClientErrorSchema>

export const WebLinkMiniSchema = z
  .intersection(
    WebLinkBaseSchema,
    z.object({
      url: z
        .string()
        .meta({
          description: 'The URL this web link points to.',
          examples: ['https://www.example.com/example/1234'],
        })
        .exactOptional(),
      sequence_id: z
        .intersection(
          z
            .string()
            .nullable()
            .meta({
              description:
                'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
              examples: ['3'],
            }),
          z.any(),
        )
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'The name of the web link.', examples: ['My Bookmark'] })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'Web links are objects that point to URLs. These objects\nare also known as bookmarks within the Box web application.\n\nWeb link objects are treated similarly to file objects,\nthey will also support most actions that apply to regular files.',
  })
  .meta({ ref: 'WebLink--Mini' })

export type WebLinkMini = z.infer<typeof WebLinkMiniSchema>

export const CollaborationItemSchema = z
  .xor([FileMiniSchema, FolderMiniSchema, WebLinkMiniSchema])
  .meta({
    description:
      'A mini representation of the file, folder, or web link that a\ncollaboration is granted on.',
  })
  .meta({ ref: 'CollaborationItem' })

export type CollaborationItem = z.infer<typeof CollaborationItemSchema>

export const UserCollaborationsSchema = z
  .intersection(
    UserBaseSchema,
    z.object({
      name: z
        .string()
        .max(50)
        .meta({
          description:
            'The display name of this user. If the collaboration status is `pending`, an empty string is returned.',
          examples: ['Aaron Levie'],
        })
        .exactOptional(),
      login: z
        .email()
        .meta({
          description:
            'The primary email address of this user. If the collaboration status is `pending`, a login value is returned.',
          examples: ['ceo@example.com'],
        })
        .exactOptional(),
      is_active: z
        .boolean()
        .meta({
          description: 'If set to `false`, the user is either deactivated or deleted.',
          examples: [true],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'A mini representation of a user, can be returned only when\nthe status is `pending`.',
  })
  .meta({ ref: 'User--Collaborations' })

export type UserCollaborations = z.infer<typeof UserCollaborationsSchema>

export const CollaborationAccessGranteeSchema = z
  .xor([UserCollaborationsSchema, GroupMiniSchema])
  .meta({ description: 'The user or group that is granted access.' })
  .meta({ ref: 'CollaborationAccessGrantee' })

export type CollaborationAccessGrantee = z.infer<typeof CollaborationAccessGranteeSchema>

export const TermsOfServiceBaseSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this terms of service.',
        examples: ['11446498'],
      }),
    type: z
      .literal('terms_of_service')
      .meta({
        description: 'The value will always be `terms_of_service`.',
        examples: ['terms_of_service'],
      }),
  })
  .meta({
    description: 'The root-level record that is supposed to represent a\nsingle Terms of Service.',
  })
  .meta({ ref: 'TermsOfService--Base' })

export type TermsOfServiceBase = z.infer<typeof TermsOfServiceBaseSchema>

export const CollaborationSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this collaboration.',
        examples: ['12345678'],
      }),
    type: z
      .literal('collaboration')
      .meta({
        description: 'The value will always be `collaboration`.',
        examples: ['collaboration'],
      }),
    item: z
      .intersection(
        CollaborationItemSchema,
        z
          .any()
          .meta({
            description:
              'The file or folder to which access is granted. The field is\n`null` when the collaboration `status` is `pending` or the\ncollaboration is created on an app item (see `app_item` field).',
          }),
      )
      .nullable()
      .exactOptional(),
    app_item: z
      .intersection(
        AppItemSchema,
        z
          .any()
          .meta({
            description:
              'An `app_item` to which access is granted. The field is `null`\nwhen the collaboration is created on an item (see `item`\nfield), or the `app_item` is inaccessible. The role cascades\nto all items associated with the `app_item`.',
          }),
      )
      .nullable()
      .exactOptional(),
    accessible_by: CollaborationAccessGranteeSchema.exactOptional(),
    invite_email: z
      .string()
      .nullable()
      .meta({
        description:
          'The email address used to invite an unregistered collaborator, if\nthey are not a registered user.',
        examples: ['john@example.com'],
      })
      .exactOptional(),
    role: z
      .enum([
        'editor',
        'viewer',
        'previewer',
        'uploader',
        'previewer uploader',
        'viewer uploader',
        'co-owner',
        'owner',
      ])
      .meta({ description: 'The level of access granted.', examples: ['editor'] })
      .exactOptional(),
    expires_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'When the collaboration will expire, or `null` if no expiration\ndate is set.',
        examples: ['2012-12-26T10:53:43-08:00'],
      })
      .exactOptional(),
    is_access_only: z
      .boolean()
      .meta({
        description:
          "If set to `true`, collaborators have access to\nshared items, but such items won't be visible in the\nAll Files list. Additionally, collaborators won't\nsee the path to the root folder for the\nshared item.",
        examples: [true],
      })
      .exactOptional(),
    status: z
      .enum(['accepted', 'pending', 'rejected'])
      .meta({
        description:
          'The status of the collaboration invitation. If the status\nis `pending`, `name` returns an empty string.',
        examples: ['accepted'],
      })
      .exactOptional(),
    acknowledged_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the `status` of the collaboration object changed to\n`accepted` or `rejected`.',
        examples: ['2012-12-12T10:55:20-08:00'],
      })
      .exactOptional(),
    created_by: z
      .intersection(
        z.intersection(
          UserCollaborationsSchema,
          z.any().meta({ description: 'The user who created the collaboration object.' }),
        ),
        z
          .any()
          .meta({
            examples: [
              [
                { id: 33224412 },
                { type: 'user' },
                { login: 'dylan@example.com' },
                { name: 'Dylan Smith' },
              ],
            ],
          }),
      )
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the collaboration object was created.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    modified_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the collaboration object was last modified.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    acceptance_requirements_status: z
      .object({
        terms_of_service_requirement: z
          .object({
            is_accepted: z
              .boolean()
              .nullable()
              .meta({
                description:
                  'Whether or not the terms of service have been accepted.  The\nfield is `null` when there is no terms of service required.',
                examples: [true],
              })
              .exactOptional(),
            terms_of_service: z
              .intersection(
                TermsOfServiceBaseSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The terms of service that must be accepted before the\ncollaboration can be accepted. The field is `null` when\nthere is no terms of service required.',
                  }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        strong_password_requirement: z
          .object({
            enterprise_has_strong_password_required_for_external_users: z
              .boolean()
              .meta({
                description:
                  'Whether or not the enterprise that owns the content requires\na strong password to collaborate on the content, or enforces\nan exposed password detection for the external collaborators.',
                examples: [true],
              })
              .exactOptional(),
            user_has_strong_password: z
              .boolean()
              .nullable()
              .meta({
                description:
                  'Whether or not the user has a strong and not exposed password set\nfor their account. The field is `null` when a strong password is\nnot required.',
                examples: [true],
              })
              .exactOptional(),
          })
          .exactOptional(),
        two_factor_authentication_requirement: z
          .object({
            enterprise_has_two_factor_auth_enabled: z
              .boolean()
              .meta({
                description:
                  'Whether or not the enterprise that owns the content requires\ntwo-factor authentication to be enabled in order to\ncollaborate on the content.',
                examples: [true],
              })
              .exactOptional(),
            user_has_two_factor_authentication_enabled: z
              .boolean()
              .nullable()
              .meta({
                description:
                  'Whether or not the user has two-factor authentication\nenabled. The field is `null` when two-factor\nauthentication is not required.',
                examples: [true],
              })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Collaborations define access permissions for users and groups to files and\nfolders, similar to access control lists. A collaboration object grants a\nuser or group access to a file or folder with permissions defined by a\nspecific role.',
  })
  .meta({ ref: 'Collaboration' })

export type Collaboration = z.infer<typeof CollaborationSchema>

export const CollaborationAllowlistEntrySchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The unique identifier for this entry.', examples: ['11446498'] })
      .exactOptional(),
    type: z
      .literal('collaboration_whitelist_entry')
      .meta({
        description: 'The value will always be `collaboration_whitelist_entry`.',
        examples: ['collaboration_whitelist_entry'],
      })
      .exactOptional(),
    domain: z
      .string()
      .meta({ description: 'The whitelisted domain.', examples: ['example.com'] })
      .exactOptional(),
    direction: z
      .enum(['inbound', 'outbound', 'both'])
      .meta({ description: 'The direction of the collaborations to allow.', examples: ['both'] })
      .exactOptional(),
    enterprise: z
      .intersection(
        z
          .object({
            id: z
              .string()
              .meta({
                description: 'The unique identifier for this enterprise.',
                examples: ['11446498'],
              })
              .exactOptional(),
            type: z
              .literal('enterprise')
              .meta({
                description: 'The value will always be `enterprise`.',
                examples: ['enterprise'],
              })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'The name of the enterprise.', examples: ['Acme Inc.'] })
              .exactOptional(),
          })
          .meta({ description: 'A representation of a Box enterprise.' }),
        z.any().meta({ description: 'The enterprise this list is applied to.' }),
      )
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time the entry was created at.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An entry that describes an approved domain for which users can collaborate\nwith files and folders in your enterprise or vice versa.',
  })
  .meta({ ref: 'CollaborationAllowlistEntry' })

export type CollaborationAllowlistEntry = z.infer<typeof CollaborationAllowlistEntrySchema>

export const CollaborationAllowlistEntriesSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
        prev_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the previous page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The part of an API response that describes marker\nbased pagination.',
      }),
    z.object({
      entries: z
        .array(CollaborationAllowlistEntrySchema)
        .meta({ description: 'A list of allowed collaboration domains.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'A list of allowed domains for collaboration.' })
  .meta({ ref: 'CollaborationAllowlistEntries' })

export type CollaborationAllowlistEntries = z.infer<typeof CollaborationAllowlistEntriesSchema>

export const CollaborationAllowlistExemptTargetSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The unique identifier for this exemption.', examples: ['11446498'] })
      .exactOptional(),
    type: z
      .literal('collaboration_whitelist_exempt_target')
      .meta({
        description: 'The value will always be `collaboration_whitelist_exempt_target`.',
        examples: ['collaboration_whitelist_exempt_target'],
      })
      .exactOptional(),
    enterprise: z
      .intersection(
        z
          .object({
            id: z
              .string()
              .meta({
                description: 'The unique identifier for this enterprise.',
                examples: ['11446498'],
              })
              .exactOptional(),
            type: z
              .literal('enterprise')
              .meta({
                description: 'The value will always be `enterprise`.',
                examples: ['enterprise'],
              })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'The name of the enterprise.', examples: ['Acme Inc.'] })
              .exactOptional(),
          })
          .meta({ description: 'A representation of a Box enterprise.' }),
        z.any().meta({ description: 'The enterprise this entry belongs to.' }),
      )
      .exactOptional(),
    user: z
      .intersection(UserMiniSchema, z.any().meta({ description: 'The user that has been exempt.' }))
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time the entry was created.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    modified_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time the entry was modified.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The user that is exempt from any of the restrictions\nimposed by the list of allowed collaboration domains for this enterprise.',
  })
  .meta({ ref: 'CollaborationAllowlistExemptTarget' })

export type CollaborationAllowlistExemptTarget = z.infer<
  typeof CollaborationAllowlistExemptTargetSchema
>

export const CollaborationAllowlistExemptTargetsSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
        prev_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the previous page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The part of an API response that describes marker\nbased pagination.',
      }),
    z.object({
      entries: z
        .array(CollaborationAllowlistExemptTargetSchema)
        .meta({
          description:
            'A list of users exempt from any of the restrictions\nimposed by the list of allowed collaboration domains\nfor this enterprise.',
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'A list of users exempt from any of the restrictions\nimposed by the list of allowed collaboration domains for this enterprise.',
  })
  .meta({ ref: 'CollaborationAllowlistExemptTargets' })

export type CollaborationAllowlistExemptTargets = z.infer<
  typeof CollaborationAllowlistExemptTargetsSchema
>

export const CollaborationsSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
        prev_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the previous page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The part of an API response that describes marker\nbased pagination.',
      }),
    z.object({
      entries: z
        .array(CollaborationSchema)
        .meta({ description: 'A list of collaborations.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'A list of collaborations.' })
  .meta({ ref: 'Collaborations' })

export type Collaborations = z.infer<typeof CollaborationsSchema>

export const CollaborationsOffsetPaginatedSchema = z
  .intersection(
    z
      .object({
        total_count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [5000],
          })
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [2000],
          })
          .exactOptional(),
      })
      .meta({ description: 'The part of an API response that describes pagination.' }),
    z.object({
      entries: z
        .array(CollaborationSchema)
        .meta({ description: 'A list of collaborations.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'A list of collaborations.' })
  .meta({ ref: 'CollaborationsOffsetPaginated' })

export type CollaborationsOffsetPaginated = z.infer<typeof CollaborationsOffsetPaginatedSchema>

export const CollaboratorVariableSchema = z
  .object({
    type: z
      .literal('variable')
      .meta({ description: 'Collaborator\nobject type.', examples: ['variable'] }),
    variable_type: z
      .literal('user_list')
      .meta({
        description: 'Variable type \nfor the Collaborator\nobject.',
        examples: ['user_list'],
      }),
    variable_value: z
      .array(
        z
          .object({
            type: z.literal('user').meta({ description: 'The object type.', examples: ['user'] }),
            id: z.string().meta({ description: "User's ID.", examples: ['636281'] }),
          })
          .meta({ description: 'User variable used\nin workflow outcomes.' }),
      )
      .meta({ description: 'A list of user IDs.' }),
  })
  .meta({
    description:
      "A collaborator\nobject. Allows to\nspecify a list of user\nID's that are affected\nby the workflow result.",
  })
  .meta({ ref: 'CollaboratorVariable' })

export type CollaboratorVariable = z.infer<typeof CollaboratorVariableSchema>

export const CollectionSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The unique identifier for this collection.', examples: ['11446498'] })
      .exactOptional(),
    type: z
      .literal('collection')
      .meta({ description: 'The value will always be `collection`.', examples: ['collection'] })
      .exactOptional(),
    name: z
      .literal('Favorites')
      .meta({ description: 'The name of the collection.', examples: ['Favorites'] })
      .exactOptional(),
    collection_type: z
      .literal('favorites')
      .meta({
        description:
          'The type of the collection. This is used to\ndetermine the proper visual treatment for\ncollections.',
        examples: ['favorites'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A collection of items, including files and folders.\n\nCurrently, the only collection available\nis the `favorites` collection.\n\nThe contents of a collection can be explored in a\nsimilar way to which the contents of a folder is\nexplored.',
  })
  .meta({ ref: 'Collection' })

export type Collection = z.infer<typeof CollectionSchema>

export const CollectionsSchema = z
  .intersection(
    z
      .object({
        total_count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [5000],
          })
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [2000],
          })
          .exactOptional(),
        order: z
          .array(
            z
              .object({
                by: z
                  .string()
                  .meta({ description: 'The field to order by.', examples: ['type'] })
                  .exactOptional(),
                direction: z
                  .enum(['ASC', 'DESC'])
                  .meta({
                    description: 'The direction to order by, either ascending or descending.',
                    examples: ['ASC'],
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The order in which a pagination is ordered.' }),
          )
          .meta({
            description:
              'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          })
          .exactOptional(),
      })
      .meta({ description: 'The part of an API response that describes pagination.' }),
    z.object({
      entries: z
        .array(CollectionSchema)
        .meta({ description: 'A list of collections.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'A list of collections.' })
  .meta({ ref: 'Collections' })

export type Collections = z.infer<typeof CollectionsSchema>

export const CommentBaseSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The unique identifier for this comment.', examples: ['11446498'] })
      .exactOptional(),
    type: z
      .literal('comment')
      .meta({ description: 'The value will always be `comment`.', examples: ['comment'] })
      .exactOptional(),
  })
  .meta({ description: 'Base representation of a comment.' })
  .meta({ ref: 'Comment--Base' })

export type CommentBase = z.infer<typeof CommentBaseSchema>

export const CommentSchema = z
  .intersection(
    CommentBaseSchema,
    z.object({
      is_reply_comment: z
        .boolean()
        .meta({
          description: 'Whether or not this comment is a reply to another\ncomment.',
          examples: [true],
        })
        .exactOptional(),
      message: z
        .string()
        .meta({
          description: 'The text of the comment, as provided by the user.',
          examples: ['@Aaron Levie these tigers are cool!'],
        })
        .exactOptional(),
      created_by: z
        .intersection(
          UserMiniSchema,
          z
            .any()
            .meta({ description: 'A mini user object representing the author of the\ncomment.' }),
        )
        .exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The time this comment was created.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      modified_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The time this comment was last modified.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      item: z
        .intersection(
          z
            .object({
              id: z
                .string()
                .meta({
                  description: 'The unique identifier for this object.',
                  examples: ['11446498'],
                })
                .exactOptional(),
              type: z
                .string()
                .meta({ description: 'The type for this object.', examples: ['file'] })
                .exactOptional(),
            })
            .meta({ description: 'The bare basic reference for an object.' }),
          z.any().meta({ description: 'The file this comment was placed on.' }),
        )
        .exactOptional(),
    }),
  )
  .meta({ description: 'Standard representation of a comment.' })
  .meta({ ref: 'Comment' })

export type Comment = z.infer<typeof CommentSchema>

export const CommentFullSchema = z
  .intersection(
    CommentSchema,
    z.object({
      tagged_message: z
        .string()
        .meta({
          description:
            "The string representing the comment text with\n@mentions included. @mention format is @[id:username]\nwhere `id` is user's Box ID and `username` is\ntheir display name.",
          examples: ['@[1234567:Aaron Levie] these tigers are cool!'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'Comments are messages created on files. Comments\ncan be made independently or created as responses to other\ncomments.',
  })
  .meta({ ref: 'Comment--Full' })

export type CommentFull = z.infer<typeof CommentFullSchema>

export const CommentsSchema = z
  .intersection(
    z
      .object({
        total_count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [5000],
          })
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [2000],
          })
          .exactOptional(),
        order: z
          .array(
            z
              .object({
                by: z
                  .string()
                  .meta({ description: 'The field to order by.', examples: ['type'] })
                  .exactOptional(),
                direction: z
                  .enum(['ASC', 'DESC'])
                  .meta({
                    description: 'The direction to order by, either ascending or descending.',
                    examples: ['ASC'],
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The order in which a pagination is ordered.' }),
          )
          .meta({
            description:
              'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          })
          .exactOptional(),
      })
      .meta({ description: 'The part of an API response that describes pagination.' }),
    z.object({
      entries: z
        .array(CommentFullSchema)
        .meta({ description: 'A list of comments.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'A list of comments.' })
  .meta({ ref: 'Comments' })

export type Comments = z.infer<typeof CommentsSchema>

export const CompletionRuleVariableSchema = z
  .object({
    type: z
      .literal('variable')
      .meta({ description: 'Completion\nRule object type.', examples: ['variable'] }),
    variable_type: z
      .literal('task_completion_rule')
      .meta({
        description: 'Variable type\nfor the Completion\nRule object.',
        examples: ['task_completion_rule'],
      }),
    variable_value: z
      .enum(['all_assignees', 'any_assignees'])
      .meta({
        description: 'Variable\nvalues for a completion\nrule.',
        examples: ['all_assignees'],
      }),
  })
  .meta({
    description:
      'A completion\nrule object. Determines\nif an action should be completed\nby all or any assignees.',
  })
  .meta({ ref: 'CompletionRuleVariable' })

export type CompletionRuleVariable = z.infer<typeof CompletionRuleVariableSchema>

export const FileConflictSchema = z
  .intersection(
    FileMiniSchema,
    z.object({
      sha1: z
        .string()
        .meta({
          description: 'The SHA1 hash of the file.',
          examples: ['85136C79CBF9FE36BB9D05D0639C70C265C18D37'],
        })
        .exactOptional(),
      file_version: FileVersionMiniSchema.exactOptional(),
    }),
  )
  .meta({ description: 'A representation of a file that is used to show.' })
  .meta({ ref: 'FileConflict' })

export type FileConflict = z.infer<typeof FileConflictSchema>

export const ConflictErrorSchema = z
  .intersection(
    ClientErrorSchema,
    z.object({
      context_info: z
        .object({
          conflicts: z
            .array(FileConflictSchema)
            .meta({ description: 'A list of the file conflicts that caused this error.' })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'The error that occurs when a file can not be created due\nto a conflict.' })
  .meta({ ref: 'ConflictError' })

export type ConflictError = z.infer<typeof ConflictErrorSchema>

export const CreateAiAgentSchema = z
  .object({
    type: z
      .literal('ai_agent')
      .meta({ description: 'The type of agent used to handle queries.', examples: ['ai_agent'] }),
    name: z.string().meta({ description: 'The name of the AI Agent.', examples: ['My AI Agent'] }),
    access_state: z
      .string()
      .meta({
        description:
          'The state of the AI Agent. Possible values are: `enabled`, `disabled`, and `enabled_for_selected_users`.',
        examples: ['enabled'],
      }),
    icon_reference: z
      .string()
      .min(1)
      .meta({
        description:
          'The icon reference of the AI Agent. It should have format of the URL `https://cdn01.boxcdn.net/app-assets/aistudio/avatars/<file_name>`\nwhere possible values of `file_name` are: `logo_boxAi.png`,`logo_stamp.png`,`logo_legal.png`,`logo_finance.png`,`logo_config.png`,`logo_handshake.png`,`logo_analytics.png`,`logo_classification.png`.',
        examples: ['https://cdn01.boxcdn.net/app-assets/aistudio/avatars/logo_analytics.svg'],
      })
      .exactOptional(),
    allowed_entities: z
      .array(AiAgentAllowedEntitySchema)
      .meta({ description: 'List of allowed users or groups.' })
      .exactOptional(),
    ask: AiStudioAgentAskSchema.exactOptional(),
    text_gen: AiStudioAgentTextGenSchema.exactOptional(),
    extract: AiStudioAgentExtractSchema.exactOptional(),
  })
  .meta({ description: 'The schema for AI agent create request.' })
  .meta({ ref: 'CreateAiAgent' })

export type CreateAiAgent = z.infer<typeof CreateAiAgentSchema>

export const DevicePinnerSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The unique identifier for this device pin.', examples: ['11446498'] })
      .exactOptional(),
    type: z
      .literal('device_pinner')
      .meta({
        description: 'The value will always be `device_pinner`.',
        examples: ['device_pinner'],
      })
      .exactOptional(),
    owned_by: z
      .intersection(
        UserMiniSchema,
        z.any().meta({ description: 'The user that the device pin belongs to.' }),
      )
      .exactOptional(),
    product_name: z
      .string()
      .meta({ description: 'The type of device being pinned.', examples: ['iPad'] })
      .exactOptional(),
  })
  .meta({
    description:
      'Device pins allow enterprises to control what devices can\nuse native Box applications.',
  })
  .meta({ ref: 'DevicePinner' })

export type DevicePinner = z.infer<typeof DevicePinnerSchema>

export const DevicePinnersSchema = z
  .object({
    entries: z
      .array(DevicePinnerSchema)
      .meta({ description: 'A list of device pins.' })
      .exactOptional(),
    limit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .default(100n)
      .meta({
        description:
          'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
        examples: [200],
      })
      .exactOptional(),
    next_marker: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The marker for the start of the next page of results.',
        examples: [3000],
      })
      .exactOptional(),
    order: z
      .array(
        z
          .object({
            by: z
              .literal('id')
              .meta({ description: 'The field that is ordered by.', examples: ['id'] })
              .exactOptional(),
            direction: z
              .enum(['asc', 'desc'])
              .meta({
                description: 'The direction to order by, either ascending or descending.',
                examples: ['asc'],
              })
              .exactOptional(),
          })
          .meta({ description: 'The order in which a pagination is ordered.' }),
      )
      .meta({ description: 'The order by which items are returned.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of device pins.' })
  .meta({ ref: 'DevicePinners' })

export type DevicePinners = z.infer<typeof DevicePinnersSchema>

export const EmailAliasSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The unique identifier for this object.', examples: ['11446498'] })
      .exactOptional(),
    type: z
      .literal('email_alias')
      .meta({ description: 'The value will always be `email_alias`.', examples: ['email_alias'] })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: 'The email address.', examples: ['alias@example.com'] })
      .exactOptional(),
    is_confirmed: z
      .boolean()
      .meta({ description: 'Whether the email address has been confirmed.', examples: [true] })
      .exactOptional(),
  })
  .meta({ description: 'An email alias for a user.' })
  .meta({ ref: 'EmailAlias' })

export type EmailAlias = z.infer<typeof EmailAliasSchema>

export const EmailAliasesSchema = z
  .object({
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of email aliases.', examples: [5000] })
      .exactOptional(),
    entries: z
      .array(EmailAliasSchema)
      .meta({ description: 'A list of email aliases.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of email aliases.' })
  .meta({ ref: 'EmailAliases' })

export type EmailAliases = z.infer<typeof EmailAliasesSchema>

export const EnterpriseBaseSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The unique identifier for this enterprise.', examples: ['1910967'] })
      .exactOptional(),
    type: z
      .literal('enterprise')
      .meta({ description: 'The value will always be `enterprise`.', examples: ['enterprise'] })
      .exactOptional(),
  })
  .meta({
    description: 'A representation of a enterprise, used when\nnested within another resource.',
  })
  .meta({ ref: 'Enterprise--Base' })

export type EnterpriseBase = z.infer<typeof EnterpriseBaseSchema>

export const UserSchema = z
  .intersection(
    UserMiniSchema,
    z.object({
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'When the user object was created.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      modified_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'When the user object was last modified.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      language: z
        .string()
        .meta({
          description:
            'The language of the user, formatted in modified version of the\n[ISO 639-1](https://developer.box.com/guides/api-calls/language-codes) format.',
          examples: ['en'],
        })
        .exactOptional(),
      timezone: z
        .string()
        .meta({ description: "The user's timezone.", examples: ['Africa/Bujumbura'] })
        .exactOptional(),
      space_amount: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description: 'The user’s total available space amount in bytes.',
          examples: [11345156112],
        })
        .exactOptional(),
      space_used: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'The amount of space in use by the user.', examples: [1237009912] })
        .exactOptional(),
      max_upload_size: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description: 'The maximum individual file size in bytes the user can have.',
          examples: [2147483648],
        })
        .exactOptional(),
      status: z
        .enum(['active', 'inactive', 'cannot_delete_edit', 'cannot_delete_edit_upload'])
        .meta({ description: "The user's account status.", examples: ['active'] })
        .exactOptional(),
      job_title: z
        .string()
        .max(100)
        .meta({ description: 'The user’s job title.', examples: ['CEO'] })
        .exactOptional(),
      phone: z
        .string()
        .max(100)
        .meta({ description: 'The user’s phone number.', examples: ['6509241374'] })
        .exactOptional(),
      address: z
        .string()
        .max(255)
        .meta({
          description: 'The user’s address.',
          examples: ['900 Jefferson Ave, Redwood City, CA 94063'],
        })
        .exactOptional(),
      avatar_url: z
        .string()
        .meta({
          description: 'URL of the user’s avatar image.',
          examples: ['https://www.box.com/api/avatar/large/181216415'],
        })
        .exactOptional(),
      notification_email: z
        .object({
          email: z
            .string()
            .meta({
              description: 'The email address to send the notifications to.',
              examples: ['notifications@example.com'],
            })
            .exactOptional(),
          is_confirmed: z
            .boolean()
            .meta({
              description: 'Specifies if this email address has been confirmed.',
              examples: [true],
            })
            .exactOptional(),
        })
        .nullable()
        .meta({
          description:
            "An alternate notification email address to which email\nnotifications are sent. When it's confirmed, this will be\nthe email address to which notifications are sent instead of\nto the primary email address.",
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'A standard representation of a user, as returned from any\nuser API endpoints by default.',
  })
  .meta({ ref: 'User' })

export type User = z.infer<typeof UserSchema>

export const EventSourceSchema = z
  .object({
    item_type: z
      .enum(['file', 'folder'])
      .meta({
        description: 'The type of the item that the event\nrepresents. Can be `file` or `folder`.',
        examples: ['file'],
      }),
    item_id: z
      .string()
      .meta({
        description: 'The unique identifier that represents the\nitem.',
        examples: ['560284318361'],
      }),
    item_name: z.string().meta({ description: 'The name of the item.', examples: ['report.pdf'] }),
    classification: z
      .object({
        name: z
          .string()
          .meta({ description: "The classification's name.", examples: ['Top Secret'] })
          .exactOptional(),
      })
      .meta({
        description:
          'The object containing classification information for the item that\ntriggered the event. This field will not appear if the item does not\nhave a classification set.',
      })
      .exactOptional(),
    parent: z
      .intersection(
        FolderMiniSchema,
        z
          .any()
          .meta({
            description:
              'The optional folder that this folder is located within.\n\nThis value may be `null` for some folders such as the\nroot folder or the trash folder.',
          }),
      )
      .nullable()
      .exactOptional(),
    owned_by: z
      .intersection(
        z.intersection(
          UserMiniSchema,
          z.any().meta({ description: 'The user who owns this item.' }),
        ),
        z.any(),
      )
      .exactOptional(),
  })
  .meta({ description: 'The source file or folder that triggered an event in\nthe event stream.' })
  .meta({ ref: 'EventSource' })

export type EventSource = z.infer<typeof EventSourceSchema>

export const SharedLinkOtpAllowlistEntrySchema = z
  .object({
    type: z
      .enum(['email', 'domain'])
      .meta({
        description:
          'The kind of allowlist entry.\n\n* `email` - The entry matches a single email address.\n* `domain` - The entry matches every email address under the\n  given domain.',
        examples: ['email'],
      }),
    value: z
      .string()
      .meta({
        description:
          'The value of the allowlist entry.\n\n* For `email` entries, the full email address (must contain `@`).\n* For `domain` entries, the bare domain (e.g. `example.com`).',
        examples: ['alice@example.com'],
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the allowlist entry was added.',
        examples: ['2026-05-19T12:00:00Z'],
      }),
    created_by: z.intersection(
      UserBaseSchema,
      z.any().meta({ description: 'User who added this entry.' }),
    ),
  })
  .meta({
    description:
      'An entry on the OTP allowlist for a shared link. The entry can match\neither a specific email address or every email address that belongs to\na domain.',
  })
  .meta({ ref: 'SharedLinkOtpAllowlistEntry' })

export type SharedLinkOtpAllowlistEntry = z.infer<typeof SharedLinkOtpAllowlistEntrySchema>

export const FileSchema = z
  .intersection(
    FileMiniSchema,
    z.object({
      description: z
        .string()
        .max(255)
        .meta({
          description:
            'The optional description of this file.\nIf the description exceeds 255 characters, the first 255 characters\nare set as a file description and the rest of it is ignored.',
          examples: ['Contract for Q1 renewal'],
        })
        .exactOptional(),
      size: z
        .int()
        .meta({
          description:
            'The file size in bytes. Be careful parsing this integer as it can\nget very large and cause an integer overflow.',
          examples: [629644],
        })
        .exactOptional(),
      path_collection: z
        .intersection(
          z.intersection(
            z
              .object({
                total_count: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'The number of folders in this list.', examples: [1] }),
                entries: z
                  .array(FolderMiniSchema)
                  .meta({ description: 'The parent folders for this item.' }),
              })
              .meta({ description: 'A list of parent folders for an item.' }),
            z
              .any()
              .meta({
                description:
                  'The tree of folders that this file is contained in,\nstarting at the root.',
              }),
          ),
          z.any(),
        )
        .exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The date and time when the file was created on Box.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      modified_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The date and time when the file was last updated on Box.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      trashed_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description: 'The time at which this file was put in the trash.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      purged_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description: 'The time at which this file is expected to be purged\nfrom the trash.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      content_created_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description:
            'The date and time at which this file was originally\ncreated, which might be before it was uploaded to Box.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      content_modified_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description:
            'The date and time at which this file was last updated,\nwhich might be before it was uploaded to Box.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      created_by: z
        .intersection(
          UserMiniSchema,
          z.any().meta({ description: 'The user who created this file.' }),
        )
        .exactOptional(),
      modified_by: z
        .intersection(
          z.intersection(
            UserMiniSchema,
            z.any().meta({ description: 'The user who last modified this file.' }),
          ),
          z.any(),
        )
        .exactOptional(),
      owned_by: z
        .intersection(
          z.intersection(
            UserMiniSchema,
            z.any().meta({ description: 'The user who owns this file.' }),
          ),
          z.any(),
        )
        .exactOptional(),
      shared_link: z
        .intersection(
          z
            .looseObject({
              url: z
                .url()
                .meta({
                  description:
                    "The URL that can be used to access the item on Box.\n\nThis URL will display the item in Box's preview UI where the file\ncan be downloaded if allowed.\n\nThis URL will continue to work even when a custom `vanity_url`\nhas been set for this shared link.",
                  examples: ['https://www.box.com/s/vspke7y05sb214wjokpk'],
                }),
              download_url: z
                .url()
                .nullable()
                .meta({
                  description:
                    'A URL that can be used to download the file. This URL can be used in\na browser to download the file. This URL includes the file\nextension so that the file will be saved with the right file type.\n\nThis property will be `null` for folders.',
                  examples: ['https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg'],
                })
                .exactOptional(),
              vanity_url: z
                .url()
                .nullable()
                .meta({
                  description:
                    'The "Custom URL" that can also be used to preview the item on Box.  Custom\nURLs can only be created or modified in the Box Web application.',
                  examples: ['https://acme.app.box.com/v/my_url/'],
                })
                .exactOptional(),
              vanity_name: z
                .string()
                .nullable()
                .meta({
                  description:
                    'The custom name of a shared link, as used in the `vanity_url` field.',
                  examples: ['my_url'],
                })
                .exactOptional(),
              access: z
                .enum(['open', 'company', 'collaborators'])
                .meta({
                  description:
                    'The access level for this shared link.\n\n* `open` - provides access to this item to anyone with this link\n* `company` - only provides access to this item to people the same company\n* `collaborators` - only provides access to this item to people who are\n   collaborators on this item\n\nIf this field is omitted when creating the shared link, the access level\nwill be set to the default access level specified by the enterprise admin.',
                  examples: ['open'],
                })
                .exactOptional(),
              effective_access: z
                .enum(['open', 'company', 'collaborators'])
                .meta({
                  description:
                    'The effective access level for the shared link. This can be a more\nrestrictive access level than the value in the `access` field when the\nenterprise settings restrict the allowed access levels.',
                  examples: ['company'],
                }),
              effective_permission: z
                .enum(['can_edit', 'can_download', 'can_preview', 'no_access'])
                .meta({
                  description:
                    'The effective permissions for this shared link.\nThese result in the more restrictive combination of\nthe share link permissions and the item permissions set\nby the administrator, the owner, and any ancestor item\nsuch as a folder.',
                  examples: ['can_download'],
                }),
              unshared_at: z.iso
                .datetime({ offset: true })
                .nullable()
                .meta({
                  description:
                    'The date and time when this link will be unshared. This field can only be\nset by users with paid accounts.',
                  examples: ['2018-04-13T13:53:23-07:00'],
                })
                .exactOptional(),
              is_password_enabled: z
                .boolean()
                .meta({
                  description: 'Defines if the shared link requires a password to access the item.',
                  examples: [true],
                }),
              permissions: z
                .object({
                  can_download: z
                    .boolean()
                    .meta({
                      description:
                        'Defines if the shared link allows for the item to be downloaded. For\nshared links on folders, this also applies to any items in the folder.\n\nThis value can be set to `true` when the effective access level is\nset to `open` or `company`, not `collaborators`.',
                      examples: [true],
                    }),
                  can_preview: z
                    .boolean()
                    .meta({
                      description:
                        'Defines if the shared link allows for the item to be previewed.\n\nThis value is always `true`. For shared links on folders this also\napplies to any items in the folder.',
                      examples: [true],
                    }),
                  can_edit: z
                    .boolean()
                    .meta({
                      description:
                        'Defines if the shared link allows for the item to be edited.\n\nThis value can only be `true` if `can_download` is also `true` and if\nthe item has a type of `file`.',
                      examples: [false],
                    }),
                })
                .meta({
                  description:
                    'Defines if this link allows a user to preview, edit, and download an item.\nThese permissions refer to the shared link only and\ndo not supersede permissions applied to the item itself.',
                })
                .exactOptional(),
              download_count: z
                .int()
                .meta({
                  description: 'The number of times this item has been downloaded.',
                  examples: [3],
                }),
              preview_count: z
                .int()
                .meta({
                  description: 'The number of times this item has been previewed.',
                  examples: [3],
                }),
              one_time_passcode: z.intersection(
                z
                  .object({
                    mode: z
                      .string()
                      .meta({
                        description:
                          'The current OTP enforcement mode for the shared link.\n\n* `none` - OTP enforcement is turned off. The shared link is accessible\n  without any one-time-passcode verification.\n* `open` - Any anonymous recipient can request a one-time-passcode to\n  any email address and access the shared link after verifying it.\n  Collaborators and registered Box users access the link without\n  being prompted.\n* `allowlist` - Anonymous recipients can request a one-time-passcode\n  only when they enter an email that matches an entry on the\n  `allowlist`.',
                        examples: ['allowlist'],
                      }),
                    allowlist: z
                      .array(SharedLinkOtpAllowlistEntrySchema)
                      .max(1000)
                      .meta({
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
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'One-time-passcode (OTP) settings for a shared link. When OTP enforcement\nis enabled, anonymous users must verify their identity via a\none-time-passcode emailed to them before the shared link will grant\naccess.\n\nOTP can only be used with shared links that have an `access` level of\n`open`. Password protection and OTP cannot be enabled at the same time.',
                  }),
                z
                  .any()
                  .meta({
                    description:
                      'The one-time-passcode (OTP) settings for this shared link.\n\nThis field is always present. For links where OTP does not\napply (for example, shared links whose `access` is not `open`),\nthe object is returned with `mode` set to `none`.',
                  }),
              ),
            })
            .refine((val) => ['accessed'].every((key) => key in val))
            .meta({
              description:
                'Shared links provide direct, read-only access to files or folder on Box.\n\nShared links with open access level allow anyone with the URL\nto access the item, while shared links with company or collaborators access\nlevels can only be accessed by appropriately authenticated Box users.',
            }),
          z
            .any()
            .meta({
              description:
                'The shared link for this file. This value will be\n`null` if no shared link has been created for this\nfile.',
            }),
        )
        .nullable()
        .exactOptional(),
      parent: z
        .intersection(
          FolderMiniSchema,
          z
            .any()
            .meta({
              description:
                'The folder that this file is located within.\nThis value may be `null` for some folders such as\nthe root folder or the trash folder.',
            }),
        )
        .nullable()
        .exactOptional(),
      item_status: z
        .enum(['active', 'trashed', 'deleted'])
        .meta({
          description:
            'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
          examples: ['active'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'A standard representation of a file, as returned from any\nfile API endpoints by default.',
  })
  .meta({ ref: 'File' })

export type File = z.infer<typeof FileSchema>

export const MetadataBaseSchema = z
  .object({
    $parent: z
      .string()
      .meta({
        description:
          'The identifier of the item that this metadata instance\nhas been attached to. This combines the `type` and the `id`\nof the parent in the form `{type}_{id}`.',
        examples: ['folder_59449484661,'],
      })
      .exactOptional(),
    $template: z
      .string()
      .meta({ description: 'The name of the template.', examples: ['marketingCollateral'] })
      .exactOptional(),
    $scope: z
      .string()
      .meta({
        description:
          'An ID for the scope in which this template\nhas been applied. This will be `enterprise_{enterprise_id}` for templates\ndefined for use in this enterprise, and `global` for general templates\nthat are available to all enterprises using Box.',
        examples: ['enterprise_27335'],
      })
      .exactOptional(),
    $version: z
      .int()
      .meta({
        description:
          'The version of the metadata instance. This version starts at 0 and\nincreases every time a user-defined property is modified.',
        examples: [1],
      })
      .exactOptional(),
  })
  .meta({ description: 'The base representation of a metadata instance.' })
  .meta({ ref: 'Metadata--Base' })

export type MetadataBase = z.infer<typeof MetadataBaseSchema>

export const MetadataSchema = MetadataBaseSchema.meta({
  description: 'An instance of a metadata template, which has been applied to a file or\nfolder.',
}).meta({ ref: 'Metadata' })

export type Metadata = z.infer<typeof MetadataSchema>

export const MetadataFullSchema = z
  .intersection(
    z.intersection(
      MetadataSchema,
      z.object({
        $canEdit: z
          .boolean()
          .meta({
            description: 'Whether the user can edit this metadata instance.',
            examples: [true],
          })
          .exactOptional(),
        $id: z
          .uuid()
          .max(36)
          .meta({
            description: 'A UUID to identify the metadata instance.',
            examples: ['01234500-12f1-1234-aa12-b1d234cb567e'],
          })
          .exactOptional(),
        $type: z
          .string()
          .meta({
            description:
              'A unique identifier for the "type" of this instance. This is an\ninternal system property and should not be used by a client\napplication.',
            examples: ['properties-6bcba49f-ca6d-4d2a-a758-57fe6edf44d0'],
          })
          .exactOptional(),
        $typeVersion: z
          .int()
          .meta({
            description:
              'The last-known version of the template of the object. This is an\ninternal system property and should not be used by a client\napplication.',
            examples: [2],
          })
          .exactOptional(),
      }),
    ),
    z.record(
      z.string(),
      z.intersection(
        z.intersection(z.any(), z.any().meta({ examples: ['Aaron Levie'] })),
        z
          .any()
          .meta({
            description:
              'A value for each of the fields that are present\non the metadata template.\nFor the `global.properties` template this can be\na list of zero or more fields,\nas this template allows for any generic key-value pairs\nto be stored stored in the template.',
          }),
      ),
    ),
  )
  .meta({
    description: 'An instance of a metadata template, which has been applied to a file or\nfolder.',
  })
  .meta({ ref: 'Metadata--Full' })

export type MetadataFull = z.infer<typeof MetadataFullSchema>

export const FileFullSchema = z
  .intersection(
    FileSchema,
    z.object({
      version_number: z
        .string()
        .meta({ description: 'The version number of this file.', examples: ['1'] })
        .exactOptional(),
      comment_count: z
        .int()
        .meta({ description: 'The number of comments on this file.', examples: [10] })
        .exactOptional(),
      permissions: z
        .intersection(
          z.intersection(
            z
              .intersection(
                z
                  .object({
                    can_delete: z
                      .boolean()
                      .meta({
                        description: 'Specifies if the current user can delete this item.',
                        examples: [true],
                      }),
                    can_download: z
                      .boolean()
                      .meta({
                        description: 'Specifies if the current user can download this item.',
                        examples: [true],
                      }),
                    can_invite_collaborator: z
                      .boolean()
                      .meta({
                        description:
                          'Specifies if the current user can invite new\nusers to collaborate on this item, and if the user can\nupdate the role of a user already collaborated on this\nitem.',
                        examples: [true],
                      }),
                    can_rename: z
                      .boolean()
                      .meta({
                        description: 'Specifies if the user can rename this item.',
                        examples: [true],
                      }),
                    can_set_share_access: z
                      .boolean()
                      .meta({
                        description:
                          'Specifies if the user can change the access level of an\nexisting shared link on this item.',
                        examples: [true],
                      }),
                    can_share: z
                      .boolean()
                      .meta({
                        description:
                          'Specifies if the user can create a shared link for this item.',
                        examples: [true],
                      }),
                  })
                  .meta({
                    description: 'The permissions that the authenticated user has for an item.',
                  }),
                z.object({
                  can_annotate: z
                    .boolean()
                    .meta({
                      description: 'Specifies if the user can place annotations on this file.',
                      examples: [true],
                    })
                    .exactOptional(),
                  can_comment: z
                    .boolean()
                    .meta({
                      description: 'Specifies if the user can place comments on this file.',
                      examples: [true],
                    })
                    .exactOptional(),
                  can_preview: z
                    .boolean()
                    .meta({
                      description: 'Specifies if the user can preview this file.',
                      examples: [true],
                    })
                    .exactOptional(),
                  can_upload: z
                    .boolean()
                    .meta({
                      description: 'Specifies if the user can upload a new version of this file.',
                      examples: [true],
                    })
                    .exactOptional(),
                  can_view_annotations_all: z
                    .boolean()
                    .meta({
                      description:
                        'Specifies if the user view all annotations placed on this file.',
                      examples: [true],
                    })
                    .exactOptional(),
                  can_view_annotations_self: z
                    .boolean()
                    .meta({
                      description:
                        'Specifies if the user view annotations placed by themselves\non this file.',
                      examples: [true],
                    })
                    .exactOptional(),
                  can_apply_watermark: z
                    .boolean()
                    .meta({
                      description: 'Specifies if the user can apply a watermark to this file.',
                      examples: [true],
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'The permissions that the authenticated user has for a file.' }),
            z
              .any()
              .meta({
                description: 'Describes the permissions that the current user has\nfor this file.',
              }),
          ),
          z.any(),
        )
        .exactOptional(),
      tags: z
        .intersection(
          z
            .array(z.string())
            .min(1)
            .max(100)
            .meta({
              description:
                "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
              examples: [['approved']],
            }),
          z.any(),
        )
        .exactOptional(),
      lock: z
        .intersection(
          z
            .object({
              id: z
                .string()
                .meta({
                  description: 'The unique identifier for this lock.',
                  examples: ['11446498'],
                })
                .exactOptional(),
              type: z
                .literal('lock')
                .meta({ description: 'The value will always be `lock`.', examples: ['lock'] })
                .exactOptional(),
              created_by: z
                .intersection(
                  UserMiniSchema,
                  z.any().meta({ description: 'The user who created the lock.' }),
                )
                .exactOptional(),
              created_at: z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'The time this lock was created at.',
                  examples: ['2012-12-12T10:53:43-08:00'],
                })
                .exactOptional(),
              expired_at: z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'The time this lock is to expire at, which might be in the past.',
                  examples: ['2012-12-12T10:53:43-08:00'],
                })
                .exactOptional(),
              is_download_prevented: z
                .boolean()
                .meta({
                  description: 'Whether or not the file can be downloaded while locked.',
                  examples: [true],
                })
                .exactOptional(),
              app_type: z
                .enum(['gsuite', 'office_wopi', 'office_wopiplus', 'other'])
                .nullable()
                .meta({
                  description:
                    'If the lock is managed by an application rather than a user, this\nfield identifies the type of the application that holds the lock.\nThis is an open enum and may be extended with additional values in\nthe future.',
                  examples: ['office_wopiplus'],
                })
                .exactOptional(),
            })
            .meta({
              description:
                'The lock held on a file. A lock prevents a file from being moved,\nrenamed, or otherwise changed by anyone else than the user who created the\nlock.',
            }),
          z
            .any()
            .meta({
              description:
                'The lock held on this file. If there is no lock, this can either\nbe `null` or have a timestamp in the past.',
            }),
        )
        .nullable()
        .exactOptional(),
      extension: z
        .string()
        .meta({
          description:
            'Indicates the (optional) file extension for this file. By default,\nthis is set to an empty string.',
          examples: ['pdf'],
        })
        .exactOptional(),
      is_package: z
        .boolean()
        .meta({
          description:
            'Indicates if the file is a package. Packages are commonly used\nby Mac Applications and can include iWork files.',
          examples: [true],
        })
        .exactOptional(),
      expiring_embed_link: z
        .intersection(
          z
            .intersection(
              z
                .object({
                  access_token: z
                    .string()
                    .meta({
                      description: 'The requested access token.',
                      examples: [
                        'c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ',
                      ],
                    })
                    .exactOptional(),
                  expires_in: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description: 'The time in seconds by which this token will expire.',
                      examples: [3600],
                    })
                    .exactOptional(),
                  token_type: z
                    .literal('bearer')
                    .meta({
                      description: 'The type of access token returned.',
                      examples: ['bearer'],
                    })
                    .exactOptional(),
                  restricted_to: z
                    .array(ResourceScopeSchema)
                    .meta({
                      description:
                        'The permissions that this access token permits,\nproviding a list of resources (files, folders, etc)\nand the scopes permitted for each of those resources.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The basics of an access token.' }),
              z.object({
                url: z
                  .url()
                  .meta({
                    description:
                      'The actual expiring embed URL for this file, constructed\nfrom the file ID and access tokens specified in this object.',
                    examples: ['https://cloud.app.box.com/preview/expiring_embed/...'],
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'An expiring Box Embed Link.' }),
          z
            .any()
            .meta({
              description:
                'Requesting this field creates an expiring Box Embed URL for an\nembedded preview session in an `iframe`.\n\nThis URL will expire after 60 seconds and the session will\nexpire after 60 minutes.\n\nNot all file types are supported for these embed URLs. Box Embed\nis not optimized for mobile browsers and should not be used in web\nexperiences designed for mobile devices. Many UI elements, like\nthe **download** and **print** options might not show in mobile\nbrowsers.',
            }),
        )
        .exactOptional(),
      watermark_info: z
        .intersection(
          z
            .object({
              is_watermarked: z
                .boolean()
                .meta({
                  description: 'Specifies if this item has a watermark applied.',
                  examples: [true],
                })
                .exactOptional(),
              is_watermark_inherited: z
                .boolean()
                .meta({
                  description:
                    'Specifies if the watermark is inherited from any parent folder in the hierarchy.',
                  examples: [false],
                })
                .exactOptional(),
              is_watermarked_by_access_policy: z
                .boolean()
                .meta({
                  description: 'Specifies if the watermark is enforced by an access policy.',
                  examples: [false],
                })
                .exactOptional(),
            })
            .meta({ description: 'Details about the watermark applied to this item.' }),
          z.any().meta({ description: 'Details about the watermark applied to this file.' }),
        )
        .exactOptional(),
      is_accessible_via_shared_link: z
        .boolean()
        .meta({
          description:
            'Specifies if the file can be accessed\nvia the direct shared link or a shared link\nto a parent folder.',
          examples: [true],
        })
        .exactOptional(),
      allowed_invitee_roles: z
        .array(
          z.enum([
            'editor',
            'viewer',
            'previewer',
            'uploader',
            'previewer uploader',
            'viewer uploader',
            'co-owner',
          ]),
        )
        .meta({
          description:
            'A list of the types of roles that user can be invited at\nwhen sharing this file.',
          examples: [['editor']],
        })
        .exactOptional(),
      is_externally_owned: z
        .boolean()
        .meta({
          description:
            'Specifies if this file is owned by a user outside of the\nauthenticated enterprise.',
          examples: [true],
        })
        .exactOptional(),
      has_collaborations: z
        .boolean()
        .meta({
          description: 'Specifies if this file has any other collaborators.',
          examples: [true],
        })
        .exactOptional(),
      metadata: z
        .intersection(
          z
            .record(
              z.string(),
              z
                .record(z.string(), MetadataFullSchema)
                .meta({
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
            )
            .meta({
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
            }),
          z
            .any()
            .meta({
              description:
                'An object containing the metadata instances that have been\nattached to this file.\n\nEach metadata instance is uniquely identified by its `scope` and\n`templateKey`. There can only be one instance of any metadata\ntemplate attached to each file. Each metadata instance is nested\nwithin an object with the `templateKey` as the key, which again\nitself is nested in an object with the `scope` as the key.',
            }),
        )
        .exactOptional(),
      expires_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description: 'When the file will automatically be deleted.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      representations: z
        .intersection(
          z
            .object({
              entries: z
                .array(
                  z
                    .object({
                      content: z
                        .object({
                          url_template: z
                            .string()
                            .meta({
                              description:
                                "The download URL that can be used to fetch the representation.\nMake sure to make an authenticated API call to this endpoint.\n\nThis URL is a template and will require the `{+asset_path}` to\nbe replaced by a path. In general, for unpaged representations\nit can be replaced by an empty string.\n\nFor paged representations, replace the `{+asset_path}` with the\npage to request plus the extension for the file, for example\n`1.pdf`.\n\nWhen requesting the download URL the following additional\nquery params can be passed along.\n\n* `set_content_disposition_type` - Sets the\n`Content-Disposition` header in the API response with the\nspecified disposition type of either `inline` or `attachment`.\nIf not supplied, the `Content-Disposition` header is not\nincluded in the response.\n\n* `set_content_disposition_filename` - Allows the application to\n  define the representation's file name used in the\n  `Content-Disposition` header.  If not defined, the filename\n  is derived from the source file name in Box combined with the\n  extension of the representation.",
                              examples: [
                                'https://dl.boxcloud.com/api/2.0/internal_files/123/versions/345/representations/png_paged_2048x2048/content/{+asset_path}?watermark_content=4567',
                              ],
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'An object containing the URL that can be used to actually fetch\nthe representation.',
                        })
                        .exactOptional(),
                      info: z
                        .object({
                          url: z
                            .string()
                            .meta({
                              description:
                                'The API URL that can be used to get more info on this file\nrepresentation. Make sure to make an authenticated API call\nto this endpoint.',
                              examples: [
                                'https://api.box.com/2.0/internal_files/123/versions/345/representations/png_paged_2048x2048',
                              ],
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'An object containing the URL that can be used to fetch more info\non this representation.',
                        })
                        .exactOptional(),
                      properties: z
                        .object({
                          dimensions: z
                            .string()
                            .meta({
                              description:
                                'The width by height size of this representation in pixels.',
                              examples: ['2048x2048'],
                            })
                            .exactOptional(),
                          paged: z
                            .string()
                            .meta({
                              description:
                                'Indicates if the representation is build up out of multiple\npages.',
                              examples: ['true'],
                            })
                            .exactOptional(),
                          thumb: z
                            .string()
                            .meta({
                              description:
                                'Indicates if the representation can be used as a thumbnail of\nthe file.',
                              examples: ['true'],
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'An object containing the size and type of this presentation.',
                        })
                        .exactOptional(),
                      representation: z
                        .string()
                        .meta({
                          description: 'Indicates the file type of the returned representation.',
                          examples: ['png'],
                        })
                        .exactOptional(),
                      status: z
                        .object({
                          state: z
                            .enum(['success', 'viewable', 'pending', 'none'])
                            .meta({
                              description:
                                'The status of the representation.\n\n* `success` defines the representation as ready to be viewed.\n* `viewable` defines a video to be ready for viewing.\n* `pending` defines the representation as to be generated. Retry\n  this endpoint to re-check the status.\n* `none` defines that the representation will be created when\n  requested. Request the URL defined in the `info` object to\n  trigger this generation.',
                              examples: ['success'],
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description: 'An object containing the status of this representation.',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'A file representation.' }),
                )
                .meta({ description: 'A list of files.' })
                .exactOptional(),
            })
            .meta({ description: 'A list of file representations.' }),
          z
            .any()
            .meta({
              description:
                'A list of representations for a file that can be used to\ndisplay a placeholder of the file in your application. By default\nthis returns all representations and we recommend using the\n`x-rep-hints` header to further customize the desired\nrepresentations.',
            }),
        )
        .exactOptional(),
      classification: z
        .intersection(
          z
            .object({
              name: z
                .string()
                .meta({ description: 'The name of the classification.', examples: ['Top Secret'] })
                .exactOptional(),
              definition: z
                .string()
                .meta({
                  description: 'An explanation of the meaning of this classification.',
                  examples: ['Content that should not be shared outside the company.'],
                })
                .exactOptional(),
              color: z
                .string()
                .meta({
                  description:
                    'The color that is used to display the\nclassification label in a user-interface. Colors are defined by the admin\nor co-admin who created the classification in the Box web app.',
                  examples: ['#FF0000'],
                })
                .exactOptional(),
            })
            .meta({ description: 'The classification applied to an item.' }),
          z.any().meta({ description: 'Details about the classification applied to this file.' }),
        )
        .nullable()
        .exactOptional(),
      uploader_display_name: z
        .string()
        .meta({
          description:
            'The display name of the user that uploaded the file. In most cases this is the\nname of the user logged in at the time of the upload.\n\nIf the file was uploaded using a File Request form that requires the user to\nprovide an email address, this field is populated with that email address. If\nan email address was not required in the File Request form, this field is set\nto return a value of `File Request`.\n\nIn all other anonymous cases where no email was provided this field\nwill default to a value of `Someone`.',
          examples: ['Ellis Wiggins'],
        })
        .exactOptional(),
      disposition_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description: 'The retention expiration timestamp for the given file.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      shared_link_permission_options: z
        .array(z.enum(['can_preview', 'can_download', 'can_edit']))
        .nullable()
        .meta({
          description:
            'A list of the types of roles that user can be invited at\nwhen sharing this file.',
          examples: [['can_preview']],
        })
        .exactOptional(),
      is_associated_with_app_item: z
        .boolean()
        .meta({
          description:
            'This field will return true if the file or any ancestor of the file\nis associated with at least one app item. Note that this will return\ntrue even if the context user does not have access to the app item(s)\nassociated with the file.',
          examples: [true],
        })
        .exactOptional(),
      collections: z
        .array(CollectionSchema)
        .meta({
          description:
            'The collections that this file belongs to.\n\nFor more information, see the\n[collections guide](https://developer.box.com/guides/collections).',
        })
        .exactOptional(),
      is_download_available: z
        .boolean()
        .meta({
          description:
            "Whether the file's binary content is eligible to be downloaded.\n\nThis is a content-level flag and does not reflect whether the\ncurrent user is authorized to download the file. Use\n`permissions.can_download`, when available, for that.",
          examples: [true],
        })
        .exactOptional(),
      download_url: z
        .url()
        .meta({
          description:
            "A pre-authorized, expiring URL for directly downloading the file's\ncontent. Requires authentication and is valid only for the current\nsession.\n\nThis field is only returned for files, not folders or web links.",
          examples: ['https://dl.boxcloud.com/d/1/example_token/download'],
        })
        .exactOptional(),
      authenticated_download_url: z
        .url()
        .meta({
          description:
            'A stable API URL for the file content endpoint,\n`/2.0/files/{id}/content`. Unlike `download_url`, authorization is\nevaluated when the URL is requested with a valid access token.\n\nThis field is only returned for files, not folders or web links.',
          examples: ['https://api.box.com/2.0/files/12345/content'],
        })
        .exactOptional(),
      allowed_shared_link_access_levels: z
        .array(
          z
            .enum(['open', 'company', 'collaborators'])
            .meta({ description: 'The access level for a shared link.', examples: ['open'] }),
        )
        .meta({
          description:
            'The shared link access levels the authenticated user is allowed to\nuse when creating or updating a shared link for this file.\n\nThe list depends on item policy and user authorization, so it may be\nnarrower than the levels available to the owner. An empty array means\nno access level is available to this user.',
          examples: [['open']],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'A full representation of a file, as can be returned from any\nfile API endpoints by default.',
  })
  .meta({ ref: 'File--Full' })

export type FileFull = z.infer<typeof FileFullSchema>

export const WebLinkSchema = z
  .intersection(
    WebLinkMiniSchema,
    z.object({
      parent: z
        .intersection(
          FolderMiniSchema,
          z.any().meta({ description: 'The parent object the web link belongs to.' }),
        )
        .exactOptional(),
      description: z
        .string()
        .meta({
          description:
            'The description accompanying the web link. This is\nvisible within the Box web application.',
          examples: ['Example page'],
        })
        .exactOptional(),
      path_collection: z
        .intersection(
          z.intersection(
            z
              .object({
                total_count: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'The number of folders in this list.', examples: [1] }),
                entries: z
                  .array(FolderMiniSchema)
                  .meta({ description: 'The parent folders for this item.' }),
              })
              .meta({ description: 'A list of parent folders for an item.' }),
            z
              .any()
              .meta({
                description:
                  'The tree of folders that this web link is contained in,\nstarting at the root.',
              }),
          ),
          z.any(),
        )
        .exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'When this file was created on Box’s servers.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      modified_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'When this file was last updated on the Box\nservers.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      trashed_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description: 'When this file was moved to the trash.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      purged_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description: 'When this file will be permanently deleted.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      created_by: z
        .intersection(
          UserMiniSchema,
          z.any().meta({ description: 'The user who created this web link.' }),
        )
        .exactOptional(),
      modified_by: z
        .intersection(
          UserMiniSchema,
          z.any().meta({ description: 'The user who last modified this web link.' }),
        )
        .exactOptional(),
      owned_by: z
        .intersection(
          UserMiniSchema,
          z.any().meta({ description: 'The user who owns this web link.' }),
        )
        .exactOptional(),
      shared_link: z
        .intersection(
          z
            .looseObject({
              url: z
                .url()
                .meta({
                  description:
                    "The URL that can be used to access the item on Box.\n\nThis URL will display the item in Box's preview UI where the file\ncan be downloaded if allowed.\n\nThis URL will continue to work even when a custom `vanity_url`\nhas been set for this shared link.",
                  examples: ['https://www.box.com/s/vspke7y05sb214wjokpk'],
                }),
              download_url: z
                .url()
                .nullable()
                .meta({
                  description:
                    'A URL that can be used to download the file. This URL can be used in\na browser to download the file. This URL includes the file\nextension so that the file will be saved with the right file type.\n\nThis property will be `null` for folders.',
                  examples: ['https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg'],
                })
                .exactOptional(),
              vanity_url: z
                .url()
                .nullable()
                .meta({
                  description:
                    'The "Custom URL" that can also be used to preview the item on Box.  Custom\nURLs can only be created or modified in the Box Web application.',
                  examples: ['https://acme.app.box.com/v/my_url/'],
                })
                .exactOptional(),
              vanity_name: z
                .string()
                .nullable()
                .meta({
                  description:
                    'The custom name of a shared link, as used in the `vanity_url` field.',
                  examples: ['my_url'],
                })
                .exactOptional(),
              access: z
                .enum(['open', 'company', 'collaborators'])
                .meta({
                  description:
                    'The access level for this shared link.\n\n* `open` - provides access to this item to anyone with this link\n* `company` - only provides access to this item to people the same company\n* `collaborators` - only provides access to this item to people who are\n   collaborators on this item\n\nIf this field is omitted when creating the shared link, the access level\nwill be set to the default access level specified by the enterprise admin.',
                  examples: ['open'],
                })
                .exactOptional(),
              effective_access: z
                .enum(['open', 'company', 'collaborators'])
                .meta({
                  description:
                    'The effective access level for the shared link. This can be a more\nrestrictive access level than the value in the `access` field when the\nenterprise settings restrict the allowed access levels.',
                  examples: ['company'],
                }),
              effective_permission: z
                .enum(['can_edit', 'can_download', 'can_preview', 'no_access'])
                .meta({
                  description:
                    'The effective permissions for this shared link.\nThese result in the more restrictive combination of\nthe share link permissions and the item permissions set\nby the administrator, the owner, and any ancestor item\nsuch as a folder.',
                  examples: ['can_download'],
                }),
              unshared_at: z.iso
                .datetime({ offset: true })
                .nullable()
                .meta({
                  description:
                    'The date and time when this link will be unshared. This field can only be\nset by users with paid accounts.',
                  examples: ['2018-04-13T13:53:23-07:00'],
                })
                .exactOptional(),
              is_password_enabled: z
                .boolean()
                .meta({
                  description: 'Defines if the shared link requires a password to access the item.',
                  examples: [true],
                }),
              permissions: z
                .object({
                  can_download: z
                    .boolean()
                    .meta({
                      description:
                        'Defines if the shared link allows for the item to be downloaded. For\nshared links on folders, this also applies to any items in the folder.\n\nThis value can be set to `true` when the effective access level is\nset to `open` or `company`, not `collaborators`.',
                      examples: [true],
                    }),
                  can_preview: z
                    .boolean()
                    .meta({
                      description:
                        'Defines if the shared link allows for the item to be previewed.\n\nThis value is always `true`. For shared links on folders this also\napplies to any items in the folder.',
                      examples: [true],
                    }),
                  can_edit: z
                    .boolean()
                    .meta({
                      description:
                        'Defines if the shared link allows for the item to be edited.\n\nThis value can only be `true` if `can_download` is also `true` and if\nthe item has a type of `file`.',
                      examples: [false],
                    }),
                })
                .meta({
                  description:
                    'Defines if this link allows a user to preview, edit, and download an item.\nThese permissions refer to the shared link only and\ndo not supersede permissions applied to the item itself.',
                })
                .exactOptional(),
              download_count: z
                .int()
                .meta({
                  description: 'The number of times this item has been downloaded.',
                  examples: [3],
                }),
              preview_count: z
                .int()
                .meta({
                  description: 'The number of times this item has been previewed.',
                  examples: [3],
                }),
              one_time_passcode: z.intersection(
                z
                  .object({
                    mode: z
                      .string()
                      .meta({
                        description:
                          'The current OTP enforcement mode for the shared link.\n\n* `none` - OTP enforcement is turned off. The shared link is accessible\n  without any one-time-passcode verification.\n* `open` - Any anonymous recipient can request a one-time-passcode to\n  any email address and access the shared link after verifying it.\n  Collaborators and registered Box users access the link without\n  being prompted.\n* `allowlist` - Anonymous recipients can request a one-time-passcode\n  only when they enter an email that matches an entry on the\n  `allowlist`.',
                        examples: ['allowlist'],
                      }),
                    allowlist: z
                      .array(SharedLinkOtpAllowlistEntrySchema)
                      .max(1000)
                      .meta({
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
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'One-time-passcode (OTP) settings for a shared link. When OTP enforcement\nis enabled, anonymous users must verify their identity via a\none-time-passcode emailed to them before the shared link will grant\naccess.\n\nOTP can only be used with shared links that have an `access` level of\n`open`. Password protection and OTP cannot be enabled at the same time.',
                  }),
                z
                  .any()
                  .meta({
                    description:
                      'The one-time-passcode (OTP) settings for this shared link.\n\nThis field is always present. For links where OTP does not\napply (for example, shared links whose `access` is not `open`),\nthe object is returned with `mode` set to `none`.',
                  }),
              ),
            })
            .refine((val) => ['accessed'].every((key) => key in val))
            .meta({
              description:
                'Shared links provide direct, read-only access to files or folder on Box.\n\nShared links with open access level allow anyone with the URL\nto access the item, while shared links with company or collaborators access\nlevels can only be accessed by appropriately authenticated Box users.',
            }),
          z
            .any()
            .meta({
              description:
                'The shared link object for this item. Will be\n`null` if no shared link has been created.',
            }),
        )
        .nullable()
        .exactOptional(),
      item_status: z
        .enum(['active', 'trashed', 'deleted'])
        .meta({
          description:
            'Whether this item is deleted or not. Values include `active`,\n`trashed` if the file has been moved to the trash, and `deleted` if\nthe file has been permanently deleted.',
          examples: ['active'],
        })
        .exactOptional(),
      collections: z
        .array(CollectionSchema)
        .meta({
          description:
            'The collections that this web link belongs to.\n\nFor more information, see the\n[collections guide](https://developer.box.com/guides/collections).',
        })
        .exactOptional(),
      allowed_shared_link_access_levels: z
        .array(
          z
            .enum(['open', 'company', 'collaborators'])
            .meta({ description: 'The access level for a shared link.', examples: ['open'] }),
        )
        .meta({
          description:
            'The shared link access levels the authenticated user is allowed to\nuse when creating or updating a shared link for this web link.\n\nThe list depends on item policy and user authorization, so it may be\nnarrower than the levels available to the owner. An empty array means\nno access level is available to this user.',
          examples: [['open']],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'Web links are objects that point to URLs. These objects\nare also known as bookmarks within the Box web application.\n\nWeb link objects are treated similarly to file objects,\nthey will also support most actions that apply to regular files.',
  })
  .meta({ ref: 'WebLink' })

export type WebLink = z.infer<typeof WebLinkSchema>

export const ItemSchema = z
  .xor([FileFullSchema, FolderMiniSchema, WebLinkSchema])
  .meta({ description: 'An item represents a file, folder, or web link.' })
  .meta({ ref: 'Item' })

export type Item = z.infer<typeof ItemSchema>

export const ItemsSchema = z
  .intersection(
    z.intersection(
      z
        .object({
          limit: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              examples: [1000],
            })
            .exactOptional(),
          next_marker: z
            .string()
            .nullable()
            .meta({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            })
            .exactOptional(),
          prev_marker: z
            .string()
            .nullable()
            .meta({
              description: 'The marker for the start of the previous page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
            })
            .exactOptional(),
        })
        .meta({
          description: 'The part of an API response that describes marker\nbased pagination.',
        }),
      z
        .object({
          total_count: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
              examples: [5000],
            })
            .exactOptional(),
          limit: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              examples: [1000],
            })
            .exactOptional(),
          offset: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
              examples: [2000],
            })
            .exactOptional(),
          order: z
            .array(
              z
                .object({
                  by: z
                    .string()
                    .meta({ description: 'The field to order by.', examples: ['type'] })
                    .exactOptional(),
                  direction: z
                    .enum(['ASC', 'DESC'])
                    .meta({
                      description: 'The direction to order by, either ascending or descending.',
                      examples: ['ASC'],
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The order in which a pagination is ordered.' }),
            )
            .meta({
              description:
                'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            })
            .exactOptional(),
        })
        .meta({ description: 'The part of an API response that describes pagination.' }),
    ),
    z.object({
      entries: z
        .array(ItemSchema)
        .meta({ description: 'The items in this collection.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'A list of files, folders, and web links in\ntheir mini representation.' })
  .meta({ ref: 'Items' })

export type Items = z.infer<typeof ItemsSchema>

export const FolderSchema = z
  .intersection(
    FolderMiniSchema,
    z.object({
      created_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description:
            'The date and time when the folder was created. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      modified_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description:
            'The date and time when the folder was last updated. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      description: z
        .intersection(
          z
            .string()
            .max(256)
            .meta({
              description: 'The optional description of this folder.',
              examples: ['Legal contracts for the new ACME deal'],
            }),
          z.any(),
        )
        .exactOptional(),
      size: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The folder size in bytes.\n\nThis includes the files in the folder and its subfolders, along with\ntheir previous versions. Files in Trash are not included. After a file\nwith many versions is moved to Trash, the value can take several days\nto reflect the change.\n\nBe careful parsing this integer as its\nvalue can get very large.',
          examples: [629644],
        })
        .exactOptional(),
      path_collection: z
        .intersection(
          z.intersection(
            z
              .object({
                total_count: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'The number of folders in this list.', examples: [1] }),
                entries: z
                  .array(FolderMiniSchema)
                  .meta({ description: 'The parent folders for this item.' }),
              })
              .meta({ description: 'A list of parent folders for an item.' }),
            z
              .any()
              .meta({
                description:
                  'The tree of folders that this folder is contained in,\nstarting at the root.',
              }),
          ),
          z.any(),
        )
        .exactOptional(),
      created_by: z
        .intersection(
          z.intersection(
            UserMiniSchema,
            z.any().meta({ description: 'The user who created this folder.' }),
          ),
          z.any(),
        )
        .exactOptional(),
      modified_by: z
        .intersection(
          z.intersection(
            UserMiniSchema,
            z.any().meta({ description: 'The user who last modified this folder.' }),
          ),
          z.any(),
        )
        .exactOptional(),
      trashed_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description: 'The time at which this folder was put in the trash.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      purged_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description: 'The time at which this folder is expected to be purged\nfrom the trash.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      content_created_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description: 'The date and time at which this folder was originally\ncreated.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      content_modified_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description: 'The date and time at which this folder was last updated.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      owned_by: z
        .intersection(
          z.intersection(
            UserMiniSchema,
            z.any().meta({ description: 'The user who owns this folder.' }),
          ),
          z.any(),
        )
        .exactOptional(),
      shared_link: z
        .intersection(
          z
            .looseObject({
              url: z
                .url()
                .meta({
                  description:
                    "The URL that can be used to access the item on Box.\n\nThis URL will display the item in Box's preview UI where the file\ncan be downloaded if allowed.\n\nThis URL will continue to work even when a custom `vanity_url`\nhas been set for this shared link.",
                  examples: ['https://www.box.com/s/vspke7y05sb214wjokpk'],
                }),
              download_url: z
                .url()
                .nullable()
                .meta({
                  description:
                    'A URL that can be used to download the file. This URL can be used in\na browser to download the file. This URL includes the file\nextension so that the file will be saved with the right file type.\n\nThis property will be `null` for folders.',
                  examples: ['https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg'],
                })
                .exactOptional(),
              vanity_url: z
                .url()
                .nullable()
                .meta({
                  description:
                    'The "Custom URL" that can also be used to preview the item on Box.  Custom\nURLs can only be created or modified in the Box Web application.',
                  examples: ['https://acme.app.box.com/v/my_url/'],
                })
                .exactOptional(),
              vanity_name: z
                .string()
                .nullable()
                .meta({
                  description:
                    'The custom name of a shared link, as used in the `vanity_url` field.',
                  examples: ['my_url'],
                })
                .exactOptional(),
              access: z
                .enum(['open', 'company', 'collaborators'])
                .meta({
                  description:
                    'The access level for this shared link.\n\n* `open` - provides access to this item to anyone with this link\n* `company` - only provides access to this item to people the same company\n* `collaborators` - only provides access to this item to people who are\n   collaborators on this item\n\nIf this field is omitted when creating the shared link, the access level\nwill be set to the default access level specified by the enterprise admin.',
                  examples: ['open'],
                })
                .exactOptional(),
              effective_access: z
                .enum(['open', 'company', 'collaborators'])
                .meta({
                  description:
                    'The effective access level for the shared link. This can be a more\nrestrictive access level than the value in the `access` field when the\nenterprise settings restrict the allowed access levels.',
                  examples: ['company'],
                }),
              effective_permission: z
                .enum(['can_edit', 'can_download', 'can_preview', 'no_access'])
                .meta({
                  description:
                    'The effective permissions for this shared link.\nThese result in the more restrictive combination of\nthe share link permissions and the item permissions set\nby the administrator, the owner, and any ancestor item\nsuch as a folder.',
                  examples: ['can_download'],
                }),
              unshared_at: z.iso
                .datetime({ offset: true })
                .nullable()
                .meta({
                  description:
                    'The date and time when this link will be unshared. This field can only be\nset by users with paid accounts.',
                  examples: ['2018-04-13T13:53:23-07:00'],
                })
                .exactOptional(),
              is_password_enabled: z
                .boolean()
                .meta({
                  description: 'Defines if the shared link requires a password to access the item.',
                  examples: [true],
                }),
              permissions: z
                .object({
                  can_download: z
                    .boolean()
                    .meta({
                      description:
                        'Defines if the shared link allows for the item to be downloaded. For\nshared links on folders, this also applies to any items in the folder.\n\nThis value can be set to `true` when the effective access level is\nset to `open` or `company`, not `collaborators`.',
                      examples: [true],
                    }),
                  can_preview: z
                    .boolean()
                    .meta({
                      description:
                        'Defines if the shared link allows for the item to be previewed.\n\nThis value is always `true`. For shared links on folders this also\napplies to any items in the folder.',
                      examples: [true],
                    }),
                  can_edit: z
                    .boolean()
                    .meta({
                      description:
                        'Defines if the shared link allows for the item to be edited.\n\nThis value can only be `true` if `can_download` is also `true` and if\nthe item has a type of `file`.',
                      examples: [false],
                    }),
                })
                .meta({
                  description:
                    'Defines if this link allows a user to preview, edit, and download an item.\nThese permissions refer to the shared link only and\ndo not supersede permissions applied to the item itself.',
                })
                .exactOptional(),
              download_count: z
                .int()
                .meta({
                  description: 'The number of times this item has been downloaded.',
                  examples: [3],
                }),
              preview_count: z
                .int()
                .meta({
                  description: 'The number of times this item has been previewed.',
                  examples: [3],
                }),
              one_time_passcode: z.intersection(
                z
                  .object({
                    mode: z
                      .string()
                      .meta({
                        description:
                          'The current OTP enforcement mode for the shared link.\n\n* `none` - OTP enforcement is turned off. The shared link is accessible\n  without any one-time-passcode verification.\n* `open` - Any anonymous recipient can request a one-time-passcode to\n  any email address and access the shared link after verifying it.\n  Collaborators and registered Box users access the link without\n  being prompted.\n* `allowlist` - Anonymous recipients can request a one-time-passcode\n  only when they enter an email that matches an entry on the\n  `allowlist`.',
                        examples: ['allowlist'],
                      }),
                    allowlist: z
                      .array(SharedLinkOtpAllowlistEntrySchema)
                      .max(1000)
                      .meta({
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
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'One-time-passcode (OTP) settings for a shared link. When OTP enforcement\nis enabled, anonymous users must verify their identity via a\none-time-passcode emailed to them before the shared link will grant\naccess.\n\nOTP can only be used with shared links that have an `access` level of\n`open`. Password protection and OTP cannot be enabled at the same time.',
                  }),
                z
                  .any()
                  .meta({
                    description:
                      'The one-time-passcode (OTP) settings for this shared link.\n\nThis field is always present. For links where OTP does not\napply (for example, shared links whose `access` is not `open`),\nthe object is returned with `mode` set to `none`.',
                  }),
              ),
            })
            .refine((val) => ['accessed'].every((key) => key in val))
            .meta({
              description:
                'Shared links provide direct, read-only access to files or folder on Box.\n\nShared links with open access level allow anyone with the URL\nto access the item, while shared links with company or collaborators access\nlevels can only be accessed by appropriately authenticated Box users.',
            }),
          z
            .any()
            .meta({
              description:
                'The shared link for this folder. This will be\n`null` if no shared link has been created for this\nfolder.',
            }),
        )
        .nullable()
        .exactOptional(),
      folder_upload_email: z
        .object({
          access: z
            .enum(['open', 'collaborators'])
            .meta({
              description:
                'When this parameter has been set, users can email files\nto the email address that has been automatically\ncreated for this folder.\n\nTo create an email address, set this property either when\ncreating or updating the folder.\n\nWhen set to `collaborators`, only emails from registered email\naddresses for collaborators will be accepted. This includes\nany email aliases a user might have registered.\n\nWhen set to `open` it will accept emails from any email\naddress.',
              examples: ['open'],
            })
            .exactOptional(),
          email: z
            .email()
            .meta({
              description: 'The optional upload email address for this folder.',
              examples: ['upload.Contracts.asd7asd@u.box.com'],
            })
            .exactOptional(),
        })
        .nullable()
        .meta({
          description:
            'The `folder_upload_email` parameter is not `null` if one of the following options is **true**:\n\n  * The **Allow uploads to this folder via email** and the **Only allow email uploads from collaborators in this folder** are [enabled for a folder in the Admin Console](https://support.box.com/hc/en-us/articles/360043697534-Upload-to-Box-Through-Email), and the user has at least **Upload** permissions granted.\n\n  * The **Allow uploads to this folder via email** setting is enabled for a folder in the Admin Console, and the **Only allow email uploads from collaborators in this folder** setting is deactivated (unchecked).\n\nIf the conditions are not met, the parameter will have the following value: `folder_upload_email: null`.',
        })
        .exactOptional(),
      parent: z
        .intersection(
          FolderMiniSchema,
          z
            .any()
            .meta({
              description:
                'The optional folder that this folder is located within.\n\nThis value may be `null` for some folders such as the\nroot folder or the trash folder.',
            }),
        )
        .nullable()
        .exactOptional(),
      item_status: z
        .enum(['active', 'trashed', 'deleted'])
        .meta({
          description:
            'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
          examples: ['active'],
        })
        .exactOptional(),
      item_collection: z
        .intersection(
          z.intersection(
            ItemsSchema,
            z
              .any()
              .meta({
                description:
                  "A page of the items that are in the folder.\n\nThis field can only be requested when querying a folder's\ninformation, not when querying a folder's items.",
              }),
          ),
          z.any(),
        )
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'A standard representation of a folder, as returned from any\nfolder API endpoints by default.',
  })
  .meta({ ref: 'Folder' })

export type Folder = z.infer<typeof FolderSchema>

export const GenericSourceSchema = z
  .record(
    z.string(),
    z.intersection(
      z.any(),
      z
        .any()
        .meta({
          description:
            'A definition of a generic\nevent source object. The set of\nparameters depends on the\nobject type. For example, a Box Shield\nevent source would have the following\nset of parameters:\n```yaml\n{\n"barrier_id": 123456,\n"barrier_status": "ENABLED",\n"barrier_segments": [\n  {\n      "name": "8",\n      "member_count": 1\n    },\n  {\n      "name": "9",\n      "member_count": 1\n           }\n       ]\n}   \n```.',
        }),
    ),
  )
  .meta({ description: 'A generic event source type.' })
  .meta({ ref: 'GenericSource' })

export type GenericSource = z.infer<typeof GenericSourceSchema>

export const EventSourceResourceSchema = z
  .xor([
    UserSchema,
    EventSourceSchema,
    FileSchema,
    FolderSchema,
    GenericSourceSchema,
    AppItemEventSourceSchema,
  ])
  .meta({ description: 'The resource that triggered an event.' })
  .meta({ ref: 'EventSourceResource' })

export type EventSourceResource = z.infer<typeof EventSourceResourceSchema>

export const EventSchema = z
  .object({
    type: z
      .string()
      .meta({ description: 'The value will always be `event`.', examples: ['event'] })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the event object was created.',
        examples: ['2022-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    recorded_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the event object was recorded in database.',
        examples: ['2022-12-12T10:54:43-08:00'],
      })
      .exactOptional(),
    event_id: z
      .string()
      .meta({
        description: 'The ID of the event object. You can use this to detect duplicate events.',
        examples: ['f82c3ba03e41f7e8a7608363cc6c0390183c3f83'],
      })
      .exactOptional(),
    created_by: z
      .intersection(
        UserMiniSchema,
        z
          .any()
          .meta({
            description:
              'The user that performed the action represented by the event.\nSome events may be performed by users not logged into Box.\nIn that case, not all attributes of the object are populated and the\nevent is attributed to a unknown user (`user_id = 2`).',
          }),
      )
      .exactOptional(),
    event_type: z
      .intersection(
        z
          .enum([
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
          .meta({
            description: 'An event type that can trigger an event.',
            examples: ['FILE_MARKED_MALICIOUS'],
          }),
        z.any().meta({ description: 'The event type that triggered this event.' }),
      )
      .exactOptional(),
    session_id: z
      .string()
      .meta({
        description:
          'The session of the user that performed the action. Not all events will\npopulate this attribute.',
        examples: ['70090280850c8d2a1933c1'],
      })
      .exactOptional(),
    source: z
      .intersection(
        EventSourceResourceSchema,
        z
          .any()
          .meta({
            description:
              'The resource that triggered this event. For more information,\ncheck out the guide on event triggers.',
          }),
      )
      .exactOptional(),
    additional_details: z
      .record(z.string(), z.any())
      .meta({
        description:
          'This object provides additional information about the event if available.\n\nThis can include how a user performed an event as well as additional\ninformation to correlate an event to external KeySafe logs. Not all events\nhave an `additional_details` object.  This object is only available in the\nEnterprise Events.',
        examples: [{ key: 'value' }],
      })
      .exactOptional(),
  })
  .meta({ description: 'The description of an event that happened within Box.' })
  .meta({ ref: 'Event' })

export type Event = z.infer<typeof EventSchema>

export const EventsSchema = z
  .object({
    chunk_size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of events returned in this response.', examples: [2] })
      .exactOptional(),
    next_stream_position: z
      .union([
        z.string(),
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      ])
      .meta({
        description: 'The stream position of the start of the next page (chunk)\nof events.',
        examples: ['1152922976252290886'],
      })
      .exactOptional(),
    entries: z.array(EventSchema).meta({ description: 'A list of events.' }).exactOptional(),
  })
  .meta({ description: 'A list of event objects.' })
  .meta({ ref: 'Events' })

export type Events = z.infer<typeof EventsSchema>

export const FileRequestSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this file request.',
        examples: ['42037322'],
        readOnly: true,
      }),
    type: z
      .literal('file_request')
      .meta({
        description: 'The value will always be `file_request`.',
        examples: ['file_request'],
        readOnly: true,
      }),
    title: z
      .string()
      .meta({
        description:
          'The title of file request. This is shown\nin the Box UI to users uploading files.\n\nThis defaults to title of the file request that was\ncopied to create this file request.',
        examples: ['Please upload documents'],
      })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description:
          'The optional description of this file request. This is\nshown in the Box UI to users uploading files.\n\nThis defaults to description of the file request that was\ncopied to create this file request.',
        examples: ['Following documents are requested for your process'],
      })
      .exactOptional(),
    status: z
      .enum(['active', 'inactive'])
      .meta({
        description:
          'The status of the file request. This defaults\nto `active`.\n\nWhen the status is set to `inactive`, the file request\nwill no longer accept new submissions, and any visitor\nto the file request URL will receive a `HTTP 404` status\ncode.\n\nThis defaults to status of file request that was\ncopied to create this file request.',
        examples: ['active'],
      })
      .exactOptional(),
    is_email_required: z
      .boolean()
      .meta({
        description:
          'Whether a file request submitter is required to provide\ntheir email address.\n\nWhen this setting is set to true, the Box UI will show\nan email field on the file request form.\n\nThis defaults to setting of file request that was\ncopied to create this file request.',
        examples: [true],
      })
      .exactOptional(),
    is_description_required: z
      .boolean()
      .meta({
        description:
          'Whether a file request submitter is required to provide\na description of the files they are submitting.\n\nWhen this setting is set to true, the Box UI will show\na description field on the file request form.\n\nThis defaults to setting of file request that was\ncopied to create this file request.',
        examples: [true],
      })
      .exactOptional(),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date after which a file request will no longer accept new\nsubmissions.\n\nAfter this date, the `status` will automatically be set to\n`inactive`.',
        examples: ['2020-09-28T10:53:43-08:00'],
      })
      .exactOptional(),
    folder: z.intersection(
      FolderMiniSchema,
      z
        .any()
        .meta({
          description:
            'The folder that this file request is associated with.\n\nFiles submitted through the file request form will be\nuploaded to this folder.',
        }),
    ),
    url: z
      .string()
      .meta({
        description:
          'The generated URL for this file request. This URL can be shared\nwith users to let them upload files to the associated folder.',
        examples: ['/f/19e57f40ace247278a8e3d336678c64a'],
        readOnly: true,
      })
      .exactOptional(),
    etag: z
      .string()
      .nullable()
      .meta({
        description:
          'The HTTP `etag` of this file. This can be used in combination with\nthe `If-Match` header when updating a file request. By providing that\nheader, a change will only be performed on the  file request if the `etag`\non the file request still matches the `etag` provided in the `If-Match`\nheader.',
        examples: ['1'],
      })
      .exactOptional(),
    created_by: z
      .intersection(
        UserMiniSchema,
        z.any().meta({ description: 'The user who created this file request.' }),
      )
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the file request was created.',
        examples: ['2020-09-28T10:53:43-08:00'],
      }),
    updated_by: z
      .intersection(
        z.intersection(
          UserMiniSchema,
          z.any().meta({ description: 'The user who last modified this file request.' }),
        ),
        z.any(),
      )
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the file request was last updated.',
        examples: ['2020-09-28T10:53:43-08:00'],
      }),
  })
  .meta({
    description:
      'A standard representation of a file request, as returned\nfrom any file request API endpoints by default.',
  })
  .meta({ ref: 'FileRequest' })

export type FileRequest = z.infer<typeof FileRequestSchema>

export const FileRequestUpdateRequestSchema = z
  .object({
    title: z
      .string()
      .meta({
        description:
          'An optional new title for the file request. This can be\nused to change the title of the file request.\n\nThis will default to the value on the existing file request.',
        examples: ['Please upload required documents'],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'An optional new description for the file request. This can be\nused to change the description of the file request.\n\nThis will default to the value on the existing file request.',
        examples: ['Please upload required documents'],
      })
      .exactOptional(),
    status: z
      .enum(['active', 'inactive'])
      .meta({
        description:
          'An optional new status of the file request.\n\nWhen the status is set to `inactive`, the file request\nwill no longer accept new submissions, and any visitor\nto the file request URL will receive a `HTTP 404` status\ncode.\n\nThis will default to the value on the existing file request.',
        examples: ['active'],
      })
      .exactOptional(),
    is_email_required: z
      .boolean()
      .meta({
        description:
          'Whether a file request submitter is required to provide\ntheir email address.\n\nWhen this setting is set to true, the Box UI will show\nan email field on the file request form.\n\nThis will default to the value on the existing file request.',
        examples: [true],
      })
      .exactOptional(),
    is_description_required: z
      .boolean()
      .meta({
        description:
          'Whether a file request submitter is required to provide\na description of the files they are submitting.\n\nWhen this setting is set to true, the Box UI will show\na description field on the file request form.\n\nThis will default to the value on the existing file request.',
        examples: [true],
      })
      .exactOptional(),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date after which a file request will no longer accept new\nsubmissions.\n\nAfter this date, the `status` will automatically be set to\n`inactive`.\n\nThis will default to the value on the existing file request.',
        examples: ['2020-09-28T10:53:43-08:00'],
      })
      .exactOptional(),
  })
  .meta({ description: 'The request body to update a file request.' })
  .meta({ ref: 'FileRequestUpdateRequest' })

export type FileRequestUpdateRequest = z.infer<typeof FileRequestUpdateRequestSchema>

export const FileRequestCopyRequestSchema = z
  .intersection(
    FileRequestUpdateRequestSchema,
    z.object({
      folder: z
        .object({
          type: z
            .literal('folder')
            .meta({ description: 'The value will always be `folder`.', examples: ['folder'] })
            .exactOptional(),
          id: z
            .string()
            .meta({
              description: 'The ID of the folder to associate the new\nfile request to.',
              examples: ['42037322'],
            }),
        })
        .meta({ description: 'The folder to associate the new file request to.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'The request body to copy a file request.' })
  .meta({ ref: 'FileRequestCopyRequest' })

export type FileRequestCopyRequest = z.infer<typeof FileRequestCopyRequestSchema>

export const FilesSchema = z
  .object({
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of files.', examples: [1] })
      .exactOptional(),
    entries: z.array(FileFullSchema).meta({ description: 'A list of files.' }).exactOptional(),
  })
  .meta({ description: 'A list of files.' })
  .meta({ ref: 'Files' })

export type Files = z.infer<typeof FilesSchema>

export const FilesOnHoldSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
        prev_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the previous page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The part of an API response that describes marker\nbased pagination.',
      }),
    z.object({
      entries: z.array(FileMiniSchema).meta({ description: 'A list of files.' }).exactOptional(),
    }),
  )
  .meta({ description: 'A list of files on hold for legal policy assignment.' })
  .meta({ ref: 'FilesOnHold' })

export type FilesOnHold = z.infer<typeof FilesOnHoldSchema>

export const FilesUnderRetentionSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
        prev_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the previous page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The part of an API response that describes marker\nbased pagination.',
      }),
    z.object({
      entries: z.array(FileMiniSchema).meta({ description: 'A list of files.' }).exactOptional(),
    }),
  )
  .meta({ description: 'A list of files under retention.' })
  .meta({ ref: 'FilesUnderRetention' })

export type FilesUnderRetention = z.infer<typeof FilesUnderRetentionSchema>

export const FileVersionSchema = z
  .intersection(
    FileVersionMiniSchema,
    z.object({
      name: z
        .string()
        .meta({ description: 'The name of the file version.', examples: ['tigers.jpeg'] })
        .exactOptional(),
      size: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Size of the file version in bytes.', examples: [629644] })
        .exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'When the file version object was created.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      modified_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'When the file version object was last updated.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      modified_by: z
        .intersection(
          UserMiniSchema,
          z.any().meta({ description: 'The user who last updated the file version.' }),
        )
        .exactOptional(),
      trashed_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description: 'When the file version object was trashed.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      trashed_by: z
        .intersection(
          UserMiniSchema,
          z.any().meta({ description: 'The user who trashed the file version.' }),
        )
        .exactOptional(),
      restored_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description: 'When the file version was restored from the trash.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      restored_by: z
        .intersection(
          UserMiniSchema,
          z.any().meta({ description: 'The user who restored the file version from the trash.' }),
        )
        .exactOptional(),
      purged_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description: 'When the file version object will be permanently deleted.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      uploader_display_name: z
        .string()
        .meta({
          description:
            'The display name of the user that uploaded the file. In most cases this is the\nname of the user logged in at the time of the upload.\n\nIf the file was uploaded using a File Request form that requires the user to\nprovide an email address, this field is populated with that email address. If\nan email address was not required in the File Request form, this field is set\nto return a value of `File Request`.\n\nIn all other anonymous cases where no email was provided this field\nwill default to a value of `Someone`.',
          examples: ['Ellis Wiggins'],
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'A standard representation of a file version.' })
  .meta({ ref: 'FileVersion' })

export type FileVersion = z.infer<typeof FileVersionSchema>

export const FileVersionFullSchema = z
  .intersection(
    FileVersionSchema,
    z.object({
      version_number: z
        .string()
        .meta({ description: 'The version number of this file version.', examples: ['1'] })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'A full representation of a file version, as can be returned from any\nfile version API endpoints by default.',
  })
  .meta({ ref: 'FileVersion--Full' })

export type FileVersionFull = z.infer<typeof FileVersionFullSchema>

export const LegalHoldPolicyAssignmentBaseSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this legal hold assignment.',
        examples: ['11446498'],
      })
      .exactOptional(),
    type: z
      .literal('legal_hold_policy_assignment')
      .meta({
        description: 'The value will always be `legal_hold_policy_assignment`.',
        examples: ['legal_hold_policy_assignment'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Legal Hold Assignments are used to assign Legal Hold\nPolicies to Users, Folders, Files, or File Versions.\n\nCreating a Legal Hold Assignment puts a hold\non the File-Versions that belong to the Assignment's\n'apply-to' entity.",
  })
  .meta({ ref: 'LegalHoldPolicyAssignment--Base' })

export type LegalHoldPolicyAssignmentBase = z.infer<typeof LegalHoldPolicyAssignmentBaseSchema>

export const LegalHoldPolicyMiniSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this legal hold policy.',
        examples: ['11446498'],
      }),
    type: z
      .literal('legal_hold_policy')
      .meta({
        description: 'The value will always be `legal_hold_policy`.',
        examples: ['legal_hold_policy'],
      }),
  })
  .meta({ description: 'A mini legal hold policy.' })
  .meta({ ref: 'LegalHoldPolicy--Mini' })

export type LegalHoldPolicyMini = z.infer<typeof LegalHoldPolicyMiniSchema>

export const LegalHoldPolicyAssignedItemSchema = z
  .object({
    type: z
      .enum([
        'file',
        'file_version',
        'folder',
        'user',
        'ownership',
        'interactions',
        'metadata_template',
      ])
      .meta({ description: 'The type of item the policy is assigned to.', examples: ['folder'] }),
    id: z
      .string()
      .meta({
        description: 'The ID of the item the policy is assigned to.',
        examples: ['6564564'],
      }),
  })
  .meta({
    description: 'The item that the legal hold policy is assigned to. Includes type and ID.',
  })
  .meta({ ref: 'LegalHoldPolicyAssignedItem' })

export type LegalHoldPolicyAssignedItem = z.infer<typeof LegalHoldPolicyAssignedItemSchema>

export const LegalHoldPolicyAssignmentFilterFieldSchema = z
  .object({
    field: z
      .string()
      .meta({
        description: 'The ID of the metadata template field to filter on.',
        examples: ['a0f4ee4e-1dc1-4h90-a8a9-aef55fc681d4'],
      }),
    value: z
      .string()
      .meta({
        description: 'The value of the metadata template field to filter on.',
        examples: ['0c27b756-0p87-4fe0-a43a-59fb661ccc4e'],
      }),
  })
  .meta({ description: 'A metadata template field filter for a legal hold policy assignment.' })
  .meta({ ref: 'LegalHoldPolicyAssignmentFilterField' })

export type LegalHoldPolicyAssignmentFilterField = z.infer<
  typeof LegalHoldPolicyAssignmentFilterFieldSchema
>

export const LegalHoldPolicyAssignmentSchema = z
  .intersection(
    LegalHoldPolicyAssignmentBaseSchema,
    z.object({
      legal_hold_policy: z
        .intersection(
          LegalHoldPolicyMiniSchema,
          z
            .any()
            .meta({ description: 'The policy that the legal hold policy assignment\nis part of.' }),
        )
        .exactOptional(),
      assigned_to: z
        .intersection(
          LegalHoldPolicyAssignedItemSchema,
          z
            .any()
            .meta({
              description:
                'The item that the legal hold policy\nis assigned to. Includes type and ID.',
            }),
        )
        .exactOptional(),
      assigned_by: z
        .intersection(
          UserMiniSchema,
          z.any().meta({ description: 'The user who created the legal hold policy\nassignment.' }),
        )
        .exactOptional(),
      assigned_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'When the legal hold policy assignment object was\ncreated.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      deleted_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            "When the assignment release request was sent.\n(Because it can take time for an assignment to fully\ndelete, this isn't quite the same time that the\nassignment is fully deleted). If null, Assignment\nwas not deleted.",
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      filter_fields: z
        .array(LegalHoldPolicyAssignmentFilterFieldSchema)
        .meta({
          description:
            'List of metadata template field filters. Only present when `assigned_to.type` is `metadata_template`.',
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      "Legal Hold Assignments are used to assign Legal Hold\nPolicies to an item type of: Users, Folders, Files, File Versions, Ownership, Interactions, or Metadata Templates.\n\nCreating a Legal Hold Assignment puts a hold\non the File-Versions that belong to the Assignment's\n'apply-to' entity.",
  })
  .meta({ ref: 'LegalHoldPolicyAssignment' })

export type LegalHoldPolicyAssignment = z.infer<typeof LegalHoldPolicyAssignmentSchema>

export const FileVersionLegalHoldSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this file version legal hold.',
        examples: ['11446498'],
      })
      .exactOptional(),
    type: z
      .literal('file_version_legal_hold')
      .meta({
        description: 'The value will always be `file_version_legal_hold`.',
        examples: ['file_version_legal_hold'],
      })
      .exactOptional(),
    file_version: z
      .intersection(
        FileVersionMiniSchema,
        z.any().meta({ description: 'The file version that is held.' }),
      )
      .exactOptional(),
    file: z
      .intersection(
        FileMiniSchema,
        z
          .any()
          .meta({
            description:
              'The file for the file version held.\nNote that there is no guarantee that the current\nversion of this file is held.',
          }),
      )
      .exactOptional(),
    legal_hold_policy_assignments: z
      .array(LegalHoldPolicyAssignmentSchema)
      .meta({ description: 'List of assignments contributing to this Hold.' })
      .exactOptional(),
    deleted_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Time that this File-Version-Legal-Hold was\ndeleted.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'File version legal hold is an entity representing all\nholds on a File Version.',
  })
  .meta({ ref: 'FileVersionLegalHold' })

export type FileVersionLegalHold = z.infer<typeof FileVersionLegalHoldSchema>

export const FileVersionLegalHoldsSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
        prev_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the previous page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The part of an API response that describes marker\nbased pagination.',
      }),
    z.object({
      entries: z
        .array(FileVersionLegalHoldSchema)
        .meta({ description: 'A list of file version legal holds.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'A list of file versions with legal holds.' })
  .meta({ ref: 'FileVersionLegalHolds' })

export type FileVersionLegalHolds = z.infer<typeof FileVersionLegalHoldsSchema>

export const RetentionPolicyBaseSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier that represents a retention policy.',
        examples: ['12345'],
      }),
    type: z
      .literal('retention_policy')
      .meta({
        description: 'The value will always be `retention_policy`.',
        examples: ['retention_policy'],
      }),
  })
  .meta({ description: 'A base representation of a retention policy.' })
  .meta({ ref: 'RetentionPolicy--Base' })

export type RetentionPolicyBase = z.infer<typeof RetentionPolicyBaseSchema>

export const RetentionPolicyMaxExtensionLengthResponseSchema = z
  .xor([z.literal('none'), z.string().regex(/^[1-9]\d*$/)])
  .meta({
    description:
      "The maximum extension length of the retention date.\nThis value specifies the duration in days for which\nthe retention date of the file under policy can be extended.\nIf the policy type is other than 'finite' or\nthe disposition action is other than 'permanently delete',\nor the maximum extension length is undefined,\nthis field will be set to 'none'.",
    examples: ['365'],
  })
  .meta({ ref: 'RetentionPolicyMaxExtensionLengthResponse' })

export type RetentionPolicyMaxExtensionLengthResponse = z.infer<
  typeof RetentionPolicyMaxExtensionLengthResponseSchema
>

export const RetentionPolicyMiniSchema = z
  .intersection(
    RetentionPolicyBaseSchema,
    z.object({
      policy_name: z
        .string()
        .meta({
          description: 'The name given to the retention policy.',
          examples: ['Some Policy Name'],
        })
        .exactOptional(),
      retention_length: z
        .string()
        .meta({
          description:
            'The length of the retention policy. This value\nspecifies the duration in days that the retention\npolicy will be active for after being assigned to\ncontent.  If the policy has a `policy_type` of\n`indefinite`, the `retention_length` will also be\n`indefinite`.',
          examples: ['365'],
        })
        .exactOptional(),
      disposition_action: z
        .enum(['permanently_delete', 'remove_retention'])
        .meta({
          description:
            'The disposition action of the retention policy.\nThis action can be `permanently_delete`, which\nwill cause the content retained by the policy\nto be permanently deleted, or `remove_retention`,\nwhich will lift the retention policy from the content,\nallowing it to be deleted by users,\nonce the retention policy has expired.',
          examples: ['permanently_delete'],
        })
        .exactOptional(),
      max_extension_length: RetentionPolicyMaxExtensionLengthResponseSchema.exactOptional(),
    }),
  )
  .meta({
    description:
      'A mini representation of a retention policy, used when\nnested within another resource.',
  })
  .meta({ ref: 'RetentionPolicy--Mini' })

export type RetentionPolicyMini = z.infer<typeof RetentionPolicyMiniSchema>

export const FileVersionRetentionSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this file version retention.',
        examples: ['11446498'],
      })
      .exactOptional(),
    type: z
      .literal('file_version_retention')
      .meta({
        description: 'The value will always be `file_version_retention`.',
        examples: ['file_version_retention'],
      })
      .exactOptional(),
    file_version: z
      .intersection(
        FileVersionMiniSchema,
        z
          .any()
          .meta({ description: 'The file version this file version retention was\napplied to.' }),
      )
      .exactOptional(),
    file: z
      .intersection(
        FileMiniSchema,
        z.any().meta({ description: 'The file this file version retention was applied to.' }),
      )
      .exactOptional(),
    applied_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When this file version retention object was\ncreated.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    disposition_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the retention expires on this file\nversion retention.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    winning_retention_policy: z
      .intersection(
        RetentionPolicyMiniSchema,
        z
          .any()
          .meta({
            description:
              'The winning retention policy applied to this file\nversion retention. A file version can have multiple\nretention policies applied.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A retention policy blocks permanent deletion of content\nfor a specified amount of time. Admins can apply policies to\nspecified folders, or an entire enterprise. A file version retention\nis a  record for a retained file version. To use this feature,\nyou must  have the manage retention policies scope enabled for your\nAPI key in your application management console.\n\n**Note**:\nFile retention API is now **deprecated**.\nTo get information about files and file versions under retention,\nsee [files under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-files-under-retention) or [file versions under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-file-versions-under-retention) endpoints.',
  })
  .meta({ ref: 'FileVersionRetention' })

export type FileVersionRetention = z.infer<typeof FileVersionRetentionSchema>

export const FileVersionRetentionsSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
        prev_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the previous page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The part of an API response that describes marker\nbased pagination.',
      }),
    z.object({
      entries: z
        .array(FileVersionRetentionSchema)
        .meta({ description: 'A list of file version retentions.' })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'A list of file version retentions.\n\n**Note**:\nFile retention API is now **deprecated**.\nTo get information about files and file versions under retention,\nsee [files under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-files-under-retention) or [file versions under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-file-versions-under-retention) endpoints.',
  })
  .meta({ ref: 'FileVersionRetentions' })

export type FileVersionRetentions = z.infer<typeof FileVersionRetentionsSchema>

export const FileVersionsSchema = z
  .intersection(
    z
      .object({
        total_count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [5000],
          })
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [2000],
          })
          .exactOptional(),
        order: z
          .array(
            z
              .object({
                by: z
                  .string()
                  .meta({ description: 'The field to order by.', examples: ['type'] })
                  .exactOptional(),
                direction: z
                  .enum(['ASC', 'DESC'])
                  .meta({
                    description: 'The direction to order by, either ascending or descending.',
                    examples: ['ASC'],
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The order in which a pagination is ordered.' }),
          )
          .meta({
            description:
              'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          })
          .exactOptional(),
      })
      .meta({ description: 'The part of an API response that describes pagination.' }),
    z.object({
      entries: z
        .array(FileVersionFullSchema)
        .meta({ description: 'A list of file versions.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'A list of file versions.' })
  .meta({ ref: 'FileVersions' })

export type FileVersions = z.infer<typeof FileVersionsSchema>

export const FileVersionsOnHoldSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
        prev_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the previous page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The part of an API response that describes marker\nbased pagination.',
      }),
    z.object({
      entries: z
        .array(FileVersionSchema)
        .meta({ description: 'A list of file versions on hold.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'A list of files on hold for legal policy assignment.' })
  .meta({ ref: 'FileVersionsOnHold' })

export type FileVersionsOnHold = z.infer<typeof FileVersionsOnHoldSchema>

export const FolderFullSchema = z
  .intersection(
    FolderSchema,
    z.object({
      sync_state: z
        .enum(['synced', 'not_synced', 'partially_synced'])
        .meta({
          description:
            "Specifies whether a folder should be synced to a\nuser's device or not. This is used by Box Sync\n(discontinued) and is not used by Box Drive.",
          examples: ['synced'],
        })
        .exactOptional(),
      has_collaborations: z
        .boolean()
        .meta({
          description: 'Specifies if this folder has any other collaborators.',
          examples: [true],
        })
        .exactOptional(),
      permissions: z
        .intersection(
          z.intersection(
            z
              .intersection(
                z
                  .object({
                    can_delete: z
                      .boolean()
                      .meta({
                        description: 'Specifies if the current user can delete this item.',
                        examples: [true],
                      }),
                    can_download: z
                      .boolean()
                      .meta({
                        description: 'Specifies if the current user can download this item.',
                        examples: [true],
                      }),
                    can_invite_collaborator: z
                      .boolean()
                      .meta({
                        description:
                          'Specifies if the current user can invite new\nusers to collaborate on this item, and if the user can\nupdate the role of a user already collaborated on this\nitem.',
                        examples: [true],
                      }),
                    can_rename: z
                      .boolean()
                      .meta({
                        description: 'Specifies if the user can rename this item.',
                        examples: [true],
                      }),
                    can_set_share_access: z
                      .boolean()
                      .meta({
                        description:
                          'Specifies if the user can change the access level of an\nexisting shared link on this item.',
                        examples: [true],
                      }),
                    can_share: z
                      .boolean()
                      .meta({
                        description:
                          'Specifies if the user can create a shared link for this item.',
                        examples: [true],
                      }),
                  })
                  .meta({
                    description: 'The permissions that the authenticated user has for an item.',
                  }),
                z.object({
                  can_upload: z
                    .boolean()
                    .meta({
                      description: 'Specifies if the user can upload into this folder.',
                      examples: [true],
                    })
                    .exactOptional(),
                  can_apply_watermark: z
                    .boolean()
                    .meta({
                      description:
                        'Specifies if the user can apply a watermark to this folder and its contents.',
                      examples: [true],
                    })
                    .exactOptional(),
                }),
              )
              .meta({
                description: 'The permissions that the authenticated user has for a folder.',
              }),
            z
              .any()
              .meta({
                description:
                  'Describes the permissions that the current user has\nfor this folder.',
              }),
          ),
          z.any(),
        )
        .exactOptional(),
      tags: z
        .intersection(
          z
            .array(z.string())
            .min(1)
            .max(100)
            .meta({
              description:
                "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
              examples: [['approved']],
            }),
          z.any(),
        )
        .exactOptional(),
      can_non_owners_invite: z
        .intersection(
          z
            .boolean()
            .meta({
              description:
                'Specifies if users who are not the owner\nof the folder can invite new collaborators to the folder.',
              examples: [true],
            }),
          z.any(),
        )
        .exactOptional(),
      is_externally_owned: z
        .boolean()
        .meta({
          description:
            'Specifies if this folder is owned by a user outside of the\nauthenticated enterprise.',
          examples: [true],
        })
        .exactOptional(),
      metadata: z
        .intersection(
          z
            .record(
              z.string(),
              z
                .record(z.string(), MetadataFullSchema)
                .meta({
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
            )
            .meta({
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
            }),
          z
            .any()
            .meta({
              description:
                'An object containing the metadata instances that have been\nattached to this folder.\n\nEach metadata instance is uniquely identified by its `scope` and\n`templateKey`. There can only be one instance of any metadata\ntemplate attached to each folder. Each metadata instance is nested\nwithin an object with the `templateKey` as the key, which again\nitself is nested in an object with the `scope` as the key.',
            }),
        )
        .exactOptional(),
      is_collaboration_restricted_to_enterprise: z
        .intersection(
          z
            .boolean()
            .meta({
              description:
                'Specifies if new invites to this folder are restricted to users\nwithin the enterprise. This does not affect existing\ncollaborations.',
              examples: [true],
            }),
          z.any(),
        )
        .exactOptional(),
      allowed_shared_link_access_levels: z
        .array(
          z
            .enum(['open', 'company', 'collaborators'])
            .meta({ description: 'The access level for a shared link.', examples: ['open'] }),
        )
        .meta({
          description:
            'The shared link access levels the authenticated user is allowed to\nuse when creating or updating a shared link for this folder.\n\nThe list depends on item policy and user authorization. For some\nfolders, like the root folder, this is always empty as sharing is\nnot allowed at that level.',
          examples: [['open']],
        })
        .exactOptional(),
      allowed_invitee_roles: z
        .array(
          z.enum([
            'editor',
            'viewer',
            'previewer',
            'uploader',
            'previewer uploader',
            'viewer uploader',
            'co-owner',
          ]),
        )
        .meta({
          description:
            'A list of the types of roles that user can be invited at\nwhen sharing this folder.',
          examples: [['editor']],
        })
        .exactOptional(),
      watermark_info: z
        .intersection(
          z.intersection(
            z
              .object({
                is_watermarked: z
                  .boolean()
                  .meta({
                    description: 'Specifies if this item has a watermark applied.',
                    examples: [true],
                  })
                  .exactOptional(),
                is_watermark_inherited: z
                  .boolean()
                  .meta({
                    description:
                      'Specifies if the watermark is inherited from any parent folder in the hierarchy.',
                    examples: [false],
                  })
                  .exactOptional(),
                is_watermarked_by_access_policy: z
                  .boolean()
                  .meta({
                    description: 'Specifies if the watermark is enforced by an access policy.',
                    examples: [false],
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Details about the watermark applied to this item.' }),
            z.any().meta({ description: 'Details about the watermark applied to this folder.' }),
          ),
          z.any(),
        )
        .exactOptional(),
      is_accessible_via_shared_link: z
        .boolean()
        .meta({
          description:
            'Specifies if the folder can be accessed\nwith the direct shared link or a shared link\nto a parent folder.',
          examples: [true],
        })
        .exactOptional(),
      can_non_owners_view_collaborators: z
        .boolean()
        .meta({
          description:
            'Specifies if collaborators who are not owners\nof this folder are restricted from viewing other\ncollaborations on this folder.\n\nIt also restricts non-owners from inviting new\ncollaborators.',
          examples: [true],
        })
        .exactOptional(),
      classification: z
        .intersection(
          z
            .object({
              name: z
                .string()
                .meta({ description: 'The name of the classification.', examples: ['Top Secret'] })
                .exactOptional(),
              definition: z
                .string()
                .meta({
                  description: 'An explanation of the meaning of this classification.',
                  examples: ['Content that should not be shared outside the company.'],
                })
                .exactOptional(),
              color: z
                .string()
                .meta({
                  description:
                    'The color that is used to display the\nclassification label in a user-interface. Colors are defined by the admin\nor co-admin who created the classification in the Box web app.',
                  examples: ['#FF0000'],
                })
                .exactOptional(),
            })
            .meta({ description: 'The classification applied to an item.' }),
          z.any().meta({ description: 'Details about the classification applied to this folder.' }),
        )
        .nullable()
        .exactOptional(),
      is_associated_with_app_item: z
        .boolean()
        .meta({
          description:
            'This field will return true if the folder or any ancestor of the\nfolder is associated with at least one app item. Note that this will\nreturn true even if the context user does not have access to the\napp item(s) associated with the folder.',
          examples: [true],
        })
        .exactOptional(),
      collections: z
        .array(CollectionSchema)
        .meta({
          description:
            'The collections that this folder belongs to.\n\nFor more information, see the\n[collections guide](https://developer.box.com/guides/collections).',
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'A full representation of a folder, as can be returned from any\nfolder API endpoints by default.',
  })
  .meta({ ref: 'Folder--Full' })

export type FolderFull = z.infer<typeof FolderFullSchema>

export const FolderLockSchema = z
  .object({
    folder: z
      .intersection(
        FolderMiniSchema,
        z.any().meta({ description: 'The folder that the lock applies to.' }),
      )
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier for this folder lock.', examples: ['12345678'] })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'The object type, always `folder_lock`.', examples: ['folder_lock'] })
      .exactOptional(),
    created_by: z
      .intersection(
        UserBaseSchema,
        z.any().meta({ description: 'The user or group that created the lock.' }),
      )
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the folder lock object was created.',
        examples: ['2020-09-14T23:12:53Z'],
      })
      .exactOptional(),
    locked_operations: z
      .object({
        move: z
          .boolean()
          .meta({ description: 'Whether moving the folder is restricted.', examples: [true] }),
        delete: z
          .boolean()
          .meta({ description: 'Whether deleting the folder is restricted.', examples: [true] }),
      })
      .meta({
        description:
          'The operations that have been locked. Currently the `move`\nand `delete` operations cannot be locked separately, and both need to be\nset to `true`.',
      })
      .exactOptional(),
    lock_type: z
      .string()
      .meta({ description: 'The lock type, always `freeze`.', examples: ['freeze'] })
      .exactOptional(),
  })
  .meta({
    description:
      'Folder locks define access restrictions placed by folder owners\nto prevent specific folders from being moved or deleted.',
  })
  .meta({ ref: 'FolderLock' })

export type FolderLock = z.infer<typeof FolderLockSchema>

export const FolderLocksSchema = z
  .object({
    entries: z
      .array(FolderLockSchema)
      .meta({ description: 'A list of folder locks.' })
      .exactOptional(),
    limit: z
      .string()
      .meta({
        description:
          'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
        examples: ['1000'],
      })
      .exactOptional(),
    next_marker: z
      .string()
      .nullable()
      .meta({
        description: 'The marker for the start of the next page of results.',
        examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A list of folder locks.' })
  .meta({ ref: 'FolderLocks' })

export type FolderLocks = z.infer<typeof FolderLocksSchema>

export const FolderReferenceSchema = z
  .object({
    type: z
      .literal('folder')
      .meta({ description: 'The value will always be `folder`.', examples: ['folder'] }),
    id: z.string().meta({ description: 'ID of the folder.', examples: ['42037322'] }),
  })
  .meta({ description: 'Folder reference.' })
  .meta({ ref: 'FolderReference' })

export type FolderReference = z.infer<typeof FolderReferenceSchema>

export const GroupSchema = z
  .intersection(
    GroupMiniSchema,
    z.object({
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'When the group object was created.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      modified_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'When the group object was last modified.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'A standard representation of a group, as returned from any\ngroup API endpoints by default.',
  })
  .meta({ ref: 'Group' })

export type Group = z.infer<typeof GroupSchema>

export const GroupFullSchema = z
  .intersection(
    GroupSchema,
    z.object({
      provenance: z
        .string()
        .max(255)
        .meta({
          description:
            'Keeps track of which external source this group is\ncoming from (e.g. "Active Directory", "Google Groups",\n"Facebook Groups").  Setting this will\nalso prevent Box users from editing the group name\nand its members directly via the Box web application.\nThis is desirable for one-way syncing of groups.',
          examples: ['Active Directory'],
        })
        .exactOptional(),
      external_sync_identifier: z
        .string()
        .meta({
          description:
            'An arbitrary identifier that can be used by\nexternal group sync tools to link this Box Group to\nan external group. Example values of this field\ncould be an Active Directory Object ID or a Google\nGroup ID.  We recommend you use of this field in\norder to avoid issues when group names are updated in\neither Box or external systems.',
          examples: ['AD:123456'],
        })
        .exactOptional(),
      description: z
        .string()
        .max(255)
        .meta({
          description: 'Human readable description of the group.',
          examples: ['Support Group - as imported from Active Directory'],
        })
        .exactOptional(),
      invitability_level: z
        .enum(['admins_only', 'admins_and_members', 'all_managed_users'])
        .meta({
          description:
            "Specifies who can invite the group to collaborate\non items.\n\nWhen set to `admins_only` the enterprise admin, co-admins,\nand the group's admin can invite the group.\n\nWhen set to `admins_and_members` all the admins listed\nabove and group members can invite the group.\n\nWhen set to `all_managed_users` all managed users in the\nenterprise can invite the group.",
          examples: ['admins_only'],
        })
        .exactOptional(),
      member_viewability_level: z
        .enum(['admins_only', 'admins_and_members', 'all_managed_users'])
        .meta({
          description:
            "Specifies who can view the members of the group\n(Get Memberships for Group).\n\n* `admins_only` - the enterprise admin, co-admins, group's\n  group admin.\n* `admins_and_members` - all admins and group members.\n* `all_managed_users` - all managed users in the\n  enterprise.",
          examples: ['admins_only'],
        })
        .exactOptional(),
      permissions: z
        .intersection(
          z
            .object({
              can_invite_as_collaborator: z
                .boolean()
                .meta({
                  description:
                    'Specifies if the user can invite the group to collaborate on any items.',
                  examples: [true],
                })
                .exactOptional(),
            })
            .meta({ description: 'The permissions that the authenticated user has for a group.' }),
          z
            .any()
            .meta({
              description: 'Describes the permissions that the current user has\nfor this group.',
            }),
        )
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'Groups contain a set of users, and can be used in place of\nusers in some operations, such as collaborations.',
  })
  .meta({ ref: 'Group--Full' })

export type GroupFull = z.infer<typeof GroupFullSchema>

export const GroupMembershipSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this group membership.',
        examples: ['11446498'],
      })
      .exactOptional(),
    type: z
      .literal('group_membership')
      .meta({
        description: 'The value will always be `group_membership`.',
        examples: ['group_membership'],
      })
      .exactOptional(),
    user: z
      .intersection(
        UserMiniSchema,
        z.any().meta({ description: 'The user that the membership applies to.' }),
      )
      .exactOptional(),
    group: z
      .intersection(
        GroupMiniSchema,
        z.any().meta({ description: 'The group that the membership applies to.' }),
      )
      .exactOptional(),
    role: z
      .enum(['member', 'admin'])
      .meta({ description: 'The role of the user in the group.', examples: ['member'] })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time this membership was created.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    modified_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time this membership was last modified.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Membership is used to signify that a user is part of a\ngroup.' })
  .meta({ ref: 'GroupMembership' })

export type GroupMembership = z.infer<typeof GroupMembershipSchema>

export const GroupMembershipsSchema = z
  .intersection(
    z
      .object({
        total_count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [5000],
          })
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [2000],
          })
          .exactOptional(),
        order: z
          .array(
            z
              .object({
                by: z
                  .string()
                  .meta({ description: 'The field to order by.', examples: ['type'] })
                  .exactOptional(),
                direction: z
                  .enum(['ASC', 'DESC'])
                  .meta({
                    description: 'The direction to order by, either ascending or descending.',
                    examples: ['ASC'],
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The order in which a pagination is ordered.' }),
          )
          .meta({
            description:
              'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          })
          .exactOptional(),
      })
      .meta({ description: 'The part of an API response that describes pagination.' }),
    z.object({
      entries: z
        .array(GroupMembershipSchema)
        .meta({ description: 'A list of group memberships.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'A list of group memberships.' })
  .meta({ ref: 'GroupMemberships' })

export type GroupMemberships = z.infer<typeof GroupMembershipsSchema>

export const GroupsSchema = z
  .intersection(
    z
      .object({
        total_count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [5000],
          })
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [2000],
          })
          .exactOptional(),
        order: z
          .array(
            z
              .object({
                by: z
                  .string()
                  .meta({ description: 'The field to order by.', examples: ['type'] })
                  .exactOptional(),
                direction: z
                  .enum(['ASC', 'DESC'])
                  .meta({
                    description: 'The direction to order by, either ascending or descending.',
                    examples: ['ASC'],
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The order in which a pagination is ordered.' }),
          )
          .meta({
            description:
              'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          })
          .exactOptional(),
      })
      .meta({ description: 'The part of an API response that describes pagination.' }),
    z.object({
      entries: z.array(GroupFullSchema).meta({ description: 'A list of groups.' }).exactOptional(),
    }),
  )
  .meta({ description: 'A list of groups.' })
  .meta({ ref: 'Groups' })

export type Groups = z.infer<typeof GroupsSchema>

export const IntegrationMappingBaseSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'A unique identifier of a folder mapping\n(part of a composite key together\nwith `integration_type`).',
        examples: ['12345'],
      }),
    type: z
      .literal('integration_mapping')
      .meta({ description: 'Mapping type.', examples: ['integration_mapping'] }),
  })
  .meta({ description: 'A base representation of an\nintegration mapping object.' })
  .meta({ ref: 'IntegrationMappingBase' })

export type IntegrationMappingBase = z.infer<typeof IntegrationMappingBaseSchema>

export const IntegrationMappingSlackOptionsSchema = z
  .object({
    is_access_management_disabled: z
      .boolean()
      .meta({
        description:
          'Indicates whether or not channel member\naccess to the underlying box item\nshould be automatically managed.\nDepending on type of channel, access is managed\nthrough creating collaborations or shared links.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({ description: 'The schema for an integration mapping options object for Slack type.' })
  .meta({ ref: 'IntegrationMappingSlackOptions' })

export type IntegrationMappingSlackOptions = z.infer<typeof IntegrationMappingSlackOptionsSchema>

export const UserIntegrationMappingsSchema = z
  .intersection(
    UserBaseSchema,
    z.object({
      name: z
        .string()
        .max(50)
        .meta({ description: 'The display name of this user.', examples: ['Aaron Levie'] })
        .exactOptional(),
      login: z
        .email()
        .meta({
          description: 'The primary email address of this user.',
          examples: ['ceo@example.com'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'A user representation for integration mappings\nAPI purposes. Fields name and login are not required.',
  })
  .meta({ ref: 'UserIntegrationMappings' })

export type UserIntegrationMappings = z.infer<typeof UserIntegrationMappingsSchema>

export const IntegrationMappingPartnerItemSlackSchema = z
  .object({
    type: z
      .literal('channel')
      .meta({ description: 'Type of the mapped item referenced in `id`.', examples: ['channel'] }),
    id: z
      .string()
      .meta({
        description: 'ID of the mapped item (of type referenced in `type`).',
        examples: ['C12378991223'],
      }),
    slack_workspace_id: z
      .string()
      .nullable()
      .meta({
        description:
          'ID of the Slack workspace with which the item is associated. Use this parameter if Box for Slack is installed at a workspace level. Do not use `slack_org_id` at the same time.',
        examples: ['T12352314'],
      })
      .exactOptional(),
    slack_org_id: z
      .string()
      .nullable()
      .meta({
        description:
          'ID of the Slack org with which the item is associated. Use this parameter if Box for Slack is installed at the org level. Do not use `slack_workspace_id` at the same time.',
        examples: ['E1234567'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The schema for an integration mapping mapped item object for type Slack.\n\nDepending if Box for Slack is installed at the org or workspace level,\nprovide **either** `slack_org_id` **or** `slack_workspace_id`.\nDo not use both parameters at the same time.',
  })
  .meta({ ref: 'IntegrationMappingPartnerItemSlack' })

export type IntegrationMappingPartnerItemSlack = z.infer<
  typeof IntegrationMappingPartnerItemSlackSchema
>

export const IntegrationMappingSchema = z
  .intersection(
    IntegrationMappingBaseSchema,
    z.object({
      integration_type: z
        .literal('slack')
        .meta({
          description:
            'Identifies the Box partner app,\nwith which the mapping is associated.\nCurrently only supports Slack.\n(part of the composite key together with `id`).',
          examples: ['slack'],
        })
        .exactOptional(),
      is_manually_created: z
        .boolean()
        .meta({
          description:
            'Identifies whether the mapping has\nbeen manually set\n(as opposed to being automatically created).',
          examples: [true],
        })
        .exactOptional(),
      options: IntegrationMappingSlackOptionsSchema.exactOptional(),
      created_by: UserIntegrationMappingsSchema.meta({
        description: 'An object representing the user who\ncreated the integration mapping.',
      }).exactOptional(),
      modified_by: UserIntegrationMappingsSchema.meta({
        description: 'The user who\nlast modified the integration mapping.',
      }).exactOptional(),
      partner_item: IntegrationMappingPartnerItemSlackSchema.meta({
        description: 'Mapped item object for Slack.',
        examples: [{ id: 'C12378991223', type: 'channel', slack_org_id: 'E1234567' }],
      }).exactOptional(),
      box_item: FolderMiniSchema.meta({
        description:
          'The Box folder, to which the object from the\npartner app domain (referenced in `partner_item_id`) is mapped.',
      }).exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'When the integration mapping object was created.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      modified_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'When the integration mapping object was last modified.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'A Slack specific representation of an integration\nmapping object.' })
  .meta({ ref: 'IntegrationMapping' })

export type IntegrationMapping = z.infer<typeof IntegrationMappingSchema>

export const IntegrationMappingBoxItemSlackSchema = z
  .object({
    type: z
      .literal('folder')
      .meta({ description: 'Type of the mapped item referenced in `id`.', examples: ['folder'] }),
    id: z
      .string()
      .meta({
        description: 'ID of the mapped item (of type referenced in `type`).',
        examples: ['1234567891'],
      }),
  })
  .meta({ description: 'The schema for an integration mapping Box item object for type Slack.' })
  .meta({ ref: 'IntegrationMappingBoxItemSlack' })

export type IntegrationMappingBoxItemSlack = z.infer<typeof IntegrationMappingBoxItemSlackSchema>

export const IntegrationMappingPartnerItemTeamsSchema = z
  .object({
    type: z
      .enum(['channel', 'team'])
      .meta({ description: 'Type of the mapped item referenced in `id`.', examples: ['channel'] }),
    id: z
      .string()
      .meta({
        description: 'ID of the mapped item (of type referenced in `type`).',
        examples: ['19%ABCD-Avgfggkggyftdtfgghjhkhkhh%40thread:tacv2'],
      }),
    tenant_id: z
      .string()
      .meta({
        description: 'ID of the tenant that is registered with Microsoft Teams.',
        examples: ['abcd-defg-1235-7890'],
      }),
  })
  .meta({ description: 'The schema for an integration mapping mapped item object for type Teams.' })
  .meta({ ref: 'IntegrationMappingPartnerItemTeams' })

export type IntegrationMappingPartnerItemTeams = z.infer<
  typeof IntegrationMappingPartnerItemTeamsSchema
>

export const IntegrationMappingPartnerItemTeamsCreateRequestSchema = z
  .object({
    type: z
      .enum(['channel', 'team'])
      .meta({ description: 'Type of the mapped item referenced in `id`.', examples: ['channel'] }),
    id: z
      .string()
      .meta({
        description: 'ID of the mapped item (of type referenced in `type`).',
        examples: ['19%ABCD-Avgfggkggyftdtfgghjhkhkhh%40thread:tacv2'],
      }),
    tenant_id: z
      .string()
      .meta({
        description: 'ID of the tenant that is registered with Microsoft Teams.',
        examples: ['abcd-defg-1235-7890'],
      }),
    team_id: z
      .string()
      .meta({
        description: 'ID of the team that is registered with Microsoft Teams.',
        examples: ['hjgjgjg-bhhj-564a-b643-hghgj685u'],
      }),
  })
  .meta({ description: 'The schema for an integration mapping mapped item object for type Teams.' })
  .meta({ ref: 'IntegrationMappingPartnerItemTeamsCreateRequest' })

export type IntegrationMappingPartnerItemTeamsCreateRequest = z.infer<
  typeof IntegrationMappingPartnerItemTeamsCreateRequestSchema
>

export const IntegrationMappingsSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The part of an API response that describes marker\nbased pagination.',
      }),
    z.object({
      entries: z
        .array(IntegrationMappingSchema)
        .meta({ description: 'A list of integration mappings.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'A list of integration mapping\nobjects.' })
  .meta({ ref: 'IntegrationMappings' })

export type IntegrationMappings = z.infer<typeof IntegrationMappingsSchema>

export const IntegrationMappingSlackCreateRequestSchema = z
  .object({
    partner_item: IntegrationMappingPartnerItemSlackSchema,
    box_item: IntegrationMappingBoxItemSlackSchema,
    options: IntegrationMappingSlackOptionsSchema.exactOptional(),
  })
  .meta({ description: 'A request to create a Slack Integration Mapping object.' })
  .meta({ ref: 'IntegrationMappingSlackCreateRequest' })

export type IntegrationMappingSlackCreateRequest = z.infer<
  typeof IntegrationMappingSlackCreateRequestSchema
>

export const IntegrationMappingTeamsSchema = z
  .intersection(
    IntegrationMappingBaseSchema,
    z.object({
      integration_type: z
        .literal('teams')
        .meta({
          description:
            'Identifies the Box partner app,\nwith which the mapping is associated.\nSupports Slack and Teams.\n(part of the composite key together with `id`).',
          examples: ['teams'],
        })
        .exactOptional(),
      is_overridden_by_manual_mapping: z
        .boolean()
        .meta({
          description:
            'Identifies whether the mapping has\nbeen manually set by the team owner from UI for channels\n(as opposed to being automatically created).',
          examples: [true],
        })
        .exactOptional(),
      partner_item: IntegrationMappingPartnerItemTeamsSchema.meta({
        description: 'Mapped item object for Teams.',
        examples: [
          {
            id: '19%3ABCD-Avgfggkggyftdtfgghjhkhkhh%40thread:tacv2',
            type: 'channel',
            tenant_id: 'E1234567',
            team_id: 'hjgjgjg-bhhj-564a-b643-hghgj685u',
          },
        ],
      }).exactOptional(),
      box_item: z
        .intersection(
          FolderReferenceSchema,
          z
            .any()
            .meta({
              description:
                'The Box folder, to which the object from the\npartner app domain (referenced in `partner_item_id`) is mapped.',
            }),
        )
        .exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'When the integration mapping object was created.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      modified_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'When the integration mapping object was last modified.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'A Microsoft Teams specific representation of an integration\nmapping object.',
  })
  .meta({ ref: 'IntegrationMappingTeams' })

export type IntegrationMappingTeams = z.infer<typeof IntegrationMappingTeamsSchema>

export const IntegrationMappingsTeamsSchema = z
  .object({
    entries: z
      .array(IntegrationMappingTeamsSchema)
      .meta({ description: 'A list of integration mappings.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of integration mapping\nobjects.' })
  .meta({ ref: 'IntegrationMappingsTeams' })

export type IntegrationMappingsTeams = z.infer<typeof IntegrationMappingsTeamsSchema>

export const IntegrationMappingTeamsCreateRequestSchema = z
  .object({
    partner_item: IntegrationMappingPartnerItemTeamsCreateRequestSchema,
    box_item: z.intersection(
      FolderReferenceSchema,
      z
        .any()
        .meta({
          description:
            'The Box folder, to which the object from the\npartner app domain (referenced in `partner_item_id`) is mapped.',
        }),
    ),
  })
  .meta({ description: 'A request to create a Teams Integration Mapping object.' })
  .meta({ ref: 'IntegrationMappingTeamsCreateRequest' })

export type IntegrationMappingTeamsCreateRequest = z.infer<
  typeof IntegrationMappingTeamsCreateRequestSchema
>

export const InviteSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The unique identifier for this invite.', examples: ['11446498'] }),
    type: z
      .literal('invite')
      .meta({ description: 'The value will always be `invite`.', examples: ['invite'] }),
    invited_to: z
      .object({
        id: z
          .string()
          .meta({
            description: 'The unique identifier for this enterprise.',
            examples: ['11446498'],
          })
          .exactOptional(),
        type: z
          .literal('enterprise')
          .meta({ description: 'The value will always be `enterprise`.', examples: ['enterprise'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the enterprise.', examples: ['Acme Inc.'] })
          .exactOptional(),
      })
      .meta({ description: 'A representation of a Box enterprise.' })
      .exactOptional(),
    actionable_by: UserMiniSchema.exactOptional(),
    invited_by: UserMiniSchema.exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the invite.', examples: ['pending'] })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the invite was created.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    modified_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the invite was modified.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    auto_roll_in_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The date and time when the user is added to the enterprise\nautomatically, or `null` if the user has to accept the invite.',
        examples: ['2012-12-26T00:00:00-08:00'],
      })
      .exactOptional(),
    is_auto_roll_in: z
      .boolean()
      .meta({
        description:
          'Whether the user is added to the enterprise automatically, without\nhaving to accept the invite. When `true`, `auto_roll_in_at` contains\nthe date and time of the roll-in.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({ description: 'An invite for a user to an enterprise.' })
  .meta({ ref: 'Invite' })

export type Invite = z.infer<typeof InviteSchema>

export const ItemsOffsetPaginatedSchema = z
  .intersection(
    z
      .object({
        total_count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [5000],
          })
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [2000],
          })
          .exactOptional(),
        order: z
          .array(
            z
              .object({
                by: z
                  .string()
                  .meta({ description: 'The field to order by.', examples: ['type'] })
                  .exactOptional(),
                direction: z
                  .enum(['ASC', 'DESC'])
                  .meta({
                    description: 'The direction to order by, either ascending or descending.',
                    examples: ['ASC'],
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The order in which a pagination is ordered.' }),
          )
          .meta({
            description:
              'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          })
          .exactOptional(),
      })
      .meta({ description: 'The part of an API response that describes pagination.' }),
    z.object({
      entries: z
        .array(ItemSchema)
        .meta({ description: 'The items in this collection.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'A list of files, folders, and web links in\ntheir mini representation.' })
  .meta({ ref: 'ItemsOffsetPaginated' })

export type ItemsOffsetPaginated = z.infer<typeof ItemsOffsetPaginatedSchema>

export const KeywordSkillCardSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The optional date and time this card was created at.',
        examples: ['2018-04-13T13:53:23-07:00'],
      })
      .exactOptional(),
    type: z
      .literal('skill_card')
      .meta({ description: 'The value will always be `skill_card`.', examples: ['skill_card'] }),
    skill_card_type: z
      .literal('keyword')
      .meta({ description: 'The value will always be `keyword`.', examples: ['keyword'] }),
    skill_card_title: z
      .object({
        code: z
          .string()
          .meta({ description: 'An optional identifier for the title.', examples: ['labels'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ description: 'The actual title to show in the UI.', examples: ['Labels'] }),
      })
      .meta({ description: 'The title of the card.' })
      .exactOptional(),
    skill: z
      .object({
        type: z
          .literal('service')
          .meta({ description: 'The value will always be `service`.', examples: ['service'] }),
        id: z
          .string()
          .meta({
            description:
              'A custom identifier that represent the service that\napplied this metadata.',
            examples: ['image-recognition-service'],
          }),
      })
      .meta({ description: 'The service that applied this metadata.' }),
    invocation: z
      .object({
        type: z
          .literal('skill_invocation')
          .meta({
            description: 'The value will always be `skill_invocation`.',
            examples: ['skill_invocation'],
          }),
        id: z
          .string()
          .meta({
            description:
              'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
            examples: ['image-recognition-service-123'],
          }),
      })
      .meta({
        description:
          'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
      }),
    entries: z
      .array(
        z
          .object({
            text: z
              .string()
              .meta({ description: 'The text of the keyword.', examples: ['keyword1'] })
              .exactOptional(),
          })
          .meta({ description: 'An entry in the `entries` attribute of a metadata card.' }),
      )
      .meta({ description: 'A list of entries in the metadata card.' }),
  })
  .meta({ description: 'A skill card that contains a set of keywords.' })
  .meta({ ref: 'KeywordSkillCard' })

export type KeywordSkillCard = z.infer<typeof KeywordSkillCardSchema>

export const LegalHoldPolicySchema = z
  .intersection(
    LegalHoldPolicyMiniSchema,
    z.object({
      policy_name: z
        .string()
        .max(254)
        .meta({ description: 'Name of the legal hold policy.', examples: ['Policy 4'] })
        .exactOptional(),
      description: z
        .string()
        .max(500)
        .meta({
          description:
            'Description of the legal hold policy. Optional\nproperty with a 500 character limit.',
          examples: ['Postman created policy'],
        })
        .exactOptional(),
      status: z
        .enum(['active', 'applying', 'releasing', 'released'])
        .meta({
          description:
            "Possible values:\n* 'active' - the policy is not in a transition state.\n* 'applying' - that the policy is in the process of\n  being applied.\n* 'releasing' - that the process is in the process\n  of being released.\n* 'released' - the policy is no longer active.",
          examples: ['active'],
        })
        .exactOptional(),
      assignment_counts: z
        .object({
          user: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The number of users this policy is applied to with the `access` type assignment.',
              examples: [1],
            })
            .exactOptional(),
          folder: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description: 'The number of folders this policy is applied to.',
              examples: [2],
            })
            .exactOptional(),
          file: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The number of files this policy is applied to.', examples: [3] })
            .exactOptional(),
          file_version: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description: 'The number of file versions this policy is applied to.',
              examples: [4],
            })
            .exactOptional(),
          ownership: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The number of users this policy is applied to with the `ownership` type assignment.',
              examples: [5],
            })
            .exactOptional(),
          interactions: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The number of users this policy is applied to with the `interactions` type assignment.',
              examples: [6],
            })
            .exactOptional(),
          metadata_template: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description: 'The number of metadata templates this policy is applied to.',
              examples: [1],
            })
            .exactOptional(),
        })
        .meta({ description: 'Counts of assignments within a legal hold policy by item type.' })
        .exactOptional(),
      created_by: z
        .intersection(
          UserMiniSchema,
          z.any().meta({ description: 'The user who created the legal hold policy object.' }),
        )
        .exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'When the legal hold policy object was created.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      modified_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'When the legal hold policy object was modified.\nDoes not update when assignments are added or removed.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      deleted_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            "When the policy release request was sent. (Because\nit can take time for a policy to fully delete, this\nisn't quite the same time that the policy is fully deleted).\n\nIf `null`, the policy was not deleted.",
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      filter_started_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'User-specified, optional date filter applies to\nCustodian assignments only.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      filter_ended_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'User-specified, optional date filter applies to\nCustodian assignments only.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      release_notes: z
        .string()
        .max(500)
        .meta({
          description: 'Optional notes about why the policy was created.',
          examples: ['Example'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'Legal Hold Policy information describes the basic\ncharacteristics of the Policy, such as name, description,\nand filter dates.',
  })
  .meta({ ref: 'LegalHoldPolicy' })

export type LegalHoldPolicy = z.infer<typeof LegalHoldPolicySchema>

export const LegalHoldPoliciesSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
        prev_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the previous page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The part of an API response that describes marker\nbased pagination.',
      }),
    z.object({
      entries: z
        .array(LegalHoldPolicySchema)
        .meta({ description: 'A list of legal hold policies.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'A list of legal hold policies.' })
  .meta({ ref: 'LegalHoldPolicies' })

export type LegalHoldPolicies = z.infer<typeof LegalHoldPoliciesSchema>

export const LegalHoldPolicyAssignmentsSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
        prev_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the previous page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The part of an API response that describes marker\nbased pagination.',
      }),
    z.object({
      entries: z
        .array(LegalHoldPolicyAssignmentSchema)
        .meta({ description: 'A list of legal hold\npolicy assignments.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'A list of legal hold policies assignments.' })
  .meta({ ref: 'LegalHoldPolicyAssignments' })

export type LegalHoldPolicyAssignments = z.infer<typeof LegalHoldPolicyAssignmentsSchema>

export const MetadataCascadePolicySchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The ID of the metadata cascade policy object.',
        examples: ['6fd4ff89-8fc1-42cf-8b29-1890dedd26d7'],
      }),
    type: z
      .literal('metadata_cascade_policy')
      .meta({
        description: 'The value will always be `metadata_cascade_policy`.',
        examples: ['metadata_cascade_policy'],
      }),
    owner_enterprise: z
      .object({
        type: z
          .literal('enterprise')
          .meta({ description: 'The value will always be `enterprise`.', examples: ['enterprise'] })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'The ID of the enterprise that owns the policy.',
            examples: ['690678'],
          })
          .exactOptional(),
      })
      .meta({ description: 'The enterprise that owns this policy.' })
      .exactOptional(),
    parent: z
      .object({
        type: z
          .literal('folder')
          .meta({ description: 'The value will always be `folder`.', examples: ['folder'] })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'The ID of the folder the policy is applied to.',
            examples: ['1234567'],
          })
          .exactOptional(),
      })
      .meta({ description: 'Represent the folder the policy is applied to.' })
      .exactOptional(),
    scope: z
      .string()
      .meta({
        description:
          'The scope of the metadata cascade policy can either be `global` or\n`enterprise_*`. The `global` scope is used for policies that are\navailable to any Box enterprise. The `enterprise_*` scope represents\npolicies that have been created within a specific enterprise, where `*`\nwill be the ID of that enterprise.',
        examples: ['enterprise_123456'],
      })
      .exactOptional(),
    templateKey: z
      .string()
      .meta({
        description:
          "The key of the template that is cascaded down to the folder's\nchildren.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: https://developer.box.com/reference/get-metadata-templates-enterprise\n[file]: https://developer.box.com/reference/get-files-id-metadata\n[folder]: https://developer.box.com/reference/get-folders-id-metadata",
        examples: ['productInfo'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A metadata cascade policy automatically applies a metadata template instance\nto all the files and folders within the targeted folder.',
  })
  .meta({ ref: 'MetadataCascadePolicy' })

export type MetadataCascadePolicy = z.infer<typeof MetadataCascadePolicySchema>

export const MetadataCascadePoliciesSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
        prev_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the previous page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The part of an API response that describes marker\nbased pagination.',
      }),
    z.object({
      entries: z
        .array(MetadataCascadePolicySchema)
        .meta({ description: 'A list of metadata cascade policies.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'A list of metadata cascade policies.' })
  .meta({ ref: 'MetadataCascadePolicies' })

export type MetadataCascadePolicies = z.infer<typeof MetadataCascadePoliciesSchema>

export const MetadataErrorSchema = z
  .object({
    code: z
      .string()
      .meta({ description: 'A Box-specific error code.', examples: ['bad_request'] })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'A short message describing the error.',
        examples: [
          'Encountered invalid value for template field key=someKey field type=properties',
        ],
      })
      .exactOptional(),
    request_id: z
      .string()
      .meta({
        description:
          'A unique identifier for this response, which can be used\nwhen contacting Box support.',
        examples: ['abcdef123456'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A generic metadata operation error.' })
  .meta({ ref: 'MetadataError' })

export type MetadataError = z.infer<typeof MetadataErrorSchema>

export const MetadataFieldFilterDateRangeSchema = z
  .object({
    lt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Specifies the (inclusive) upper bound for the metadata field\nvalue. The value of a field must be lower than (`lt`) or\nequal to this value for the search query to match this\ntemplate.',
        examples: ['2017-08-01T00:00:00Z'],
      })
      .exactOptional(),
    gt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Specifies the (inclusive) lower bound for the metadata field\nvalue. The value of a field must be greater than (`gt`) or\nequal to this value for the search query to match this\ntemplate.',
        examples: ['2016-08-01T00:00:00Z'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies which `date` field on the template to filter the search\nresults by, specifying a range of dates that can match.',
  })
  .meta({ ref: 'MetadataFieldFilterDateRange' })

export type MetadataFieldFilterDateRange = z.infer<typeof MetadataFieldFilterDateRangeSchema>

export const MetadataFieldFilterFloatRangeSchema = z
  .object({
    lt: z
      .number()
      .meta({
        description:
          'Specifies the (inclusive) upper bound for the metadata field\nvalue. The value of a field must be lower than (`lt`) or\nequal to this value for the search query to match this\ntemplate.',
        examples: [200000],
      })
      .exactOptional(),
    gt: z
      .number()
      .meta({
        description:
          'Specifies the (inclusive) lower bound for the metadata field\nvalue. The value of a field must be greater than (`gt`) or\nequal to this value for the search query to match this\ntemplate.',
        examples: [100000],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies which `float` field on the template to filter the search\nresults by, specifying a range of values that can match.',
  })
  .meta({ ref: 'MetadataFieldFilterFloatRange' })

export type MetadataFieldFilterFloatRange = z.infer<typeof MetadataFieldFilterFloatRangeSchema>

export const MetadataFilterValueSchema = z
  .xor([
    z.string(),
    z.number(),
    z
      .array(z.string())
      .meta({
        description:
          'Specifies the values to match for a `multiSelect` metadata\nfield. When performing a search, the query will essentially\nperform an `OR` operation to match any template where any of\nthe provided values match this field.',
        examples: [['online', 'enterprise']],
      }),
    MetadataFieldFilterFloatRangeSchema,
    MetadataFieldFilterDateRangeSchema,
  ])
  .meta({ description: 'A value of metadata filter.' })
  .meta({ ref: 'MetadataFilterValue' })

export type MetadataFilterValue = z.infer<typeof MetadataFilterValueSchema>

export const MetadataFilterSchema = z
  .object({
    scope: z
      .enum(['global', 'enterprise', 'enterprise_{enterprise_id}'])
      .meta({
        description:
          'Specifies the scope of the template to filter search results by.\n\nThis will be `enterprise_{enterprise_id}` for templates defined\nfor use in this enterprise, and `global` for general templates\nthat are available to all enterprises using Box.',
        examples: ['enterprise'],
      })
      .exactOptional(),
    templateKey: z
      .string()
      .meta({
        description:
          "The key of the template used to filter search results.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: https://developer.box.com/reference/get-metadata-templates-enterprise\n[file]: https://developer.box.com/reference/get-files-id-metadata\n[folder]: https://developer.box.com/reference/get-folders-id-metadata",
        examples: ['contract'],
      })
      .exactOptional(),
    filters: z
      .record(
        z.string(),
        z.intersection(
          z.intersection(MetadataFilterValueSchema, z.any().meta({ examples: ['online'] })),
          z.any(),
        ),
      )
      .meta({
        description:
          'Specifies which fields on the template to filter the search\nresults by. When more than one field is specified, the query\nperforms a logical `AND` to ensure that the instance of the\ntemplate matches each of the fields specified.',
        examples: [{ category: 'online' }],
      })
      .exactOptional(),
  })
  .meta({ description: 'A metadata template used to filter the search results.' })
  .meta({ ref: 'MetadataFilter' })

export type MetadataFilter = z.infer<typeof MetadataFilterSchema>

export const MetadataInstanceValueSchema = z
  .xor([z.string(), z.int(), z.float32(), z.array(z.string())])
  .meta({
    description:
      'The value to be set or tested.\n\nRequired for `add`, `replace`, and `test` operations. For `add`,\nif the value exists already the previous value will be overwritten\nby the new value. For `replace`, the value must exist before\nreplacing.\n\nFor `test`, the existing value at the `path` location must match\nthe specified value.',
    examples: ['reviewed'],
  })
  .meta({ ref: 'MetadataInstanceValue' })

export type MetadataInstanceValue = z.infer<typeof MetadataInstanceValueSchema>

export const MetadataQuerySchema = z
  .object({
    from: z
      .string()
      .meta({
        description:
          'Specifies the template used in the query. Must be in the form\n`scope.templateKey`. Not all templates can be used in this field,\nmost notably the built-in, Box-provided classification templates\ncan not be used in a query.',
        examples: ['enterprise_123456.someTemplate'],
      }),
    query: z
      .string()
      .meta({
        description:
          'The query to perform. A query is a logical expression that is very similar\nto a SQL `SELECT` statement. Values in the search query can be turned into\nparameters specified in the `query_param` arguments list to prevent having\nto manually insert search values into the query string.\n\nFor example, a value of `:amount` would represent the `amount` value in\n`query_params` object.',
        examples: ['value >= :amount'],
      })
      .exactOptional(),
    query_params: z
      .record(
        z.string(),
        z.intersection(
          z.intersection(
            z.any(),
            z
              .any()
              .meta({
                description:
                  'The value for the argument being used in the metadata search.\n\nThe type of this parameter must match the type of the corresponding\nmetadata template field.',
              }),
          ),
          z.any().meta({ examples: ['100'] }),
        ),
      )
      .meta({
        description:
          'Set of arguments corresponding to the parameters specified in the\n`query`. The type of each parameter used in the `query_params` must match\nthe type of the corresponding metadata template field.',
        examples: [{ amount: '100' }],
      })
      .exactOptional(),
    ancestor_folder_id: z
      .string()
      .meta({
        description:
          'The ID of the folder that you are restricting the query to. A\nvalue of zero will return results from all folders you have access\nto. A non-zero value will only return results found in the folder\ncorresponding to the ID or in any of its subfolders.',
        examples: ['0'],
      }),
    order_by: z
      .array(
        z
          .object({
            field_key: z
              .string()
              .meta({
                description:
                  'The metadata template field to order by.\n\nThe `field_key` represents the `key` value of a field from the\nmetadata template being searched for.',
                examples: ['amount'],
              })
              .exactOptional(),
            direction: z
              .enum(['ASC', 'DESC', 'asc', 'desc'])
              .meta({
                description:
                  'The direction to order by, either ascending or descending.\n\nThe `ordering` direction must be the same for each item in the\narray.',
                examples: ['asc'],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'An object representing one of the metadata template fields to sort the\nmetadata query results by.',
          }),
      )
      .meta({
        description:
          'A list of template fields and directions to sort the metadata query\nresults by.\n\nThe ordering `direction` must be the same for each item in the array.',
      })
      .exactOptional(),
    limit: z
      .int()
      .min(0)
      .max(100)
      .default(100)
      .meta({
        description:
          'A value between 0 and 100 that indicates the maximum number of results\nto return for a single request. This only specifies a maximum\nboundary and will not guarantee the minimum number of results\nreturned.',
        examples: [50],
      })
      .exactOptional(),
    marker: z
      .string()
      .meta({
        description: 'Marker to use for requesting the next page.',
        examples: [
          'AAAAAmVYB1FWec8GH6yWu2nwmanfMh07IyYInaa7DZDYjgO1H4KoLW29vPlLY173OKsci6h6xGh61gG73gnaxoS+o0BbI1/h6le6cikjlupVhASwJ2Cj0tOD9wlnrUMHHw3/ISf+uuACzrOMhN6d5fYrbidPzS6MdhJOejuYlvsg4tcBYzjauP3+VU51p77HFAIuObnJT0ff',
        ],
      })
      .exactOptional(),
    fields: z
      .array(z.string())
      .meta({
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
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Create a search using SQL-like syntax to return items that match specific\nmetadata.',
  })
  .meta({ ref: 'MetadataQuery' })

export type MetadataQuery = z.infer<typeof MetadataQuerySchema>

export const MetadataQueryResultItemSchema = z
  .xor([FileFullSchema, FolderFullSchema])
  .meta({ description: 'The mini representation of a file or folder.' })
  .meta({ ref: 'MetadataQueryResultItem' })

export type MetadataQueryResultItem = z.infer<typeof MetadataQueryResultItemSchema>

export const MetadataQueryResultsSchema = z
  .object({
    entries: z
      .array(MetadataQueryResultItemSchema)
      .meta({
        description:
          'The mini representation of the files and folders that match the search\nterms.\n\nBy default, this endpoint returns only the most basic info about the\nitems. To get additional fields for each item, including any of the\nmetadata, use the `fields` attribute in the query.',
      })
      .exactOptional(),
    limit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .default(100n)
      .meta({
        description:
          'The limit that was used for this search. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
        examples: [100],
      })
      .exactOptional(),
    next_marker: z
      .string()
      .meta({
        description: 'The marker for the start of the next page of results.',
        examples: [
          '0!-M7487OpVfBTNBV-XsQjU50gQFlbFFu5nArMWD7Ck61GH_Qo40M1S2xN5zWZPBzEjaQS1SOjJiQoo5BsXEl1bCVLRZ2pTqo4SKp9tyqzWQK2L51KR_nC1EgF5I_TJSFw7uO2Bx4HweGETOjh5_2oPSWw5iMkM-OvGApeR0lGFO48FDKoyzJyLgz5aogxoKd8VE09CesOOnTnmZvrW0puylDc-hFjY5YLmWFBKox3SOWiSDwKFkmZGNHyjEzza1nSwbZg6CYsAdGsDwGJhuCeTNsFzP5Mo5qx9wMloS0lSPuf2CcBInbIJzl2CKlXF3FvqhANttpm2nzdBTQRSoJyJnjVBpf4Q_HjV2eb4KIZBBlLy067UCVdv2AAWQFd5E2i6s1YiGRTtgMEZntOSUYD4IYLMWWm5Ra7ke_SP32SL3GSjbBQYIyCVQ..',
        ],
      })
      .exactOptional(),
  })
  .meta({ description: 'A page of files and folders that matched the metadata query.' })
  .meta({ ref: 'MetadataQueryResults' })

export type MetadataQueryResults = z.infer<typeof MetadataQueryResultsSchema>

export const MetadatasSchema = z
  .object({
    entries: z
      .array(MetadataSchema)
      .meta({ description: 'A list of metadata instances, as applied to this file or folder.' })
      .exactOptional(),
    limit: z
      .int()
      .meta({ description: 'The limit that was used for this page of results.', examples: [100] })
      .exactOptional(),
  })
  .meta({ description: 'A list of metadata instances that have been applied to a file or folder.' })
  .meta({ ref: 'Metadatas' })

export type Metadatas = z.infer<typeof MetadatasSchema>

export const MetadataTaxonomyLevelSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description: 'The display name of the level as it is shown to the user.',
        examples: ['Continent'],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'A description of the level.', examples: ['Continent'] })
      .exactOptional(),
    level: z
      .int32()
      .meta({
        description:
          'An index of the level within the taxonomy. Levels are indexed starting from 1.',
        examples: [1],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A level in the metadata taxonomy represents a hierarchical category \nwithin the taxonomy structure.',
  })
  .meta({ ref: 'MetadataTaxonomyLevel' })

export type MetadataTaxonomyLevel = z.infer<typeof MetadataTaxonomyLevelSchema>

export const MetadataTaxonomySchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'A unique identifier of the metadata taxonomy.',
        examples: ['822227e0-47a5-921b-88a8-494760b2e6d2'],
      }),
    key: z
      .string()
      .regex(/^[a-zA-Z_][-a-zA-Z0-9_]*$/)
      .max(256)
      .meta({
        description:
          'A unique identifier of the metadata taxonomy. The identifier must be unique within \nthe namespace to which it belongs.',
        examples: ['geography'],
      })
      .exactOptional(),
    displayName: z
      .string()
      .max(4096)
      .meta({
        description:
          'The display name of the metadata taxonomy. This can be seen in the Box web app.',
        examples: ['Geography'],
      }),
    namespace: z
      .string()
      .max(4096)
      .meta({
        description: 'A namespace that the metadata taxonomy is associated with.',
        examples: ['enterprise_123456'],
      }),
    levels: z
      .array(MetadataTaxonomyLevelSchema)
      .meta({ description: 'Levels of the metadata taxonomy.' })
      .exactOptional(),
  })
  .meta({ description: 'A taxonomy object for metadata that can be used in metadata templates.' })
  .meta({ ref: 'MetadataTaxonomy' })

export type MetadataTaxonomy = z.infer<typeof MetadataTaxonomySchema>

export const MetadataTaxonomiesSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
        prev_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the previous page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The part of an API response that describes marker\nbased pagination.',
      }),
    z.object({
      entries: z
        .array(MetadataTaxonomySchema)
        .meta({ description: 'A list of metadata taxonomies.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'A list of metadata taxonomies.' })
  .meta({ ref: 'MetadataTaxonomies' })

export type MetadataTaxonomies = z.infer<typeof MetadataTaxonomiesSchema>

export const MetadataTaxonomyAncestorSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'A unique identifier of the metadata taxonomy node.',
        examples: ['14d3d433-c77f-49c5-b146-9dea370f6e32'],
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description: 'The display name of the metadata taxonomy node.',
        examples: ['France'],
      })
      .exactOptional(),
    level: z
      .int()
      .meta({ description: 'An index of the level to which the node belongs.', examples: [2] })
      .exactOptional(),
  })
  .meta({ description: 'A node object in the metadata taxonomy that represents an ancestor.' })
  .meta({ ref: 'MetadataTaxonomyAncestor' })

export type MetadataTaxonomyAncestor = z.infer<typeof MetadataTaxonomyAncestorSchema>

export const MetadataTaxonomyLevelsSchema = z
  .object({
    entries: z
      .array(MetadataTaxonomyLevelSchema)
      .meta({ description: 'An array of all taxonomy levels.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Levels in the metadata taxonomy represent hierarchical \ncategories within the taxonomy structure.',
  })
  .meta({ ref: 'MetadataTaxonomyLevels' })

export type MetadataTaxonomyLevels = z.infer<typeof MetadataTaxonomyLevelsSchema>

export const MetadataTaxonomyNodeSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'A unique identifier of the metadata taxonomy node.',
        examples: ['14d3d433-c77f-49c5-b146-9dea370f6e32'],
      }),
    displayName: z
      .string()
      .meta({
        description: 'The display name of the metadata taxonomy node.',
        examples: ['France'],
      }),
    level: z
      .int()
      .meta({ description: 'An index of the level to which the node belongs.', examples: [2] }),
    parentId: z
      .string()
      .meta({
        description: 'The identifier of the parent node.',
        examples: ['99df4513-7102-4896-8228-94635ee9d330'],
      })
      .exactOptional(),
    nodePath: z
      .array(z.string())
      .meta({
        description:
          'An array of identifiers for all ancestor nodes.  \nNot returned for root-level nodes.',
        examples: [['99df4513-7102-4896-8228-94635ee9d330']],
      })
      .exactOptional(),
    ancestors: z
      .array(MetadataTaxonomyAncestorSchema)
      .meta({
        description:
          'An array of objects for all ancestor nodes.  \nNot returned for root-level nodes.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'A node object for metadata taxonomy that can be used in metadata templates.',
  })
  .meta({ ref: 'MetadataTaxonomyNode' })

export type MetadataTaxonomyNode = z.infer<typeof MetadataTaxonomyNodeSchema>

export const MetadataTaxonomyNodesSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
        prev_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the previous page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The part of an API response that describes marker\nbased pagination.',
      }),
    z.object({
      entries: z
        .array(MetadataTaxonomyNodeSchema)
        .meta({ description: 'A list of metadata taxonomy nodes.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'A list of metadata taxonomy nodes.' })
  .meta({ ref: 'MetadataTaxonomyNodes' })

export type MetadataTaxonomyNodes = z.infer<typeof MetadataTaxonomyNodesSchema>

export const MetadataTemplateSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The ID of the metadata template.',
        examples: ['58063d82-4128-7b43-bba9-92f706befcdf'],
      }),
    type: z
      .literal('metadata_template')
      .meta({
        description: 'The value will always be `metadata_template`.',
        examples: ['metadata_template'],
      }),
    scope: z
      .string()
      .meta({
        description:
          'The scope of the metadata template can either be `global` or\n`enterprise_*`. The `global` scope is used for templates that are\navailable to any Box enterprise. The `enterprise_*` scope represents\ntemplates that have been created within a specific enterprise, where `*`\nwill be the ID of that enterprise.',
        examples: ['enterprise_123456'],
      })
      .exactOptional(),
    templateKey: z
      .string()
      .regex(/^[a-zA-Z_][-a-zA-Z0-9_]*$/)
      .max(64)
      .meta({
        description:
          'A unique identifier for the template. This identifier is unique across\nthe `scope` of the enterprise to which the metadata template is being\napplied, yet is not necessarily unique across different enterprises.',
        examples: ['productInfo'],
      })
      .exactOptional(),
    displayName: z
      .string()
      .max(4096)
      .meta({
        description:
          'The display name of the template. This can be seen in the Box web app\nand mobile apps.',
        examples: ['Product Info'],
      })
      .exactOptional(),
    hidden: z
      .boolean()
      .meta({
        description:
          'Defines if this template is visible in the Box web app UI, or if\nit is purely intended for usage through the API.',
        examples: [true],
      })
      .exactOptional(),
    fields: z
      .array(
        z
          .intersection(
            z
              .object({
                type: z
                  .enum(['string', 'float', 'date', 'enum', 'multiSelect', 'taxonomy', 'integer'])
                  .meta({
                    description:
                      'The type of field. The basic fields are a `string` field for text, a\n`float` field for numbers, and a `date` fields to present the user with a\ndate-time picker.\n\nAdditionally, metadata templates support an `enum` field for a basic list\nof items, and `multiSelect` field for a similar list of items where the\nuser can select more than one value.\n\nMetadata taxonomies are also supported as a `taxonomy` field type \nwith a specific set of additional properties, which describe its structure.\n\n**Note**: The `integer` value is deprecated.\nIt is still present in the response,\nbut cannot be used in the POST request.',
                    examples: ['string'],
                  }),
                key: z
                  .string()
                  .max(256)
                  .meta({
                    description:
                      'A unique identifier for the field. The identifier must\nbe unique within the template to which it belongs.',
                    examples: ['category'],
                  }),
                displayName: z
                  .string()
                  .max(4096)
                  .meta({
                    description:
                      'The display name of the field as it is shown to the user in the web and\nmobile apps.',
                    examples: ['Category'],
                  }),
                description: z
                  .string()
                  .max(4096)
                  .meta({
                    description: 'A description of the field. This is not shown to the user.',
                    examples: ['The category'],
                  })
                  .exactOptional(),
                hidden: z
                  .boolean()
                  .meta({
                    description:
                      'Whether this field is hidden in the UI for the user and can only be set\nthrough the API instead.',
                    examples: [true],
                  })
                  .exactOptional(),
                options: z
                  .array(
                    z
                      .object({
                        key: z
                          .string()
                          .meta({
                            description:
                              'The text value of the option. This represents both the display name of the\noption and the internal key used when updating templates.',
                            examples: ['Category 1'],
                          }),
                      })
                      .meta({
                        description:
                          'An option for a Metadata Template Field.\n\nOptions only need to be provided for fields of type `enum` and `multiSelect`.\nOptions represent the value(s) a user can select for the field either through\nthe UI or through the API.',
                      }),
                  )
                  .meta({
                    description:
                      'A list of options for this field. This is used in combination with the\n`enum` and `multiSelect` field types.',
                  })
                  .exactOptional(),
                taxonomyKey: z
                  .string()
                  .meta({
                    description:
                      'The unique key of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
                    examples: ['locationTaxonomy'],
                  })
                  .exactOptional(),
                taxonomyId: z
                  .string()
                  .meta({
                    description:
                      'The unique ID of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
                    examples: ['05ece6d7-fec4-4d3f-bfd2-36fd4dddea97'],
                  })
                  .exactOptional(),
                namespace: z
                  .string()
                  .meta({
                    description:
                      'The namespace of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
                    examples: ['enterprise_123456'],
                  })
                  .exactOptional(),
                optionsRules: z
                  .object({
                    multiSelect: z
                      .boolean()
                      .meta({
                        description: 'Whether to allow users to select multiple values.',
                        examples: [true],
                      })
                      .exactOptional(),
                    selectableLevels: z
                      .array(z.int())
                      .meta({
                        description:
                          'An array of integers defining which levels of the taxonomy are\nselectable by users.',
                        examples: [[1, 2]],
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'An object defining additional rules for the options of the taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'A field within a metadata template. Fields can be a basic text, date, or\nnumber field, a list of options, or a taxonomy.',
              }),
            z.object({
              id: z
                .string()
                .meta({
                  description: 'The unique ID of the metadata template field.',
                  examples: ['822227e0-47a5-921b-88a8-494760b2e6d2'],
                })
                .exactOptional(),
              options: z
                .array(
                  z
                    .intersection(
                      z
                        .object({
                          key: z
                            .string()
                            .meta({
                              description:
                                'The text value of the option. This represents both the display name of the\noption and the internal key used when updating templates.',
                              examples: ['Category 1'],
                            }),
                        })
                        .meta({
                          description:
                            'An option for a Metadata Template Field.\n\nOptions only need to be provided for fields of type `enum` and `multiSelect`.\nOptions represent the value(s) a user can select for the field either through\nthe UI or through the API.',
                        }),
                      z.object({
                        id: z
                          .string()
                          .meta({
                            description: 'The internal unique identifier of the option.',
                            examples: ['45dc2849-a4a7-40a9-a751-4a699a589190'],
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({
                      description:
                        'An option for a Metadata Template Field.\n\nOptions are only present for fields of type `enum` and\n`multiSelect`. Options represent the value(s) a user can\nselect for the field either through the UI or through the API.',
                    }),
                )
                .meta({
                  description:
                    'A list of options for this field. This is used in combination\nwith the `enum` and `multiSelect` field types.',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'A field within a metadata template. Fields can be a basic text, date, or\nnumber field, or a list of options.',
          }),
      )
      .meta({
        description:
          'An ordered list of template fields which are part of the template. Each\nfield can be a regular text field, date field, number field, as well as a\nsingle or multi-select list.',
      })
      .exactOptional(),
    copyInstanceOnItemCopy: z
      .boolean()
      .meta({
        description: 'Whether or not to include the metadata when a file or folder is copied.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({ description: 'A template for metadata that can be applied to files and folders.' })
  .meta({ ref: 'MetadataTemplate' })

export type MetadataTemplate = z.infer<typeof MetadataTemplateSchema>

export const MetadataTemplatesSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
        prev_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the previous page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The part of an API response that describes marker\nbased pagination.',
      }),
    z.object({
      entries: z
        .array(MetadataTemplateSchema)
        .meta({ description: 'A list of metadata templates.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'A list of metadata templates.' })
  .meta({ ref: 'MetadataTemplates' })

export type MetadataTemplates = z.infer<typeof MetadataTemplatesSchema>

export const OAuth2ErrorSchema = z
  .object({
    error: z
      .string()
      .meta({ description: 'The type of the error returned.', examples: ['invalid_client'] })
      .exactOptional(),
    error_description: z
      .string()
      .meta({
        description: 'The type of the error returned.',
        examples: ['The client credentials are not valid'],
      })
      .exactOptional(),
  })
  .meta({ description: 'An OAuth 2.0 error.' })
  .meta({ ref: 'OAuth2Error' })

export type OAuth2Error = z.infer<typeof OAuth2ErrorSchema>

export const RoleVariableSchema = z
  .object({
    type: z.literal('variable').meta({ description: 'Role object type.', examples: ['variable'] }),
    variable_type: z
      .literal('collaborator_role')
      .meta({
        description: 'The variable type used\nby the object.',
        examples: ['collaborator_role'],
      }),
    variable_value: z.intersection(
      z
        .enum([
          'editor',
          'viewer',
          'previewer',
          'uploader',
          'previewer uploader',
          'viewer uploader',
          'co-owner',
        ])
        .meta({ description: 'The level of access granted.', examples: ['editor'] }),
      z.any().meta({ description: 'Variable values you can use\nfor the role parameter.' }),
    ),
  })
  .meta({
    description: 'Determines if the\nworkflow outcome\naffects a specific\ncollaborator role.',
  })
  .meta({ ref: 'RoleVariable' })

export type RoleVariable = z.infer<typeof RoleVariableSchema>

export const OutcomeSchema = z
  .object({
    id: z.string().meta({ description: 'ID of a specific outcome.', examples: ['17363629'] }),
    collaborators: z
      .intersection(
        CollaboratorVariableSchema,
        z.any().meta({ description: 'Lists collaborators\naffected by the workflow\nresult.' }),
      )
      .exactOptional(),
    completion_rule: z
      .intersection(
        CompletionRuleVariableSchema,
        z
          .any()
          .meta({
            description: 'Determines\nif an action should be completed\nby all or any assignees.',
          }),
      )
      .exactOptional(),
    file_collaborator_role: z
      .intersection(
        RoleVariableSchema,
        z
          .any()
          .meta({
            description:
              'Determines if the\nworkflow outcome for\na file\naffects a specific\ncollaborator role.',
          }),
      )
      .exactOptional(),
    task_collaborators: z
      .intersection(
        CollaboratorVariableSchema,
        z
          .any()
          .meta({ description: 'Lists collaborators\naffected by the task workflow\nresult.' }),
      )
      .exactOptional(),
    role: z
      .intersection(
        RoleVariableSchema,
        z
          .any()
          .meta({
            description:
              'Determines if the\nworkflow outcome\naffects a specific\ncollaborator role.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An instance of an outcome.' })
  .meta({ ref: 'Outcome' })

export type Outcome = z.infer<typeof OutcomeSchema>

export const PostOAuth2RevokeSchema = z
  .looseObject({
    client_id: z
      .string()
      .meta({
        description: 'The Client ID of the application requesting to revoke the\naccess token.',
        examples: ['ly1nj6n11vionaie65emwzk575hnnmrk'],
      })
      .exactOptional(),
    client_secret: z
      .string()
      .meta({
        description: 'The client secret of the application requesting to revoke\nan access token.',
        examples: ['hOzsTeFlT6ko0dme22uGbQal04SBPYc1'],
      })
      .exactOptional(),
    token: z
      .string()
      .meta({
        description: 'The access token to revoke.',
        examples: ['n22JPxrh18m4Y0wIZPIqYZK7VRrsMTWW'],
      })
      .exactOptional(),
  })
  .refine((val) => ['grant_type'].every((key) => key in val))
  .meta({ description: 'A request to revoke an OAuth 2.0 token.' })
  .meta({ ref: 'PostOAuth2Revoke' })

export type PostOAuth2Revoke = z.infer<typeof PostOAuth2RevokeSchema>

export const PostOAuth2TokenSchema = z
  .object({
    grant_type: z
      .enum([
        'authorization_code',
        'refresh_token',
        'client_credentials',
        'urn:ietf:params:oauth:grant-type:jwt-bearer',
        'urn:ietf:params:oauth:grant-type:token-exchange',
      ])
      .meta({
        description:
          'The type of request being made, either using a client-side obtained\nauthorization code, a refresh token, a JWT assertion, client credentials\ngrant or another access token for the purpose of downscoping a token.',
        examples: ['authorization_code'],
      }),
    client_id: z
      .string()
      .meta({
        description:
          'The Client ID of the application requesting an access token.\n\nUsed in combination with `authorization_code`, `client_credentials`, or\n`urn:ietf:params:oauth:grant-type:jwt-bearer` as the `grant_type`.',
        examples: ['ly1nj6n11vionaie65emwzk575hnnmrk'],
      })
      .exactOptional(),
    client_secret: z
      .string()
      .meta({
        description:
          'The client secret of the application requesting an access token.\n\nUsed in combination with `authorization_code`, `client_credentials`, or\n`urn:ietf:params:oauth:grant-type:jwt-bearer` as the `grant_type`.',
        examples: ['hOzsTeFlT6ko0dme22uGbQal04SBPYc1'],
      })
      .exactOptional(),
    code: z
      .string()
      .meta({
        description:
          'The client-side authorization code passed to your application by\nBox in the browser redirect after the user has successfully\ngranted your application permission to make API calls on their\nbehalf.\n\nUsed in combination with `authorization_code` as the `grant_type`.',
        examples: ['n22JPxrh18m4Y0wIZPIqYZK7VRrsMTWW'],
      })
      .exactOptional(),
    refresh_token: z
      .string()
      .meta({
        description:
          'A refresh token used to get a new access token with.\n\nUsed in combination with `refresh_token` as the `grant_type`.',
        examples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
      })
      .exactOptional(),
    assertion: z
      .jwt()
      .meta({
        description:
          'A JWT assertion for which to request a new access token.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:jwt-bearer`\nas the `grant_type`.',
        examples: ['xxxxx.yyyyy.zzzzz'],
      })
      .exactOptional(),
    subject_token: z
      .string()
      .meta({
        description:
          'The token to exchange for a downscoped token. This can be a regular\naccess token, a JWT assertion, or an app token.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
        examples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
      })
      .exactOptional(),
    subject_token_type: z
      .literal('urn:ietf:params:oauth:token-type:access_token')
      .meta({
        description:
          'The type of `subject_token` passed in.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
        examples: ['urn:ietf:params:oauth:token-type:access_token'],
      })
      .exactOptional(),
    actor_token: z
      .string()
      .meta({
        description:
          'The token used to create an annotator token.\nThis is a JWT assertion.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
        examples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
      })
      .exactOptional(),
    actor_token_type: z
      .literal('urn:ietf:params:oauth:token-type:id_token')
      .meta({
        description:
          'The type of `actor_token` passed in.\n\nUsed in combination with `urn:ietf:params:oauth:grant-type:token-exchange`\nas the `grant_type`.',
        examples: ['urn:ietf:params:oauth:token-type:id_token'],
      })
      .exactOptional(),
    scope: z
      .string()
      .meta({
        description:
          'The space-delimited list of scopes that you want apply to the\nnew access token.\n\nThe `subject_token` will need to have all of these scopes or\nthe call will error with **401 Unauthorized**..',
        examples: ['item_upload item_preview base_explorer'],
      })
      .exactOptional(),
    resource: z
      .url()
      .meta({
        description: 'Full URL for the file that the token should be generated for.',
        examples: ['https://api.box.com/2.0/files/123456'],
      })
      .exactOptional(),
    box_subject_type: z
      .enum(['enterprise', 'user'])
      .meta({
        description: 'Used in combination with `client_credentials` as the `grant_type`.',
        examples: ['enterprise'],
      })
      .exactOptional(),
    box_subject_id: z
      .string()
      .meta({
        description:
          'Used in combination with `client_credentials` as the `grant_type`.\nValue is determined by `box_subject_type`. If `user` use user ID and if\n`enterprise` use enterprise ID.',
        examples: ['123456789'],
      })
      .exactOptional(),
    box_shared_link: z
      .url()
      .meta({
        description:
          'Full URL of the shared link on the file or folder\nthat the token should be generated for.',
        examples: ['https://cloud.box.com/s/123456'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A request for a new OAuth 2.0 token.' })
  .meta({ ref: 'PostOAuth2Token' })

export type PostOAuth2Token = z.infer<typeof PostOAuth2TokenSchema>

export const PostOAuth2TokenRefreshAccessTokenSchema = z
  .object({
    grant_type: z
      .literal('refresh_token')
      .meta({
        description: 'The type of request being made, in this case a refresh request.',
        examples: ['refresh_token'],
      }),
    client_id: z
      .string()
      .meta({
        description: 'The client ID of the application requesting to refresh the token.',
        examples: ['ly1nj6n11vionaie65emwzk575hnnmrk'],
      }),
    client_secret: z
      .string()
      .meta({
        description: 'The client secret of the application requesting to refresh the token.',
        examples: ['hOzsTeFlT6ko0dme22uGbQal04SBPYc1'],
      }),
    refresh_token: z
      .string()
      .meta({
        description: 'The refresh token to refresh.',
        examples: ['c3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQ'],
      }),
  })
  .meta({
    description:
      'A request to refresh an Access Token. Use this API to refresh an expired\nAccess Token using a valid Refresh Token.',
  })
  .meta({ ref: 'PostOAuth2Token--RefreshAccessToken' })

export type PostOAuth2TokenRefreshAccessToken = z.infer<
  typeof PostOAuth2TokenRefreshAccessTokenSchema
>

export const RealtimeServerSchema = z
  .object({
    type: z
      .string()
      .meta({
        description: 'The value will always be `realtime_server`.',
        examples: ['realtime_server'],
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'The URL for the server.',
        examples: [
          'http://2.realtime.services.box.net/subscribe?channel=cc807c9c4869ffb1c81a&stream_type=all',
        ],
      })
      .exactOptional(),
    ttl: z
      .string()
      .meta({
        description: 'The time in minutes for which this server is available.',
        examples: ['10'],
      })
      .exactOptional(),
    max_retries: z
      .string()
      .meta({
        description:
          'The maximum number of retries this server will\nallow before a new long poll should be started by\ngetting a [new list of server](https://developer.box.com/reference/options-events).',
        examples: ['10'],
      })
      .exactOptional(),
    retry_timeout: z
      .int()
      .meta({
        description:
          'The maximum number of seconds without a response\nafter which you should retry the long poll connection.\n\nThis helps to overcome network issues where the long\npoll looks to be working but no packages are coming\nthrough.',
        examples: [610],
      })
      .exactOptional(),
  })
  .meta({ description: 'A real-time server that can be used for\nlong polling user events.' })
  .meta({ ref: 'RealtimeServer' })

export type RealtimeServer = z.infer<typeof RealtimeServerSchema>

export const RealtimeServersSchema = z
  .object({
    chunk_size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of items in this response.', examples: [1] })
      .exactOptional(),
    entries: z
      .array(RealtimeServerSchema)
      .meta({ description: 'A list of real-time servers.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of real-time servers that can\nbe used for long-polling.' })
  .meta({ ref: 'RealtimeServers' })

export type RealtimeServers = z.infer<typeof RealtimeServersSchema>

export const RecentItemResourceSchema = z
  .xor([FileFullSchema, FolderFullSchema, WebLinkSchema])
  .meta({
    description: 'A recently accessed item resource. This can be a file, folder, or web link.',
  })
  .meta({ ref: 'RecentItemResource' })

export type RecentItemResource = z.infer<typeof RecentItemResourceSchema>

export const RecentItemSchema = z
  .object({
    type: z
      .string()
      .meta({ description: 'The value will always be `recent_item`.', examples: ['recent_item'] })
      .exactOptional(),
    item: z
      .intersection(
        RecentItemResourceSchema,
        z.any().meta({ description: 'The item that was recently accessed.' }),
      )
      .exactOptional(),
    interaction_type: z
      .enum(['item_preview', 'item_upload', 'item_comment', 'item_open', 'item_modify'])
      .meta({
        description: 'The most recent type of access the user performed on\nthe item.',
        examples: ['item_preview'],
      })
      .exactOptional(),
    interacted_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time of the most recent interaction.',
        examples: ['2018-04-13T13:53:23-07:00'],
      })
      .exactOptional(),
    interaction_shared_link: z
      .string()
      .meta({
        description:
          'If the item was accessed through a shared link it will appear here,\notherwise this will be null.',
        examples: ['https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A recent item accessed by a user.' })
  .meta({ ref: 'RecentItem' })

export type RecentItem = z.infer<typeof RecentItemSchema>

export const RecentItemsSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
        prev_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the previous page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The part of an API response that describes marker\nbased pagination.',
      }),
    z.object({
      entries: z
        .array(RecentItemSchema)
        .meta({ description: 'A list of recent items.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'A list of recent items.' })
  .meta({ ref: 'RecentItems' })

export type RecentItems = z.infer<typeof RecentItemsSchema>

export const RetentionPolicySchema = z
  .intersection(
    RetentionPolicyMiniSchema,
    z.object({
      description: z
        .string()
        .meta({
          description: 'The additional text description of the retention policy.',
          examples: ['Policy to retain all reports for at least one month'],
        })
        .exactOptional(),
      policy_type: z
        .enum(['finite', 'indefinite'])
        .meta({
          description:
            'The type of the retention policy. A retention\npolicy type can either be `finite`, where a\nspecific amount of time to retain the content is known\nupfront, or `indefinite`, where the amount of time\nto retain the content is still unknown.',
          examples: ['finite'],
        })
        .exactOptional(),
      retention_type: z
        .enum(['modifiable', 'non_modifiable'])
        .meta({
          description:
            'Specifies the retention type:\n\n* `modifiable`: You can modify the retention policy. For example,\n you can add or remove folders, shorten or lengthen\n the policy duration, or delete the assignment.\n Use this type if your retention policy\n is not related to any regulatory purposes.\n\n* `non-modifiable`: You can modify the retention policy\n only in a limited way: add a folder, lengthen the duration,\n retire the policy, change the disposition action\n or notification settings. You cannot perform other actions,\n such as deleting the assignment or shortening the\n policy duration. Use this type to ensure\n compliance with regulatory retention policies.',
          examples: ['non_modifiable'],
        })
        .exactOptional(),
      status: z
        .enum(['active', 'retired'])
        .meta({
          description:
            'The status of the retention policy. The status of\na policy will be `active`, unless explicitly retired by an\nadministrator, in which case the status will be `retired`.\nOnce a policy has been retired, it cannot become\nactive again.',
          examples: ['active'],
        })
        .exactOptional(),
      created_by: z
        .intersection(
          UserMiniSchema,
          z
            .any()
            .meta({
              description:
                'A mini user object representing the user that\ncreated the retention policy.',
            }),
        )
        .exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'When the retention policy object was created.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      modified_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'When the retention policy object was last modified.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      can_owner_extend_retention: z
        .boolean()
        .meta({
          description:
            'Determines if the owner of items under the policy\ncan extend the retention when the original\nretention duration is about to end.',
          examples: [false],
        })
        .exactOptional(),
      are_owners_notified: z
        .boolean()
        .meta({
          description:
            'Determines if owners and co-owners of items\nunder the policy are notified when\nthe retention duration is about to end.',
          examples: [false],
        })
        .exactOptional(),
      custom_notification_recipients: z
        .array(UserMiniSchema)
        .meta({
          description:
            'A list of users notified when the retention policy duration is about to end.',
        })
        .exactOptional(),
      assignment_counts: z
        .object({
          enterprise: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The number of enterprise assignments this policy has. The maximum value is 1.',
              examples: [1],
            })
            .exactOptional(),
          folder: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description: 'The number of folder assignments this policy has.',
              examples: [1],
            })
            .exactOptional(),
          metadata_template: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description: 'The number of metadata template assignments this policy has.',
              examples: [1],
            })
            .exactOptional(),
        })
        .meta({ description: 'Counts the retention policy assignments for each item type.' })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'A retention policy blocks permanent deletion of content\nfor a specified amount of time. Admins can create retention\npolicies and then later assign them to specific folders, metadata\ntemplates, or their entire enterprise.  To use this feature, you must\nhave the manage retention policies scope enabled\nfor your API key via your application management console.',
  })
  .meta({ ref: 'RetentionPolicy' })

export type RetentionPolicy = z.infer<typeof RetentionPolicySchema>

export const RetentionPoliciesSchema = z
  .intersection(
    z.object({
      entries: z
        .array(RetentionPolicySchema)
        .meta({ description: 'A list in which each entry represents a retention policy object.' })
        .exactOptional(),
    }),
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The part of an API response that describes marker\nbased pagination.',
      }),
  )
  .meta({ description: 'A list of retention policies.' })
  .meta({ ref: 'RetentionPolicies' })

export type RetentionPolicies = z.infer<typeof RetentionPoliciesSchema>

export const RetentionPolicyAssignmentSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for a retention policy assignment.',
        examples: ['11446498'],
      }),
    type: z
      .literal('retention_policy_assignment')
      .meta({
        description: 'The value will always be `retention_policy_assignment`.',
        examples: ['retention_policy_assignment'],
      }),
    retention_policy: z
      .intersection(
        RetentionPolicyMiniSchema,
        z
          .any()
          .meta({
            description:
              'A mini representation of a retention policy object\nthat has been assigned to the content.',
          }),
      )
      .exactOptional(),
    assigned_to: z
      .object({
        id: z
          .string()
          .nullable()
          .meta({
            description:
              'The ID of the folder, enterprise, or metadata template\nthe policy is assigned to.\nSet to null or omit when type is set to enterprise.',
            examples: ['a983f69f-e85f-4ph4-9f46-4afdf9c1af65'],
          })
          .exactOptional(),
        type: z
          .enum(['folder', 'enterprise', 'metadata_template'])
          .meta({
            description: 'The type of resource the policy is assigned to.',
            examples: ['metadata_template'],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'The `type` and `id` of the content that is under\nretention. The `type` can either be `folder`\n`enterprise`, or `metadata_template`.',
      })
      .exactOptional(),
    filter_fields: z
      .array(
        z
          .object({
            field: z
              .string()
              .nullable()
              .meta({
                description: 'The metadata attribute key id.',
                examples: ['a0f4ee4e-1dc1-4h90-a8a9-aef55fc681d4'],
              })
              .exactOptional(),
            value: z
              .string()
              .nullable()
              .meta({
                description:
                  'The metadata attribute field id. For value, only\nenum and multiselect types are supported.',
                examples: ['0c27b756-0p87-4fe0-a43a-59fb661ccc4e'],
              })
              .exactOptional(),
          })
          .nullable(),
      )
      .nullable()
      .meta({
        description:
          'An array of field objects. Values are only returned if the `assigned_to`\ntype is `metadata_template`. Otherwise, the array is blank.',
      })
      .exactOptional(),
    assigned_by: z
      .intersection(
        UserMiniSchema,
        z
          .any()
          .meta({
            description:
              'A mini user object representing the user that\ncreated the retention policy assignment.',
          }),
      )
      .exactOptional(),
    assigned_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the retention policy assignment object was\ncreated.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    start_date_field: z
      .string()
      .meta({
        description:
          "The date the retention policy assignment begins.\nIf the `assigned_to` type is `metadata_template`,\nthis field can be a date field's metadata attribute key id.",
        examples: ['upload_date'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A retention assignment represents a rule specifying\nthe files a retention policy retains.\nAssignments can retain files based on their folder or metadata,\nor hold all files in the enterprise.',
  })
  .meta({ ref: 'RetentionPolicyAssignment' })

export type RetentionPolicyAssignment = z.infer<typeof RetentionPolicyAssignmentSchema>

export const RetentionPolicyAssignmentsSchema = z
  .intersection(
    z.object({
      entries: z
        .array(RetentionPolicyAssignmentSchema)
        .meta({ description: 'A list of retention policy assignments.' })
        .exactOptional(),
    }),
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The part of an API response that describes marker\nbased pagination.',
      }),
  )
  .meta({ description: 'A list of retention policy assignments.' })
  .meta({ ref: 'RetentionPolicyAssignments' })

export type RetentionPolicyAssignments = z.infer<typeof RetentionPolicyAssignmentsSchema>

export const RetentionPolicyMaxExtensionLengthRequestSchema = z
  .xor([z.literal('none'), z.string().regex(/^[1-9]\d*$/), z.int32().min(1).multipleOf(1)])
  .meta({
    description:
      "The maximum extension length of the retention date.\nThis value specifies the duration in days for which\nthe retention date of the file under policy can be extended.\nIt can be specified only for the 'finite' policy type\nwhere the disposition action is 'permanently delete',\notherwise the server will return status 400.\nIf this value is 'none', it won't be possible to extend\nthe retention.",
    examples: ['365'],
  })
  .meta({ ref: 'RetentionPolicyMaxExtensionLengthRequest' })

export type RetentionPolicyMaxExtensionLengthRequest = z.infer<
  typeof RetentionPolicyMaxExtensionLengthRequestSchema
>

export const SearchResultItemSchema = z
  .xor([FileFullSchema, FolderFullSchema, WebLinkSchema])
  .meta({ description: 'An item in search results. This can be a file, folder, or web link.' })
  .meta({ ref: 'SearchResultItem' })

export type SearchResultItem = z.infer<typeof SearchResultItemSchema>

export const SearchResultsSchema = z
  .intersection(
    z.object({
      total_count: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'One greater than the offset of the last entry in the search results.\nThe total number of entries in the collection may be less than\n`total_count`.',
          examples: [5000],
        })
        .exactOptional(),
      limit: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The limit that was used for this search. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
          examples: [1000],
        })
        .exactOptional(),
      offset: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter used.',
          examples: [2000],
        })
        .exactOptional(),
    }),
    z.object({
      type: z
        .literal('search_results_items')
        .meta({
          description: 'Specifies the response as search result items without shared links.',
          examples: ['search_results_items'],
        })
        .exactOptional(),
      entries: z
        .array(SearchResultItemSchema)
        .meta({ description: 'The search results for the query provided.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'A list of files, folders and web links that matched the search query.' })
  .meta({ ref: 'SearchResults' })

export type SearchResults = z.infer<typeof SearchResultsSchema>

export const SearchResultWithSharedLinkItemSchema = z
  .xor([FileFullSchema, FolderFullSchema, WebLinkSchema])
  .meta({
    description:
      'An item in search results with a shared link. This can be a file, folder, or web link.',
  })
  .meta({ ref: 'SearchResultWithSharedLinkItem' })

export type SearchResultWithSharedLinkItem = z.infer<typeof SearchResultWithSharedLinkItemSchema>

export const SearchResultWithSharedLinkSchema = z
  .object({
    accessible_via_shared_link: z
      .url()
      .meta({
        description:
          'The optional shared link through which the user has access to this\nitem. This value is only returned for items for which the user has\nrecently accessed the file through a shared link. For all other\nitems this value will return `null`.',
        examples: ['https://www.box.com/s/vspke7y05sb214wjokpk'],
      })
      .exactOptional(),
    item: z
      .intersection(
        SearchResultWithSharedLinkItemSchema,
        z
          .any()
          .meta({ description: 'The file, folder or web link that matched the\nsearch query.' }),
      )
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'The result type. The value is always `search_result`.',
        examples: ['search_result'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A single of files, folder or web link that matched the search query,\nincluding the additional information about the shared link through\nwhich the item has been shared with the user.\n\nThis response format is only returned when the\n`include_recent_shared_links` query parameter has been set to `true`.',
  })
  .meta({ ref: 'SearchResultWithSharedLink' })

export type SearchResultWithSharedLink = z.infer<typeof SearchResultWithSharedLinkSchema>

export const SearchResultsWithSharedLinksSchema = z
  .intersection(
    z.object({
      total_count: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'One greater than the offset of the last entry in the search results.\nThe total number of entries in the collection may be less than\n`total_count`.',
          examples: [5000],
        })
        .exactOptional(),
      limit: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The limit that was used for this search. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed.',
          examples: [1000],
        })
        .exactOptional(),
      offset: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter used.',
          examples: [2000],
        })
        .exactOptional(),
    }),
    z.object({
      type: z
        .literal('search_results_with_shared_links')
        .meta({
          description: 'Specifies the response as search result items with shared links.',
          examples: ['search_results_with_shared_links'],
        })
        .exactOptional(),
      entries: z
        .array(SearchResultWithSharedLinkSchema)
        .meta({
          description:
            'The search results for the query provided, including the\nadditional information about any shared links through\nwhich the item has been shared with the user.',
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'A list of files, folders and web links that matched the search query,\nincluding the additional information about any shared links through\nwhich the item has been shared with the user.\n\nThis response format is only returned when the `include_recent_shared_links`\nquery parameter has been set to `true`.',
  })
  .meta({ ref: 'SearchResultsWithSharedLinks' })

export type SearchResultsWithSharedLinks = z.infer<typeof SearchResultsWithSharedLinksSchema>

export const SearchResultsResponseSchema = z
  .xor([SearchResultsSchema, SearchResultsWithSharedLinksSchema])
  .meta({ description: 'Search result from the content search endpoint.' })
  .meta({ ref: 'SearchResultsResponse' })

export type SearchResultsResponse = z.infer<typeof SearchResultsResponseSchema>

export const SessionTerminationMessageSchema = z
  .object({
    message: z
      .string()
      .meta({
        description: 'The unique identifier for the termination job status.',
        examples: [
          'Request is successful, please check the admin\nevents for the status of the job',
        ],
      })
      .exactOptional(),
  })
  .meta({ description: 'A message informing about the\ntermination job status.' })
  .meta({ ref: 'SessionTerminationMessage' })

export type SessionTerminationMessage = z.infer<typeof SessionTerminationMessageSchema>

export const SharedLinkOtpAllowlistEntryWritableSchema = z
  .object({
    type: z
      .enum(['email', 'domain'])
      .meta({
        description:
          'The kind of allowlist entry.\n\n* `email` - The entry matches a single email address.\n* `domain` - The entry matches every email address under the\n  given domain.',
        examples: ['email'],
      }),
    value: z
      .string()
      .meta({
        description:
          'The value of the allowlist entry.\n\n* For `email` entries, the full email address (must contain `@`).\n* For `domain` entries, the bare domain (e.g. `example.com`).',
        examples: ['alice@example.com'],
      }),
  })
  .meta({
    description:
      'An entry used to write the OTP allowlist for a shared link. The entry can\nmatch either a specific email address or every email address that\nbelongs to a domain.',
  })
  .meta({ ref: 'SharedLinkOtpAllowlistEntryWritable' })

export type SharedLinkOtpAllowlistEntryWritable = z.infer<
  typeof SharedLinkOtpAllowlistEntryWritableSchema
>

export const SharedLinkOtpWritableNoneSchema = z
  .object({
    mode: z
      .literal('none')
      .meta({
        description: 'Set to `none` to disable OTP enforcement for the shared link.',
        examples: ['none'],
      }),
  })
  .meta({
    description:
      'One-time-passcode (OTP) enforcement is turned off. The shared link is\naccessible without any one-time-passcode verification.',
  })
  .meta({ ref: 'SharedLinkOtpWritableNone' })

export type SharedLinkOtpWritableNone = z.infer<typeof SharedLinkOtpWritableNoneSchema>

export const SharedLinkOtpWritableOpenSchema = z
  .object({
    mode: z
      .literal('open')
      .meta({
        description:
          'Set to `open` to allow any anonymous recipient to request a\none-time-passcode to any email address.',
        examples: ['open'],
      }),
  })
  .meta({
    description:
      'Any anonymous recipient can request a one-time-passcode to any email\naddress and access the shared link after verifying it. Collaborators\nand registered Box users access the link without being prompted.',
  })
  .meta({ ref: 'SharedLinkOtpWritableOpen' })

export type SharedLinkOtpWritableOpen = z.infer<typeof SharedLinkOtpWritableOpenSchema>

export const SharedLinkOtpWritableAllowlistSchema = z
  .object({
    mode: z
      .literal('allowlist')
      .meta({
        description:
          'Set to `allowlist` to restrict OTP requests to emails matching an\nentry on the `allowlist`.',
        examples: ['allowlist'],
      }),
    allowlist: z
      .array(SharedLinkOtpAllowlistEntryWritableSchema)
      .max(1000)
      .meta({
        description:
          'The list of email and domain entries that are permitted to access the\nshared link when `mode` is `allowlist`. Anonymous users whose\nemail matches an entry can request and verify a one-time-passcode.\n\nProviding this field replaces the entire existing allowlist; passing\nan empty array clears all entries. Required when `mode` is `allowlist`.',
        examples: [
          [
            { type: 'email', value: 'user@example.com' },
            { type: 'domain', value: 'example.com' },
          ],
        ],
      }),
  })
  .meta({
    description:
      'Anonymous recipients can request a one-time-passcode only when they\nenter an email that matches an entry on the `allowlist`.',
  })
  .meta({ ref: 'SharedLinkOtpWritableAllowlist' })

export type SharedLinkOtpWritableAllowlist = z.infer<typeof SharedLinkOtpWritableAllowlistSchema>

export const SharedLinkOtpWritableSchema = z
  .xor([
    SharedLinkOtpWritableNoneSchema,
    SharedLinkOtpWritableOpenSchema,
    SharedLinkOtpWritableAllowlistSchema,
  ])
  .meta({
    description:
      'One-time-passcode (OTP) settings for a shared link. When OTP enforcement\nis enabled, anonymous users must verify their identity via a\none-time-passcode emailed to them before the shared link will grant\naccess.\n\nOTP can only be used with shared links that have an `access` level of\n`open`. Password protection and OTP cannot be enabled at the same time.',
  })
  .meta({ ref: 'SharedLinkOtpWritable' })

export type SharedLinkOtpWritable = z.infer<typeof SharedLinkOtpWritableSchema>

export const ShieldInformationBarrierSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the shield information barrier.',
        examples: ['11446498'],
      })
      .exactOptional(),
    type: z
      .literal('shield_information_barrier')
      .meta({
        description: 'The type of the shield information barrier.',
        examples: ['shield_information_barrier'],
      })
      .exactOptional(),
    enterprise: EnterpriseBaseSchema.meta({
      description: 'The `type` and `id` of enterprise this barrier is under.',
    }).exactOptional(),
    status: z
      .enum(['draft', 'pending', 'disabled', 'enabled', 'invalid'])
      .meta({ description: 'Status of the shield information barrier.', examples: ['draft'] })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'ISO date time string when this\nshield information barrier object was created.',
        examples: ['2020-06-26T18:44:45.869Z'],
      })
      .exactOptional(),
    created_by: UserBaseSchema.meta({
      description: 'The user who created this shield information barrier.',
    }).exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO date time string when this shield information barrier was updated.',
        examples: ['2020-07-26T18:44:45.869Z'],
      })
      .exactOptional(),
    updated_by: UserBaseSchema.meta({
      description: 'The user that updated this shield information barrier.',
    }).exactOptional(),
    enabled_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO date time string when this shield information barrier was enabled.',
        examples: ['2020-07-26T18:44:45.869Z'],
      })
      .exactOptional(),
    enabled_by: z
      .intersection(
        UserBaseSchema,
        z.any().meta({ description: 'The user that enabled this shield information barrier.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A standard representation of a\nshield information barrier object.' })
  .meta({ ref: 'ShieldInformationBarrier' })

export type ShieldInformationBarrier = z.infer<typeof ShieldInformationBarrierSchema>

export const ShieldInformationBarrierBaseSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the shield information barrier.',
        examples: ['11446498'],
      })
      .exactOptional(),
    type: z
      .literal('shield_information_barrier')
      .meta({
        description: 'The type of the shield information barrier.',
        examples: ['shield_information_barrier'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A base representation of a\nshield information barrier object.' })
  .meta({ ref: 'ShieldInformationBarrier--Base' })

export type ShieldInformationBarrierBase = z.infer<typeof ShieldInformationBarrierBaseSchema>

export const ShieldInformationBarrierReferenceSchema = z
  .object({ shield_information_barrier: ShieldInformationBarrierBaseSchema.exactOptional() })
  .meta({ description: 'A shield information barrier reference for requests and responses.' })
  .meta({ ref: 'ShieldInformationBarrierReference' })

export type ShieldInformationBarrierReference = z.infer<
  typeof ShieldInformationBarrierReferenceSchema
>

export const ShieldInformationBarrierReportBaseSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the shield information barrier report.',
        examples: ['11446498'],
      })
      .exactOptional(),
    type: z
      .literal('shield_information_barrier_report')
      .meta({
        description: 'The type of the shield information barrier report.',
        examples: ['shield_information_barrier_report'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A base representation of a\nshield information barrier report object.' })
  .meta({ ref: 'ShieldInformationBarrierReport--Base' })

export type ShieldInformationBarrierReportBase = z.infer<
  typeof ShieldInformationBarrierReportBaseSchema
>

export const ShieldInformationBarrierReportDetailsSchema = z
  .object({
    details: z
      .object({
        folder_id: z
          .string()
          .meta({ description: 'Folder ID for locating this report.', examples: ['124235'] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Indicates which folder the report\nfile is located and any errors when generating the report.',
  })
  .meta({ ref: 'ShieldInformationBarrierReportDetails' })

export type ShieldInformationBarrierReportDetails = z.infer<
  typeof ShieldInformationBarrierReportDetailsSchema
>

export const ShieldInformationBarrierReportSchema = z
  .intersection(
    ShieldInformationBarrierReportBaseSchema,
    z.object({
      shield_information_barrier: ShieldInformationBarrierReferenceSchema.exactOptional(),
      status: z
        .enum(['pending', 'error', 'done', 'cancelled'])
        .meta({ description: 'Status of the shield information report.', examples: ['pending'] })
        .exactOptional(),
      details: ShieldInformationBarrierReportDetailsSchema.exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'ISO date time string when this\nshield information barrier report object was created.',
          examples: ['2020-06-26T18:44:45.869Z'],
        })
        .exactOptional(),
      created_by: z
        .intersection(
          UserBaseSchema,
          z
            .any()
            .meta({ description: 'The user who created this shield information barrier report.' }),
        )
        .exactOptional(),
      updated_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'ISO date time string when this\nshield information barrier report was updated.',
          examples: ['2020-07-26T18:44:45.869Z'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'A standard representation\nof a shield information barrier report object.',
  })
  .meta({ ref: 'ShieldInformationBarrierReport' })

export type ShieldInformationBarrierReport = z.infer<typeof ShieldInformationBarrierReportSchema>

export const ShieldInformationBarrierReportsSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The part of an API response that describes marker\nbased pagination.',
      }),
    z.object({
      entries: z
        .array(ShieldInformationBarrierReportSchema)
        .meta({ description: 'A list of shield information\nbarrier reports.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'A list of shield barrier reports.' })
  .meta({ ref: 'ShieldInformationBarrierReports' })

export type ShieldInformationBarrierReports = z.infer<typeof ShieldInformationBarrierReportsSchema>

export const ShieldInformationBarriersSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The part of an API response that describes marker\nbased pagination.',
      }),
    z.object({
      entries: z
        .array(ShieldInformationBarrierSchema)
        .meta({ description: 'A list of shield information barrier objects.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'List of Shield Information Barrier objects.' })
  .meta({ ref: 'ShieldInformationBarriers' })

export type ShieldInformationBarriers = z.infer<typeof ShieldInformationBarriersSchema>

export const ShieldInformationBarrierSegmentSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the shield information barrier segment.',
        examples: ['11446498'],
      })
      .exactOptional(),
    type: z
      .literal('shield_information_barrier_segment')
      .meta({
        description: 'The type of the shield information barrier segment.',
        examples: ['shield_information_barrier_segment'],
      })
      .exactOptional(),
    shield_information_barrier: ShieldInformationBarrierBaseSchema.exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Name of the shield information barrier segment.',
        examples: ['Investment Banking'],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Description of the shield information barrier segment.',
        examples: [
          "'Corporate division that engages in advisory_based financial\n transactions on behalf of individuals, corporations, and governments.'",
        ],
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'ISO date time string when this shield information\nbarrier object was created.',
        examples: ['2020-06-26T18:44:45.869Z'],
      })
      .exactOptional(),
    created_by: z
      .intersection(
        UserBaseSchema,
        z
          .any()
          .meta({ description: 'The user who created this shield information barrier segment.' }),
      )
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'ISO date time string when this\nshield information barrier segment was updated.',
        examples: ['2020-07-26T18:44:45.869Z'],
      })
      .exactOptional(),
    updated_by: z
      .intersection(
        UserBaseSchema,
        z
          .any()
          .meta({ description: 'The user that updated this shield information barrier segment.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A shield information barrier segment object.' })
  .meta({ ref: 'ShieldInformationBarrierSegment' })

export type ShieldInformationBarrierSegment = z.infer<typeof ShieldInformationBarrierSegmentSchema>

export const ShieldInformationBarrierSegmentMemberBaseSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the\nshield information barrier segment member.',
        examples: ['11446498'],
      })
      .exactOptional(),
    type: z
      .literal('shield_information_barrier_segment_member')
      .meta({
        description: 'The type of the shield information barrier segment member.',
        examples: ['shield_information_barrier_segment_member'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'A base representation of a\nshield information barrier segment member object.',
  })
  .meta({ ref: 'ShieldInformationBarrierSegmentMember--Base' })

export type ShieldInformationBarrierSegmentMemberBase = z.infer<
  typeof ShieldInformationBarrierSegmentMemberBaseSchema
>

export const ShieldInformationBarrierSegmentMemberMiniSchema = z
  .intersection(
    ShieldInformationBarrierSegmentMemberBaseSchema,
    z.object({
      user: z
        .intersection(
          UserBaseSchema,
          z
            .any()
            .meta({
              description:
                'The `type` and `id` of the requested shield information barrier segment member.',
            }),
        )
        .exactOptional(),
    }),
  )
  .meta({
    description: 'A mini representation of a\nshield information barrier segment member object.',
  })
  .meta({ ref: 'ShieldInformationBarrierSegmentMember--Mini' })

export type ShieldInformationBarrierSegmentMemberMini = z.infer<
  typeof ShieldInformationBarrierSegmentMemberMiniSchema
>

export const ShieldInformationBarrierSegmentMemberSchema = z
  .intersection(
    ShieldInformationBarrierSegmentMemberMiniSchema,
    z.object({
      shield_information_barrier: ShieldInformationBarrierBaseSchema.exactOptional(),
      shield_information_barrier_segment: z
        .object({
          id: z
            .string()
            .meta({
              description:
                'The ID reference of the requesting\nshield information barrier segment.',
              examples: ['432554'],
            })
            .exactOptional(),
          type: z
            .literal('shield_information_barrier_segment')
            .meta({
              description: 'The type of the shield information barrier segment.',
              examples: ['shield_information_barrier_segment'],
            })
            .exactOptional(),
        })
        .meta({
          description: 'The `type` and `id` of the requested\nshield information barrier segment.',
        })
        .exactOptional(),
      user: z
        .intersection(
          UserBaseSchema,
          z
            .any()
            .meta({
              description:
                'The `type` and `id` of the requested shield information barrier segment member.',
            }),
        )
        .exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'ISO date time string when this shield\ninformation barrier object was created.',
          examples: ['2020-06-26T18:44:45.869Z'],
        })
        .exactOptional(),
      created_by: z
        .intersection(
          UserBaseSchema,
          z
            .any()
            .meta({
              description: 'The user who created this shield information barrier segment member.',
            }),
        )
        .exactOptional(),
      updated_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'ISO date time string when this\nshield information barrier segment Member was updated.',
          examples: ['2020-07-26T18:44:45.869Z'],
        })
        .exactOptional(),
      updated_by: z
        .intersection(
          UserBaseSchema,
          z
            .any()
            .meta({
              description: 'The user that updated this shield information barrier segment Member.',
            }),
        )
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'A standard representation of a\nshield information barrier segment member object.',
  })
  .meta({ ref: 'ShieldInformationBarrierSegmentMember' })

export type ShieldInformationBarrierSegmentMember = z.infer<
  typeof ShieldInformationBarrierSegmentMemberSchema
>

export const ShieldInformationBarrierSegmentMembersSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The part of an API response that describes marker\nbased pagination.',
      }),
    z.object({
      entries: z
        .array(ShieldInformationBarrierSegmentMemberSchema)
        .meta({ description: 'A list of shield information\nbarrier segment members.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'List of Shield Information Barrier Member objects.' })
  .meta({ ref: 'ShieldInformationBarrierSegmentMembers' })

export type ShieldInformationBarrierSegmentMembers = z.infer<
  typeof ShieldInformationBarrierSegmentMembersSchema
>

export const ShieldInformationBarrierSegmentRestrictionBaseSchema = z
  .looseObject({
    type: z
      .literal('shield_information_barrier_segment_restriction')
      .meta({
        description: 'Shield information barrier segment restriction.',
        examples: ['shield_information_barrier_segment_restriction'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The unique identifier for the\nshield information barrier segment restriction.',
        examples: ['11446498'],
      })
      .exactOptional(),
  })
  .refine((val) =>
    ['shield_information_barrier_segment', 'restricted_segment'].every((key) => key in val),
  )
  .meta({
    description:
      'A base representation of\na segment restriction object for\nthe shield information barrier.',
  })
  .meta({ ref: 'ShieldInformationBarrierSegmentRestriction--Base' })

export type ShieldInformationBarrierSegmentRestrictionBase = z.infer<
  typeof ShieldInformationBarrierSegmentRestrictionBaseSchema
>

export const ShieldInformationBarrierSegmentRestrictionMiniSchema = z
  .intersection(
    ShieldInformationBarrierSegmentRestrictionBaseSchema,
    z.object({
      shield_information_barrier_segment: z
        .object({
          id: z
            .string()
            .meta({
              description:
                'The ID reference of the\nrequesting shield information barrier segment.',
              examples: ['1910967'],
            })
            .exactOptional(),
          type: z
            .literal('shield_information_barrier_segment')
            .meta({
              description: 'The type of the shield information barrier segment.',
              examples: ['shield_information_barrier_segment'],
            })
            .exactOptional(),
        })
        .meta({
          description: 'The `type` and `id` of the\nrequested shield information barrier segment.',
        })
        .exactOptional(),
      restricted_segment: z
        .object({
          id: z
            .string()
            .meta({
              description:
                'The ID reference of the\nrestricted shield information barrier segment.',
              examples: ['1910967'],
            })
            .exactOptional(),
          type: z
            .literal('shield_information_barrier_segment')
            .meta({
              description: 'The type of the shield information segment.',
              examples: ['shield_information_barrier_segment'],
            })
            .exactOptional(),
        })
        .meta({
          description: 'The `type` and `id` of the\nrestricted shield information barrier segment.',
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'A mini representation of\na segment restriction object for\nthe shield information barrier.',
  })
  .meta({ ref: 'ShieldInformationBarrierSegmentRestriction--Mini' })

export type ShieldInformationBarrierSegmentRestrictionMini = z.infer<
  typeof ShieldInformationBarrierSegmentRestrictionMiniSchema
>

export const ShieldInformationBarrierSegmentRestrictionSchema = z
  .intersection(
    ShieldInformationBarrierSegmentRestrictionMiniSchema,
    z.object({
      shield_information_barrier: ShieldInformationBarrierBaseSchema.exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'ISO date time string when this\nshield information barrier\nSegment Restriction object was created.',
          examples: ['2020-06-26T18:44:45.869Z'],
        })
        .exactOptional(),
      created_by: z
        .intersection(
          UserBaseSchema,
          z
            .any()
            .meta({
              description:
                'The user who created this shield information barrier segment Restriction.',
            }),
        )
        .exactOptional(),
      updated_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'ISO date time string when this\nshield information barrier segment\nRestriction was updated.',
          examples: ['2020-07-26T18:44:45.869Z'],
        })
        .exactOptional(),
      updated_by: z
        .intersection(
          UserBaseSchema,
          z
            .any()
            .meta({
              description:
                'The user that updated this shield information barrier segment Restriction.',
            }),
        )
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'A standard representation of a\nsegment restriction of a shield information barrier\nobject.',
  })
  .meta({ ref: 'ShieldInformationBarrierSegmentRestriction' })

export type ShieldInformationBarrierSegmentRestriction = z.infer<
  typeof ShieldInformationBarrierSegmentRestrictionSchema
>

export const ShieldInformationBarrierSegmentRestrictionsSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The part of an API response that describes marker\nbased pagination.',
      }),
    z.object({
      entries: z
        .array(ShieldInformationBarrierSegmentRestrictionSchema)
        .meta({ description: 'A list of shield information barrier\nsegment restriction objects.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'List of shield information barrier segment restriction objects.' })
  .meta({ ref: 'ShieldInformationBarrierSegmentRestrictions' })

export type ShieldInformationBarrierSegmentRestrictions = z.infer<
  typeof ShieldInformationBarrierSegmentRestrictionsSchema
>

export const ShieldInformationBarrierSegmentsSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The part of an API response that describes marker\nbased pagination.',
      }),
    z.object({
      entries: z
        .array(ShieldInformationBarrierSegmentSchema)
        .meta({ description: 'A list of shield information barrier\nsegments.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'List of Shield Information Barrier Segment objects.' })
  .meta({ ref: 'ShieldInformationBarrierSegments' })

export type ShieldInformationBarrierSegments = z.infer<
  typeof ShieldInformationBarrierSegmentsSchema
>

export const SignRequestPrefillTagSchema = z
  .object({
    document_tag_id: z
      .string()
      .nullable()
      .meta({
        description:
          'This references the ID of a specific tag contained in a file of the signature request.',
        examples: ['1234'],
      })
      .exactOptional(),
    text_value: z
      .string()
      .nullable()
      .meta({ description: 'Text prefill value.', examples: ['text'] })
      .exactOptional(),
    checkbox_value: z
      .boolean()
      .nullable()
      .meta({ description: 'Checkbox prefill value.', examples: [true] })
      .exactOptional(),
    date_value: z.iso
      .date()
      .nullable()
      .meta({ description: 'Date prefill value.', examples: ['2021-04-26'] })
      .exactOptional(),
  })
  .meta({
    description:
      'Prefill tags are used to prefill placeholders with signer input data. Only\none value field can be included.',
  })
  .meta({ ref: 'SignRequestPrefillTag' })

export type SignRequestPrefillTag = z.infer<typeof SignRequestPrefillTagSchema>

export const SignRequestBaseSchema = z
  .object({
    is_document_preparation_needed: z
      .boolean()
      .meta({
        description:
          'Indicates if the sender should receive a `prepare_url` in the response to complete document preparation using the UI.',
        examples: [true],
      })
      .exactOptional(),
    redirect_url: z
      .string()
      .nullable()
      .meta({
        description:
          'When specified, the signature request will be redirected to this url when a document is signed.',
        examples: ['https://www.example.com'],
      })
      .exactOptional(),
    declined_redirect_url: z
      .string()
      .nullable()
      .meta({
        description:
          'The uri that a signer will be redirected to after declining to sign a document.',
        examples: ['https://declined-redirect.com'],
      })
      .exactOptional(),
    are_text_signatures_enabled: z
      .boolean()
      .default(true)
      .meta({
        description: 'Disables the usage of signatures generated by typing (text).',
        examples: [true],
      })
      .exactOptional(),
    email_subject: z
      .string()
      .nullable()
      .meta({
        description:
          'Subject of sign request email. This is cleaned by sign request. If this field is not passed, a default subject will be used.',
        examples: ['Sign Request from Acme'],
      })
      .exactOptional(),
    email_message: z
      .string()
      .nullable()
      .meta({
        description:
          'Message to include in sign request email. The field is cleaned through sanitization of specific characters. However, some html tags are allowed. Links included in the message are also converted to hyperlinks in the email. The message may contain the following html tags including `a`, `abbr`, `b`, `blockquote`, `code`, `em`, `i`, `ul`, `li`, `ol`, and `strong`. Be aware that when the text to html ratio is too high, the email may end up in spam filters. Custom styles on these tags are not allowed. If this field is not passed, a default message will be used.',
        examples: ['Hello! Please sign the document below'],
      })
      .exactOptional(),
    are_reminders_enabled: z
      .boolean()
      .meta({
        description:
          'Reminds signers to sign a document on day 3, 8, 13 and 18. Reminders are only sent to outstanding signers.',
        examples: [true],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the signature request.', examples: ['name'] })
      .exactOptional(),
    prefill_tags: z
      .array(SignRequestPrefillTagSchema)
      .meta({
        description:
          "When a document contains sign-related tags in the content, you can prefill them using this `prefill_tags` by referencing the 'id' of the tag as the `external_id` field of the prefill tag.",
      })
      .exactOptional(),
    days_valid: z
      .int()
      .min(0)
      .max(730)
      .nullable()
      .meta({
        description:
          'Set the number of days after which the created signature request will automatically expire if not completed. By default, we do not apply any expiration date on signature requests, and the signature request does not expire.',
        examples: [2],
      })
      .exactOptional(),
    external_id: z
      .string()
      .nullable()
      .meta({
        description:
          'This can be used to reference an ID in an external system that the sign request is related to.',
        examples: ['123'],
      })
      .exactOptional(),
    template_id: z
      .string()
      .nullable()
      .meta({
        description:
          'When a signature request is created from a template this field will indicate the id of that template.',
        examples: ['123075213-af2c8822-3ef2-4952-8557-52d69c2fe9cb'],
      })
      .exactOptional(),
    external_system_name: z
      .string()
      .nullable()
      .meta({
        description:
          'Used as an optional system name to appear in the signature log next to the signers who have been assigned the `embed_url_external_id`.',
        examples: ['Box'],
      })
      .exactOptional(),
    request_flow: z
      .string()
      .nullable()
      .meta({
        description:
          'The flow type of the sign request. Values can include `standard` or `cfr11`.\nWhen not specified during creation, a default is chosen based on admin settings.',
        examples: ['standard'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A standard representation of a signature request object.' })
  .meta({ ref: 'SignRequest--Base' })

export type SignRequestBase = z.infer<typeof SignRequestBaseSchema>

export const SignRequestSignerVerificationMethodLoginSchema = z
  .object({
    type: z
      .literal('login')
      .meta({ description: 'The type of verification method.', examples: ['login'] }),
  })
  .meta({
    description:
      'When used as a verification method the signer will need to \nlog in to a Box account before signing the request. If the \nsigner does not have an existing account, they will have the \noption to create a free Box account.',
  })
  .meta({ ref: 'SignRequestSignerVerificationMethodLogin' })

export type SignRequestSignerVerificationMethodLogin = z.infer<
  typeof SignRequestSignerVerificationMethodLoginSchema
>

export const SignRequestSignerVerificationMethodPhoneSMSSchema = z
  .object({
    type: z
      .literal('phone')
      .meta({ description: 'The type of verification method.', examples: ['phone'] }),
    phone_number: z
      .string()
      .meta({
        description: 'The phone number to where the message will be sent.',
        examples: ['+316314578901'],
      }),
  })
  .meta({
    description:
      'When used as a verification method, prior to signing the document, \nthe signer will have to verify themselves using two-factor \nauthentication by receiving an SMS message on their phone.',
  })
  .meta({ ref: 'SignRequestSignerVerificationMethodPhoneSMS' })

export type SignRequestSignerVerificationMethodPhoneSMS = z.infer<
  typeof SignRequestSignerVerificationMethodPhoneSMSSchema
>

export const SignRequestSignerVerificationMethodCacPivSchema = z
  .object({
    type: z
      .literal('cac_piv')
      .meta({ description: 'The type of verification method.', examples: ['cac_piv'] }),
  })
  .meta({
    description:
      'The verification method to be used when user has to verify themselves using a CAC/PIV smart-card.',
  })
  .meta({ ref: 'SignRequestSignerVerificationMethodCacPiv' })

export type SignRequestSignerVerificationMethodCacPiv = z.infer<
  typeof SignRequestSignerVerificationMethodCacPivSchema
>

export const SignRequestSignerVerificationMethodSchema = z
  .xor([
    SignRequestSignerVerificationMethodLoginSchema,
    SignRequestSignerVerificationMethodPhoneSMSSchema,
    SignRequestSignerVerificationMethodCacPivSchema,
  ])
  .meta({
    description:
      'A verification method for a signer in a Sign Request. \nThis property can be used instead of the `login_required` and `verification_phone_number` properties.\nIf this property is used, the `login_required` and `verification_phone_number` properties will be ignored.',
  })
  .meta({ ref: 'SignRequestSignerVerificationMethod' })

export type SignRequestSignerVerificationMethod = z.infer<
  typeof SignRequestSignerVerificationMethodSchema
>

export const SignRequestCreateSignerSchema = z
  .object({
    email: z
      .string()
      .nullable()
      .meta({
        description:
          'Email address of the signer.\nThe email address of the signer is required when making signature requests, except when using templates that are configured to include emails.',
        examples: ['example@gmail.com'],
      })
      .exactOptional(),
    role: z
      .enum(['signer', 'approver', 'final_copy_reader'])
      .default('signer')
      .meta({
        description:
          'Defines the role of the signer in the signature request. A `signer`\nmust sign the document and an `approver` must approve the document. A\n`final_copy_reader` only receives the final signed document and signing\nlog.',
        examples: ['signer'],
      })
      .exactOptional(),
    is_in_person: z
      .boolean()
      .meta({
        description:
          'Used in combination with an embed URL for a sender. After the\nsender signs, they are redirected to the next `in_person` signer.',
        examples: [true],
      })
      .exactOptional(),
    order: z
      .int()
      .min(0)
      .meta({ description: 'Order of the signer.', examples: [2] })
      .exactOptional(),
    embed_url_external_user_id: z
      .string()
      .nullable()
      .meta({
        description:
          'User ID for the signer in an external application responsible\nfor authentication when accessing the embed URL.',
        examples: ['1234'],
      })
      .exactOptional(),
    redirect_url: z
      .string()
      .nullable()
      .meta({
        description:
          'The URL that a signer will be redirected\nto after signing a document. Defining this URL\noverrides default or global redirect URL\nsettings for a specific signer.\nIf no declined redirect URL is specified,\nthis URL will be used for decline actions as well.',
        examples: ['https://example.com'],
      })
      .exactOptional(),
    declined_redirect_url: z
      .string()
      .nullable()
      .meta({
        description:
          'The URL that a signer will be redirect\nto after declining to sign a document.\nDefining this URL overrides default or global\ndeclined redirect URL settings for a specific signer.',
        examples: ['https://declined-example.com'],
      })
      .exactOptional(),
    login_required: z
      .boolean()
      .nullable()
      .meta({
        description:
          'If set to true, the signer will need to log in to a Box account\nbefore signing the request. If the signer does not have\nan existing account, they will have the option to create\na free Box account.',
        examples: [true],
      })
      .exactOptional(),
    verification_phone_number: z
      .string()
      .nullable()
      .meta({
        description:
          'If set, this phone number will be used to verify the signer\nvia two-factor authentication before they are able to sign the document.\nCannot be selected in combination with `login_required`.',
        examples: ['6314578901'],
      })
      .exactOptional(),
    password: z
      .string()
      .nullable()
      .meta({
        description:
          'If set, the signer is required to enter the password before they are able\nto sign a document. This field is write only.',
        examples: ['SecretPassword123'],
        writeOnly: true,
      })
      .exactOptional(),
    signer_group_id: z
      .string()
      .nullable()
      .meta({
        description:
          'If set, signers who have the same value will be assigned to the same input and to the same signer group.\nA signer group is not a Box Group. It is an entity that belongs to a Sign Request and can only be\nused/accessed within this Sign Request. A signer group is expected to have more than one signer.\nIf the provided value is only used for one signer, this value will be ignored and request will be handled\nas it was intended for an individual signer. The value provided can be any string and only used to\ndetermine which signers belongs to same group. A successful response will provide a generated UUID value\ninstead for signers in the same signer group.',
        examples: ['cd4ff89-8fc1-42cf-8b29-1890dedd26d7'],
      })
      .exactOptional(),
    suppress_notifications: z
      .boolean()
      .nullable()
      .meta({
        description:
          'If true, no emails about the sign request are sent.\nThe `embed_url_external_user_id` parameter is required when using\n`suppress_notifications` for a signer.',
        examples: [false],
      })
      .exactOptional(),
    language: z
      .string()
      .nullable()
      .meta({
        description:
          'The language of the user, formatted in modified version of the\n[ISO 639-1](https://developer.box.com/guides/api-calls/language-codes) format.',
        examples: ['en'],
      })
      .exactOptional(),
    verification_method: z
      .union([
        SignRequestSignerVerificationMethodSchema,
        z
          .strictObject({})
          .nullable()
          .meta({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
      ])
      .meta({
        description: 'The verification method for the signer.',
        examples: [{ type: 'login' }],
      })
      .exactOptional(),
  })
  .meta({
    description: 'The schema for a Signer object used in\nfor creating a Box Sign request object.',
  })
  .meta({ ref: 'SignRequestCreateSigner' })

export type SignRequestCreateSigner = z.infer<typeof SignRequestCreateSignerSchema>

export const SignRequestSignerInputEmailValidationSchema = z
  .object({
    validation_type: z
      .literal('email')
      .meta({
        description: 'Validates that the text input is an email address.',
        examples: ['email'],
      }),
  })
  .meta({
    description:
      'Specifies the formatting rules that signers must follow for text field inputs.\nIf set, this validation is mandatory.',
  })
  .meta({ ref: 'SignRequestSignerInputEmailValidation' })

export type SignRequestSignerInputEmailValidation = z.infer<
  typeof SignRequestSignerInputEmailValidationSchema
>

export const SignRequestSignerInputCustomValidationSchema = z
  .object({
    validation_type: z
      .literal('custom')
      .meta({
        description:
          'Defines the validation format for the text input as custom.\nA custom regular expression is used for validation.',
        examples: ['custom'],
      }),
    custom_regex: z
      .string()
      .nullable()
      .meta({
        description: 'Regular expression used for validation.',
        examples: ['(^[a-zA-Z0-9._%+-]+)'],
      }),
    custom_error_message: z
      .string()
      .nullable()
      .meta({
        description: 'Error message shown if input fails custom regular expression validation.',
        examples: ['Please enter a valid value.'],
      }),
  })
  .meta({
    description:
      'Specifies the custom validation rules for a text field input by the signer.\nIf set, this validation is mandatory.',
  })
  .meta({ ref: 'SignRequestSignerInputCustomValidation' })

export type SignRequestSignerInputCustomValidation = z.infer<
  typeof SignRequestSignerInputCustomValidationSchema
>

export const SignRequestSignerInputZIPValidationSchema = z
  .object({
    validation_type: z
      .literal('zip')
      .meta({ description: 'Validates that the text input is a ZIP code.', examples: ['zip'] }),
  })
  .meta({
    description:
      'Specifies the validation rules for a text field input by the signer.\nIf set, this validation is mandatory.',
  })
  .meta({ ref: 'SignRequestSignerInputZIPValidation' })

export type SignRequestSignerInputZIPValidation = z.infer<
  typeof SignRequestSignerInputZIPValidationSchema
>

export const SignRequestSignerInputZIP4ValidationSchema = z
  .object({
    validation_type: z
      .literal('zip_4')
      .meta({ description: 'Validates that the text input is a ZIP+4 code.', examples: ['zip_4'] }),
  })
  .meta({
    description:
      'Specifies the validation rules for a text field input by the signer.\nIf set, this validation is mandatory.',
  })
  .meta({ ref: 'SignRequestSignerInputZIP4Validation' })

export type SignRequestSignerInputZIP4Validation = z.infer<
  typeof SignRequestSignerInputZIP4ValidationSchema
>

export const SignRequestSignerInputZIPJPValidationSchema = z
  .object({
    validation_type: z
      .literal('zip_jp')
      .meta({
        description: 'Validates that the text input is a Japanese ZIP code.',
        examples: ['zip_jp'],
      }),
  })
  .meta({
    description:
      'Specifies the validation rules for a text field input by the signer.\nIf set, this validation is mandatory.',
  })
  .meta({ ref: 'SignRequestSignerInputZIPJPValidation' })

export type SignRequestSignerInputZIPJPValidation = z.infer<
  typeof SignRequestSignerInputZIPJPValidationSchema
>

export const SignRequestSignerInputSSNValidationSchema = z
  .object({
    validation_type: z
      .literal('ssn')
      .meta({
        description: 'Validates that the text input is a Social Security Number (SSN).',
        examples: ['ssn'],
      }),
  })
  .meta({
    description:
      'Specifies the validation rules for a text field input by the signer.\nIf set, this validation is mandatory.',
  })
  .meta({ ref: 'SignRequestSignerInputSSNValidation' })

export type SignRequestSignerInputSSNValidation = z.infer<
  typeof SignRequestSignerInputSSNValidationSchema
>

export const SignRequestSignerInputNumberWithPeriodValidationSchema = z
  .object({
    validation_type: z
      .literal('number_with_period')
      .meta({
        description:
          'Validates that the text input uses a number format with a period as the decimal separator (for example, 1.23).',
        examples: ['number_with_period'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the number with period formatting rules for a text field input by the signer.\nIf set, this validation is mandatory.',
  })
  .meta({ ref: 'SignRequestSignerInputNumberWithPeriodValidation' })

export type SignRequestSignerInputNumberWithPeriodValidation = z.infer<
  typeof SignRequestSignerInputNumberWithPeriodValidationSchema
>

export const SignRequestSignerInputNumberWithCommaValidationSchema = z
  .object({
    validation_type: z
      .literal('number_with_comma')
      .meta({
        description:
          'Validates that the text input uses a number format with a comma as the decimal separator (for example, 1,23).',
        examples: ['number_with_comma'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the number with comma formatting rules for a text field input by the signer.\nIf set, this validation is mandatory.',
  })
  .meta({ ref: 'SignRequestSignerInputNumberWithCommaValidation' })

export type SignRequestSignerInputNumberWithCommaValidation = z.infer<
  typeof SignRequestSignerInputNumberWithCommaValidationSchema
>

export const SignRequestSignerInputDateISOValidationSchema = z
  .object({
    validation_type: z
      .literal('date_iso')
      .meta({
        description: 'Validates that the text input uses the ISO date format `YYYY-MM-DD`.',
        examples: ['date_iso'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the ISO date formatting rules for a text field input by the signer. \nIf set, this validation is mandatory. \nThe date format follows `YYYY-MM-DD` pattern.',
  })
  .meta({ ref: 'SignRequestSignerInputDateISOValidation' })

export type SignRequestSignerInputDateISOValidation = z.infer<
  typeof SignRequestSignerInputDateISOValidationSchema
>

export const SignRequestSignerInputDateUSValidationSchema = z
  .object({
    validation_type: z
      .literal('date_us')
      .meta({
        description: 'Validates that the text input uses the US date format `MM/DD/YYYY`.',
        examples: ['date_us'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the US date formatting rules for a text field input by the signer. \nIf set, this validation is mandatory. \nThe date format follows `MM/DD/YYYY` pattern.',
  })
  .meta({ ref: 'SignRequestSignerInputDateUSValidation' })

export type SignRequestSignerInputDateUSValidation = z.infer<
  typeof SignRequestSignerInputDateUSValidationSchema
>

export const SignRequestSignerInputDateEUValidationSchema = z
  .object({
    validation_type: z
      .literal('date_eu')
      .meta({
        description: 'Validates that the text input uses the European date format `DD/MM/YYYY`.',
        examples: ['date_eu'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the date formatting rules used in Europe for a text field input by the signer. \nIf set, this validation is mandatory. \nThe date format follows `DD/MM/YYYY` pattern.',
  })
  .meta({ ref: 'SignRequestSignerInputDateEUValidation' })

export type SignRequestSignerInputDateEUValidation = z.infer<
  typeof SignRequestSignerInputDateEUValidationSchema
>

export const SignRequestSignerInputDateAsiaValidationSchema = z
  .object({
    validation_type: z
      .literal('date_asia')
      .meta({
        description: 'Validates that the text input uses the Asian date format `YYYY/MM/DD`.',
        examples: ['date_asia'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the date formatting rules used in Asia for a text field input by the signer. \nIf set, this validation is mandatory. \nThe date format follows `YYYY/MM/DD` pattern.',
  })
  .meta({ ref: 'SignRequestSignerInputDateAsiaValidation' })

export type SignRequestSignerInputDateAsiaValidation = z.infer<
  typeof SignRequestSignerInputDateAsiaValidationSchema
>

export const SignRequestSignerInputValidationSchema = z
  .xor([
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
  .meta({
    description:
      'Specifies the formatting rules that signers must follow for text field inputs.\nIf set, this validation is mandatory. \nThe format can be selected from a predefined list of options (e.g., email, phone number, date) or\ndefined using a custom regular expression.',
  })
  .meta({ ref: 'SignRequestSignerInputValidation' })

export type SignRequestSignerInputValidation = z.infer<
  typeof SignRequestSignerInputValidationSchema
>

export const SignRequestSignerInputSchema = z
  .intersection(
    SignRequestPrefillTagSchema,
    z.object({
      type: z
        .enum(['signature', 'date', 'text', 'checkbox', 'radio', 'dropdown'])
        .meta({ description: 'Type of input.', examples: ['text'] })
        .exactOptional(),
      content_type: z
        .enum([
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
        ])
        .meta({ description: 'Content type of input.', examples: ['signature'] })
        .exactOptional(),
      page_index: z
        .int()
        .meta({ description: 'Index of page that the input is on.', examples: [4] })
        .exactOptional(),
      read_only: z
        .boolean()
        .meta({
          description: 'Indicates whether this input is read-only (cannot be modified by signers).',
          examples: [true],
        })
        .exactOptional(),
      validation: z
        .union([
          SignRequestSignerInputValidationSchema,
          z
            .strictObject({})
            .nullable()
            .meta({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
        ])
        .meta({
          description:
            'Specifies the formatting rules that signers must follow for text field inputs.\nIf set, this validation is mandatory.',
          examples: [{ validation_type: 'email' }],
        })
        .exactOptional(),
      reason: z
        .string()
        .nullable()
        .meta({
          description:
            "The reason for the signer's input, applicable to signature or initial content types\nin a `cfr11` request flow. The value is `null` when not applicable.",
          examples: ['I read and approve this document'],
        })
        .exactOptional(),
      is_validated: z
        .boolean()
        .nullable()
        .meta({
          description:
            "Indicates whether the signer's input has been validated through re-authentication.\nApplicable only for signature or initial content types in a `cfr11` request flow.\nThe value is `null` for standard request flows or non-applicable input types.",
          examples: [true],
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Input created by a Signer on a Sign Request.' })
  .meta({ ref: 'SignRequestSignerInput' })

export type SignRequestSignerInput = z.infer<typeof SignRequestSignerInputSchema>

export const SignRequestSignerAttachmentSchema = z
  .object({
    id: z
      .string()
      .nullable()
      .meta({ description: 'Identifier of the attachment file.', examples: ['12345'] })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({
        description: 'Display name of the attachment file.',
        examples: ['proof_of_identity.pdf'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata describing a file uploaded by a signer as an attachment.' })
  .meta({ ref: 'SignRequestSignerAttachment' })

export type SignRequestSignerAttachment = z.infer<typeof SignRequestSignerAttachmentSchema>

export const SignRequestSignerSchema = z
  .intersection(
    SignRequestCreateSignerSchema,
    z.object({
      has_viewed_document: z
        .boolean()
        .meta({
          description: 'Set to `true` if the signer views the document.',
          examples: [true],
          readOnly: true,
        })
        .exactOptional(),
      signer_decision: z
        .object({
          type: z
            .enum(['signed', 'declined'])
            .meta({ description: 'Type of decision made by the signer.', examples: ['signed'] })
            .exactOptional(),
          finalized_at: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'Date and Time that the decision was made.',
              examples: ['2021-04-26T08:12:13.982Z'],
            })
            .exactOptional(),
          additional_info: z
            .string()
            .nullable()
            .meta({
              description:
                'Additional info about the decision, such as the decline reason from the signer.',
              examples: ['Requesting changes before signing.'],
            })
            .exactOptional(),
        })
        .nullable()
        .meta({ description: 'Final decision made by the signer.' })
        .exactOptional(),
      inputs: z.array(SignRequestSignerInputSchema).meta({ readOnly: true }).exactOptional(),
      embed_url: z
        .string()
        .nullable()
        .meta({
          description: 'URL to direct a signer to for signing.',
          examples: ['https://example.com'],
          readOnly: true,
        })
        .exactOptional(),
      iframeable_embed_url: z
        .string()
        .nullable()
        .meta({
          description:
            'This URL is specifically designed for\nsigning documents within an HTML `iframe` tag.\nIt will be returned in the response\nonly if the `embed_url_external_user_id`\nparameter was passed in the\n`create Box Sign request` call.',
          examples: [
            'https://app.box.com/embed/sign/document/gfhr4222-a331-494b-808b-79bc7f3992a3/f14d7098-a331-494b-808b-79bc7f3992a4',
          ],
        })
        .exactOptional(),
      attachments: z
        .array(SignRequestSignerAttachmentSchema)
        .nullable()
        .meta({ description: 'Attachments that the signer uploaded.' })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'The schema for a Signer object used\non the body of a Box Sign request object.',
  })
  .meta({ ref: 'SignRequestSigner' })

export type SignRequestSigner = z.infer<typeof SignRequestSignerSchema>

export const SignRequestSchema = z
  .intersection(
    SignRequestBaseSchema,
    z.object({
      type: z
        .literal('sign-request')
        .meta({
          description: 'The value will always be `sign-request`.',
          examples: ['sign-request'],
        })
        .exactOptional(),
      source_files: z
        .array(FileBaseSchema)
        .meta({
          description:
            'List of files to create a signing document from. This is currently limited to ten files. Only the ID and type fields are required for each file.',
        })
        .exactOptional(),
      signers: z
        .array(SignRequestSignerSchema)
        .meta({ description: 'Array of signers for the signature request.' })
        .exactOptional(),
      signature_color: z
        .string()
        .nullable()
        .meta({
          description: 'Force a specific color for the signature (blue, black, or red).',
          examples: ['blue'],
        })
        .exactOptional(),
      id: z
        .string()
        .meta({ description: 'Box Sign request ID.', examples: ['12345'] })
        .exactOptional(),
      prepare_url: z
        .string()
        .nullable()
        .meta({
          description:
            'This URL is returned if `is_document_preparation_needed` is\nset to `true` in the request. The parameter is used to prepare\nthe signature request\nusing the UI. The signature request is not\nsent until the preparation\nphase is complete.',
          examples: ['https://prepareurl.com'],
        })
        .exactOptional(),
      signing_log: z
        .intersection(
          FileMiniSchema,
          z
            .any()
            .meta({
              description:
                'Reference to a file that holds a log of all signer activity for\nthe request.',
            }),
        )
        .exactOptional(),
      status: z
        .enum([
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
        ])
        .meta({
          description: 'Describes the status of the signature request.',
          examples: ['converting'],
        })
        .exactOptional(),
      sign_files: z
        .object({
          files: z.array(FileMiniSchema).exactOptional(),
          is_ready_for_download: z
            .boolean()
            .meta({
              description:
                'Indicates whether the `sign_files` documents are processing\nand the PDFs may be out of date. A change to any document\nrequires processing on all `sign_files`. We\nrecommended waiting until processing is finished\n(and this value is true) before downloading the PDFs.',
              examples: [true],
            })
            .exactOptional(),
        })
        .meta({
          description:
            'List of files that will be signed, which are copies of the original\nsource files. A new version of these files are created as signers sign\nand can be downloaded at any point in the signing process.',
        })
        .exactOptional(),
      auto_expire_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description:
            'Uses `days_valid` to calculate the date and time, in GMT, the sign request will expire if unsigned.',
          examples: ['2021-04-26T08:12:13.982Z'],
        })
        .exactOptional(),
      parent_folder: z
        .intersection(
          FolderMiniSchema,
          z
            .any()
            .meta({
              description:
                'The destination folder to place final, signed document and signing\nlog.\n\nWhen this value was not passed in when the signature request was\ncreated, then we will use a default folder which is either the parent\nfolder of the first source file in the payload if we have the permission\nto upload to that folder or a folder called "My Sign Requests".',
            }),
        )
        .exactOptional(),
      collaborator_level: z
        .string()
        .nullable()
        .meta({
          description:
            'The collaborator level of the user to the sign request. Values can include "owner", "editor", and "viewer".',
          examples: ['owner'],
        })
        .exactOptional(),
      short_id: z
        .string()
        .meta({ description: 'Short identifier for the sign request.', examples: ['SR-12345'] })
        .exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'Timestamp marking when the sign request was created.',
          examples: ['2025-02-01T12:00:00Z'],
        })
        .exactOptional(),
      finished_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description: 'Timestamp indicating when all signing actions completed.',
          examples: ['2025-02-02T12:00:00Z'],
        })
        .exactOptional(),
      error_code: z
        .string()
        .nullable()
        .meta({
          description:
            'When the sign request is in an error state, identifies the specific\nreason. Null when no error code applies.',
          examples: ['cfr11_validation_failed'],
          readOnly: true,
        })
        .exactOptional(),
      sender_email: z
        .string()
        .nullable()
        .meta({
          description: 'The email address of the sender of the sign request.',
          examples: ['sender@box.com'],
        })
        .exactOptional(),
      sender_id: z
        .int()
        .nullable()
        .meta({ description: 'The user ID of the sender of the sign request.', examples: [12345] })
        .exactOptional(),
    }),
  )
  .meta({ description: 'A Box Sign request object.' })
  .meta({ ref: 'SignRequest' })

export type SignRequest = z.infer<typeof SignRequestSchema>

export const SignRequestCancelRequestSchema = z
  .object({
    reason: z
      .string()
      .meta({
        description: 'An optional reason for cancelling the sign request.',
        examples: ['Project cancelled'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Request body for cancelling a sign request.' })
  .meta({ ref: 'SignRequestCancelRequest' })

export type SignRequestCancelRequest = z.infer<typeof SignRequestCancelRequestSchema>

export const SignRequestCreateRequestSchema = z
  .intersection(
    SignRequestBaseSchema,
    z.object({
      source_files: z
        .array(FileBaseSchema)
        .max(10)
        .nullable()
        .meta({
          description:
            'List of files to create a signing document from. This is currently limited to ten files. Only the ID and type fields are required for each file.',
        })
        .exactOptional(),
      signature_color: z
        .enum(['blue', 'black', 'red'])
        .nullable()
        .meta({
          description: 'Force a specific color for the signature (blue, black, or red).',
          examples: ['blue'],
        })
        .exactOptional(),
      signers: z
        .array(SignRequestCreateSignerSchema)
        .meta({
          description:
            'Array of signers for the signature request. 35 is the\nmax number of signers permitted.\n\n**Note**: It may happen that some signers belong to conflicting [segments](https://developer.box.com/reference/resources/shield-information-barrier-segment-member) (user groups).\nThis means that due to the security policies, users are assigned to segments to prevent exchanges or communication that could lead to ethical conflicts.\nIn such a case, an attempt to send the sign request will result in an error.\n\nRead more about [segments and ethical walls](https://support.box.com/hc/en-us/articles/9920431507603-Understanding-Information-Barriers#h_01GFVJEHQA06N7XEZ4GCZ9GFAQ).',
        })
        .exactOptional(),
      parent_folder: z
        .intersection(
          FolderMiniSchema,
          z
            .any()
            .meta({
              description:
                'The destination folder to place final, signed document and signing\nlog. Only `ID` and `type` fields are required. The root folder,\nfolder ID `0`, cannot be used and can also not be null.\n\nWhen this value is not passed in when the signature request, then\nwe will use a default folder which is either the parent folder of\nthe first source file in the payload if we have the permission to\nupload to that folder or a folder called "My Sign Requests".',
            }),
        )
        .exactOptional(),
    }),
  )
  .meta({ description: 'Creates a Box Sign request object.' })
  .meta({ ref: 'SignRequestCreateRequest' })

export type SignRequestCreateRequest = z.infer<typeof SignRequestCreateRequestSchema>

export const SignRequestsSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The part of an API response that describes marker\nbased pagination.',
      }),
    z.object({
      entries: z
        .array(SignRequestSchema)
        .meta({ description: 'A list of Box Sign requests.' })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'A standard representation of a signature request, as returned from any Box Sign\nAPI endpoints by default.',
  })
  .meta({ ref: 'SignRequests' })

export type SignRequests = z.infer<typeof SignRequestsSchema>

export const TemplateSignerInputSchema = z
  .intersection(
    SignRequestPrefillTagSchema,
    z.object({
      type: z
        .enum(['signature', 'date', 'text', 'checkbox', 'attachment', 'radio', 'dropdown'])
        .meta({ description: 'Type of input.', examples: ['text'] })
        .exactOptional(),
      content_type: z
        .enum([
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
        ])
        .meta({ description: 'Content type of input.', examples: ['text'] })
        .exactOptional(),
      is_required: z
        .boolean()
        .meta({ description: 'Whether or not the input is required.', examples: [true] })
        .exactOptional(),
      page_index: z
        .int()
        .meta({ description: 'Index of page that the input is on.', examples: [4] })
        .exactOptional(),
      document_id: z
        .string()
        .nullable()
        .meta({
          description: 'Document identifier.',
          examples: ['123075213-eb54b537-8b25-445e-87c1-5a1c67d8cbd7'],
        })
        .exactOptional(),
      dropdown_choices: z
        .array(z.string())
        .nullable()
        .meta({
          description:
            'When the input is of the type `dropdown` this\nvalues will be filled with all the\ndropdown options.',
          examples: [['Yes', 'No', 'Maybe']],
        })
        .exactOptional(),
      group_id: z
        .string()
        .nullable()
        .meta({
          description:
            'When the input is of type `radio` they can be\ngrouped to gather with this identifier.',
          examples: ['da317330-225a-4c72-89ad-0d6dcaaf4df6'],
        })
        .exactOptional(),
      coordinates: z
        .object({
          x: z
            .number()
            .meta({
              description:
                'Relative x coordinate to the page the input is on, ranging from 0 to 1.',
              examples: [0.672258592471358],
            })
            .exactOptional(),
          y: z
            .number()
            .meta({
              description:
                'Relative y coordinate to the page the input is on, ranging from 0 to 1.',
              examples: [0.18654283173599448],
            })
            .exactOptional(),
        })
        .meta({ description: 'Where the input is located on a page.' })
        .exactOptional(),
      dimensions: z
        .object({
          width: z
            .number()
            .meta({
              description: 'Relative width to the page the input is on, ranging from 0 to 1.',
              examples: [0.2618657937806874],
            })
            .exactOptional(),
          height: z
            .number()
            .meta({
              description: 'Relative height to the page the input is on, ranging from 0 to 1.',
              examples: [0.05311728090109673],
            })
            .exactOptional(),
        })
        .meta({ description: 'The size of the input.' })
        .exactOptional(),
      label: z
        .string()
        .nullable()
        .meta({
          description:
            'The label field is used especially for text, attachment, radio, and checkbox type inputs.',
          examples: ['Legal name'],
        })
        .exactOptional(),
      read_only: z
        .boolean()
        .meta({
          description: 'Indicates whether this input is read-only (cannot be modified by signers).',
          examples: [true],
        })
        .exactOptional(),
      validation: z
        .union([
          SignRequestSignerInputValidationSchema,
          z
            .strictObject({})
            .nullable()
            .meta({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
        ])
        .meta({
          description:
            'Specifies the formatting rules that signers must follow for text field inputs.\nIf set, this validation is mandatory.',
          examples: [{ validation_type: 'email' }],
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Input created by a Signer on a Template.' })
  .meta({ ref: 'TemplateSignerInput' })

export type TemplateSignerInput = z.infer<typeof TemplateSignerInputSchema>

export const TemplateSignerVerificationMethodLoginSchema = z
  .object({
    type: z
      .literal('login')
      .meta({ description: 'The type of verification method.', examples: ['login'] }),
  })
  .meta({
    description:
      'When used as a verification method the signer will need to \nlog in to a Box account before signing the request. If the \nsigner does not have an existing account, they will have the \noption to create a free Box account.',
  })
  .meta({ ref: 'TemplateSignerVerificationMethodLogin' })

export type TemplateSignerVerificationMethodLogin = z.infer<
  typeof TemplateSignerVerificationMethodLoginSchema
>

export const TemplateSignerVerificationMethodPhoneSMSSchema = z
  .object({
    type: z
      .literal('phone')
      .meta({ description: 'The type of verification method.', examples: ['phone'] }),
  })
  .meta({
    description:
      'When used as a verification method, prior to signing the document, \nthe signer will have to verify themselves using two-factor \nauthentication by receiving an SMS message on their phone.',
  })
  .meta({ ref: 'TemplateSignerVerificationMethodPhoneSMS' })

export type TemplateSignerVerificationMethodPhoneSMS = z.infer<
  typeof TemplateSignerVerificationMethodPhoneSMSSchema
>

export const TemplateSignerVerificationMethodCacPivSchema = z
  .object({
    type: z
      .literal('cac_piv')
      .meta({ description: 'The type of verification method.', examples: ['cac_piv'] }),
  })
  .meta({
    description:
      'The verification method to be used when user has to verify themselves using a CAC/PIV smart-card.',
  })
  .meta({ ref: 'TemplateSignerVerificationMethodCacPiv' })

export type TemplateSignerVerificationMethodCacPiv = z.infer<
  typeof TemplateSignerVerificationMethodCacPivSchema
>

export const TemplateSignerVerificationMethodSchema = z
  .xor([
    TemplateSignerVerificationMethodLoginSchema,
    TemplateSignerVerificationMethodPhoneSMSSchema,
    TemplateSignerVerificationMethodCacPivSchema,
  ])
  .meta({
    description:
      'A verification method for a signer in a Sign Request Template.\nThis property can be used instead of the `login_required`, `is_phone_number_required` properties.\nIf this property is used, the `login_required` and `is_phone_number_required` properties will be ignored.',
  })
  .meta({ ref: 'TemplateSignerVerificationMethod' })

export type TemplateSignerVerificationMethod = z.infer<
  typeof TemplateSignerVerificationMethodSchema
>

export const TemplateSignerSchema = z
  .object({
    inputs: z.array(TemplateSignerInputSchema).meta({ readOnly: true }).exactOptional(),
    email: z
      .string()
      .nullable()
      .meta({ description: 'Email address of the signer.', examples: ['example@mail.com'] })
      .exactOptional(),
    role: z
      .enum(['signer', 'approver', 'final_copy_reader'])
      .default('signer')
      .meta({
        description:
          'Defines the role of the signer in the signature request. A role of\n`signer` needs to sign the document, a role `approver`\napproves the document and\na `final_copy_reader` role only\nreceives the final signed document and signing log.',
        examples: ['signer'],
      })
      .exactOptional(),
    is_in_person: z
      .boolean()
      .meta({
        description:
          'Used in combination with an embed URL for a sender.\nAfter the sender signs, they will be\nredirected to the next `in_person` signer.',
        examples: [true],
      })
      .exactOptional(),
    order: z
      .int()
      .min(0)
      .meta({ description: 'Order of the signer.', examples: [2] })
      .exactOptional(),
    signer_group_id: z
      .string()
      .nullable()
      .meta({
        description:
          'If provided, this value points signers that are assigned the same inputs and belongs to same signer group.\nA signer group is not a Box Group. It is an entity that belongs to the template itself and can only be used\nwithin Box Sign requests created from it.',
        examples: ['cd4ff89-8fc1-42cf-8b29-1890dedd26d7'],
      })
      .exactOptional(),
    label: z
      .string()
      .nullable()
      .meta({
        description:
          'A placeholder label for the signer set by the template creator to differentiate between signers.',
        examples: ['Jane Doe'],
      })
      .exactOptional(),
    public_id: z
      .string()
      .meta({
        description:
          'An identifier for the signer. This can be used to identify a signer within the template.',
        examples: ['RJZYYVPR'],
      })
      .exactOptional(),
    is_password_required: z
      .boolean()
      .nullable()
      .meta({
        description:
          'If true for signers with a defined email, the password provided when the template was created is used by default. \nIf true for signers without a specified / defined email, the creator needs to provide a password when using the template.',
        examples: [true],
      })
      .exactOptional(),
    is_phone_number_required: z
      .boolean()
      .nullable()
      .meta({
        description:
          'If true for signers with a defined email, the phone number provided when the template was created is used by default. \nIf true for signers without a specified / defined email, the template creator needs to provide a phone number when creating a request.',
        examples: [true],
      })
      .exactOptional(),
    login_required: z
      .boolean()
      .nullable()
      .meta({
        description: 'If true, the signer is required to login to access the document.',
        examples: [true],
      })
      .exactOptional(),
    verification_method: z
      .union([
        TemplateSignerVerificationMethodSchema,
        z
          .strictObject({})
          .nullable()
          .meta({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
      ])
      .meta({
        description: 'The verification method for the signer.',
        examples: [{ type: 'login' }],
      })
      .exactOptional(),
  })
  .meta({ description: 'The schema for a Signer for Templates.' })
  .meta({ ref: 'TemplateSigner' })

export type TemplateSigner = z.infer<typeof TemplateSignerSchema>

export const SignTemplateSchema = z
  .object({
    type: z
      .literal('sign-template')
      .meta({
        description: 'The value will always be `sign-template`.',
        examples: ['sign-template'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'Template identifier.',
        examples: ['4206996024-14944f75-c34b-478a-95a1-264b1ff80d35'],
      })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'The name of the template.', examples: ['Official contract'] })
      .exactOptional(),
    email_subject: z
      .string()
      .nullable()
      .meta({
        description:
          'Subject of signature request email. This is cleaned by sign\nrequest. If this field is not passed, a default subject will be used.',
        examples: ['Sign Request from Acme'],
      })
      .exactOptional(),
    email_message: z
      .string()
      .nullable()
      .meta({
        description:
          'Message to include in signature request email. The field\nis cleaned through sanitization of specific characters. However,\nsome html tags are allowed. Links included in the\nmessage are also converted to hyperlinks in the email. The\nmessage may contain the following html tags including `a`, `abbr`,\n`acronym`, `b`, `blockquote`, `code`, `em`, `i`, `ul`, `li`, `ol`, and\n`strong`. Be aware that when the text\nto html ratio is too high, the email\nmay end up in spam filters. Custom styles on\nthese tags are not allowed.\nIf this field is not passed, a default message will be used.',
        examples: ['Hello! Please sign the document below'],
      })
      .exactOptional(),
    days_valid: z
      .int()
      .min(0)
      .max(730)
      .nullable()
      .meta({
        description:
          'Set the number of days after which the\ncreated signature request will automatically\nexpire if not completed. By default, we do\nnot apply any expiration date on signature\nrequests, and the signature request does not expire.',
        examples: [2],
      })
      .exactOptional(),
    parent_folder: z
      .intersection(
        FolderMiniSchema,
        z
          .any()
          .meta({
            description:
              'The destination folder to place final, signed document and signing\nlog. Only `ID` and `type` fields are required. The root folder,\nfolder ID `0`, cannot be used.',
          }),
      )
      .exactOptional(),
    source_files: z
      .array(FileMiniSchema)
      .meta({
        description:
          'List of files to create a signing document from.\nOnly the ID and type fields are required\nfor each file.',
      })
      .exactOptional(),
    are_fields_locked: z
      .boolean()
      .meta({
        description: 'Indicates if the template input\nfields are editable or not.',
        examples: [false],
      })
      .exactOptional(),
    are_options_locked: z
      .boolean()
      .meta({
        description:
          'Indicates if the template document options\nare editable or not,\nfor example renaming the document.',
        examples: [true],
      })
      .exactOptional(),
    are_recipients_locked: z
      .boolean()
      .meta({
        description: 'Indicates if the template signers are editable or not.',
        examples: [false],
      })
      .exactOptional(),
    are_email_settings_locked: z
      .boolean()
      .meta({
        description: 'Indicates if the template email settings are editable or not.',
        examples: [true],
      })
      .exactOptional(),
    are_files_locked: z
      .boolean()
      .meta({
        description:
          'Indicates if the template files are editable or not.\nThis includes deleting or renaming template files.',
        examples: [true],
      })
      .exactOptional(),
    signers: z
      .array(TemplateSignerSchema)
      .meta({
        description:
          'Array of signers for the template.\n\n**Note**: It may happen that some signers specified in the template belong to conflicting [segments](https://developer.box.com/reference/resources/shield-information-barrier-segment-member) (user groups).\nThis means that due to the security policies, users are assigned to segments to prevent exchanges or communication that could lead to ethical conflicts.\nIn such a case, an attempt to send a sign request based on a template that lists signers in conflicting segments will result in an error.\n\nRead more about [segments and ethical walls](https://support.box.com/hc/en-us/articles/9920431507603-Understanding-Information-Barriers#h_01GFVJEHQA06N7XEZ4GCZ9GFAQ).',
      })
      .exactOptional(),
    additional_info: z
      .object({
        non_editable: z
          .array(
            z.enum([
              'email_subject',
              'email_message',
              'name',
              'days_valid',
              'signers',
              'source_files',
            ]),
          )
          .meta({ description: 'Non editable fields.', examples: [['email_subject', 'name']] })
          .exactOptional(),
        required: z
          .object({
            signers: z
              .array(z.array(z.literal('email')).meta({ examples: [['email']] }))
              .meta({ description: 'Required signer fields.', examples: [[['email'], ['email']]] })
              .exactOptional(),
          })
          .meta({ description: 'Required fields.' })
          .exactOptional(),
      })
      .meta({
        description:
          'Additional information on which fields are\nrequired and which fields are not editable.',
      })
      .exactOptional(),
    ready_sign_link: z
      .object({
        url: z
          .string()
          .meta({
            description: 'The URL that can be sent to signers.',
            examples: [
              '"https://app.box.com/sign/\nready-sign-link/a1cdf2c7-fa81-4a67-8163-1e5f4dbe5178"',
            ],
          })
          .exactOptional(),
        name: z
          .string()
          .nullable()
          .meta({ description: 'Request name.', examples: ['Official contract'] })
          .exactOptional(),
        instructions: z
          .string()
          .nullable()
          .meta({
            description: 'Extra instructions for all signers.',
            examples: ['Hello! Please sign the document below'],
          })
          .exactOptional(),
        folder_id: z
          .string()
          .nullable()
          .meta({
            description:
              'The destination folder to place final,\nsigned document and signing\nlog. Only `ID` and `type` fields are required.\nThe root folder,\nfolder ID `0`, cannot be used.',
            examples: ['12345'],
          })
          .exactOptional(),
        is_notification_disabled: z
          .boolean()
          .meta({
            description: 'Whether to disable notifications when\na signer has signed.',
            examples: [true],
          })
          .exactOptional(),
        is_active: z
          .boolean()
          .meta({
            description: 'Whether the ready sign link is enabled or not.',
            examples: [false],
          })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          "Box's ready-sign link feature enables you to create a\nlink to a signature request that\nyou've created from a template. Use this link\nwhen you want to post a signature request\non a public form — such as an email, social media post,\nor web page — without knowing who the signers will be.\nNote: The ready-sign link feature is\nlimited to Enterprise Plus customers and not\navailable to Box Verified Enterprises.",
      })
      .exactOptional(),
    custom_branding: z
      .object({
        company_name: z
          .string()
          .nullable()
          .meta({ description: 'Name of the company.', examples: ['Corporation inc.'] })
          .exactOptional(),
        logo_uri: z
          .string()
          .nullable()
          .meta({
            description: 'Custom branding logo URI in the form of a base64 image.',
            examples: [
              'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA\nAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A\n8AAQUBAScY42YAAAAASUVORK5CYII=',
            ],
          })
          .exactOptional(),
        branding_color: z
          .string()
          .nullable()
          .meta({ description: 'Custom branding color in hex.', examples: ['9E5E6F'] })
          .exactOptional(),
        email_footer_text: z
          .string()
          .nullable()
          .meta({
            description: 'Content of the email footer.',
            examples: ['Contact email email@mail.com'],
          })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'Custom branding applied to notifications\nand signature requests.' })
      .exactOptional(),
    request_flow: z
      .string()
      .nullable()
      .meta({
        description:
          'The sign flow of sign requests created from the template. Values can include `standard` or `cfr11`.',
        examples: ['standard'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A Box Sign template object.' })
  .meta({ ref: 'SignTemplate' })

export type SignTemplate = z.infer<typeof SignTemplateSchema>

export const SignTemplatesSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
        prev_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the previous page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The part of an API response that describes marker\nbased pagination.',
      }),
    z.object({
      entries: z
        .array(SignTemplateSchema)
        .meta({ description: 'A list of templates.' })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'A list of templates, as returned from any Box Sign\nAPI endpoints by default.',
  })
  .meta({ ref: 'SignTemplates' })

export type SignTemplates = z.infer<typeof SignTemplatesSchema>

export const TimelineSkillCardSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The optional date and time this card was created at.',
        examples: ['2018-04-13T13:53:23-07:00'],
      })
      .exactOptional(),
    type: z
      .literal('skill_card')
      .meta({ description: 'The value will always be `skill_card`.', examples: ['skill_card'] }),
    skill_card_type: z
      .literal('timeline')
      .meta({ description: 'The value will always be `timeline`.', examples: ['timeline'] }),
    skill_card_title: z
      .object({
        code: z
          .string()
          .meta({ description: 'An optional identifier for the title.', examples: ['Faces'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ description: 'The actual title to show in the UI.', examples: ['Faces'] }),
      })
      .meta({ description: 'The title of the card.' })
      .exactOptional(),
    skill: z
      .object({
        type: z
          .literal('service')
          .meta({ description: 'The value will always be `service`.', examples: ['service'] }),
        id: z
          .string()
          .meta({
            description:
              'A custom identifier that represent the service that\napplied this metadata.',
            examples: ['image-recognition-service'],
          }),
      })
      .meta({ description: 'The service that applied this metadata.' }),
    invocation: z
      .object({
        type: z
          .literal('skill_invocation')
          .meta({
            description: 'The value will always be `skill_invocation`.',
            examples: ['skill_invocation'],
          }),
        id: z
          .string()
          .meta({
            description:
              'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
            examples: ['image-recognition-service-123'],
          }),
      })
      .meta({
        description:
          'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
      }),
    duration: z
      .int()
      .meta({ description: 'An total duration in seconds of the timeline.', examples: [1000] })
      .exactOptional(),
    entries: z
      .array(
        z
          .object({
            text: z
              .string()
              .meta({
                description:
                  'The text of the entry. This would be the display\nname for an item being placed on the timeline, for example the name\nof the person who was detected in a video.',
                examples: ['John'],
              })
              .exactOptional(),
            appears: z
              .array(
                z
                  .object({
                    start: z
                      .int()
                      .meta({
                        description:
                          'The time in seconds when an\nentry should start appearing on a timeline.',
                        examples: [1],
                      })
                      .exactOptional(),
                    end: z
                      .int()
                      .meta({
                        description:
                          'The time in seconds when an\nentry should stop appearing on a timeline.',
                        examples: [20],
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'The timestamp for an entry.' }),
              )
              .meta({
                description:
                  'Defines a list of timestamps for when this item should appear on the\ntimeline.',
              })
              .exactOptional(),
            image_url: z
              .string()
              .meta({
                description:
                  'The image to show on a for an entry that appears\non a timeline. This image URL is required for every entry.\n\nThe image will be shown in a\nlist of items (for example faces), and clicking\nthe image will show the user where that entry\nappears during the duration of this entry.',
                examples: ['https://example.com/image1.jpg'],
              })
              .exactOptional(),
          })
          .meta({ description: "An single item that's placed on multiple items on the timeline." }),
      )
      .meta({ description: 'A list of entries on the timeline.' }),
  })
  .meta({ description: 'A Box Skill metadata card that places a list of images on a\ntimeline.' })
  .meta({ ref: 'TimelineSkillCard' })

export type TimelineSkillCard = z.infer<typeof TimelineSkillCardSchema>

export const TranscriptSkillCardSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The optional date and time this card was created at.',
        examples: ['2018-04-13T13:53:23-07:00'],
      })
      .exactOptional(),
    type: z
      .literal('skill_card')
      .meta({ description: 'The value will always be `skill_card`.', examples: ['skill_card'] }),
    skill_card_type: z
      .literal('transcript')
      .meta({ description: 'The value will always be `transcript`.', examples: ['transcript'] }),
    skill_card_title: z
      .object({
        code: z
          .string()
          .meta({
            description: 'An optional identifier for the title.',
            examples: ['my_transcripts'],
          })
          .exactOptional(),
        message: z
          .string()
          .meta({
            description: 'The actual title to show in the UI.',
            examples: ['My Transcripts'],
          }),
      })
      .meta({ description: 'The title of the card.' })
      .exactOptional(),
    skill: z
      .object({
        type: z
          .literal('service')
          .meta({ description: 'The value will always be `service`.', examples: ['service'] }),
        id: z
          .string()
          .meta({
            description:
              'A custom identifier that represent the service that\napplied this metadata.',
            examples: ['transciption-service'],
          }),
      })
      .meta({ description: 'The service that applied this metadata.' }),
    invocation: z
      .object({
        type: z
          .literal('skill_invocation')
          .meta({
            description: 'The value will always be `skill_invocation`.',
            examples: ['skill_invocation'],
          }),
        id: z
          .string()
          .meta({
            description:
              'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
            examples: ['transciption-service-123'],
          }),
      })
      .meta({
        description:
          'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
      }),
    duration: z
      .int()
      .meta({
        description:
          'An optional total duration in seconds.\n\nUsed with a `skill_card_type` of `transcript` or\n`timeline`.',
        examples: [1000],
      })
      .exactOptional(),
    entries: z
      .array(
        z
          .object({
            text: z
              .string()
              .meta({
                description:
                  'The text of the entry. This would be the transcribed text assigned\nto the entry on the timeline.',
                examples: ['Hi, and welcome to this video...'],
              })
              .exactOptional(),
            appears: z
              .array(
                z
                  .object({
                    start: z
                      .int()
                      .meta({
                        description:
                          'The time in seconds when an\nentry should start appearing on a timeline.',
                        examples: [1],
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'The timestamp for an entry.' }),
              )
              .meta({
                description:
                  'Defines when a transcribed bit of text appears. This only includes a\nstart time and no end time.',
              })
              .exactOptional(),
          })
          .meta({ description: 'An entry in the `entries` attribute of a metadata card.' }),
      )
      .meta({
        description:
          'A list of entries for the card. This represents the individual entries of\nthe transcription.',
      }),
  })
  .meta({ description: 'A Box Skill metadata card that adds a transcript to a file.' })
  .meta({ ref: 'TranscriptSkillCard' })

export type TranscriptSkillCard = z.infer<typeof TranscriptSkillCardSchema>

export const StatusSkillCardSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The optional date and time this card was created at.',
        examples: ['2018-04-13T13:53:23-07:00'],
      })
      .exactOptional(),
    type: z
      .literal('skill_card')
      .meta({ description: 'The value will always be `skill_card`.', examples: ['skill_card'] }),
    skill_card_type: z
      .literal('status')
      .meta({ description: 'The value will always be `status`.', examples: ['status'] }),
    skill_card_title: z
      .object({
        code: z
          .string()
          .meta({ description: 'An optional identifier for the title.', examples: ['status'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ description: 'The actual title to show in the UI.', examples: ['Status'] }),
      })
      .meta({ description: 'The title of the card.' })
      .exactOptional(),
    status: z
      .object({
        code: z
          .enum(['invoked', 'processing', 'success', 'transient_failure', 'permanent_failure'])
          .meta({
            description:
              'A code for the status of this Skill invocation. By\ndefault each of these will have their own accompanied\nmessages. These can be adjusted by setting the `message`\nvalue on this object.',
            examples: ['success'],
          }),
        message: z
          .string()
          .meta({
            description:
              'A custom message that can be provided with this status.\nThis will be shown in the web app to the end user.',
            examples: ["We're preparing to process your file. Please hold on!"],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Sets the status of the skill. This can be used to show a message to the user while the Skill is processing the data, or if it was not able to process the file.',
      }),
    skill: z
      .object({
        type: z
          .literal('service')
          .meta({ description: 'The value will always be `service`.', examples: ['service'] }),
        id: z
          .string()
          .meta({
            description:
              'A custom identifier that represent the service that\napplied this metadata.',
            examples: ['image-recognition-service'],
          }),
      })
      .meta({ description: 'The service that applied this metadata.' }),
    invocation: z
      .object({
        type: z
          .literal('skill_invocation')
          .meta({
            description: 'The value will always be `skill_invocation`.',
            examples: ['skill_invocation'],
          }),
        id: z
          .string()
          .meta({
            description:
              'A custom identifier that represent the instance of\nthe service that applied this metadata. For example,\nif your `image-recognition-service` runs on multiple\nnodes, this field can be used to identify the ID of\nthe node that was used to apply the metadata.',
            examples: ['image-recognition-service-123'],
          }),
      })
      .meta({
        description:
          'The invocation of this service, used to track\nwhich instance of a service applied the metadata.',
      }),
  })
  .meta({
    description: 'A Box Skill metadata card that puts a status message in the metadata sidebar.',
  })
  .meta({ ref: 'StatusSkillCard' })

export type StatusSkillCard = z.infer<typeof StatusSkillCardSchema>

export const SkillCardSchema = z
  .xor([
    KeywordSkillCardSchema,
    TimelineSkillCardSchema,
    TranscriptSkillCardSchema,
    StatusSkillCardSchema,
  ])
  .meta({ description: 'Box Skill card.' })
  .meta({ ref: 'SkillCard' })

export type SkillCard = z.infer<typeof SkillCardSchema>

export const SkillCardsMetadataSchema = z
  .object({
    $canEdit: z
      .boolean()
      .meta({ description: 'Whether the user can edit this metadata.', examples: [true] })
      .exactOptional(),
    $id: z
      .uuid()
      .max(36)
      .meta({
        description: 'A UUID to identify the metadata object.',
        examples: ['01234500-12f1-1234-aa12-b1d234cb567e'],
      })
      .exactOptional(),
    $parent: z
      .string()
      .meta({ description: 'An ID for the parent folder.', examples: ['folder_59449484661,'] })
      .exactOptional(),
    $scope: z
      .string()
      .meta({
        description: 'An ID for the scope in which this template\nhas been applied.',
        examples: ['enterprise_27335'],
      })
      .exactOptional(),
    $template: z
      .string()
      .meta({ description: 'The name of the template.', examples: ['properties'] })
      .exactOptional(),
    $type: z
      .string()
      .meta({
        description:
          'A unique identifier for the "type" of this instance. This is an internal\nsystem property and should not be used by a client application.',
        examples: ['properties-6bcba49f-ca6d-4d2a-a758-57fe6edf44d0'],
      })
      .exactOptional(),
    $typeVersion: z
      .int()
      .meta({
        description:
          'The last-known version of the template of the object. This is an internal\nsystem property and should not be used by a client application.',
        examples: [2],
      })
      .exactOptional(),
    $version: z
      .int()
      .meta({
        description:
          'The version of the metadata object. Starts at 0 and increases every time\na user-defined property is modified.',
        examples: [1],
      })
      .exactOptional(),
    cards: z
      .array(SkillCardSchema)
      .meta({ description: 'A list of Box Skill cards that have been applied to this file.' })
      .exactOptional(),
  })
  .meta({ description: 'The metadata assigned to a using for Box skills.' })
  .meta({ ref: 'SkillCardsMetadata' })

export type SkillCardsMetadata = z.infer<typeof SkillCardsMetadataSchema>

export const StoragePolicyMiniSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this storage policy.',
        examples: ['11446498'],
      }),
    type: z
      .literal('storage_policy')
      .meta({
        description: 'The value will always be `storage_policy`.',
        examples: ['storage_policy'],
      }),
  })
  .meta({ description: 'A mini description of a Storage Policy object.' })
  .meta({ ref: 'StoragePolicy--Mini' })

export type StoragePolicyMini = z.infer<typeof StoragePolicyMiniSchema>

export const StoragePolicySchema = z
  .intersection(
    StoragePolicyMiniSchema,
    z.object({
      name: z
        .string()
        .meta({ description: 'A descriptive name of the region.', examples: ['Montreal / Dublin'] })
        .exactOptional(),
    }),
  )
  .meta({ description: 'The Storage Policy object describes the storage zone.' })
  .meta({ ref: 'StoragePolicy' })

export type StoragePolicy = z.infer<typeof StoragePolicySchema>

export const StoragePoliciesSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
        prev_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the previous page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The part of an API response that describes marker\nbased pagination.',
      }),
    z.object({
      entries: z
        .array(StoragePolicySchema)
        .meta({ description: 'A list of storage policies.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'A list of storage policies.' })
  .meta({ ref: 'StoragePolicies' })

export type StoragePolicies = z.infer<typeof StoragePoliciesSchema>

export const StoragePolicyAssignmentSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for a storage policy assignment.',
        examples: ['ZW50ZXJwcmlzZV8xMjM0NTY3ODkw'],
      }),
    type: z
      .literal('storage_policy_assignment')
      .meta({
        description: 'The value will always be `storage_policy_assignment`.',
        examples: ['storage_policy_assignment'],
      }),
    storage_policy: z
      .intersection(
        StoragePolicyMiniSchema,
        z.any().meta({ description: 'The assigned storage policy.' }),
      )
      .exactOptional(),
    assigned_to: z
      .intersection(
        z
          .object({
            id: z
              .string()
              .meta({
                description: 'The unique identifier for this object.',
                examples: ['11446498'],
              })
              .exactOptional(),
            type: z
              .string()
              .meta({ description: 'The type for this object.', examples: ['file'] })
              .exactOptional(),
          })
          .meta({ description: 'The bare basic reference for an object.' }),
        z.any().meta({ description: 'The enterprise or use the policy is assigned to.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The assignment of a storage policy to a user or enterprise.' })
  .meta({ ref: 'StoragePolicyAssignment' })

export type StoragePolicyAssignment = z.infer<typeof StoragePolicyAssignmentSchema>

export const StoragePolicyAssignmentsSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
        prev_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the previous page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The part of an API response that describes marker\nbased pagination.',
      }),
    z.object({
      entries: z
        .array(StoragePolicyAssignmentSchema)
        .meta({ description: 'A list of storage policy assignments.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'A list of storage policy assignments.' })
  .meta({ ref: 'StoragePolicyAssignments' })

export type StoragePolicyAssignments = z.infer<typeof StoragePolicyAssignmentsSchema>

export const TaskAssignmentSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this task assignment.',
        examples: ['11446498'],
      })
      .exactOptional(),
    type: z
      .literal('task_assignment')
      .meta({
        description: 'The value will always be `task_assignment`.',
        examples: ['task_assignment'],
      })
      .exactOptional(),
    item: z
      .intersection(
        FileMiniSchema,
        z.any().meta({ description: 'The file that the task has been assigned to.' }),
      )
      .exactOptional(),
    assigned_to: z
      .intersection(
        UserMiniSchema,
        z.any().meta({ description: 'The user that the task has been assigned to.' }),
      )
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A message that will is included with the task\nassignment. This is visible to the assigned user in the web and mobile\nUI.',
        examples: ['Please review'],
      })
      .exactOptional(),
    completed_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date at which this task assignment was\ncompleted. This will be `null` if the task is not completed yet.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    assigned_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date at which this task was assigned to the user.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    reminded_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date at which the assigned user was reminded of this task\nassignment.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    resolution_state: z
      .enum(['completed', 'incomplete', 'approved', 'rejected'])
      .meta({
        description:
          'The current state of the assignment. The available states depend on\nthe `action` value of the task object.',
        examples: ['incomplete'],
      })
      .exactOptional(),
    assigned_by: z
      .intersection(
        UserMiniSchema,
        z.any().meta({ description: 'The user who assigned this task.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A task assignment defines which task is assigned to which user to complete.',
  })
  .meta({ ref: 'TaskAssignment' })

export type TaskAssignment = z.infer<typeof TaskAssignmentSchema>

export const TaskAssignmentsSchema = z
  .object({
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The total number of items in this collection.', examples: [100] })
      .exactOptional(),
    entries: z
      .array(TaskAssignmentSchema)
      .meta({ description: 'A list of task assignments.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of task assignments.' })
  .meta({ ref: 'TaskAssignments' })

export type TaskAssignments = z.infer<typeof TaskAssignmentsSchema>

export const TaskSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The unique identifier for this task.', examples: ['11446498'] })
      .exactOptional(),
    type: z
      .literal('task')
      .meta({ description: 'The value will always be `task`.', examples: ['task'] })
      .exactOptional(),
    item: z
      .intersection(
        FileMiniSchema,
        z.any().meta({ description: 'The file associated with the task.' }),
      )
      .exactOptional(),
    due_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the task is due.', examples: ['2012-12-12T10:53:43-08:00'] })
      .exactOptional(),
    action: z
      .enum(['review', 'complete'])
      .meta({
        description: 'The type of task the task assignee will be prompted to\nperform.',
        examples: ['review'],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'A message that will be included with the task.',
        examples: ['Legal review'],
      })
      .exactOptional(),
    task_assignment_collection: z
      .intersection(
        TaskAssignmentsSchema,
        z
          .any()
          .meta({
            description: 'A collection of task assignment objects\nassociated with the task.',
          }),
      )
      .exactOptional(),
    is_completed: z
      .boolean()
      .meta({ description: 'Whether the task has been completed.', examples: [true] })
      .exactOptional(),
    created_by: z
      .intersection(UserMiniSchema, z.any().meta({ description: 'The user who created the task.' }))
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the task object was created.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    completion_rule: z
      .enum(['all_assignees', 'any_assignee'])
      .meta({
        description:
          'Defines which assignees need to complete this task before the task\nis considered completed.\n\n* `all_assignees` requires all assignees to review or\napprove the task in order for it to be considered completed.\n* `any_assignee` accepts any one assignee to review or\napprove the task in order for it to be considered completed.',
        examples: ['all_assignees'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A task allows for file-centric workflows within Box. Users can\ncreate tasks on files and assign them to other users for them to complete the\ntasks.',
  })
  .meta({ ref: 'Task' })

export type Task = z.infer<typeof TaskSchema>

export const TasksSchema = z
  .object({
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.',
        examples: [5000],
      })
      .exactOptional(),
    entries: z.array(TaskSchema).meta({ description: 'A list of tasks.' }).exactOptional(),
  })
  .meta({ description: 'A list of tasks.' })
  .meta({ ref: 'Tasks' })

export type Tasks = z.infer<typeof TasksSchema>

export const TermsOfServiceSchema = z
  .intersection(
    TermsOfServiceBaseSchema,
    z.object({
      status: z
        .enum(['enabled', 'disabled'])
        .meta({ description: 'Whether these terms are enabled or not.', examples: ['enabled'] })
        .exactOptional(),
      enterprise: z
        .intersection(
          z
            .object({
              id: z
                .string()
                .meta({
                  description: 'The unique identifier for this enterprise.',
                  examples: ['11446498'],
                })
                .exactOptional(),
              type: z
                .literal('enterprise')
                .meta({
                  description: 'The value will always be `enterprise`.',
                  examples: ['enterprise'],
                })
                .exactOptional(),
              name: z
                .string()
                .meta({ description: 'The name of the enterprise.', examples: ['Acme Inc.'] })
                .exactOptional(),
            })
            .meta({ description: 'A representation of a Box enterprise.' }),
          z.any().meta({ description: 'The enterprise these terms apply to.' }),
        )
        .exactOptional(),
      tos_type: z
        .enum(['managed', 'external'])
        .meta({
          description: 'Whether to apply these terms to managed users or external users.',
          examples: ['managed'],
        })
        .exactOptional(),
      text: z
        .string()
        .meta({
          description:
            'The text for your terms and conditions. This text could be\nempty if the `status` is set to `disabled`.',
          examples: ['By using this service, you agree to ...'],
        })
        .exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'When the legal item was created.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      modified_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'When the legal item was modified.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'The root-level record that is supposed to represent a\nsingle Terms of Service.',
  })
  .meta({ ref: 'TermsOfService' })

export type TermsOfService = z.infer<typeof TermsOfServiceSchema>

export const TermsOfServicesSchema = z
  .object({
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The total number of objects.', examples: [2] })
      .exactOptional(),
    entries: z
      .array(TermsOfServiceSchema)
      .meta({ description: 'A list of terms of service objects.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of terms of services.' })
  .meta({ ref: 'TermsOfServices' })

export type TermsOfServices = z.infer<typeof TermsOfServicesSchema>

export const TermsOfServiceUserStatusSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this terms of service user status.',
        examples: ['11446498'],
      }),
    type: z
      .literal('terms_of_service_user_status')
      .meta({
        description: 'The value will always be `terms_of_service_user_status`.',
        examples: ['terms_of_service_user_status'],
      }),
    tos: z
      .intersection(
        TermsOfServiceBaseSchema,
        z.any().meta({ description: 'The terms of service.' }),
      )
      .exactOptional(),
    user: z
      .intersection(UserMiniSchema, z.any().meta({ description: 'The user.' }))
      .exactOptional(),
    is_accepted: z
      .boolean()
      .meta({ description: 'If the user has accepted the terms of services.', examples: [true] })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the legal item was created.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    modified_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the legal item was modified.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
  })
  .meta({ description: 'The association between a Terms of Service and a user.' })
  .meta({ ref: 'TermsOfServiceUserStatus' })

export type TermsOfServiceUserStatus = z.infer<typeof TermsOfServiceUserStatusSchema>

export const TermsOfServiceUserStatusesSchema = z
  .object({
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The total number of objects.', examples: [2] })
      .exactOptional(),
    entries: z
      .array(TermsOfServiceUserStatusSchema)
      .meta({ description: 'A list of terms of service user statuses.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of terms of service user statuses.' })
  .meta({ ref: 'TermsOfServiceUserStatuses' })

export type TermsOfServiceUserStatuses = z.infer<typeof TermsOfServiceUserStatusesSchema>

export const TrackingCodeSchema = z
  .object({
    type: z
      .literal('tracking_code')
      .meta({
        description: 'The value will always be `tracking_code`.',
        examples: ['tracking_code'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the tracking code, which must be preconfigured in\nthe Admin Console.',
        examples: ['department'],
      })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: 'The value of the tracking code.', examples: ['Sales'] })
      .exactOptional(),
  })
  .meta({
    description:
      'Tracking codes allow an admin to generate reports from the admin console\nand assign an attribute to a specific group of users.\nThis setting must be enabled for an enterprise before it can be used.',
  })
  .meta({ ref: 'TrackingCode' })

export type TrackingCode = z.infer<typeof TrackingCodeSchema>

export const TrashFileSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'The unique identifier that represent a file.\n\nThe ID for any file can be determined\nby visiting a file in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/files/123`\nthe `file_id` is `123`.',
        examples: ['123456789'],
      }),
    etag: z
      .string()
      .nullable()
      .meta({
        description:
          'The HTTP `etag` of this file. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the file if (no) changes have happened.',
        examples: ['1'],
      })
      .exactOptional(),
    type: z
      .literal('file')
      .meta({ description: 'The value will always be `file`.', examples: ['file'] }),
    sequence_id: z.intersection(
      z
        .string()
        .nullable()
        .meta({
          description:
            'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
          examples: ['3'],
        }),
      z.any(),
    ),
    name: z
      .string()
      .meta({ description: 'The name of the file.', examples: ['Contract.pdf'] })
      .exactOptional(),
    sha1: z
      .string()
      .meta({
        description:
          'The SHA1 hash of the file. This can be used to compare the contents\nof a file on Box with a local file.',
        examples: ['85136C79CBF9FE36BB9D05D0639C70C265C18D37'],
      }),
    file_version: z
      .intersection(
        FileVersionMiniSchema,
        z.any().meta({ description: 'The information about the current version of the file.' }),
      )
      .exactOptional(),
    description: z
      .string()
      .max(256)
      .meta({
        description: 'The optional description of this file.',
        examples: ['Contract for Q1 renewal'],
      }),
    size: z
      .int()
      .meta({
        description:
          'The file size in bytes. Be careful parsing this integer as it can\nget very large and cause an integer overflow.',
        examples: [629644],
      }),
    path_collection: z.intersection(
      z.intersection(
        z
          .object({
            total_count: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'The number of folders in this list.', examples: [1] }),
            entries: z
              .array(
                z
                  .object({
                    type: z
                      .literal('folder')
                      .meta({
                        description: 'The value will always be `folder`.',
                        examples: ['folder'],
                      })
                      .exactOptional(),
                    id: z
                      .string()
                      .meta({
                        description: 'The unique identifier that represent a folder.',
                        examples: ['123456789'],
                      })
                      .exactOptional(),
                    sequence_id: z
                      .string()
                      .nullable()
                      .meta({
                        description: 'This field is null for the Trash folder.',
                        examples: [null],
                      })
                      .exactOptional(),
                    etag: z
                      .string()
                      .nullable()
                      .meta({
                        description: 'This field is null for the Trash folder.',
                        examples: [null],
                      })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({ description: 'The name of the Trash folder.', examples: ['Trash'] })
                      .exactOptional(),
                  })
                  .meta({ description: 'The parent folder for this item.' }),
              )
              .meta({ description: "Array of folders for this item's path collection." }),
          })
          .meta({ description: 'A list of parent folders for an item in the trash.' }),
        z
          .any()
          .meta({
            description:
              'The tree of folders that this file is contained in,\nstarting at the root.',
          }),
      ),
      z.any(),
    ),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the file was created on Box.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    modified_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the file was last updated on Box.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    trashed_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The time at which this file was put in the trash.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    purged_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The time at which this file is expected to be purged\nfrom the trash.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    content_created_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The date and time at which this file was originally\ncreated, which might be before it was uploaded to Box.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    content_modified_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The date and time at which this file was last updated,\nwhich might be before it was uploaded to Box.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    created_by: z
      .intersection(
        UserMiniSchema,
        z.any().meta({ description: 'The user who created this file.' }),
      )
      .exactOptional(),
    modified_by: z.intersection(
      z.intersection(
        UserMiniSchema,
        z.any().meta({ description: 'The user who last modified this file.' }),
      ),
      z.any(),
    ),
    owned_by: z.intersection(
      z.intersection(UserMiniSchema, z.any().meta({ description: 'The user who owns this file.' })),
      z.any(),
    ),
    shared_link: z
      .string()
      .nullable()
      .meta({
        description:
          'The shared link for this file. This will\nbe `null` if a file has been trashed, since the link will no longer\nbe active.',
        examples: [null],
      })
      .exactOptional(),
    parent: z
      .intersection(
        FolderMiniSchema,
        z.any().meta({ description: 'The folder that this file is located within.' }),
      )
      .nullable()
      .exactOptional(),
    item_status: z
      .enum(['active', 'trashed', 'deleted'])
      .meta({
        description:
          'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
        examples: ['trashed'],
      }),
  })
  .meta({ description: 'Represents a trashed file.' })
  .meta({ ref: 'TrashFile' })

export type TrashFile = z.infer<typeof TrashFileSchema>

export const TrashFileRestoredSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'The unique identifier that represent a file.\n\nThe ID for any file can be determined\nby visiting a file in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/files/123`\nthe `file_id` is `123`.',
        examples: ['123456789'],
      }),
    etag: z
      .string()
      .nullable()
      .meta({
        description:
          'The HTTP `etag` of this file. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the file if (no) changes have happened.',
        examples: ['1'],
      })
      .exactOptional(),
    type: z
      .literal('file')
      .meta({ description: 'The value will always be `file`.', examples: ['file'] }),
    sequence_id: z.intersection(
      z
        .string()
        .nullable()
        .meta({
          description:
            'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
          examples: ['3'],
        }),
      z.any(),
    ),
    name: z
      .string()
      .meta({ description: 'The name of the file.', examples: ['Contract.pdf'] })
      .exactOptional(),
    sha1: z
      .string()
      .meta({
        description:
          'The SHA1 hash of the file. This can be used to compare the contents\nof a file on Box with a local file.',
        examples: ['85136C79CBF9FE36BB9D05D0639C70C265C18D37'],
      }),
    file_version: z
      .intersection(
        FileVersionMiniSchema,
        z.any().meta({ description: 'The information about the current version of the file.' }),
      )
      .exactOptional(),
    description: z
      .string()
      .max(256)
      .meta({
        description: 'The optional description of this file.',
        examples: ['Contract for Q1 renewal'],
      }),
    size: z
      .int()
      .meta({
        description:
          'The file size in bytes. Be careful parsing this integer as it can\nget very large and cause an integer overflow.',
        examples: [629644],
      }),
    path_collection: z.intersection(
      z.intersection(
        z
          .object({
            total_count: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'The number of folders in this list.', examples: [1] }),
            entries: z
              .array(FolderMiniSchema)
              .meta({ description: 'The parent folders for this item.' }),
          })
          .meta({ description: 'A list of parent folders for an item.' }),
        z
          .any()
          .meta({
            description:
              'The tree of folders that this file is contained in,\nstarting at the root.',
          }),
      ),
      z.any(),
    ),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the file was created on Box.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    modified_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the file was last updated on Box.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    trashed_at: z
      .string()
      .nullable()
      .meta({
        description:
          'The time at which this file was put in the\ntrash - becomes `null` after restore.',
        examples: [null],
      })
      .exactOptional(),
    purged_at: z
      .string()
      .nullable()
      .meta({
        description:
          'The time at which this file is expected to be purged\nfrom the trash  - becomes `null` after restore.',
        examples: [null],
      })
      .exactOptional(),
    content_created_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The date and time at which this file was originally\ncreated, which might be before it was uploaded to Box.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    content_modified_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The date and time at which this file was last updated,\nwhich might be before it was uploaded to Box.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    created_by: z
      .intersection(
        UserMiniSchema,
        z.any().meta({ description: 'The user who created this file.' }),
      )
      .exactOptional(),
    modified_by: z.intersection(
      z.intersection(
        UserMiniSchema,
        z.any().meta({ description: 'The user who last modified this file.' }),
      ),
      z.any(),
    ),
    owned_by: z.intersection(
      z.intersection(UserMiniSchema, z.any().meta({ description: 'The user who owns this file.' })),
      z.any(),
    ),
    shared_link: z
      .string()
      .nullable()
      .meta({
        description:
          'The shared link for this file. This will\nbe `null` if a file had been trashed, even though the original shared\nlink does become active again.',
        examples: [null],
      })
      .exactOptional(),
    parent: z
      .intersection(
        FolderMiniSchema,
        z.any().meta({ description: 'The folder that this file is located within.' }),
      )
      .nullable()
      .exactOptional(),
    item_status: z
      .enum(['active', 'trashed', 'deleted'])
      .meta({
        description:
          'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
        examples: ['active'],
      }),
  })
  .meta({ description: 'Represents a file restored from the trash.' })
  .meta({ ref: 'TrashFileRestored' })

export type TrashFileRestored = z.infer<typeof TrashFileRestoredSchema>

export const TrashFolderSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'The unique identifier that represent a folder.\n\nThe ID for any folder can be determined\nby visiting a folder in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/folders/123`\nthe `folder_id` is `123`.',
        examples: ['123456789'],
      }),
    etag: z
      .string()
      .nullable()
      .meta({
        description:
          'The HTTP `etag` of this folder. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the folder if (no) changes have happened.',
        examples: ['1'],
      })
      .exactOptional(),
    type: z
      .literal('folder')
      .meta({ description: 'The value will always be `folder`.', examples: ['folder'] }),
    sequence_id: z
      .intersection(
        z
          .string()
          .nullable()
          .meta({
            description:
              'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
            examples: ['3'],
          }),
        z.any(),
      )
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the folder.', examples: ['Contracts'] }),
    created_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The date and time when the folder was created. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    modified_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The date and time when the folder was last updated. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    description: z.intersection(
      z
        .string()
        .max(256)
        .meta({
          description: 'The optional description of this folder.',
          examples: ['Legal contracts for the new ACME deal'],
        }),
      z.any(),
    ),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The folder size in bytes.\n\nBe careful parsing this integer as its\nvalue can get very large.',
        examples: [629644],
      }),
    path_collection: z.intersection(
      z.intersection(
        z
          .object({
            total_count: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'The number of folders in this list.', examples: [1] }),
            entries: z
              .array(
                z
                  .object({
                    type: z
                      .literal('folder')
                      .meta({
                        description: 'The value will always be `folder`.',
                        examples: ['folder'],
                      })
                      .exactOptional(),
                    id: z
                      .string()
                      .meta({
                        description: 'The unique identifier that represent a folder.',
                        examples: ['123456789'],
                      })
                      .exactOptional(),
                    sequence_id: z
                      .string()
                      .nullable()
                      .meta({
                        description: 'This field is null for the Trash folder.',
                        examples: [null],
                      })
                      .exactOptional(),
                    etag: z
                      .string()
                      .nullable()
                      .meta({
                        description: 'This field is null for the Trash folder.',
                        examples: [null],
                      })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({ description: 'The name of the Trash folder.', examples: ['Trash'] })
                      .exactOptional(),
                  })
                  .meta({ description: 'The parent folder for this item.' }),
              )
              .meta({ description: "Array of folders for this item's path collection." }),
          })
          .meta({ description: 'A list of parent folders for an item in the trash.' }),
        z
          .any()
          .meta({
            description:
              'The tree of folders that this file is contained in,\nstarting at the root.',
          }),
      ),
      z.any(),
    ),
    created_by: z.intersection(
      z.intersection(
        UserMiniSchema,
        z.any().meta({ description: 'The user who created this folder.' }),
      ),
      z.any(),
    ),
    modified_by: z.intersection(
      z.intersection(
        UserMiniSchema,
        z.any().meta({ description: 'The user who last modified this folder.' }),
      ),
      z.any(),
    ),
    trashed_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The time at which this folder was put in the trash.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    purged_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The time at which this folder is expected to be purged\nfrom the trash.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    content_created_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The date and time at which this folder was originally\ncreated.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    content_modified_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The date and time at which this folder was last updated.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    owned_by: z.intersection(
      z.intersection(
        UserMiniSchema,
        z.any().meta({ description: 'The user who owns this folder.' }),
      ),
      z.any(),
    ),
    shared_link: z
      .string()
      .nullable()
      .meta({
        description:
          'The shared link for this folder. This will\nbe `null` if a folder has been trashed, since the link will no longer\nbe active.',
        examples: [null],
      })
      .exactOptional(),
    folder_upload_email: z
      .string()
      .nullable()
      .meta({
        description:
          'The folder upload email for this folder. This will\nbe `null` if a folder has been trashed, since the upload will no longer\nwork.',
        examples: [null],
      })
      .exactOptional(),
    parent: z
      .intersection(
        FolderMiniSchema,
        z
          .any()
          .meta({
            description:
              'The optional folder that this folder is located within.\n\nThis value may be `null` for some folders such as the\nroot folder or the trash folder.',
          }),
      )
      .nullable()
      .exactOptional(),
    item_status: z
      .enum(['active', 'trashed', 'deleted'])
      .meta({
        description:
          'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash\n* `trashed` when the item has been moved to the trash but not deleted\n* `deleted` when the item has been permanently deleted.',
        examples: ['trashed'],
      }),
  })
  .meta({ description: 'Represents a trashed folder.' })
  .meta({ ref: 'TrashFolder' })

export type TrashFolder = z.infer<typeof TrashFolderSchema>

export const TrashFolderRestoredSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'The unique identifier that represent a folder.\n\nThe ID for any folder can be determined\nby visiting a folder in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/folders/123`\nthe `folder_id` is `123`.',
        examples: ['123456789'],
      })
      .exactOptional(),
    etag: z
      .string()
      .nullable()
      .meta({
        description:
          'The HTTP `etag` of this folder. This can be used within some API\nendpoints in the `If-Match` and `If-None-Match` headers to only\nperform changes on the folder if (no) changes have happened.',
        examples: ['1'],
      })
      .exactOptional(),
    type: z
      .literal('folder')
      .meta({ description: 'The value will always be `folder`.', examples: ['folder'] })
      .exactOptional(),
    sequence_id: z
      .intersection(
        z
          .string()
          .nullable()
          .meta({
            description:
              'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
            examples: ['3'],
          }),
        z.any(),
      )
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the folder.', examples: ['Contracts'] })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The date and time when the folder was created. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    modified_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The date and time when the folder was last updated. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    description: z
      .intersection(
        z
          .string()
          .max(256)
          .meta({
            description: 'The optional description of this folder.',
            examples: ['Legal contracts for the new ACME deal'],
          }),
        z.any(),
      )
      .exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The folder size in bytes.\n\nBe careful parsing this integer as its\nvalue can get very large.',
        examples: [629644],
      })
      .exactOptional(),
    path_collection: z
      .intersection(
        z.intersection(
          z
            .object({
              total_count: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'The number of folders in this list.', examples: [1] }),
              entries: z
                .array(FolderMiniSchema)
                .meta({ description: 'The parent folders for this item.' }),
            })
            .meta({ description: 'A list of parent folders for an item.' }),
          z
            .any()
            .meta({
              description:
                'The tree of folders that this file is contained in,\nstarting at the root.',
            }),
        ),
        z.any(),
      )
      .exactOptional(),
    created_by: z
      .intersection(
        z.intersection(
          UserMiniSchema,
          z.any().meta({ description: 'The user who created this folder.' }),
        ),
        z.any(),
      )
      .exactOptional(),
    modified_by: z
      .intersection(
        z.intersection(
          UserMiniSchema,
          z.any().meta({ description: 'The user who last modified this folder.' }),
        ),
        z.any(),
      )
      .exactOptional(),
    trashed_at: z
      .string()
      .nullable()
      .meta({
        description:
          'The time at which this folder was put in the\ntrash - becomes `null` after restore.',
        examples: [null],
      })
      .exactOptional(),
    purged_at: z
      .string()
      .nullable()
      .meta({
        description:
          'The time at which this folder is expected to be purged\nfrom the trash  - becomes `null` after restore.',
        examples: [null],
      })
      .exactOptional(),
    content_created_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The date and time at which this folder was originally\ncreated.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    content_modified_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The date and time at which this folder was last updated.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    owned_by: z
      .intersection(
        z.intersection(
          UserMiniSchema,
          z.any().meta({ description: 'The user who owns this folder.' }),
        ),
        z.any(),
      )
      .exactOptional(),
    shared_link: z
      .string()
      .nullable()
      .meta({
        description:
          'The shared link for this file. This will\nbe `null` if a folder had been trashed, even though the original shared\nlink does become active again.',
        examples: [null],
      })
      .exactOptional(),
    folder_upload_email: z
      .string()
      .nullable()
      .meta({
        description:
          'The folder upload email for this folder. This will\nbe `null` if a folder has been trashed, even though the original upload\nemail does become active again.',
        examples: [null],
      })
      .exactOptional(),
    parent: z
      .intersection(
        FolderMiniSchema,
        z
          .any()
          .meta({
            description:
              'The optional folder that this folder is located within.\n\nThis value may be `null` for some folders such as the\nroot folder or the trash folder.',
          }),
      )
      .nullable()
      .exactOptional(),
    item_status: z
      .enum(['active', 'trashed', 'deleted'])
      .meta({
        description:
          'Defines if this item has been deleted or not.\n\n* `active` when the item has is not in the trash,\n* `trashed` when the item has been moved to the trash but not deleted,\n* `deleted` when the item has been permanently deleted.',
        examples: ['active'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a folder restored from the trash.' })
  .meta({ ref: 'TrashFolderRestored' })

export type TrashFolderRestored = z.infer<typeof TrashFolderRestoredSchema>

export const TrashWebLinkSchema = z
  .object({
    type: z
      .literal('web_link')
      .meta({ description: 'The value will always be `web_link`.', examples: ['web_link'] })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier for this web link.', examples: ['11446498'] })
      .exactOptional(),
    sequence_id: z
      .intersection(
        z
          .string()
          .nullable()
          .meta({
            description:
              'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
            examples: ['3'],
          }),
        z.any(),
      )
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description: 'The entity tag of this web link. Used with `If-Match`\nheaders.',
        examples: ['1'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the web link.', examples: ['My Bookmark'] })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'The URL this web link points to.',
        examples: ['https://www.example.com/example/1234'],
      })
      .exactOptional(),
    parent: z
      .intersection(
        FolderMiniSchema,
        z.any().meta({ description: 'The parent object the web link belongs to.' }),
      )
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'The description accompanying the web link. This is\nvisible within the Box web application.',
        examples: ['Example page'],
      })
      .exactOptional(),
    path_collection: z
      .intersection(
        z.intersection(
          z
            .object({
              total_count: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'The number of folders in this list.', examples: [1] }),
              entries: z
                .array(
                  z
                    .object({
                      type: z
                        .literal('folder')
                        .meta({
                          description: 'The value will always be `folder`.',
                          examples: ['folder'],
                        })
                        .exactOptional(),
                      id: z
                        .string()
                        .meta({
                          description: 'The unique identifier that represent a folder.',
                          examples: ['123456789'],
                        })
                        .exactOptional(),
                      sequence_id: z
                        .string()
                        .nullable()
                        .meta({
                          description: 'This field is null for the Trash folder.',
                          examples: [null],
                        })
                        .exactOptional(),
                      etag: z
                        .string()
                        .nullable()
                        .meta({
                          description: 'This field is null for the Trash folder.',
                          examples: [null],
                        })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ description: 'The name of the Trash folder.', examples: ['Trash'] })
                        .exactOptional(),
                    })
                    .meta({ description: 'The parent folder for this item.' }),
                )
                .meta({ description: "Array of folders for this item's path collection." }),
            })
            .meta({ description: 'A list of parent folders for an item in the trash.' }),
          z
            .any()
            .meta({
              description:
                'The tree of folders that this web link is contained in,\nstarting at the root.',
            }),
        ),
        z.any(),
      )
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When this file was created on Box’s servers.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    modified_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When this file was last updated on the Box\nservers.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    trashed_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'When this file was last moved to the trash.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    purged_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'When this file will be permanently deleted.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    created_by: z
      .intersection(
        UserMiniSchema,
        z.any().meta({ description: 'The user who created this web link.' }),
      )
      .exactOptional(),
    modified_by: z
      .intersection(
        UserMiniSchema,
        z.any().meta({ description: 'The user who last modified this web link.' }),
      )
      .exactOptional(),
    owned_by: z
      .intersection(
        UserMiniSchema,
        z.any().meta({ description: 'The user who owns this web link.' }),
      )
      .exactOptional(),
    shared_link: z
      .string()
      .nullable()
      .meta({
        description:
          'The shared link for this bookmark. This will\nbe `null` if a bookmark has been trashed, since the link will no longer\nbe active.',
        examples: [null],
      })
      .exactOptional(),
    item_status: z
      .enum(['active', 'trashed', 'deleted'])
      .meta({
        description:
          'Whether this item is deleted or not. Values include `active`,\n`trashed` if the file has been moved to the trash, and `deleted` if\nthe file has been permanently deleted.',
        examples: ['trashed'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a trashed web link.' })
  .meta({ ref: 'TrashWebLink' })

export type TrashWebLink = z.infer<typeof TrashWebLinkSchema>

export const TrashWebLinkRestoredSchema = z
  .object({
    type: z
      .literal('web_link')
      .meta({ description: 'The value will always be `web_link`.', examples: ['web_link'] })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier for this web link.', examples: ['11446498'] })
      .exactOptional(),
    sequence_id: z.intersection(
      z
        .string()
        .nullable()
        .meta({
          description:
            'A numeric identifier that represents the most recent user event\nthat has been applied to this item.\n\nThis can be used in combination with the `GET /events`-endpoint\nto filter out user events that would have occurred before this\nidentifier was read.\n\nAn example would be where a Box Drive-like application\nwould fetch an item via the API, and then listen to incoming\nuser events for changes to the item. The application would\nignore any user events where the `sequence_id` in the event\nis smaller than or equal to the `sequence_id` in the originally\nfetched resource.',
          examples: ['3'],
        }),
      z.any(),
    ),
    etag: z
      .string()
      .meta({
        description: 'The entity tag of this web link. Used with `If-Match`\nheaders.',
        examples: ['1'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the web link.', examples: ['My Bookmark'] })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'The URL this web link points to.',
        examples: ['https://www.example.com/example/1234'],
      })
      .exactOptional(),
    parent: z
      .intersection(
        FolderMiniSchema,
        z.any().meta({ description: 'The parent object the web link belongs to.' }),
      )
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'The description accompanying the web link. This is\nvisible within the Box web application.',
        examples: ['Example page'],
      })
      .exactOptional(),
    path_collection: z.intersection(
      z.intersection(
        z
          .object({
            total_count: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'The number of folders in this list.', examples: [1] }),
            entries: z
              .array(FolderMiniSchema)
              .meta({ description: 'The parent folders for this item.' }),
          })
          .meta({ description: 'A list of parent folders for an item.' }),
        z
          .any()
          .meta({
            description:
              'The tree of folders that this web link is contained in,\nstarting at the root.',
          }),
      ),
      z.any(),
    ),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When this file was created on Box’s servers.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    modified_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When this file was last updated on the Box\nservers.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    trashed_at: z
      .string()
      .nullable()
      .meta({
        description:
          'The time at which this bookmark was put in the\ntrash - becomes `null` after restore.',
        examples: [null],
      })
      .exactOptional(),
    purged_at: z
      .string()
      .nullable()
      .meta({
        description:
          'The time at which this bookmark will be permanently\ndeleted - becomes `null` after restore.',
        examples: [null],
      })
      .exactOptional(),
    created_by: z
      .intersection(
        UserMiniSchema,
        z.any().meta({ description: 'The user who created this web link.' }),
      )
      .exactOptional(),
    modified_by: z
      .intersection(
        UserMiniSchema,
        z.any().meta({ description: 'The user who last modified this web link.' }),
      )
      .exactOptional(),
    owned_by: z
      .intersection(
        UserMiniSchema,
        z.any().meta({ description: 'The user who owns this web link.' }),
      )
      .exactOptional(),
    shared_link: z
      .string()
      .nullable()
      .meta({
        description:
          'The shared link for this bookmark. This will\nbe `null` if a bookmark had been trashed, even though the original shared\nlink does become active again.',
        examples: [null],
      })
      .exactOptional(),
    item_status: z
      .enum(['active', 'trashed', 'deleted'])
      .meta({
        description:
          'Whether this item is deleted or not. Values include `active`,\n`trashed` if the file has been moved to the trash, and `deleted` if\nthe file has been permanently deleted.',
        examples: ['trashed'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a web link restored from the trash.' })
  .meta({ ref: 'TrashWebLinkRestored' })

export type TrashWebLinkRestored = z.infer<typeof TrashWebLinkRestoredSchema>

export const UploadPartMiniSchema = z
  .object({
    part_id: z
      .string()
      .meta({ description: 'The unique ID of the chunk.', examples: ['6F2D3486'] })
      .exactOptional(),
    offset: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The offset of the chunk within the file\nin bytes. The lower bound of the position\nof the chunk within the file.',
        examples: [16777216],
      })
      .exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The size of the chunk in bytes.', examples: [3222784] })
      .exactOptional(),
  })
  .meta({ description: 'The basic representation of an upload\nsession chunk.' })
  .meta({ ref: 'UploadPart--Mini' })

export type UploadPartMini = z.infer<typeof UploadPartMiniSchema>

export const UploadPartSchema = z
  .intersection(
    UploadPartMiniSchema,
    z.object({
      sha1: z
        .string()
        .meta({
          description: 'The SHA1 hash of the chunk.',
          examples: ['134b65991ed521fcfe4724b7d814ab8ded5185dc'],
        })
        .exactOptional(),
      sha512: z
        .string()
        .meta({
          description:
            'The `SHA-512` hash of the chunk, as a hex string\nof 128 lower case characters.',
          examples: [
            'ae78a0ca28abffe70ac9aba830556cd6eb3fcf1501dbd9b2d7a5f45992c00812cb07b51bbd0a9174e2295671c0e86f30354afa91d281d4fbee6a323a483d6383',
          ],
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'The representation of an upload\nsession chunk.' })
  .meta({ ref: 'UploadPart' })

export type UploadPart = z.infer<typeof UploadPartSchema>

export const UploadedPartSchema = z
  .object({ part: UploadPartSchema.exactOptional() })
  .meta({
    description:
      'A chunk of a file uploaded as part of\nan upload session, as returned by some endpoints.',
  })
  .meta({ ref: 'UploadedPart' })

export type UploadedPart = z.infer<typeof UploadedPartSchema>

export const UploadPartPlanSchema = z
  .object({
    offset: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The offset of the chunk within the file\nin bytes. The lower bound of the position\nof the chunk within the file.',
        examples: [0],
      }),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The size of the chunk in bytes.', examples: [8388608] }),
    sha512: z
      .string()
      .meta({
        description:
          'The `SHA-512` hash of the chunk, as a hex string\nof 128 lower case characters.',
        examples: [
          'ae78a0ca28abffe70ac9aba830556cd6eb3fcf1501dbd9b2d7a5f45992c00812cb07b51bbd0a9174e2295671c0e86f30354afa91d281d4fbee6a323a483d6383',
        ],
      }),
  })
  .meta({
    description:
      'Represents a planned upload part with `SHA-512` hash\nfor upload session planning.',
  })
  .meta({ ref: 'UploadPartPlan' })

export type UploadPartPlan = z.infer<typeof UploadPartPlanSchema>

export const UploadPartPlanHitSchema = z
  .object({
    offset: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The offset of the chunk within the file\nin bytes. The lower bound of the position\nof the chunk within the file.',
        examples: [0],
      }),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The size of the chunk in bytes.', examples: [8388608] }),
    sha512: z
      .string()
      .meta({
        description:
          'The `SHA-512` hash of the chunk, as a hex string\nof 128 lower case characters.',
        examples: [
          'ae78a0ca28abffe70ac9aba830556cd6eb3fcf1501dbd9b2d7a5f45992c00812cb07b51bbd0a9174e2295671c0e86f30354afa91d281d4fbee6a323a483d6383',
        ],
      }),
    part_id: z
      .string()
      .meta({ description: 'The unique ID of the chunk.', examples: ['BFDF5379'] }),
  })
  .meta({
    description: 'Represents a planned upload part that already exists\non the server (cache hit).',
  })
  .meta({ ref: 'UploadPartPlanHit' })

export type UploadPartPlanHit = z.infer<typeof UploadPartPlanHitSchema>

export const UploadPartsSchema = z
  .intersection(
    z
      .object({
        total_count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [5000],
          })
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            examples: [2000],
          })
          .exactOptional(),
        order: z
          .array(
            z
              .object({
                by: z
                  .string()
                  .meta({ description: 'The field to order by.', examples: ['type'] })
                  .exactOptional(),
                direction: z
                  .enum(['ASC', 'DESC'])
                  .meta({
                    description: 'The direction to order by, either ascending or descending.',
                    examples: ['ASC'],
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The order in which a pagination is ordered.' }),
          )
          .meta({
            description:
              'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
          })
          .exactOptional(),
      })
      .meta({ description: 'The part of an API response that describes pagination.' }),
    z.object({
      entries: z
        .array(UploadPartSchema)
        .meta({ description: 'A list of uploaded chunks for an upload\nsession.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'A list of uploaded chunks for an upload\nsession.' })
  .meta({ ref: 'UploadParts' })

export type UploadParts = z.infer<typeof UploadPartsSchema>

export const UploadSessionSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this session.',
        examples: ['F971964745A5CD0C001BBE4E58196BFD'],
      })
      .exactOptional(),
    type: z
      .literal('upload_session')
      .meta({
        description: 'The value will always be `upload_session`.',
        examples: ['upload_session'],
      })
      .exactOptional(),
    session_expires_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this session expires.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    part_size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The size in bytes that must be used for all parts of the\nupload.\n\nOnly the last part is allowed to be of a smaller size.',
        examples: [1024],
      })
      .exactOptional(),
    total_parts: z
      .int32()
      .meta({
        description:
          'The total number of parts expected in this upload session,\nas determined by the file size and part size.',
        examples: [1000],
      })
      .exactOptional(),
    num_parts_processed: z
      .int32()
      .meta({
        description:
          'The number of parts that have been uploaded and processed\nby the server. This starts at `0`.\n\nWhen committing a file, inspecting this property can\nprovide insight if all parts have been uploaded correctly.',
        examples: [455],
      })
      .exactOptional(),
    session_endpoints: z
      .intersection(
        z
          .object({
            plan: z
              .string()
              .meta({
                description:
                  'The URL used to plan the upload session by checking which parts\nalready exist on the server.',
                examples: [
                  'https://{box-upload-server}/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD/plan',
                ],
              })
              .exactOptional(),
            upload_part: z
              .string()
              .meta({
                description: 'The URL to upload parts to.',
                examples: [
                  'https://{box-upload-server}/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD',
                ],
              })
              .exactOptional(),
            commit: z
              .string()
              .meta({
                description: 'The URL used to commit the file.',
                examples: [
                  'https://{box-upload-server}/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD/commit',
                ],
              })
              .exactOptional(),
            abort: z
              .string()
              .meta({
                description: 'The URL for used to abort the session.',
                examples: [
                  'https://{box-upload-server}/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD',
                ],
              })
              .exactOptional(),
            list_parts: z
              .string()
              .meta({
                description: 'The URL users to list all parts.',
                examples: [
                  'https://{box-upload-server}/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD/parts',
                ],
              })
              .exactOptional(),
            status: z
              .string()
              .meta({
                description: 'The URL used to get the status of the upload.',
                examples: [
                  'https://{box-upload-server}/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD',
                ],
              })
              .exactOptional(),
            log_event: z
              .string()
              .meta({
                description: 'The URL used to get the upload log from.',
                examples: [
                  'https://{box-upload-server}/api/2.0/files/upload_sessions/F971964745A5CD0C001BBE4E58196BFD/log',
                ],
              })
              .exactOptional(),
          })
          .meta({ description: 'A list of endpoints for a chunked upload session.' }),
        z.any().meta({ description: 'A list of endpoints for this session.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An upload session for chunk uploading a file.' })
  .meta({ ref: 'UploadSession' })

export type UploadSession = z.infer<typeof UploadSessionSchema>

export const UploadSessionPlanRequestSchema = z
  .object({
    parts: z
      .array(UploadPartPlanSchema)
      .min(1)
      .meta({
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
  })
  .meta({
    description:
      'Request body for planning an upload session.\nThis allows checking which parts already exist\non the server before uploading.',
  })
  .meta({ ref: 'UploadSessionPlanRequest' })

export type UploadSessionPlanRequest = z.infer<typeof UploadSessionPlanRequestSchema>

export const UploadSessionPlanResponseSchema = z
  .object({
    upload_session_id: z
      .string()
      .meta({
        description: 'The unique identifier for this upload session.',
        examples: ['F971964745A5CD0C001BBE4E58196BFD'],
      }),
    hits: z
      .array(UploadPartPlanHitSchema)
      .meta({
        description:
          'Parts that already exist on the server and\ndo not need to be uploaded again.',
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
    misses: z
      .array(UploadPartPlanSchema)
      .meta({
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
  })
  .meta({
    description:
      'Response from planning an upload session.\nContains information about which parts already\nexist (hits) and which need to be uploaded (misses).',
  })
  .meta({ ref: 'UploadSessionPlanResponse' })

export type UploadSessionPlanResponse = z.infer<typeof UploadSessionPlanResponseSchema>

export const UploadUrlSchema = z
  .object({
    upload_url: z
      .string()
      .meta({
        description: 'A URL for an upload session that can be used to upload\nthe file.',
        examples: ['https://upload-las.app.box.com/api/2.0/files/content?upload_session_id=1234'],
      })
      .exactOptional(),
    upload_token: z
      .string()
      .meta({
        description: 'An optional access token to use to upload the file.',
        examples: ['Pc3FIOG9vSGV4VHo4QzAyg5T1JvNnJoZ3ExaVNyQWw6WjRsanRKZG5lQk9qUE1BVQP'],
      })
      .exactOptional(),
  })
  .meta({ description: 'The details for the upload session for the file.' })
  .meta({ ref: 'UploadUrl' })

export type UploadUrl = z.infer<typeof UploadUrlSchema>

export const UserFullSchema = z
  .intersection(
    UserSchema,
    z.object({
      role: z
        .enum(['admin', 'coadmin', 'user'])
        .meta({ description: 'The user’s enterprise role.', examples: ['admin'] })
        .exactOptional(),
      tracking_codes: z
        .array(TrackingCodeSchema)
        .meta({
          description:
            'Tracking codes allow an admin to generate reports from the\nadmin console and assign an attribute to a specific group\nof users. This setting must be enabled for an enterprise\nbefore it can be used.',
        })
        .exactOptional(),
      can_see_managed_users: z
        .boolean()
        .meta({
          description: 'Whether the user can see other enterprise users in their contact list.',
          examples: [true],
        })
        .exactOptional(),
      is_sync_enabled: z
        .boolean()
        .meta({ description: 'Whether the user can use Box Sync.', examples: [true] })
        .exactOptional(),
      is_external_collab_restricted: z
        .boolean()
        .meta({
          description:
            'Whether the user is allowed to collaborate with users outside their\nenterprise.',
          examples: [true],
        })
        .exactOptional(),
      is_exempt_from_device_limits: z
        .boolean()
        .meta({
          description: 'Whether to exempt the user from Enterprise device limits.',
          examples: [true],
        })
        .exactOptional(),
      is_exempt_from_login_verification: z
        .boolean()
        .meta({
          description: 'Whether the user must use two-factor authentication.',
          examples: [true],
        })
        .exactOptional(),
      is_collaborated_content_available_when_owner_inactive: z
        .boolean()
        .meta({
          description:
            'Whether collaborators can access content owned by the user when the\nuser is inactive. This setting preserves existing collaborator access\nand does not grant new permissions.',
          examples: [true],
        })
        .exactOptional(),
      enterprise: z
        .intersection(
          z
            .object({
              id: z
                .string()
                .meta({
                  description: 'The unique identifier for this enterprise.',
                  examples: ['11446498'],
                })
                .exactOptional(),
              type: z
                .literal('enterprise')
                .meta({
                  description: 'The value will always be `enterprise`.',
                  examples: ['enterprise'],
                })
                .exactOptional(),
              name: z
                .string()
                .meta({ description: 'The name of the enterprise.', examples: ['Acme Inc.'] })
                .exactOptional(),
            })
            .meta({ description: 'A representation of a Box enterprise.' }),
          z.any().meta({ description: 'Representation of the user’s enterprise.' }),
        )
        .exactOptional(),
      my_tags: z
        .array(z.string())
        .meta({
          description:
            'Tags for all files and folders owned by the user. Values returned\nwill only contain tags that were set by the requester.',
          examples: [['important']],
        })
        .exactOptional(),
      hostname: z
        .string()
        .meta({
          description:
            'The root (protocol, subdomain, domain) of any links that need to be\ngenerated for the user.',
          examples: ['https://example.app.box.com/'],
        })
        .exactOptional(),
      is_platform_access_only: z
        .boolean()
        .meta({ description: 'Whether the user is an App User.', examples: [true] })
        .exactOptional(),
      external_app_user_id: z
        .string()
        .meta({
          description:
            'An external identifier for an app user, which can be used to look up\nthe user. This can be used to tie user IDs from external identity\nproviders to Box users.',
          examples: ['my-user-1234'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'A full representation of a user, as can be returned from any\nuser API endpoint.',
  })
  .meta({ ref: 'User--Full' })

export type UserFull = z.infer<typeof UserFullSchema>

export const UserAvatarSchema = z
  .object({
    pic_urls: z
      .object({
        small: z
          .string()
          .meta({
            description: 'The location of a small-sized avatar.',
            examples: [
              'https://app.box.com/index.php?rm=pic_storage_auth&pic=euks! pac3kv01!7B6R5cZLmurEV_xB-KkycPk8Oi7oENUX2O_qUtIuO4342CG IldyCto9hqiQP7uxqYU5V2w63Ft4ln4UVVLDtDZu903OqzkflY2O-Lq00 ubA29xU-RJ6b_KzJEWRYgUhX1zEl3dzWo12g8eWRE2rStf123DF7AYahNqM 1BmLmviL_nODc7SDQHedTXPAjxURUAra5BvtLe7B05AizbNXdPlCNp-LNh _S-eZ_RjDXcGO-MkRWd_3BOMHnvjf450t5BfKoJ15WhEfiMlfXH1tmouHXrsC 66cT6-pzF9E40Iir_zThqSlrFxzP_xcmXzHapr_k-0E2qr2TXp4iC396TSlEw\n',
            ],
          })
          .exactOptional(),
        large: z
          .string()
          .meta({
            description: 'The location of a large-sized avatar.',
            examples: [
              'https://app.box.com/index.php?rm=pic_storage_auth&pic=euks\npac3kv01!lipGQlQQOtCTCoB6zCOArUjVWLFJtLr5tn6aOZMCybhRx0NNuFQbVI36nw\njtEk5YjUUz1KVdVuvU2yDhu_ftK_bvxeKP1Ffrx9vKGVvJ-UJc1z32p6n2CmFzzpc\ngSoX4pnPhFgydAL-u9jDspXUGElr-htDG_HPMiE9DZjqDueOxXHy8xe22wbaPAheC\nao1emv8r_fmufaUgSndeMYmyZj-KqOYsLBrBNgdeiK5tZmPOQggAEUmyQPkrd8W92TQ6sSlIp0r',
            ],
          })
          .exactOptional(),
        preview: z
          .string()
          .meta({
            description: 'The location of the avatar preview.',
            examples: [
              'https://app.box.com/index.php?rm=pic_storage_auth&pic=euks!\npac3kv01!8UcNPweOOAWj2DtHk_dCQB4wJpzyPkl7mT5nHj5ZdjY92ejYCBBZc95--403b29CW\nk-8hSo_uBjh5h9QG42Ihu-cOZ-816sej1kof3SOm5gjn7qjMAx89cHjUaNK-6XasRqSNboenjZ\n04laZuV9vSH12BZGAYycIZvvQ5R66Go8xG5GTMARf2nBU84c4H_SL5iws-HeBS4oQJWOJh6FBl\nsSJDSTI74LGXqeZb3EY_As34VFC95F10uozoTOSubZmPYylPlaKXoKWk2f9wYQso1ZTN7sh-Gc\n9Kp43zMLhArIWhok0Im6FlRAuWOQ03KYgL-k4L5EZp4Gw6B7uqVRwcBbsTwMIorWq1g',
            ],
          })
          .exactOptional(),
      })
      .meta({ description: 'Represents an object with user avatar URLs.' })
      .exactOptional(),
  })
  .meta({ description: 'A resource holding URLs to the\navatar uploaded to a Box application.' })
  .meta({ ref: 'UserAvatar' })

export type UserAvatar = z.infer<typeof UserAvatarSchema>

export const UsersSchema = z
  .intersection(
    z.intersection(
      z
        .object({
          limit: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              examples: [1000],
            })
            .exactOptional(),
          next_marker: z
            .string()
            .nullable()
            .meta({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            })
            .exactOptional(),
          prev_marker: z
            .string()
            .nullable()
            .meta({
              description: 'The marker for the start of the previous page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
            })
            .exactOptional(),
        })
        .meta({
          description: 'The part of an API response that describes marker\nbased pagination.',
        }),
      z
        .object({
          total_count: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'One greater than the offset of the last entry in the entire collection.\nThe total number of entries in the collection may be less than\n`total_count`.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
              examples: [5000],
            })
            .exactOptional(),
          limit: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
              examples: [1000],
            })
            .exactOptional(),
          offset: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The 0-based offset of the first entry in this set. This will be the same\nas the `offset` query parameter.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
              examples: [2000],
            })
            .exactOptional(),
          order: z
            .array(
              z
                .object({
                  by: z
                    .string()
                    .meta({ description: 'The field to order by.', examples: ['type'] })
                    .exactOptional(),
                  direction: z
                    .enum(['ASC', 'DESC'])
                    .meta({
                      description: 'The direction to order by, either ascending or descending.',
                      examples: ['ASC'],
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The order in which a pagination is ordered.' }),
            )
            .meta({
              description:
                'The order by which items are returned.\n\nThis field is only returned for calls that use offset-based pagination.\nFor marker-based paginated APIs, this field will be omitted.',
            })
            .exactOptional(),
        })
        .meta({ description: 'The part of an API response that describes pagination.' }),
    ),
    z.object({
      entries: z.array(UserFullSchema).meta({ description: 'A list of users.' }).exactOptional(),
    }),
  )
  .meta({ description: 'A list of users.' })
  .meta({ ref: 'Users' })

export type Users = z.infer<typeof UsersSchema>

export const WatermarkSchema = z
  .object({
    watermark: z
      .object({
        created_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'When this watermark was created.',
            examples: ['2012-12-12T10:53:43-08:00'],
          })
          .exactOptional(),
        modified_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'When this task was modified.',
            examples: ['2012-12-12T10:53:43-08:00'],
          })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A watermark is a semi-transparent overlay on an embedded file\npreview that displays a viewer's email address or user ID\nand the time of access over a file's content.",
  })
  .meta({ ref: 'Watermark' })

export type Watermark = z.infer<typeof WatermarkSchema>

export const WebhookMiniSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The unique identifier for this webhook.', examples: ['11446498'] })
      .exactOptional(),
    type: z
      .literal('webhook')
      .meta({ description: 'The value will always be `webhook`.', examples: ['webhook'] })
      .exactOptional(),
    target: z
      .object({
        id: z
          .string()
          .meta({ description: 'The ID of the item to trigger a webhook.', examples: ['1231232'] })
          .exactOptional(),
        type: z
          .enum(['file', 'folder'])
          .meta({ description: 'The type of item to trigger a webhook.', examples: ['file'] })
          .exactOptional(),
      })
      .meta({ description: 'The item that will trigger the webhook.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a configured webhook.' })
  .meta({ ref: 'Webhook--Mini' })

export type WebhookMini = z.infer<typeof WebhookMiniSchema>

export const WebhookSchema = z
  .intersection(
    WebhookMiniSchema,
    z.object({
      created_by: z
        .intersection(
          UserMiniSchema,
          z.any().meta({ description: 'The user who created the webhook.' }),
        )
        .exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'A timestamp identifying the time that\nthe webhook was created.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      address: z
        .string()
        .meta({
          description: 'The URL that is notified by this webhook.',
          examples: ['https://example.com/webhooks'],
        })
        .exactOptional(),
      triggers: z
        .array(
          z
            .enum([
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
            ])
            .meta({
              description: 'The event name that triggered this webhook.',
              examples: ['FILE.UPLOADED'],
            }),
        )
        .meta({
          description: 'An array of event names that this webhook is\nto be triggered for.',
          examples: [['FILE.UPLOADED']],
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Represents a configured webhook.' })
  .meta({ ref: 'Webhook' })

export type Webhook = z.infer<typeof WebhookSchema>

export const WebhooksSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
        prev_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the previous page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The part of an API response that describes marker\nbased pagination.',
      }),
    z.object({
      entries: z
        .array(WebhookMiniSchema)
        .meta({ description: 'A list of webhooks.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'A list of webhooks.' })
  .meta({ ref: 'Webhooks' })

export type Webhooks = z.infer<typeof WebhooksSchema>

export const WorkflowMiniSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The unique identifier for the workflow.', examples: ['11446498'] })
      .exactOptional(),
    type: z
      .literal('workflow')
      .meta({ description: 'The value will always be `workflow`.', examples: ['workflow'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the workflow.', examples: ['New Hire Workflow'] })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'The description for a workflow.',
        examples: ['This workflow sets off a new hire approval flow'],
      })
      .exactOptional(),
    is_enabled: z
      .boolean()
      .meta({ description: 'Specifies if this workflow is enabled.', examples: [true] })
      .exactOptional(),
  })
  .meta({
    description:
      'Box Relay Workflows are objects that represent a named collection of flows.\n\nYou application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in order to use this resource.',
  })
  .meta({ ref: 'Workflow--Mini' })

export type WorkflowMini = z.infer<typeof WorkflowMiniSchema>

export const WorkflowSchema = z
  .intersection(
    WorkflowMiniSchema,
    z.object({
      flows: z
        .array(
          z
            .object({
              id: z
                .string()
                .meta({ description: 'The identifier of the flow.', examples: ['12345'] })
                .exactOptional(),
              type: z
                .literal('flow')
                .meta({ description: "The flow's resource type.", examples: ['flow'] })
                .exactOptional(),
              trigger: z
                .intersection(
                  z.object({
                    type: z
                      .literal('trigger')
                      .meta({ description: "The trigger's resource type.", examples: ['trigger'] })
                      .exactOptional(),
                    trigger_type: z
                      .literal('WORKFLOW_MANUAL_START')
                      .meta({
                        description: 'The type of trigger selected for this flow.',
                        examples: ['WORKFLOW_MANUAL_START'],
                      })
                      .exactOptional(),
                    scope: z
                      .array(
                        z
                          .object({
                            type: z
                              .literal('trigger_scope')
                              .meta({
                                description: "The trigger scope's resource type.",
                                examples: ['trigger_scope'],
                              })
                              .exactOptional(),
                            ref: z
                              .string()
                              .meta({
                                description: 'Indicates the path of the condition value to check.',
                                examples: ['/event/source/parameters/folder'],
                              })
                              .exactOptional(),
                            object: z
                              .object({
                                type: z
                                  .literal('folder')
                                  .meta({
                                    description: 'The type of the object.',
                                    examples: ['folder'],
                                  })
                                  .exactOptional(),
                                id: z
                                  .string()
                                  .meta({
                                    description: 'The id of the object.',
                                    examples: ['12345'],
                                  })
                                  .exactOptional(),
                              })
                              .meta({ description: 'The object the `ref` points to.' })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Object that describes where and how a Trigger condition is met.',
                          }),
                      )
                      .meta({ description: 'List of trigger scopes.' })
                      .exactOptional(),
                  }),
                  z.any().meta({ description: 'Trigger that initiates flow.' }),
                )
                .exactOptional(),
              outcomes: z
                .intersection(
                  z.array(
                    z
                      .object({
                        id: z
                          .string()
                          .meta({
                            description: 'The identifier of the outcome.',
                            examples: ['12345'],
                          })
                          .exactOptional(),
                        type: z
                          .literal('outcome')
                          .meta({
                            description: 'The outcomes resource type.',
                            examples: ['outcome'],
                          })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({
                            description: 'The name of the outcome.',
                            examples: ['Task Approval Outcome'],
                          })
                          .exactOptional(),
                        action_type: z
                          .intersection(
                            z
                              .enum([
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
                              .meta({
                                description: 'The type of outcome.',
                                examples: ['assign_task'],
                              }),
                            z.any().meta({ description: 'The type of outcome.' }),
                          )
                          .exactOptional(),
                        if_rejected: z
                          .array(
                            z.object({
                              id: z
                                .string()
                                .meta({
                                  description: 'The identifier of the outcome.',
                                  examples: ['12345'],
                                })
                                .exactOptional(),
                              type: z
                                .literal('outcome')
                                .meta({
                                  description: 'The outcomes resource type.',
                                  examples: ['outcome'],
                                })
                                .exactOptional(),
                              name: z
                                .string()
                                .meta({
                                  description: 'The name of the outcome.',
                                  examples: ['Approval Rejection Outcome'],
                                })
                                .exactOptional(),
                              action_type: z
                                .intersection(
                                  z
                                    .enum([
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
                                    .meta({
                                      description: 'The type of outcome.',
                                      examples: ['assign_task'],
                                    }),
                                  z.any().meta({ description: 'The type of outcome.' }),
                                )
                                .exactOptional(),
                            }),
                          )
                          .meta({
                            description:
                              'If `action_type` is `assign_task` and the task is rejected, returns a\nlist of outcomes to complete.',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'List of outcomes to perform once the conditions of trigger are met.',
                      }),
                  ),
                  z
                    .any()
                    .meta({
                      description: 'Actions that are completed once the flow is triggered.',
                    }),
                )
                .exactOptional(),
              created_at: z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'When this flow was created.',
                  examples: ['2012-12-12T10:53:43-08:00'],
                })
                .exactOptional(),
              created_by: z
                .intersection(
                  UserBaseSchema,
                  z.any().meta({ description: 'The user who created this flow.' }),
                )
                .exactOptional(),
            })
            .meta({
              description:
                'A step in a Box Relay Workflow. Each flow contains a `Trigger` and\na collection of Outcomes to perform once the conditions of a\n`Trigger` are met.',
            }),
        )
        .meta({ description: 'A list of flows assigned to a workflow.' })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'Box Relay Workflows are objects that represent a named collection of flows.\n\nYour application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in order to use this resource.',
  })
  .meta({ ref: 'Workflow' })

export type Workflow = z.infer<typeof WorkflowSchema>

export const WorkflowsSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
        prev_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the previous page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The part of an API response that describes marker\nbased pagination.',
      }),
    z.object({
      entries: z
        .array(WorkflowSchema)
        .meta({ description: 'A list of workflows.' })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'A list of workflows.\n\nYou application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in order to use this resource.',
  })
  .meta({ ref: 'Workflows' })

export type Workflows = z.infer<typeof WorkflowsSchema>

export const ZipDownloadSchema = z
  .object({
    download_url: z
      .string()
      .meta({
        description:
          "The URL that can be used to download the `zip` archive. A `Get` request to\nthis URL will start streaming the items requested. By default, this URL\nis only valid for a few seconds, until the `expires_at` time, unless a\ndownload is started after which it is valid for the duration of the\ndownload.\n\nIt is important to note that the domain and path of this URL might change\nbetween API calls, and therefore it's important to use this URL as-is.",
        examples: [
          'https://dl.boxcloud.com/2.0/zip_downloads/Lu6fA9Ob-jyysp3AAvMF4AkLEwZwAYbL=tgj2zIC=eK9RvJnJbjJl9rNh2qBgHDpyOCAOhpM=vajg2mKq8Mdd/content',
        ],
      })
      .exactOptional(),
    status_url: z
      .string()
      .meta({
        description:
          "The URL that can be used to get the status of the `zip` archive being\ndownloaded. A `Get` request to this URL will return the number of files\nin the archive as well as the number of items already downloaded or\nskipped. By default, this URL is only valid for a few seconds, until the\n`expires_at` time, unless a download is started after which the URL is\nvalid for 12 hours from the start of the download.\n\nIt is important to note that the domain and path of this URL might change\nbetween API calls, and therefore it's important to use this URL as-is.",
        examples: [
          'https://api.box.com/2.0/zip_downloads/Lu6fA9Ob-jyysp3AAvMF4AkLEwZwAYbL=tgj2zIC=eK9RvJnJbjJl9rNh2qBgHDpyOCAOhpM=vajg2mKq8Mdd/status',
        ],
      })
      .exactOptional(),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The time and date when this archive will expire. After this time the\n`status_url` and `download_url` will return an error.\n\nBy default, these URLs are only valid for a few seconds, unless a download\nis started after which the `download_url` is valid for the duration of the\ndownload, and the `status_url` is valid for 12 hours from the start of the\ndownload.',
        examples: ['2019-08-29T23:59:00-07:00'],
      })
      .exactOptional(),
    name_conflicts: z
      .array(
        z
          .array(
            z
              .object({
                id: z
                  .string()
                  .meta({ description: 'The identifier of the item.', examples: ['12345'] })
                  .exactOptional(),
                type: z
                  .enum(['file', 'folder'])
                  .meta({ description: 'The type of this item.', examples: ['file'] })
                  .exactOptional(),
                original_name: z
                  .string()
                  .meta({ description: 'Box Developer Documentation.', examples: ['Report.pdf'] })
                  .exactOptional(),
                download_name: z
                  .string()
                  .meta({
                    description:
                      'The new name of this item as it will appear in the\ndownloaded `zip` archive.',
                    examples: ['3aa6a7.pdf'],
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  "A file or folder for which a conflict was encountered, This object provides the type and identifier of the original item, as well as a mapping between its original name and it's new name as it will appear in the archive.",
              }),
          )
          .meta({
            description:
              'An individual conflict that occurred when trying to create the archive.\nThis includes an array of 2 objects, each containing the original name\nand the renamed filename of a file or folder for which the names\nconflicted.',
          }),
      )
      .meta({
        description:
          "A list of conflicts that occurred when trying to create the archive. This\nwould occur when multiple items have been requested with the\nsame name.\n\nTo solve these conflicts, the API will automatically rename an item\nand return a mapping between the original item's name and its new\nname.\n\nFor every conflict, both files will be renamed and therefore this list\nwill always be a multiple of 2.",
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ZipDownload' })

export type ZipDownload = z.infer<typeof ZipDownloadSchema>

export const ZipDownloadRequestSchema = z
  .object({
    items: z
      .array(
        z
          .object({
            type: z
              .enum(['file', 'folder'])
              .meta({
                description: 'The type of the item to add to the archive.',
                examples: ['file'],
              }),
            id: z
              .string()
              .meta({
                description:
                  'The identifier of the item to add to the archive. When this item is\na folder then this can not be the root folder with ID `0`.',
                examples: ['12345'],
              }),
          })
          .meta({
            description: 'An item to add to the `zip` archive. This can be a file or a folder.',
          }),
      )
      .meta({
        description: 'A list of items to add to the `zip` archive. These can\nbe folders or files.',
      }),
    download_file_name: z
      .string()
      .meta({
        description:
          'The optional name of the `zip` archive. This name will be appended by the\n`.zip` file extension, for example `January Financials.zip`.',
        examples: ['January Financials'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A request to create a `zip` archive to download.' })
  .meta({ ref: 'ZipDownloadRequest' })

export type ZipDownloadRequest = z.infer<typeof ZipDownloadRequestSchema>

export const ZipDownloadStatusSchema = z
  .object({
    total_file_count: z
      .int()
      .min(0)
      .max(10000)
      .meta({ description: 'The total number of files in the archive.', examples: [20] })
      .exactOptional(),
    downloaded_file_count: z
      .int()
      .min(0)
      .meta({
        description: 'The number of files that have already been downloaded.',
        examples: [10],
      })
      .exactOptional(),
    skipped_file_count: z
      .int()
      .min(0)
      .meta({
        description:
          'The number of files that have been skipped as they could not be\ndownloaded. In many cases this is due to permission issues that have\nsurfaced between the creation of the request for the archive and the\narchive being downloaded.',
        examples: [5],
      })
      .exactOptional(),
    skipped_folder_count: z
      .int()
      .min(0)
      .meta({
        description:
          'The number of folders that have been skipped as they could not be\ndownloaded. In many cases this is due to permission issues that have\nsurfaced between the creation of the request for the archive and the\narchive being downloaded.',
        examples: [5],
      })
      .exactOptional(),
    state: z
      .enum(['in_progress', 'failed', 'succeeded'])
      .default('in_progress')
      .meta({ description: 'The state of the archive being downloaded.', examples: ['succeeded'] })
      .exactOptional(),
  })
  .meta({ description: 'The status of a `zip` archive being downloaded.' })
  .meta({ ref: 'ZipDownloadStatus' })

export type ZipDownloadStatus = z.infer<typeof ZipDownloadStatusSchema>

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
