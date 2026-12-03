import { Type, type Static } from 'typebox'

export const ModelDetailsSchema = Type.Object(
  {
    parent_model: Type.Optional(Type.String()),
    format: Type.Optional(Type.String()),
    family: Type.Optional(Type.String()),
    families: Type.Optional(Type.Array(Type.String())),
    parameter_size: Type.Optional(Type.String()),
    quantization_level: Type.Optional(Type.String()),
  },
  { ref: 'ModelDetails', description: 'Details about a model' },
)

export type ModelDetails = Static<typeof ModelDetailsSchema>

export const ListModelResponseSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    model: Type.Optional(Type.String()),
    modified_at: Type.Optional(Type.String({ format: 'date-time' })),
    size: Type.Optional(Type.Integer()),
    digest: Type.Optional(Type.String()),
    details: Type.Optional(ModelDetailsSchema),
  },
  { ref: 'ListModelResponse', description: 'Response from a list request' },
)

export type ListModelResponse = Static<typeof ListModelResponseSchema>

export const ListResponseSchema = Type.Object(
  { models: Type.Optional(Type.Array(ListModelResponseSchema)) },
  { ref: 'ListResponse', description: 'Response from a list request' },
)

export type ListResponse = Static<typeof ListResponseSchema>

export const ProcessModelResponseSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    model: Type.Optional(Type.String()),
    size: Type.Optional(Type.Integer()),
    digest: Type.Optional(Type.String()),
    details: Type.Optional(ModelDetailsSchema),
    expires_at: Type.Optional(Type.String({ format: 'date-time' })),
    size_vram: Type.Optional(Type.Integer()),
  },
  { ref: 'ProcessModelResponse', description: 'Running model description' },
)

export type ProcessModelResponse = Static<typeof ProcessModelResponseSchema>

export const ProcessResponseSchema = Type.Object(
  { models: Type.Optional(Type.Array(ProcessModelResponseSchema)) },
  { ref: 'ProcessResponse', description: 'Response with a list of running models' },
)

export type ProcessResponse = Static<typeof ProcessResponseSchema>

export const PullRequestSchema = Type.Object(
  {
    model: Type.String({
      description: 'The name of the model to pull',
      examples: ['ibm-granite/granite-4.0-micro-GGUF'],
    }),
    insecure: Type.Optional(
      Type.Boolean({ description: 'allow insecure connections to the catalog.\n' }),
    ),
    stream: Type.Optional(
      Type.Boolean({
        description:
          'If false the response will be returned as a single response object,\nrather than a stream of objects\n',
      }),
    ),
  },
  { ref: 'PullRequest', description: 'Request to pull a model' },
)

export type PullRequest = Static<typeof PullRequestSchema>

export const ProgressResponseSchema = Type.Object(
  {
    status: Type.Optional(Type.String({ description: 'The status of the request' })),
    digest: Type.Optional(Type.String({ description: 'The SHA256 digest of the blob' })),
    total: Type.Optional(Type.Integer({ description: 'The total size of the task' })),
    completed: Type.Optional(Type.Integer({ description: 'The completed size of the task' })),
  },
  {
    ref: 'ProgressResponse',
    description: 'The response returned from various streaming endpoints',
  },
)

export type ProgressResponse = Static<typeof ProgressResponseSchema>

export const ShowRequestSchema = Type.Object(
  { model: Type.String({ description: 'The name of the model to show' }) },
  { ref: 'ShowRequest', description: 'Request to show a model' },
)

export type ShowRequest = Static<typeof ShowRequestSchema>

export const MessageSchema = Type.Object(
  {
    role: Type.Optional(Type.String()),
    content: Type.Optional(Type.String()),
    images: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'Message', description: 'A message in a chat' },
)

export type Message = Static<typeof MessageSchema>

export const ShowResponseSchema = Type.Object(
  {
    license: Type.Optional(Type.String({ description: 'The model license' })),
    modelfile: Type.Optional(Type.String({ description: 'The modelfile content' })),
    parameters: Type.Optional(Type.String({ description: 'The model parameters' })),
    template: Type.Optional(Type.String({ description: 'The model template' })),
    system: Type.Optional(Type.String({ description: 'The model system message/prompt' })),
    details: Type.Optional(ModelDetailsSchema),
    messages: Type.Optional(Type.Array(MessageSchema)),
  },
  { ref: 'ShowResponse', description: 'Response from a show request' },
)

export type ShowResponse = Static<typeof ShowResponseSchema>

export const DurationSchema = Type.String({
  ref: 'Duration',
  description: 'A string representing the duration',
  examples: ['5m'],
})

export type Duration = Static<typeof DurationSchema>

export const GenerateRequestSchema = Type.Object(
  {
    model: Type.String({ description: 'The model name' }),
    prompt: Type.Optional(Type.String({ description: 'The prompt to generate a response for' })),
    suffix: Type.Optional(Type.String()),
    images: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of base64-encoded images (for multimodal models such as \nllava)        \n',
      }),
    ),
    format: Type.Optional(
      Type.String({
        description:
          'The format to return a response in. Currently the only accepted \nvalue is json\n',
      }),
    ),
    system: Type.Optional(
      Type.String({
        description: 'System message to (overrides what is defined in the Modelfile)\n',
      }),
    ),
    template: Type.Optional(
      Type.String({
        description: 'The prompt template to use (overrides what is defined in the \nModelfile)\n',
      }),
    ),
    context: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'The context parameter returned from a previous request to generate, \nthis can be used to keep a short conversational memory\n',
        examples: [[]],
      }),
    ),
    stream: Type.Optional(
      Type.Boolean({
        description:
          'If false the response will be returned as a single response object, \nrather than a stream of objects\n',
      }),
    ),
    raw: Type.Optional(
      Type.Boolean({
        description:
          'If true no formatting will be applied to the prompt. You may choose \nto use the raw parameter if you are specifying a full templated \nprompt in your request to the API\n',
      }),
    ),
    keep_alive: Type.Optional(DurationSchema),
  },
  { ref: 'GenerateRequest', description: 'Request to generate a response' },
)

export type GenerateRequest = Static<typeof GenerateRequestSchema>

export const GenerateResponseSchema = Type.Object(
  {
    model: Type.Optional(
      Type.String({ description: 'The model name that generated the response' }),
    ),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Timestamp of the response' }),
    ),
    response: Type.Optional(
      Type.String({
        description:
          'The textual response itself. When done, empty if the response was \nstreamed, if not streamed, this will contain the full response\n',
      }),
    ),
    done: Type.Optional(Type.Boolean({ description: 'Specifies if the response is complete' })),
    context: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'When done, encoding of the conversation used in this response\n',
      }),
    ),
    total_duration: Type.Optional(
      Type.Number({ description: 'When done, time spent generating the response' }),
    ),
    load_duration: Type.Optional(
      Type.Number({ description: 'When done, time spent in nanoseconds loading the model' }),
    ),
    prompt_eval_count: Type.Optional(
      Type.Integer({ description: 'When done, number of tokens in the prompt' }),
    ),
    prompt_eval_duration: Type.Optional(
      Type.Number({ description: 'When done, time spent in nanoseconds evaluating the prompt\n' }),
    ),
    eval_count: Type.Optional(
      Type.Integer({ description: 'When done, number of tokens in the response' }),
    ),
    eval_duration: Type.Optional(
      Type.Number({
        description: 'When done, time in nanoseconds spent generating the response \n',
      }),
    ),
  },
  { ref: 'GenerateResponse', description: 'Response from a generate request' },
)

export type GenerateResponse = Static<typeof GenerateResponseSchema>

export const OptionsSchema = Type.Object(
  {
    num_keep: Type.Optional(
      Type.Integer({
        description:
          'Specifies the number of tokens from the beginning of \nthe context ot retain when the context limit is reached. \n(Default: 4)\n',
        examples: [4],
      }),
    ),
    seed: Type.Optional(
      Type.Integer({
        description:
          'Sets the random number seed to use for generation. Setting this to \na specific number will make the model generate the same text for \nthe same prompt. \n(Default: 0)\n',
        examples: [-1],
      }),
    ),
    num_predict: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of tokens to predict when generating text. \n(Default: 128, -1 = infinite generation, -2 = fill context)\n',
        examples: [-1],
      }),
    ),
    top_k: Type.Optional(
      Type.Integer({
        description:
          'Reduces the probability of generating nonsense. A higher value \n(e.g. 100) will give more diverse answers, while a lower value \n(e.g. 10) will be more conservative. \n(Default: 40)\n',
        examples: [40],
      }),
    ),
    top_p: Type.Optional(
      Type.Number({
        description:
          'Works together with top-k. A higher value (e.g., 0.95) will lead to \nmore diverse text, while a lower value (e.g., 0.5) will generate \nmore focused and conservative text. \n(Default: 0.9)\n',
        examples: [0.9],
      }),
    ),
    tfs_z: Type.Optional(
      Type.Number({
        description:
          'Tail free sampling is used to reduce the impact of less probable \ntokens from the output. A higher value (e.g., 2.0) will reduce the \nimpact more, while a value of 1.0 disables this setting. \n(default: 1)\n',
        examples: [1],
      }),
    ),
    typical_p: Type.Optional(
      Type.Number({
        description:
          'Controls the selection of typical words based on their probability \ndistribution. A higher value (e.g., 0.95) focuses on more typical \nwords, reducing the chance of unusual words being selected. \n(Default: 1.0)\n',
        examples: [1],
      }),
    ),
    repeat_last_n: Type.Optional(
      Type.Integer({
        description:
          'Sets how far back for the model to look back to prevent repetition. \n(Default: 64, 0 = disabled, -1 = num_ctx)\n',
        examples: [64],
      }),
    ),
    temperature: Type.Optional(
      Type.Number({
        description:
          'The temperature of the model. Increasing the temperature will make \nthe model answer more creatively. \n(Default: 0.8)\n',
        examples: [0.8],
      }),
    ),
    repeat_penalty: Type.Optional(
      Type.Number({
        description:
          'Sets how strongly to penalize repetitions. A higher value \n(e.g., 1.5) will penalize repetitions more strongly, while a lower \nvalue (e.g., 0.9) will be more lenient. \n(Default: 1.1)\n',
        examples: [1.1],
      }),
    ),
    presence_penalty: Type.Optional(
      Type.Number({
        description:
          'Applies a penalty to tokens that have already appeared in the \ngenerated text, encouraging the model to introduce new tokens. A \nhigher value increases this penalty, promoting more varied and less \nrepetitive output. \n(Default: 0.8)\n',
        examples: [0.8],
      }),
    ),
    frequency_penalty: Type.Optional(
      Type.Number({
        description:
          'Penalizes tokens based on their frequency in the generated text so \nfar. A higher value reduces the likelihood of frequent tokens being \ngenerated again, promoting more diverse outputs. \n(Default: 0.8)\n',
        examples: [0.8],
      }),
    ),
    mirostat: Type.Optional(
      Type.Number({
        description:
          'Enable Mirostat sampling for controlling perplexity. \n(default: 0, 0 = disabled, 1 = Mirostat, 2 = Mirostat 2.0)\n',
        examples: [0],
      }),
    ),
    mirostat_tau: Type.Optional(
      Type.Number({
        description:
          'Controls the balance between coherence and diversity of the output.\nA lower value will result in more focused and coherent text. \n(Default: 5.0)\n',
        examples: [5.8],
      }),
    ),
    mirostat_eta: Type.Optional(
      Type.Number({
        description:
          'Influences how quickly the algorithm responds to feedback from the \ngenerated text. A lower learning rate will result in slower \nadjustments, while a higher learning rate will make the algorithm \nmore responsive. \n(Default: 0.1)\n',
        examples: [0.1],
      }),
    ),
    penalize_newline: Type.Optional(
      Type.Boolean({
        description:
          'Determines whether the model should penalize the generation of \nnewlines, which can help control the structure and formatting of \nthe output. \n(Default: true)\n',
        examples: [true],
      }),
    ),
    stop: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Sets the stop sequences to use. When this pattern is encountered \nthe LLM will stop generating text and return. Multiple stop patterns \nmay be set by specifying multiple separate stop parameters in a \nmodelfile.\n',
        examples: [['AI assistant.']],
      }),
    ),
    numa: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether to use Non-Uniform Memory Access (NUMA) for \noptimizing memory usage and performance on multi-processor systems. \n(Default: false)\n',
        examples: [false],
      }),
    ),
    num_ctx: Type.Optional(
      Type.Integer({
        description:
          'Sets the size of the context window used to generate the next token. \n(Default: 2048)\n',
        examples: [2048],
      }),
    ),
    num_batch: Type.Optional(
      Type.Integer({
        description: 'Specifies the number of batches for processing. \n(Default: 512)\n',
        examples: [512],
      }),
    ),
    num_gpu: Type.Optional(
      Type.Integer({
        description:
          'Specifies the number of GPUs to use. A value of -1 uses all \navailable GPUs. \n(Default: -1)\n',
        examples: [-1],
      }),
    ),
    main_gpu: Type.Optional(
      Type.Integer({
        description: 'Specifies the primary GPU to use for processing. \n(Default: 0)\n',
      }),
    ),
    low_vram: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether to optimize the model for low VRAM usage. \n(Default: false)\n',
        examples: [false],
      }),
    ),
    f16_kv: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether to use 16-bit floating point precision for \nkey-value pairs, reducing memory usage. \n(Default: false)\n',
        examples: [true],
      }),
    ),
    logits_all: Type.Optional(
      Type.Boolean({
        description: 'Specifies whether to output logits for all tokens. \n(Default: false)\n',
        examples: [false],
      }),
    ),
    vocab_only: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether to only load the vocabulary without the full model. \n(Default: false)\n',
        examples: [false],
      }),
    ),
    use_mmap: Type.Optional(
      Type.Boolean({
        description:
          'Determines whether to use memory-mapped files for loading the model, \nimproving performance on large models. \n(Default: true)\n',
        examples: [true],
      }),
    ),
    use_mlock: Type.Optional(
      Type.Boolean({
        description:
          'Determines whether to use memory locking to prevent swapping the \nmodel out of RAM. \n(Default: false)\n',
        examples: [false],
      }),
    ),
    num_thread: Type.Optional(
      Type.Integer({
        description:
          'Specifies the number of threads to use for processing. A value of\n0 uses all available threads.\n(Default: 0)\n',
        examples: [0],
      }),
    ),
  },
  {
    ref: 'Options',
    description: 'Advanced model and runner options for generation and chat requests\n',
  },
)

export type Options = Static<typeof OptionsSchema>

export const ChatRequestSchema = Type.Object(
  {
    model: Type.Optional(Type.String({ description: 'The model name' })),
    messages: Type.Optional(
      Type.Array(MessageSchema, {
        description: 'Messages of the chat - can be used to keep a chat memory',
      }),
    ),
    stream: Type.Optional(Type.Boolean({ description: 'Enable streaming of returned response' })),
    format: Type.Optional(
      Type.String({ description: 'Format to return the response in (e.g. "json")' }),
    ),
    keep_alive: Type.Optional(DurationSchema),
    options: Type.Optional(OptionsSchema),
  },
  { ref: 'ChatRequest', description: 'Request to generate a response in a chat' },
)

export type ChatRequest = Static<typeof ChatRequestSchema>

export const ChatResponseSchema = Type.Object(
  {
    model: Type.Optional(Type.String({ description: 'The model name' })),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Timestamp of the response' }),
    ),
    message: Type.Optional(MessageSchema),
    done_reason: Type.Optional(
      Type.String({ description: 'Reason the model stopped generating text' }),
    ),
    done: Type.Optional(Type.Boolean({ description: 'Specifies if the response is complete' })),
    total_duration: Type.Optional(Type.Number({ description: 'Total duration of the request' })),
    load_duration: Type.Optional(Type.Number({ description: 'Load duration of the request' })),
    prompt_eval_count: Type.Optional(Type.Integer({ description: 'Count of prompt evaluations' })),
    prompt_eval_duration: Type.Optional(
      Type.Number({ description: 'Duration of prompt evaluations' }),
    ),
    eval_count: Type.Optional(Type.Integer({ description: 'Count of evaluations' })),
    eval_duration: Type.Optional(Type.Number({ description: 'Duration of evaluations' })),
  },
  { ref: 'ChatResponse', description: 'Response from a chat request' },
)

export type ChatResponse = Static<typeof ChatResponseSchema>

export const OpenAIModelSchema = Type.Object(
  {
    id: Type.String({
      description: 'The model name, to be used as the model field of chat completion requests',
    }),
    object: Type.String({ description: "The object type, always 'model'" }),
    created: Type.Integer({
      description: 'Unix timestamp (seconds) of the model file creation, 0 when unknown',
    }),
    owned_by: Type.String({ description: "The owner of the model, always 'Podman AI Lab'" }),
  },
  { ref: 'OpenAIModel', description: 'A locally available model, in the OpenAI API format' },
)

export type OpenAIModel = Static<typeof OpenAIModelSchema>

export const OpenAIModelListResponseSchema = Type.Object(
  {
    object: Type.String({ description: "The object type, always 'list'" }),
    data: Type.Array(OpenAIModelSchema, { description: 'The locally available models' }),
  },
  {
    ref: 'OpenAIModelListResponse',
    description: 'Response listing the locally available models, in the OpenAI API format',
  },
)

export type OpenAIModelListResponse = Static<typeof OpenAIModelListResponseSchema>

export const OpenAIMessageSchema = Type.Object(
  {
    role: Type.String({
      description: 'The role of the message author (e.g. system, user, assistant, tool)',
    }),
    content: Type.Optional(
      Type.Union([Type.Union([Type.String(), Type.Null()]), Type.Array(Type.Object({}))], {
        description:
          'The content of the message: a string, an array of content parts, or\nnull (e.g. for an assistant message carrying tool_calls). The\ncontent parts are not described here, as the inference server is\nthe authority on them.\n',
      }),
    ),
  },
  { ref: 'OpenAIMessage', description: 'A message in a chat, in the OpenAI API format' },
)

export type OpenAIMessage = Static<typeof OpenAIMessageSchema>

export const OpenAIChatCompletionRequestSchema = Type.Object(
  {
    model: Type.String({ description: 'The model name' }),
    messages: Type.Array(OpenAIMessageSchema, { description: 'The messages of the chat' }),
    stream: Type.Optional(
      Type.Boolean({ description: 'Enable streaming of the response as server-sent events' }),
    ),
  },
  {
    ref: 'OpenAIChatCompletionRequest',
    description:
      "Chat completion request in the OpenAI API format. The request is\nforwarded as is to the inference server's OpenAI endpoint: only the\nmodel field is rewritten, and every other OpenAI field (tools,\ntool_choice, temperature, max_tokens, stream_options, ...) is passed\nthrough.\n",
  },
)

export type OpenAIChatCompletionRequest = Static<typeof OpenAIChatCompletionRequestSchema>

export const OpenAIChatCompletionResponseSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The unique identifier of the completion' })),
    object: Type.Optional(
      Type.String({
        description: 'The object type (chat.completion, or chat.completion.chunk when streaming)',
      }),
    ),
    created: Type.Optional(
      Type.Integer({ description: 'Unix timestamp (seconds) of the creation' }),
    ),
    model: Type.Optional(Type.String({ description: 'The model name' })),
    choices: Type.Optional(
      Type.Array(Type.Object({}), { description: 'The list of completion choices' }),
    ),
  },
  {
    ref: 'OpenAIChatCompletionResponse',
    description:
      'Chat completion response in the OpenAI API format, returned by the\ninference server and passed through unchanged. Only the most common\nfields are described here; the complete shape is the OpenAI chat\ncompletion object served by the inference server.\n',
  },
)

export type OpenAIChatCompletionResponse = Static<typeof OpenAIChatCompletionResponseSchema>

export const OpenAIErrorResponseSchema = Type.Object(
  {
    error: Type.Optional(
      Type.Object({
        message: Type.String({ description: 'A human-readable description of the error' }),
        type: Type.String({
          description: 'The type of the error (invalid_request_error or server_error)',
        }),
        code: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'A machine-readable error code (e.g. model_not_found, upstream_unreachable), null when none',
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
  },
  { ref: 'OpenAIErrorResponse', description: 'Error response in the OpenAI API format' },
)

export type OpenAIErrorResponse = Static<typeof OpenAIErrorResponseSchema>
