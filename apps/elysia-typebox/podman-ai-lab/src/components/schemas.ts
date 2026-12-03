import { t } from 'elysia'

export const ModelDetailsSchema = t.Object(
  {
    parent_model: t.Optional(t.String()),
    format: t.Optional(t.String()),
    family: t.Optional(t.String()),
    families: t.Optional(t.Array(t.String())),
    parameter_size: t.Optional(t.String()),
    quantization_level: t.Optional(t.String()),
  },
  { description: 'Details about a model' },
)

export const ListModelResponseSchema = t.Object(
  {
    name: t.Optional(t.String()),
    model: t.Optional(t.String()),
    modified_at: t.Optional(t.Date()),
    size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    digest: t.Optional(t.String()),
    details: t.Optional(ModelDetailsSchema),
  },
  { description: 'Response from a list request' },
)

export const ListResponseSchema = t.Object(
  { models: t.Optional(t.Array(ListModelResponseSchema)) },
  { description: 'Response from a list request' },
)

export const ProcessModelResponseSchema = t.Object(
  {
    name: t.Optional(t.String()),
    model: t.Optional(t.String()),
    size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    digest: t.Optional(t.String()),
    details: t.Optional(ModelDetailsSchema),
    expires_at: t.Optional(t.Date()),
    size_vram: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: 'Running model description' },
)

export const ProcessResponseSchema = t.Object(
  { models: t.Optional(t.Array(ProcessModelResponseSchema)) },
  { description: 'Response with a list of running models' },
)

export const PullRequestSchema = t.Object(
  {
    model: t.String({
      example: 'ibm-granite/granite-4.0-micro-GGUF',
      description: 'The name of the model to pull',
    }),
    insecure: t.Optional(
      t.Boolean({ description: 'allow insecure connections to the catalog.\n' }),
    ),
    stream: t.Optional(
      t.Boolean({
        description:
          'If false the response will be returned as a single response object,\nrather than a stream of objects\n',
      }),
    ),
  },
  { description: 'Request to pull a model' },
)

export const ProgressResponseSchema = t.Object(
  {
    status: t.Optional(t.String({ description: 'The status of the request' })),
    digest: t.Optional(t.String({ description: 'The SHA256 digest of the blob' })),
    total: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The total size of the task' }),
    ),
    completed: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The completed size of the task' }),
    ),
  },
  { description: 'The response returned from various streaming endpoints' },
)

export const ShowRequestSchema = t.Object(
  { model: t.String({ description: 'The name of the model to show' }) },
  { description: 'Request to show a model' },
)

export const MessageSchema = t.Object(
  {
    role: t.Optional(t.String()),
    content: t.Optional(t.String()),
    images: t.Optional(t.Array(t.String({ format: 'byte' }))),
  },
  { description: 'A message in a chat' },
)

export const ShowResponseSchema = t.Object(
  {
    license: t.Optional(t.String({ description: 'The model license' })),
    modelfile: t.Optional(t.String({ description: 'The modelfile content' })),
    parameters: t.Optional(t.String({ description: 'The model parameters' })),
    template: t.Optional(t.String({ description: 'The model template' })),
    system: t.Optional(t.String({ description: 'The model system message/prompt' })),
    details: t.Optional(ModelDetailsSchema),
    messages: t.Optional(t.Array(MessageSchema)),
  },
  { description: 'Response from a show request' },
)

export const DurationSchema = t.String({
  example: '5m',
  description: 'A string representing the duration',
})

export const GenerateRequestSchema = t.Object(
  {
    model: t.String({ description: 'The model name' }),
    prompt: t.Optional(t.String({ description: 'The prompt to generate a response for' })),
    suffix: t.Optional(t.String()),
    images: t.Optional(
      t.Array(t.String({ format: 'byte' }), {
        description:
          'A list of base64-encoded images (for multimodal models such as \nllava)        \n',
      }),
    ),
    format: t.Optional(
      t.String({
        description:
          'The format to return a response in. Currently the only accepted \nvalue is json\n',
      }),
    ),
    system: t.Optional(
      t.String({ description: 'System message to (overrides what is defined in the Modelfile)\n' }),
    ),
    template: t.Optional(
      t.String({
        description: 'The prompt template to use (overrides what is defined in the \nModelfile)\n',
      }),
    ),
    context: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        example: [],
        description:
          'The context parameter returned from a previous request to generate, \nthis can be used to keep a short conversational memory\n',
      }),
    ),
    stream: t.Optional(
      t.Boolean({
        description:
          'If false the response will be returned as a single response object, \nrather than a stream of objects\n',
      }),
    ),
    raw: t.Optional(
      t.Boolean({
        description:
          'If true no formatting will be applied to the prompt. You may choose \nto use the raw parameter if you are specifying a full templated \nprompt in your request to the API\n',
      }),
    ),
    keep_alive: t.Optional(DurationSchema),
  },
  { description: 'Request to generate a response' },
)

export const GenerateResponseSchema = t.Object(
  {
    model: t.Optional(t.String({ description: 'The model name that generated the response' })),
    created_at: t.Optional(t.Date({ description: 'Timestamp of the response' })),
    response: t.Optional(
      t.String({
        description:
          'The textual response itself. When done, empty if the response was \nstreamed, if not streamed, this will contain the full response\n',
      }),
    ),
    done: t.Optional(t.Boolean({ description: 'Specifies if the response is complete' })),
    context: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        description: 'When done, encoding of the conversation used in this response\n',
      }),
    ),
    total_duration: t.Optional(
      t.Number({ description: 'When done, time spent generating the response' }),
    ),
    load_duration: t.Optional(
      t.Number({ description: 'When done, time spent in nanoseconds loading the model' }),
    ),
    prompt_eval_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'When done, number of tokens in the prompt',
      }),
    ),
    prompt_eval_duration: t.Optional(
      t.Number({ description: 'When done, time spent in nanoseconds evaluating the prompt\n' }),
    ),
    eval_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'When done, number of tokens in the response',
      }),
    ),
    eval_duration: t.Optional(
      t.Number({ description: 'When done, time in nanoseconds spent generating the response \n' }),
    ),
  },
  { description: 'Response from a generate request' },
)

export const OptionsSchema = t.Object(
  {
    num_keep: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 4,
        description:
          'Specifies the number of tokens from the beginning of \nthe context ot retain when the context limit is reached. \n(Default: 4)\n',
      }),
    ),
    seed: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: -1,
        description:
          'Sets the random number seed to use for generation. Setting this to \na specific number will make the model generate the same text for \nthe same prompt. \n(Default: 0)\n',
      }),
    ),
    num_predict: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: -1,
        description:
          'Maximum number of tokens to predict when generating text. \n(Default: 128, -1 = infinite generation, -2 = fill context)\n',
      }),
    ),
    top_k: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 40,
        description:
          'Reduces the probability of generating nonsense. A higher value \n(e.g. 100) will give more diverse answers, while a lower value \n(e.g. 10) will be more conservative. \n(Default: 40)\n',
      }),
    ),
    top_p: t.Optional(
      t.Number({
        format: 'float',
        example: 0.9,
        description:
          'Works together with top-k. A higher value (e.g., 0.95) will lead to \nmore diverse text, while a lower value (e.g., 0.5) will generate \nmore focused and conservative text. \n(Default: 0.9)\n',
      }),
    ),
    tfs_z: t.Optional(
      t.Number({
        format: 'float',
        example: 1,
        description:
          'Tail free sampling is used to reduce the impact of less probable \ntokens from the output. A higher value (e.g., 2.0) will reduce the \nimpact more, while a value of 1.0 disables this setting. \n(default: 1)\n',
      }),
    ),
    typical_p: t.Optional(
      t.Number({
        format: 'float',
        example: 1,
        description:
          'Controls the selection of typical words based on their probability \ndistribution. A higher value (e.g., 0.95) focuses on more typical \nwords, reducing the chance of unusual words being selected. \n(Default: 1.0)\n',
      }),
    ),
    repeat_last_n: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 64,
        description:
          'Sets how far back for the model to look back to prevent repetition. \n(Default: 64, 0 = disabled, -1 = num_ctx)\n',
      }),
    ),
    temperature: t.Optional(
      t.Number({
        format: 'float',
        example: 0.8,
        description:
          'The temperature of the model. Increasing the temperature will make \nthe model answer more creatively. \n(Default: 0.8)\n',
      }),
    ),
    repeat_penalty: t.Optional(
      t.Number({
        format: 'float',
        example: 1.1,
        description:
          'Sets how strongly to penalize repetitions. A higher value \n(e.g., 1.5) will penalize repetitions more strongly, while a lower \nvalue (e.g., 0.9) will be more lenient. \n(Default: 1.1)\n',
      }),
    ),
    presence_penalty: t.Optional(
      t.Number({
        format: 'float',
        example: 0.8,
        description:
          'Applies a penalty to tokens that have already appeared in the \ngenerated text, encouraging the model to introduce new tokens. A \nhigher value increases this penalty, promoting more varied and less \nrepetitive output. \n(Default: 0.8)\n',
      }),
    ),
    frequency_penalty: t.Optional(
      t.Number({
        format: 'float',
        example: 0.8,
        description:
          'Penalizes tokens based on their frequency in the generated text so \nfar. A higher value reduces the likelihood of frequent tokens being \ngenerated again, promoting more diverse outputs. \n(Default: 0.8)\n',
      }),
    ),
    mirostat: t.Optional(
      t.Number({
        format: 'float',
        example: 0,
        description:
          'Enable Mirostat sampling for controlling perplexity. \n(default: 0, 0 = disabled, 1 = Mirostat, 2 = Mirostat 2.0)\n',
      }),
    ),
    mirostat_tau: t.Optional(
      t.Number({
        format: 'float',
        example: 5.8,
        description:
          'Controls the balance between coherence and diversity of the output.\nA lower value will result in more focused and coherent text. \n(Default: 5.0)\n',
      }),
    ),
    mirostat_eta: t.Optional(
      t.Number({
        format: 'float',
        example: 0.1,
        description:
          'Influences how quickly the algorithm responds to feedback from the \ngenerated text. A lower learning rate will result in slower \nadjustments, while a higher learning rate will make the algorithm \nmore responsive. \n(Default: 0.1)\n',
      }),
    ),
    penalize_newline: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Determines whether the model should penalize the generation of \nnewlines, which can help control the structure and formatting of \nthe output. \n(Default: true)\n',
      }),
    ),
    stop: t.Optional(
      t.Array(t.String(), {
        example: ['AI assistant.'],
        description:
          'Sets the stop sequences to use. When this pattern is encountered \nthe LLM will stop generating text and return. Multiple stop patterns \nmay be set by specifying multiple separate stop parameters in a \nmodelfile.\n',
      }),
    ),
    numa: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Indicates whether to use Non-Uniform Memory Access (NUMA) for \noptimizing memory usage and performance on multi-processor systems. \n(Default: false)\n',
      }),
    ),
    num_ctx: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2048,
        description:
          'Sets the size of the context window used to generate the next token. \n(Default: 2048)\n',
      }),
    ),
    num_batch: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 512,
        description: 'Specifies the number of batches for processing. \n(Default: 512)\n',
      }),
    ),
    num_gpu: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: -1,
        description:
          'Specifies the number of GPUs to use. A value of -1 uses all \navailable GPUs. \n(Default: -1)\n',
      }),
    ),
    main_gpu: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Specifies the primary GPU to use for processing. \n(Default: 0)\n',
      }),
    ),
    low_vram: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Indicates whether to optimize the model for low VRAM usage. \n(Default: false)\n',
      }),
    ),
    f16_kv: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Indicates whether to use 16-bit floating point precision for \nkey-value pairs, reducing memory usage. \n(Default: false)\n',
      }),
    ),
    logits_all: t.Optional(
      t.Boolean({
        example: false,
        description: 'Specifies whether to output logits for all tokens. \n(Default: false)\n',
      }),
    ),
    vocab_only: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Indicates whether to only load the vocabulary without the full model. \n(Default: false)\n',
      }),
    ),
    use_mmap: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Determines whether to use memory-mapped files for loading the model, \nimproving performance on large models. \n(Default: true)\n',
      }),
    ),
    use_mlock: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Determines whether to use memory locking to prevent swapping the \nmodel out of RAM. \n(Default: false)\n',
      }),
    ),
    num_thread: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description:
          'Specifies the number of threads to use for processing. A value of\n0 uses all available threads.\n(Default: 0)\n',
      }),
    ),
  },
  { description: 'Advanced model and runner options for generation and chat requests\n' },
)

export const ChatRequestSchema = t.Object(
  {
    model: t.Optional(t.String({ description: 'The model name' })),
    messages: t.Optional(
      t.Array(MessageSchema, {
        description: 'Messages of the chat - can be used to keep a chat memory',
      }),
    ),
    stream: t.Optional(t.Boolean({ description: 'Enable streaming of returned response' })),
    format: t.Optional(t.String({ description: 'Format to return the response in (e.g. "json")' })),
    keep_alive: t.Optional(DurationSchema),
    options: t.Optional(OptionsSchema),
  },
  { description: 'Request to generate a response in a chat' },
)

export const ChatResponseSchema = t.Object(
  {
    model: t.Optional(t.String({ description: 'The model name' })),
    created_at: t.Optional(t.Date({ description: 'Timestamp of the response' })),
    message: t.Optional(MessageSchema),
    done_reason: t.Optional(t.String({ description: 'Reason the model stopped generating text' })),
    done: t.Optional(t.Boolean({ description: 'Specifies if the response is complete' })),
    total_duration: t.Optional(t.Number({ description: 'Total duration of the request' })),
    load_duration: t.Optional(t.Number({ description: 'Load duration of the request' })),
    prompt_eval_count: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Count of prompt evaluations' }),
    ),
    prompt_eval_duration: t.Optional(t.Number({ description: 'Duration of prompt evaluations' })),
    eval_count: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Count of evaluations' }),
    ),
    eval_duration: t.Optional(t.Number({ description: 'Duration of evaluations' })),
  },
  { description: 'Response from a chat request' },
)

export const OpenAIModelSchema = t.Object(
  {
    id: t.String({
      description: 'The model name, to be used as the model field of chat completion requests',
    }),
    object: t.String({ description: "The object type, always 'model'" }),
    created: t.Integer({
      maximum: 9007199254740991,
      description: 'Unix timestamp (seconds) of the model file creation, 0 when unknown',
    }),
    owned_by: t.String({ description: "The owner of the model, always 'Podman AI Lab'" }),
  },
  { description: 'A locally available model, in the OpenAI API format' },
)

export const OpenAIModelListResponseSchema = t.Object(
  {
    object: t.String({ description: "The object type, always 'list'" }),
    data: t.Array(OpenAIModelSchema, { description: 'The locally available models' }),
  },
  { description: 'Response listing the locally available models, in the OpenAI API format' },
)

export const OpenAIMessageSchema = t.Object(
  {
    role: t.String({
      description: 'The role of the message author (e.g. system, user, assistant, tool)',
    }),
    content: t.Optional(
      t.Union([t.Union([t.String(), t.Null()]), t.Array(t.Object({}))], {
        description:
          'The content of the message: a string, an array of content parts, or\nnull (e.g. for an assistant message carrying tool_calls). The\ncontent parts are not described here, as the inference server is\nthe authority on them.\n',
      }),
    ),
  },
  { description: 'A message in a chat, in the OpenAI API format' },
)

export const OpenAIChatCompletionRequestSchema = t.Object(
  {
    model: t.String({ description: 'The model name' }),
    messages: t.Array(OpenAIMessageSchema, { description: 'The messages of the chat' }),
    stream: t.Optional(
      t.Boolean({ description: 'Enable streaming of the response as server-sent events' }),
    ),
  },
  {
    description:
      "Chat completion request in the OpenAI API format. The request is\nforwarded as is to the inference server's OpenAI endpoint: only the\nmodel field is rewritten, and every other OpenAI field (tools,\ntool_choice, temperature, max_tokens, stream_options, ...) is passed\nthrough.\n",
  },
)

export const OpenAIChatCompletionResponseSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'The unique identifier of the completion' })),
    object: t.Optional(
      t.String({
        description: 'The object type (chat.completion, or chat.completion.chunk when streaming)',
      }),
    ),
    created: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Unix timestamp (seconds) of the creation',
      }),
    ),
    model: t.Optional(t.String({ description: 'The model name' })),
    choices: t.Optional(t.Array(t.Object({}), { description: 'The list of completion choices' })),
  },
  {
    description:
      'Chat completion response in the OpenAI API format, returned by the\ninference server and passed through unchanged. Only the most common\nfields are described here; the complete shape is the OpenAI chat\ncompletion object served by the inference server.\n',
  },
)

export const OpenAIErrorResponseSchema = t.Object(
  {
    error: t.Optional(
      t.Object({
        message: t.String({ description: 'A human-readable description of the error' }),
        type: t.String({
          description: 'The type of the error (invalid_request_error or server_error)',
        }),
        code: t.Optional(
          t.Union([
            t.String({
              description:
                'A machine-readable error code (e.g. model_not_found, upstream_unreachable), null when none',
            }),
            t.Null(),
          ]),
        ),
      }),
    ),
  },
  { description: 'Error response in the OpenAI API format' },
)
