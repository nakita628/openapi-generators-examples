import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ModelDetailsSchema = z
  .object({
    parent_model: z.string().exactOptional(),
    format: z.string().exactOptional(),
    family: z.string().exactOptional(),
    families: z.array(z.string()).exactOptional(),
    parameter_size: z.string().exactOptional(),
    quantization_level: z.string().exactOptional(),
  })
  .meta({ description: 'Details about a model' })

export type ModelDetails = z.infer<typeof ModelDetailsSchema>

export const ListModelResponseSchema = z
  .object({
    name: z.string().exactOptional(),
    model: z.string().exactOptional(),
    modified_at: z.iso.datetime({ offset: true }).exactOptional(),
    size: z.int().exactOptional(),
    digest: z.string().exactOptional(),
    details: ModelDetailsSchema.exactOptional(),
  })
  .meta({ description: 'Response from a list request' })

export type ListModelResponse = z.infer<typeof ListModelResponseSchema>

export const ListResponseSchema = z
  .object({ models: z.array(ListModelResponseSchema).exactOptional() })
  .meta({ description: 'Response from a list request' })

export type ListResponse = z.infer<typeof ListResponseSchema>

export const ProcessModelResponseSchema = z
  .object({
    name: z.string().exactOptional(),
    model: z.string().exactOptional(),
    size: z.int().exactOptional(),
    digest: z.string().exactOptional(),
    details: ModelDetailsSchema.exactOptional(),
    expires_at: z.iso.datetime({ offset: true }).exactOptional(),
    size_vram: z.int().exactOptional(),
  })
  .meta({ description: 'Running model description' })

export type ProcessModelResponse = z.infer<typeof ProcessModelResponseSchema>

export const ProcessResponseSchema = z
  .object({ models: z.array(ProcessModelResponseSchema).exactOptional() })
  .meta({ description: 'Response with a list of running models' })

export type ProcessResponse = z.infer<typeof ProcessResponseSchema>

export const PullRequestSchema = z
  .object({
    model: z
      .string()
      .meta({
        description: 'The name of the model to pull',
        examples: ['ibm-granite/granite-4.0-micro-GGUF'],
      }),
    insecure: z
      .boolean()
      .meta({ description: 'allow insecure connections to the catalog.\n' })
      .exactOptional(),
    stream: z
      .boolean()
      .meta({
        description:
          'If false the response will be returned as a single response object,\nrather than a stream of objects\n',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request to pull a model' })

export type PullRequest = z.infer<typeof PullRequestSchema>

export const ProgressResponseSchema = z
  .object({
    status: z.string().meta({ description: 'The status of the request' }).exactOptional(),
    digest: z.string().meta({ description: 'The SHA256 digest of the blob' }).exactOptional(),
    total: z.int().meta({ description: 'The total size of the task' }).exactOptional(),
    completed: z.int().meta({ description: 'The completed size of the task' }).exactOptional(),
  })
  .meta({ description: 'The response returned from various streaming endpoints' })

export type ProgressResponse = z.infer<typeof ProgressResponseSchema>

export const ShowRequestSchema = z
  .object({ model: z.string().meta({ description: 'The name of the model to show' }) })
  .meta({ description: 'Request to show a model' })

export type ShowRequest = z.infer<typeof ShowRequestSchema>

export const MessageSchema = z
  .object({
    role: z.string().exactOptional(),
    content: z.string().exactOptional(),
    images: z.array(z.string()).exactOptional(),
  })
  .meta({ description: 'A message in a chat' })

export type Message = z.infer<typeof MessageSchema>

export const ShowResponseSchema = z
  .object({
    license: z.string().meta({ description: 'The model license' }).exactOptional(),
    modelfile: z.string().meta({ description: 'The modelfile content' }).exactOptional(),
    parameters: z.string().meta({ description: 'The model parameters' }).exactOptional(),
    template: z.string().meta({ description: 'The model template' }).exactOptional(),
    system: z.string().meta({ description: 'The model system message/prompt' }).exactOptional(),
    details: ModelDetailsSchema.exactOptional(),
    messages: z.array(MessageSchema).exactOptional(),
  })
  .meta({ description: 'Response from a show request' })

export type ShowResponse = z.infer<typeof ShowResponseSchema>

export const DurationSchema = z
  .string()
  .meta({ description: 'A string representing the duration', examples: ['5m'] })

export type Duration = z.infer<typeof DurationSchema>

export const GenerateRequestSchema = z
  .object({
    model: z.string().meta({ description: 'The model name' }),
    prompt: z
      .string()
      .meta({ description: 'The prompt to generate a response for' })
      .exactOptional(),
    suffix: z.string().exactOptional(),
    images: z
      .array(z.string())
      .meta({
        description:
          'A list of base64-encoded images (for multimodal models such as \nllava)        \n',
      })
      .exactOptional(),
    format: z
      .string()
      .meta({
        description:
          'The format to return a response in. Currently the only accepted \nvalue is json\n',
      })
      .exactOptional(),
    system: z
      .string()
      .meta({ description: 'System message to (overrides what is defined in the Modelfile)\n' })
      .exactOptional(),
    template: z
      .string()
      .meta({
        description: 'The prompt template to use (overrides what is defined in the \nModelfile)\n',
      })
      .exactOptional(),
    context: z
      .array(z.int())
      .meta({
        description:
          'The context parameter returned from a previous request to generate, \nthis can be used to keep a short conversational memory\n',
        examples: [[]],
      })
      .exactOptional(),
    stream: z
      .boolean()
      .meta({
        description:
          'If false the response will be returned as a single response object, \nrather than a stream of objects\n',
      })
      .exactOptional(),
    raw: z
      .boolean()
      .meta({
        description:
          'If true no formatting will be applied to the prompt. You may choose \nto use the raw parameter if you are specifying a full templated \nprompt in your request to the API\n',
      })
      .exactOptional(),
    keep_alive: DurationSchema.exactOptional(),
  })
  .meta({ description: 'Request to generate a response' })

export type GenerateRequest = z.infer<typeof GenerateRequestSchema>

export const GenerateResponseSchema = z
  .object({
    model: z
      .string()
      .meta({ description: 'The model name that generated the response' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp of the response' })
      .exactOptional(),
    response: z
      .string()
      .meta({
        description:
          'The textual response itself. When done, empty if the response was \nstreamed, if not streamed, this will contain the full response\n',
      })
      .exactOptional(),
    done: z
      .boolean()
      .meta({ description: 'Specifies if the response is complete' })
      .exactOptional(),
    context: z
      .array(z.int())
      .meta({ description: 'When done, encoding of the conversation used in this response\n' })
      .exactOptional(),
    total_duration: z
      .number()
      .meta({ description: 'When done, time spent generating the response' })
      .exactOptional(),
    load_duration: z
      .number()
      .meta({ description: 'When done, time spent in nanoseconds loading the model' })
      .exactOptional(),
    prompt_eval_count: z
      .int()
      .meta({ description: 'When done, number of tokens in the prompt' })
      .exactOptional(),
    prompt_eval_duration: z
      .number()
      .meta({ description: 'When done, time spent in nanoseconds evaluating the prompt\n' })
      .exactOptional(),
    eval_count: z
      .int()
      .meta({ description: 'When done, number of tokens in the response' })
      .exactOptional(),
    eval_duration: z
      .number()
      .meta({ description: 'When done, time in nanoseconds spent generating the response \n' })
      .exactOptional(),
  })
  .meta({ description: 'Response from a generate request' })

export type GenerateResponse = z.infer<typeof GenerateResponseSchema>

export const OptionsSchema = z
  .object({
    num_keep: z
      .int()
      .meta({
        description:
          'Specifies the number of tokens from the beginning of \nthe context ot retain when the context limit is reached. \n(Default: 4)\n',
        examples: [4],
      })
      .exactOptional(),
    seed: z
      .int()
      .meta({
        description:
          'Sets the random number seed to use for generation. Setting this to \na specific number will make the model generate the same text for \nthe same prompt. \n(Default: 0)\n',
        examples: [-1],
      })
      .exactOptional(),
    num_predict: z
      .int()
      .meta({
        description:
          'Maximum number of tokens to predict when generating text. \n(Default: 128, -1 = infinite generation, -2 = fill context)\n',
        examples: [-1],
      })
      .exactOptional(),
    top_k: z
      .int()
      .meta({
        description:
          'Reduces the probability of generating nonsense. A higher value \n(e.g. 100) will give more diverse answers, while a lower value \n(e.g. 10) will be more conservative. \n(Default: 40)\n',
        examples: [40],
      })
      .exactOptional(),
    top_p: z
      .float32()
      .meta({
        description:
          'Works together with top-k. A higher value (e.g., 0.95) will lead to \nmore diverse text, while a lower value (e.g., 0.5) will generate \nmore focused and conservative text. \n(Default: 0.9)\n',
        examples: [0.9],
      })
      .exactOptional(),
    tfs_z: z
      .float32()
      .meta({
        description:
          'Tail free sampling is used to reduce the impact of less probable \ntokens from the output. A higher value (e.g., 2.0) will reduce the \nimpact more, while a value of 1.0 disables this setting. \n(default: 1)\n',
        examples: [1],
      })
      .exactOptional(),
    typical_p: z
      .float32()
      .meta({
        description:
          'Controls the selection of typical words based on their probability \ndistribution. A higher value (e.g., 0.95) focuses on more typical \nwords, reducing the chance of unusual words being selected. \n(Default: 1.0)\n',
        examples: [1],
      })
      .exactOptional(),
    repeat_last_n: z
      .int()
      .meta({
        description:
          'Sets how far back for the model to look back to prevent repetition. \n(Default: 64, 0 = disabled, -1 = num_ctx)\n',
        examples: [64],
      })
      .exactOptional(),
    temperature: z
      .float32()
      .meta({
        description:
          'The temperature of the model. Increasing the temperature will make \nthe model answer more creatively. \n(Default: 0.8)\n',
        examples: [0.8],
      })
      .exactOptional(),
    repeat_penalty: z
      .float32()
      .meta({
        description:
          'Sets how strongly to penalize repetitions. A higher value \n(e.g., 1.5) will penalize repetitions more strongly, while a lower \nvalue (e.g., 0.9) will be more lenient. \n(Default: 1.1)\n',
        examples: [1.1],
      })
      .exactOptional(),
    presence_penalty: z
      .float32()
      .meta({
        description:
          'Applies a penalty to tokens that have already appeared in the \ngenerated text, encouraging the model to introduce new tokens. A \nhigher value increases this penalty, promoting more varied and less \nrepetitive output. \n(Default: 0.8)\n',
        examples: [0.8],
      })
      .exactOptional(),
    frequency_penalty: z
      .float32()
      .meta({
        description:
          'Penalizes tokens based on their frequency in the generated text so \nfar. A higher value reduces the likelihood of frequent tokens being \ngenerated again, promoting more diverse outputs. \n(Default: 0.8)\n',
        examples: [0.8],
      })
      .exactOptional(),
    mirostat: z
      .float32()
      .meta({
        description:
          'Enable Mirostat sampling for controlling perplexity. \n(default: 0, 0 = disabled, 1 = Mirostat, 2 = Mirostat 2.0)\n',
        examples: [0],
      })
      .exactOptional(),
    mirostat_tau: z
      .float32()
      .meta({
        description:
          'Controls the balance between coherence and diversity of the output.\nA lower value will result in more focused and coherent text. \n(Default: 5.0)\n',
        examples: [5.8],
      })
      .exactOptional(),
    mirostat_eta: z
      .float32()
      .meta({
        description:
          'Influences how quickly the algorithm responds to feedback from the \ngenerated text. A lower learning rate will result in slower \nadjustments, while a higher learning rate will make the algorithm \nmore responsive. \n(Default: 0.1)\n',
        examples: [0.1],
      })
      .exactOptional(),
    penalize_newline: z
      .boolean()
      .meta({
        description:
          'Determines whether the model should penalize the generation of \nnewlines, which can help control the structure and formatting of \nthe output. \n(Default: true)\n',
        examples: [true],
      })
      .exactOptional(),
    stop: z
      .array(z.string())
      .meta({
        description:
          'Sets the stop sequences to use. When this pattern is encountered \nthe LLM will stop generating text and return. Multiple stop patterns \nmay be set by specifying multiple separate stop parameters in a \nmodelfile.\n',
        examples: [['AI assistant.']],
      })
      .exactOptional(),
    numa: z
      .boolean()
      .meta({
        description:
          'Indicates whether to use Non-Uniform Memory Access (NUMA) for \noptimizing memory usage and performance on multi-processor systems. \n(Default: false)\n',
        examples: [false],
      })
      .exactOptional(),
    num_ctx: z
      .int()
      .meta({
        description:
          'Sets the size of the context window used to generate the next token. \n(Default: 2048)\n',
        examples: [2048],
      })
      .exactOptional(),
    num_batch: z
      .int()
      .meta({
        description: 'Specifies the number of batches for processing. \n(Default: 512)\n',
        examples: [512],
      })
      .exactOptional(),
    num_gpu: z
      .int()
      .meta({
        description:
          'Specifies the number of GPUs to use. A value of -1 uses all \navailable GPUs. \n(Default: -1)\n',
        examples: [-1],
      })
      .exactOptional(),
    main_gpu: z
      .int()
      .meta({ description: 'Specifies the primary GPU to use for processing. \n(Default: 0)\n' })
      .exactOptional(),
    low_vram: z
      .boolean()
      .meta({
        description:
          'Indicates whether to optimize the model for low VRAM usage. \n(Default: false)\n',
        examples: [false],
      })
      .exactOptional(),
    f16_kv: z
      .boolean()
      .meta({
        description:
          'Indicates whether to use 16-bit floating point precision for \nkey-value pairs, reducing memory usage. \n(Default: false)\n',
        examples: [true],
      })
      .exactOptional(),
    logits_all: z
      .boolean()
      .meta({
        description: 'Specifies whether to output logits for all tokens. \n(Default: false)\n',
        examples: [false],
      })
      .exactOptional(),
    vocab_only: z
      .boolean()
      .meta({
        description:
          'Indicates whether to only load the vocabulary without the full model. \n(Default: false)\n',
        examples: [false],
      })
      .exactOptional(),
    use_mmap: z
      .boolean()
      .meta({
        description:
          'Determines whether to use memory-mapped files for loading the model, \nimproving performance on large models. \n(Default: true)\n',
        examples: [true],
      })
      .exactOptional(),
    use_mlock: z
      .boolean()
      .meta({
        description:
          'Determines whether to use memory locking to prevent swapping the \nmodel out of RAM. \n(Default: false)\n',
        examples: [false],
      })
      .exactOptional(),
    num_thread: z
      .int()
      .meta({
        description:
          'Specifies the number of threads to use for processing. A value of\n0 uses all available threads.\n(Default: 0)\n',
        examples: [0],
      })
      .exactOptional(),
  })
  .meta({ description: 'Advanced model and runner options for generation and chat requests\n' })

export type Options = z.infer<typeof OptionsSchema>

export const ChatRequestSchema = z
  .object({
    model: z.string().meta({ description: 'The model name' }).exactOptional(),
    messages: z
      .array(MessageSchema)
      .meta({ description: 'Messages of the chat - can be used to keep a chat memory' })
      .exactOptional(),
    stream: z
      .boolean()
      .meta({ description: 'Enable streaming of returned response' })
      .exactOptional(),
    format: z
      .string()
      .meta({ description: 'Format to return the response in (e.g. "json")' })
      .exactOptional(),
    keep_alive: DurationSchema.exactOptional(),
    options: OptionsSchema.exactOptional(),
  })
  .meta({ description: 'Request to generate a response in a chat' })

export type ChatRequest = z.infer<typeof ChatRequestSchema>

export const ChatResponseSchema = z
  .object({
    model: z.string().meta({ description: 'The model name' }).exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp of the response' })
      .exactOptional(),
    message: MessageSchema.exactOptional(),
    done_reason: z
      .string()
      .meta({ description: 'Reason the model stopped generating text' })
      .exactOptional(),
    done: z
      .boolean()
      .meta({ description: 'Specifies if the response is complete' })
      .exactOptional(),
    total_duration: z
      .number()
      .meta({ description: 'Total duration of the request' })
      .exactOptional(),
    load_duration: z.number().meta({ description: 'Load duration of the request' }).exactOptional(),
    prompt_eval_count: z.int().meta({ description: 'Count of prompt evaluations' }).exactOptional(),
    prompt_eval_duration: z
      .number()
      .meta({ description: 'Duration of prompt evaluations' })
      .exactOptional(),
    eval_count: z.int().meta({ description: 'Count of evaluations' }).exactOptional(),
    eval_duration: z.number().meta({ description: 'Duration of evaluations' }).exactOptional(),
  })
  .meta({ description: 'Response from a chat request' })

export type ChatResponse = z.infer<typeof ChatResponseSchema>

export const OpenAIModelSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The model name, to be used as the model field of chat completion requests',
      }),
    object: z.string().meta({ description: "The object type, always 'model'" }),
    created: z
      .int()
      .meta({ description: 'Unix timestamp (seconds) of the model file creation, 0 when unknown' }),
    owned_by: z.string().meta({ description: "The owner of the model, always 'Podman AI Lab'" }),
  })
  .meta({ description: 'A locally available model, in the OpenAI API format' })

export type OpenAIModel = z.infer<typeof OpenAIModelSchema>

export const OpenAIModelListResponseSchema = z
  .object({
    object: z.string().meta({ description: "The object type, always 'list'" }),
    data: z.array(OpenAIModelSchema).meta({ description: 'The locally available models' }),
  })
  .meta({ description: 'Response listing the locally available models, in the OpenAI API format' })

export type OpenAIModelListResponse = z.infer<typeof OpenAIModelListResponseSchema>

export const OpenAIMessageSchema = z
  .object({
    role: z
      .string()
      .meta({ description: 'The role of the message author (e.g. system, user, assistant, tool)' }),
    content: z
      .union([z.string().nullable(), z.array(z.object({}))])
      .meta({
        description:
          'The content of the message: a string, an array of content parts, or\nnull (e.g. for an assistant message carrying tool_calls). The\ncontent parts are not described here, as the inference server is\nthe authority on them.\n',
      })
      .exactOptional(),
  })
  .meta({ description: 'A message in a chat, in the OpenAI API format' })

export type OpenAIMessage = z.infer<typeof OpenAIMessageSchema>

export const OpenAIChatCompletionRequestSchema = z
  .object({
    model: z.string().meta({ description: 'The model name' }),
    messages: z.array(OpenAIMessageSchema).meta({ description: 'The messages of the chat' }),
    stream: z
      .boolean()
      .meta({ description: 'Enable streaming of the response as server-sent events' })
      .exactOptional(),
  })
  .meta({
    description:
      "Chat completion request in the OpenAI API format. The request is\nforwarded as is to the inference server's OpenAI endpoint: only the\nmodel field is rewritten, and every other OpenAI field (tools,\ntool_choice, temperature, max_tokens, stream_options, ...) is passed\nthrough.\n",
  })

export type OpenAIChatCompletionRequest = z.infer<typeof OpenAIChatCompletionRequestSchema>

export const OpenAIChatCompletionResponseSchema = z
  .object({
    id: z.string().meta({ description: 'The unique identifier of the completion' }).exactOptional(),
    object: z
      .string()
      .meta({
        description: 'The object type (chat.completion, or chat.completion.chunk when streaming)',
      })
      .exactOptional(),
    created: z
      .int()
      .meta({ description: 'Unix timestamp (seconds) of the creation' })
      .exactOptional(),
    model: z.string().meta({ description: 'The model name' }).exactOptional(),
    choices: z
      .array(z.object({}))
      .meta({ description: 'The list of completion choices' })
      .exactOptional(),
  })
  .meta({
    description:
      'Chat completion response in the OpenAI API format, returned by the\ninference server and passed through unchanged. Only the most common\nfields are described here; the complete shape is the OpenAI chat\ncompletion object served by the inference server.\n',
  })

export type OpenAIChatCompletionResponse = z.infer<typeof OpenAIChatCompletionResponseSchema>

export const OpenAIErrorResponseSchema = z
  .object({
    error: z
      .object({
        message: z.string().meta({ description: 'A human-readable description of the error' }),
        type: z
          .string()
          .meta({ description: 'The type of the error (invalid_request_error or server_error)' }),
        code: z
          .string()
          .nullable()
          .meta({
            description:
              'A machine-readable error code (e.g. model_not_found, upstream_unreachable), null when none',
          })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ description: 'Error response in the OpenAI API format' })

export type OpenAIErrorResponse = z.infer<typeof OpenAIErrorResponseSchema>

export const getApiVersionHandler = defineHandler({
  response: z.strictObject({ version: z.string() }),
})

export const getApiTagsHandler = defineHandler({ response: ListResponseSchema })

export const postApiPullHandler = defineHandler({ json: PullRequestSchema })

export const postApiShowHandler = defineHandler({
  json: ShowRequestSchema,
  response: ShowResponseSchema,
})

export const postApiGenerateHandler = defineHandler({
  json: GenerateRequestSchema,
  response: GenerateResponseSchema,
})

export const postApiChatHandler = defineHandler({
  json: ChatRequestSchema,
  response: ChatResponseSchema,
})

export const getApiPsHandler = defineHandler({ response: ProcessResponseSchema })

export const getV1ModelsHandler = defineHandler({ response: OpenAIModelListResponseSchema })

export const postV1ChatCompletionsHandler = defineHandler({
  json: OpenAIChatCompletionRequestSchema,
  response: OpenAIChatCompletionResponseSchema,
})
