import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const ModelDetailsSchema = Schema.Struct({
  parent_model: Schema.optionalKey(Schema.String),
  format: Schema.optionalKey(Schema.String),
  family: Schema.optionalKey(Schema.String),
  families: Schema.optionalKey(Schema.Array(Schema.String)),
  parameter_size: Schema.optionalKey(Schema.String),
  quantization_level: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Details about a model' })

export type ModelDetails = Schema.Schema.Type<typeof ModelDetailsSchema>

export const ListModelResponseSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  model: Schema.optionalKey(Schema.String),
  modified_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  digest: Schema.optionalKey(Schema.String),
  details: Schema.optionalKey(ModelDetailsSchema),
}).annotate({ description: 'Response from a list request' })

export type ListModelResponse = Schema.Schema.Type<typeof ListModelResponseSchema>

export const ListResponseSchema = Schema.Struct({
  models: Schema.optionalKey(Schema.Array(ListModelResponseSchema)),
}).annotate({ description: 'Response from a list request' })

export type ListResponse = Schema.Schema.Type<typeof ListResponseSchema>

export const ProcessModelResponseSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  model: Schema.optionalKey(Schema.String),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  digest: Schema.optionalKey(Schema.String),
  details: Schema.optionalKey(ModelDetailsSchema),
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  size_vram: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ description: 'Running model description' })

export type ProcessModelResponse = Schema.Schema.Type<typeof ProcessModelResponseSchema>

export const ProcessResponseSchema = Schema.Struct({
  models: Schema.optionalKey(Schema.Array(ProcessModelResponseSchema)),
}).annotate({ description: 'Response with a list of running models' })

export type ProcessResponse = Schema.Schema.Type<typeof ProcessResponseSchema>

export const PullRequestSchema = Schema.Struct({
  model: Schema.String.annotate({
    description: 'The name of the model to pull',
    jsonSchemaExamples: ['ibm-granite/granite-4.0-micro-GGUF'],
  }),
  insecure: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'allow insecure connections to the catalog.\n' }),
  ),
  stream: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If false the response will be returned as a single response object,\nrather than a stream of objects\n',
    }),
  ),
}).annotate({ description: 'Request to pull a model' })

export type PullRequest = Schema.Schema.Type<typeof PullRequestSchema>

export const ProgressResponseSchema = Schema.Struct({
  status: Schema.optionalKey(Schema.String.annotate({ description: 'The status of the request' })),
  digest: Schema.optionalKey(
    Schema.String.annotate({ description: 'The SHA256 digest of the blob' }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The total size of the task' }),
  ),
  completed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The completed size of the task' }),
  ),
}).annotate({ description: 'The response returned from various streaming endpoints' })

export type ProgressResponse = Schema.Schema.Type<typeof ProgressResponseSchema>

export const ShowRequestSchema = Schema.Struct({
  model: Schema.String.annotate({ description: 'The name of the model to show' }),
}).annotate({ description: 'Request to show a model' })

export type ShowRequest = Schema.Schema.Type<typeof ShowRequestSchema>

export const MessageSchema = Schema.Struct({
  role: Schema.optionalKey(Schema.String),
  content: Schema.optionalKey(Schema.String),
  images: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ description: 'A message in a chat' })

export type Message = Schema.Schema.Type<typeof MessageSchema>

export const ShowResponseSchema = Schema.Struct({
  license: Schema.optionalKey(Schema.String.annotate({ description: 'The model license' })),
  modelfile: Schema.optionalKey(Schema.String.annotate({ description: 'The modelfile content' })),
  parameters: Schema.optionalKey(Schema.String.annotate({ description: 'The model parameters' })),
  template: Schema.optionalKey(Schema.String.annotate({ description: 'The model template' })),
  system: Schema.optionalKey(
    Schema.String.annotate({ description: 'The model system message/prompt' }),
  ),
  details: Schema.optionalKey(ModelDetailsSchema),
  messages: Schema.optionalKey(Schema.Array(MessageSchema)),
}).annotate({ description: 'Response from a show request' })

export type ShowResponse = Schema.Schema.Type<typeof ShowResponseSchema>

export const DurationSchema = Schema.String.annotate({
  description: 'A string representing the duration',
  jsonSchemaExamples: ['5m'],
})

export type Duration = Schema.Schema.Type<typeof DurationSchema>

export const GenerateRequestSchema = Schema.Struct({
  model: Schema.String.annotate({ description: 'The model name' }),
  prompt: Schema.optionalKey(
    Schema.String.annotate({ description: 'The prompt to generate a response for' }),
  ),
  suffix: Schema.optionalKey(Schema.String),
  images: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of base64-encoded images (for multimodal models such as \nllava)        \n',
    }),
  ),
  format: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The format to return a response in. Currently the only accepted \nvalue is json\n',
    }),
  ),
  system: Schema.optionalKey(
    Schema.String.annotate({
      description: 'System message to (overrides what is defined in the Modelfile)\n',
    }),
  ),
  template: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The prompt template to use (overrides what is defined in the \nModelfile)\n',
    }),
  ),
  context: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The context parameter returned from a previous request to generate, \nthis can be used to keep a short conversational memory\n',
      jsonSchemaExamples: [[]],
    }),
  ),
  stream: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If false the response will be returned as a single response object, \nrather than a stream of objects\n',
    }),
  ),
  raw: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true no formatting will be applied to the prompt. You may choose \nto use the raw parameter if you are specifying a full templated \nprompt in your request to the API\n',
    }),
  ),
  keep_alive: Schema.optionalKey(DurationSchema),
}).annotate({ description: 'Request to generate a response' })

export type GenerateRequest = Schema.Schema.Type<typeof GenerateRequestSchema>

export const GenerateResponseSchema = Schema.Struct({
  model: Schema.optionalKey(
    Schema.String.annotate({ description: 'The model name that generated the response' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp of the response' }),
  ),
  response: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The textual response itself. When done, empty if the response was \nstreamed, if not streamed, this will contain the full response\n',
    }),
  ),
  done: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Specifies if the response is complete' }),
  ),
  context: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'When done, encoding of the conversation used in this response\n',
    }),
  ),
  total_duration: Schema.optionalKey(
    Schema.Number.annotate({ description: 'When done, time spent generating the response' }),
  ),
  load_duration: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'When done, time spent in nanoseconds loading the model',
    }),
  ),
  prompt_eval_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When done, number of tokens in the prompt',
    }),
  ),
  prompt_eval_duration: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'When done, time spent in nanoseconds evaluating the prompt\n',
    }),
  ),
  eval_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When done, number of tokens in the response',
    }),
  ),
  eval_duration: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'When done, time in nanoseconds spent generating the response \n',
    }),
  ),
}).annotate({ description: 'Response from a generate request' })

export type GenerateResponse = Schema.Schema.Type<typeof GenerateResponseSchema>

export const OptionsSchema = Schema.Struct({
  num_keep: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Specifies the number of tokens from the beginning of \nthe context ot retain when the context limit is reached. \n(Default: 4)\n',
      jsonSchemaExamples: [4],
    }),
  ),
  seed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Sets the random number seed to use for generation. Setting this to \na specific number will make the model generate the same text for \nthe same prompt. \n(Default: 0)\n',
      jsonSchemaExamples: [-1],
    }),
  ),
  num_predict: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Maximum number of tokens to predict when generating text. \n(Default: 128, -1 = infinite generation, -2 = fill context)\n',
      jsonSchemaExamples: [-1],
    }),
  ),
  top_k: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Reduces the probability of generating nonsense. A higher value \n(e.g. 100) will give more diverse answers, while a lower value \n(e.g. 10) will be more conservative. \n(Default: 40)\n',
      jsonSchemaExamples: [40],
    }),
  ),
  top_p: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Works together with top-k. A higher value (e.g., 0.95) will lead to \nmore diverse text, while a lower value (e.g., 0.5) will generate \nmore focused and conservative text. \n(Default: 0.9)\n',
      jsonSchemaExamples: [0.9],
    }),
  ),
  tfs_z: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Tail free sampling is used to reduce the impact of less probable \ntokens from the output. A higher value (e.g., 2.0) will reduce the \nimpact more, while a value of 1.0 disables this setting. \n(default: 1)\n',
      jsonSchemaExamples: [1],
    }),
  ),
  typical_p: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Controls the selection of typical words based on their probability \ndistribution. A higher value (e.g., 0.95) focuses on more typical \nwords, reducing the chance of unusual words being selected. \n(Default: 1.0)\n',
      jsonSchemaExamples: [1],
    }),
  ),
  repeat_last_n: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Sets how far back for the model to look back to prevent repetition. \n(Default: 64, 0 = disabled, -1 = num_ctx)\n',
      jsonSchemaExamples: [64],
    }),
  ),
  temperature: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The temperature of the model. Increasing the temperature will make \nthe model answer more creatively. \n(Default: 0.8)\n',
      jsonSchemaExamples: [0.8],
    }),
  ),
  repeat_penalty: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Sets how strongly to penalize repetitions. A higher value \n(e.g., 1.5) will penalize repetitions more strongly, while a lower \nvalue (e.g., 0.9) will be more lenient. \n(Default: 1.1)\n',
      jsonSchemaExamples: [1.1],
    }),
  ),
  presence_penalty: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Applies a penalty to tokens that have already appeared in the \ngenerated text, encouraging the model to introduce new tokens. A \nhigher value increases this penalty, promoting more varied and less \nrepetitive output. \n(Default: 0.8)\n',
      jsonSchemaExamples: [0.8],
    }),
  ),
  frequency_penalty: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Penalizes tokens based on their frequency in the generated text so \nfar. A higher value reduces the likelihood of frequent tokens being \ngenerated again, promoting more diverse outputs. \n(Default: 0.8)\n',
      jsonSchemaExamples: [0.8],
    }),
  ),
  mirostat: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Enable Mirostat sampling for controlling perplexity. \n(default: 0, 0 = disabled, 1 = Mirostat, 2 = Mirostat 2.0)\n',
      jsonSchemaExamples: [0],
    }),
  ),
  mirostat_tau: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Controls the balance between coherence and diversity of the output.\nA lower value will result in more focused and coherent text. \n(Default: 5.0)\n',
      jsonSchemaExamples: [5.8],
    }),
  ),
  mirostat_eta: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Influences how quickly the algorithm responds to feedback from the \ngenerated text. A lower learning rate will result in slower \nadjustments, while a higher learning rate will make the algorithm \nmore responsive. \n(Default: 0.1)\n',
      jsonSchemaExamples: [0.1],
    }),
  ),
  penalize_newline: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines whether the model should penalize the generation of \nnewlines, which can help control the structure and formatting of \nthe output. \n(Default: true)\n',
      jsonSchemaExamples: [true],
    }),
  ),
  stop: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Sets the stop sequences to use. When this pattern is encountered \nthe LLM will stop generating text and return. Multiple stop patterns \nmay be set by specifying multiple separate stop parameters in a \nmodelfile.\n',
      jsonSchemaExamples: [['AI assistant.']],
    }),
  ),
  numa: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether to use Non-Uniform Memory Access (NUMA) for \noptimizing memory usage and performance on multi-processor systems. \n(Default: false)\n',
      jsonSchemaExamples: [false],
    }),
  ),
  num_ctx: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Sets the size of the context window used to generate the next token. \n(Default: 2048)\n',
      jsonSchemaExamples: [2048],
    }),
  ),
  num_batch: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Specifies the number of batches for processing. \n(Default: 512)\n',
      jsonSchemaExamples: [512],
    }),
  ),
  num_gpu: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Specifies the number of GPUs to use. A value of -1 uses all \navailable GPUs. \n(Default: -1)\n',
      jsonSchemaExamples: [-1],
    }),
  ),
  main_gpu: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Specifies the primary GPU to use for processing. \n(Default: 0)\n',
    }),
  ),
  low_vram: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether to optimize the model for low VRAM usage. \n(Default: false)\n',
      jsonSchemaExamples: [false],
    }),
  ),
  f16_kv: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether to use 16-bit floating point precision for \nkey-value pairs, reducing memory usage. \n(Default: false)\n',
      jsonSchemaExamples: [true],
    }),
  ),
  logits_all: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Specifies whether to output logits for all tokens. \n(Default: false)\n',
      jsonSchemaExamples: [false],
    }),
  ),
  vocab_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether to only load the vocabulary without the full model. \n(Default: false)\n',
      jsonSchemaExamples: [false],
    }),
  ),
  use_mmap: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines whether to use memory-mapped files for loading the model, \nimproving performance on large models. \n(Default: true)\n',
      jsonSchemaExamples: [true],
    }),
  ),
  use_mlock: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines whether to use memory locking to prevent swapping the \nmodel out of RAM. \n(Default: false)\n',
      jsonSchemaExamples: [false],
    }),
  ),
  num_thread: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Specifies the number of threads to use for processing. A value of\n0 uses all available threads.\n(Default: 0)\n',
      jsonSchemaExamples: [0],
    }),
  ),
}).annotate({ description: 'Advanced model and runner options for generation and chat requests\n' })

export type Options = Schema.Schema.Type<typeof OptionsSchema>

export const ChatRequestSchema = Schema.Struct({
  model: Schema.optionalKey(Schema.String.annotate({ description: 'The model name' })),
  messages: Schema.optionalKey(
    Schema.Array(MessageSchema).annotate({
      description: 'Messages of the chat - can be used to keep a chat memory',
    }),
  ),
  stream: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enable streaming of returned response' }),
  ),
  format: Schema.optionalKey(
    Schema.String.annotate({ description: 'Format to return the response in (e.g. "json")' }),
  ),
  keep_alive: Schema.optionalKey(DurationSchema),
  options: Schema.optionalKey(OptionsSchema),
}).annotate({ description: 'Request to generate a response in a chat' })

export type ChatRequest = Schema.Schema.Type<typeof ChatRequestSchema>

export const ChatResponseSchema = Schema.Struct({
  model: Schema.optionalKey(Schema.String.annotate({ description: 'The model name' })),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp of the response' }),
  ),
  message: Schema.optionalKey(MessageSchema),
  done_reason: Schema.optionalKey(
    Schema.String.annotate({ description: 'Reason the model stopped generating text' }),
  ),
  done: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Specifies if the response is complete' }),
  ),
  total_duration: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total duration of the request' }),
  ),
  load_duration: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Load duration of the request' }),
  ),
  prompt_eval_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Count of prompt evaluations' }),
  ),
  prompt_eval_duration: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Duration of prompt evaluations' }),
  ),
  eval_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Count of evaluations' }),
  ),
  eval_duration: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Duration of evaluations' }),
  ),
}).annotate({ description: 'Response from a chat request' })

export type ChatResponse = Schema.Schema.Type<typeof ChatResponseSchema>

export const OpenAIModelSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The model name, to be used as the model field of chat completion requests',
  }),
  object: Schema.String.annotate({ description: "The object type, always 'model'" }),
  created: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Unix timestamp (seconds) of the model file creation, 0 when unknown',
  }),
  owned_by: Schema.String.annotate({
    description: "The owner of the model, always 'Podman AI Lab'",
  }),
}).annotate({ description: 'A locally available model, in the OpenAI API format' })

export type OpenAIModel = Schema.Schema.Type<typeof OpenAIModelSchema>

export const OpenAIModelListResponseSchema = Schema.Struct({
  object: Schema.String.annotate({ description: "The object type, always 'list'" }),
  data: Schema.Array(OpenAIModelSchema).annotate({ description: 'The locally available models' }),
}).annotate({
  description: 'Response listing the locally available models, in the OpenAI API format',
})

export type OpenAIModelListResponse = Schema.Schema.Type<typeof OpenAIModelListResponseSchema>

export const OpenAIMessageSchema = Schema.Struct({
  role: Schema.String.annotate({
    description: 'The role of the message author (e.g. system, user, assistant, tool)',
  }),
  content: Schema.optionalKey(
    Schema.Union([Schema.NullOr(Schema.String), Schema.Array(Schema.Struct({}))]).annotate({
      description:
        'The content of the message: a string, an array of content parts, or\nnull (e.g. for an assistant message carrying tool_calls). The\ncontent parts are not described here, as the inference server is\nthe authority on them.\n',
    }),
  ),
}).annotate({ description: 'A message in a chat, in the OpenAI API format' })

export type OpenAIMessage = Schema.Schema.Type<typeof OpenAIMessageSchema>

export const OpenAIChatCompletionRequestSchema = Schema.Struct({
  model: Schema.String.annotate({ description: 'The model name' }),
  messages: Schema.Array(OpenAIMessageSchema).annotate({ description: 'The messages of the chat' }),
  stream: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Enable streaming of the response as server-sent events',
    }),
  ),
}).annotate({
  description:
    "Chat completion request in the OpenAI API format. The request is\nforwarded as is to the inference server's OpenAI endpoint: only the\nmodel field is rewritten, and every other OpenAI field (tools,\ntool_choice, temperature, max_tokens, stream_options, ...) is passed\nthrough.\n",
})

export type OpenAIChatCompletionRequest = Schema.Schema.Type<
  typeof OpenAIChatCompletionRequestSchema
>

export const OpenAIChatCompletionResponseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of the completion' }),
  ),
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The object type (chat.completion, or chat.completion.chunk when streaming)',
    }),
  ),
  created: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Unix timestamp (seconds) of the creation',
    }),
  ),
  model: Schema.optionalKey(Schema.String.annotate({ description: 'The model name' })),
  choices: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({ description: 'The list of completion choices' }),
  ),
}).annotate({
  description:
    'Chat completion response in the OpenAI API format, returned by the\ninference server and passed through unchanged. Only the most common\nfields are described here; the complete shape is the OpenAI chat\ncompletion object served by the inference server.\n',
})

export type OpenAIChatCompletionResponse = Schema.Schema.Type<
  typeof OpenAIChatCompletionResponseSchema
>

export const OpenAIErrorResponseSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.Struct({
      message: Schema.String.annotate({ description: 'A human-readable description of the error' }),
      type: Schema.String.annotate({
        description: 'The type of the error (invalid_request_error or server_error)',
      }),
      code: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'A machine-readable error code (e.g. model_not_found, upstream_unreachable), null when none',
        }),
      ),
    }),
  ),
}).annotate({ description: 'Error response in the OpenAI API format' })

export type OpenAIErrorResponse = Schema.Schema.Type<typeof OpenAIErrorResponseSchema>

export const getApiVersionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ version: Schema.String }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['version'].includes(key))),
    ),
  ),
})

export const getApiTagsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ListResponseSchema),
})

export const postApiPullHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PullRequestSchema),
})

export const postApiShowHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ShowRequestSchema),
  response: Schema.toStandardSchemaV1(ShowResponseSchema),
})

export const postApiGenerateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(GenerateRequestSchema),
  response: Schema.toStandardSchemaV1(GenerateResponseSchema),
})

export const postApiChatHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ChatRequestSchema),
  response: Schema.toStandardSchemaV1(ChatResponseSchema),
})

export const getApiPsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ProcessResponseSchema),
})

export const getV1ModelsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(OpenAIModelListResponseSchema),
})

export const postV1ChatCompletionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(OpenAIChatCompletionRequestSchema),
  response: Schema.toStandardSchemaV1(OpenAIChatCompletionResponseSchema),
})
