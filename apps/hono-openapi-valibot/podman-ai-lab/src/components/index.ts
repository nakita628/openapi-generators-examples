import * as v from 'valibot'

export const ModelDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        parent_model: v.string(),
        format: v.string(),
        family: v.string(),
        families: v.array(v.string()),
        parameter_size: v.string(),
        quantization_level: v.string(),
      }),
    ),
    v.description('Details about a model'),
  ),
  v.metadata({ ref: 'ModelDetails' }),
)

export type ModelDetails = v.InferOutput<typeof ModelDetailsSchema>

export const ListModelResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.string(),
        model: v.string(),
        modified_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        size: v.pipe(v.number(), v.integer()),
        digest: v.string(),
        details: ModelDetailsSchema,
      }),
    ),
    v.description('Response from a list request'),
  ),
  v.metadata({ ref: 'ListModelResponse' }),
)

export type ListModelResponse = v.InferOutput<typeof ListModelResponseSchema>

export const ListResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ models: v.array(ListModelResponseSchema) })),
    v.description('Response from a list request'),
  ),
  v.metadata({ ref: 'ListResponse' }),
)

export type ListResponse = v.InferOutput<typeof ListResponseSchema>

export const ProcessModelResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.string(),
        model: v.string(),
        size: v.pipe(v.number(), v.integer()),
        digest: v.string(),
        details: ModelDetailsSchema,
        expires_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        size_vram: v.pipe(v.number(), v.integer()),
      }),
    ),
    v.description('Running model description'),
  ),
  v.metadata({ ref: 'ProcessModelResponse' }),
)

export type ProcessModelResponse = v.InferOutput<typeof ProcessModelResponseSchema>

export const ProcessResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ models: v.array(ProcessModelResponseSchema) })),
    v.description('Response with a list of running models'),
  ),
  v.metadata({ ref: 'ProcessResponse' }),
)

export type ProcessResponse = v.InferOutput<typeof ProcessResponseSchema>

export const PullRequestSchema = v.pipe(
  v.pipe(
    v.object({
      model: v.pipe(
        v.string(),
        v.description('The name of the model to pull'),
        v.metadata({ examples: ['ibm-granite/granite-4.0-micro-GGUF'] }),
      ),
      insecure: v.optional(
        v.pipe(v.boolean(), v.description('allow insecure connections to the catalog.\n')),
      ),
      stream: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If false the response will be returned as a single response object,\nrather than a stream of objects\n',
          ),
        ),
      ),
    }),
    v.description('Request to pull a model'),
  ),
  v.metadata({ ref: 'PullRequest' }),
)

export type PullRequest = v.InferOutput<typeof PullRequestSchema>

export const ProgressResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        status: v.pipe(v.string(), v.description('The status of the request')),
        digest: v.pipe(v.string(), v.description('The SHA256 digest of the blob')),
        total: v.pipe(v.pipe(v.number(), v.integer()), v.description('The total size of the task')),
        completed: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The completed size of the task'),
        ),
      }),
    ),
    v.description('The response returned from various streaming endpoints'),
  ),
  v.metadata({ ref: 'ProgressResponse' }),
)

export type ProgressResponse = v.InferOutput<typeof ProgressResponseSchema>

export const ShowRequestSchema = v.pipe(
  v.pipe(
    v.object({ model: v.pipe(v.string(), v.description('The name of the model to show')) }),
    v.description('Request to show a model'),
  ),
  v.metadata({ ref: 'ShowRequest' }),
)

export type ShowRequest = v.InferOutput<typeof ShowRequestSchema>

export const MessageSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ role: v.string(), content: v.string(), images: v.array(v.string()) })),
    v.description('A message in a chat'),
  ),
  v.metadata({ ref: 'Message' }),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const ShowResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        license: v.pipe(v.string(), v.description('The model license')),
        modelfile: v.pipe(v.string(), v.description('The modelfile content')),
        parameters: v.pipe(v.string(), v.description('The model parameters')),
        template: v.pipe(v.string(), v.description('The model template')),
        system: v.pipe(v.string(), v.description('The model system message/prompt')),
        details: ModelDetailsSchema,
        messages: v.array(MessageSchema),
      }),
    ),
    v.description('Response from a show request'),
  ),
  v.metadata({ ref: 'ShowResponse' }),
)

export type ShowResponse = v.InferOutput<typeof ShowResponseSchema>

export const DurationSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('A string representing the duration'),
    v.metadata({ examples: ['5m'] }),
  ),
  v.metadata({ ref: 'Duration' }),
)

export type Duration = v.InferOutput<typeof DurationSchema>

export const GenerateRequestSchema = v.pipe(
  v.pipe(
    v.object({
      model: v.pipe(v.string(), v.description('The model name')),
      prompt: v.optional(
        v.pipe(v.string(), v.description('The prompt to generate a response for')),
      ),
      suffix: v.optional(v.string()),
      images: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A list of base64-encoded images (for multimodal models such as \nllava)        \n',
          ),
        ),
      ),
      format: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The format to return a response in. Currently the only accepted \nvalue is json\n',
          ),
        ),
      ),
      system: v.optional(
        v.pipe(
          v.string(),
          v.description('System message to (overrides what is defined in the Modelfile)\n'),
        ),
      ),
      template: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The prompt template to use (overrides what is defined in the \nModelfile)\n',
          ),
        ),
      ),
      context: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description(
            'The context parameter returned from a previous request to generate, \nthis can be used to keep a short conversational memory\n',
          ),
          v.metadata({ examples: [[]] }),
        ),
      ),
      stream: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If false the response will be returned as a single response object, \nrather than a stream of objects\n',
          ),
        ),
      ),
      raw: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If true no formatting will be applied to the prompt. You may choose \nto use the raw parameter if you are specifying a full templated \nprompt in your request to the API\n',
          ),
        ),
      ),
      keep_alive: v.optional(DurationSchema),
    }),
    v.description('Request to generate a response'),
  ),
  v.metadata({ ref: 'GenerateRequest' }),
)

export type GenerateRequest = v.InferOutput<typeof GenerateRequestSchema>

export const GenerateResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        model: v.pipe(v.string(), v.description('The model name that generated the response')),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp of the response'),
        ),
        response: v.pipe(
          v.string(),
          v.description(
            'The textual response itself. When done, empty if the response was \nstreamed, if not streamed, this will contain the full response\n',
          ),
        ),
        done: v.pipe(v.boolean(), v.description('Specifies if the response is complete')),
        context: v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('When done, encoding of the conversation used in this response\n'),
        ),
        total_duration: v.pipe(
          v.number(),
          v.description('When done, time spent generating the response'),
        ),
        load_duration: v.pipe(
          v.number(),
          v.description('When done, time spent in nanoseconds loading the model'),
        ),
        prompt_eval_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('When done, number of tokens in the prompt'),
        ),
        prompt_eval_duration: v.pipe(
          v.number(),
          v.description('When done, time spent in nanoseconds evaluating the prompt\n'),
        ),
        eval_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('When done, number of tokens in the response'),
        ),
        eval_duration: v.pipe(
          v.number(),
          v.description('When done, time in nanoseconds spent generating the response \n'),
        ),
      }),
    ),
    v.description('Response from a generate request'),
  ),
  v.metadata({ ref: 'GenerateResponse' }),
)

export type GenerateResponse = v.InferOutput<typeof GenerateResponseSchema>

export const OptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        num_keep: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Specifies the number of tokens from the beginning of \nthe context ot retain when the context limit is reached. \n(Default: 4)\n',
          ),
          v.metadata({ examples: [4] }),
        ),
        seed: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Sets the random number seed to use for generation. Setting this to \na specific number will make the model generate the same text for \nthe same prompt. \n(Default: 0)\n',
          ),
          v.metadata({ examples: [-1] }),
        ),
        num_predict: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Maximum number of tokens to predict when generating text. \n(Default: 128, -1 = infinite generation, -2 = fill context)\n',
          ),
          v.metadata({ examples: [-1] }),
        ),
        top_k: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Reduces the probability of generating nonsense. A higher value \n(e.g. 100) will give more diverse answers, while a lower value \n(e.g. 10) will be more conservative. \n(Default: 40)\n',
          ),
          v.metadata({ examples: [40] }),
        ),
        top_p: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Works together with top-k. A higher value (e.g., 0.95) will lead to \nmore diverse text, while a lower value (e.g., 0.5) will generate \nmore focused and conservative text. \n(Default: 0.9)\n',
          ),
          v.metadata({ examples: [0.9] }),
        ),
        tfs_z: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Tail free sampling is used to reduce the impact of less probable \ntokens from the output. A higher value (e.g., 2.0) will reduce the \nimpact more, while a value of 1.0 disables this setting. \n(default: 1)\n',
          ),
          v.metadata({ examples: [1] }),
        ),
        typical_p: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Controls the selection of typical words based on their probability \ndistribution. A higher value (e.g., 0.95) focuses on more typical \nwords, reducing the chance of unusual words being selected. \n(Default: 1.0)\n',
          ),
          v.metadata({ examples: [1] }),
        ),
        repeat_last_n: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Sets how far back for the model to look back to prevent repetition. \n(Default: 64, 0 = disabled, -1 = num_ctx)\n',
          ),
          v.metadata({ examples: [64] }),
        ),
        temperature: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The temperature of the model. Increasing the temperature will make \nthe model answer more creatively. \n(Default: 0.8)\n',
          ),
          v.metadata({ examples: [0.8] }),
        ),
        repeat_penalty: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Sets how strongly to penalize repetitions. A higher value \n(e.g., 1.5) will penalize repetitions more strongly, while a lower \nvalue (e.g., 0.9) will be more lenient. \n(Default: 1.1)\n',
          ),
          v.metadata({ examples: [1.1] }),
        ),
        presence_penalty: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Applies a penalty to tokens that have already appeared in the \ngenerated text, encouraging the model to introduce new tokens. A \nhigher value increases this penalty, promoting more varied and less \nrepetitive output. \n(Default: 0.8)\n',
          ),
          v.metadata({ examples: [0.8] }),
        ),
        frequency_penalty: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Penalizes tokens based on their frequency in the generated text so \nfar. A higher value reduces the likelihood of frequent tokens being \ngenerated again, promoting more diverse outputs. \n(Default: 0.8)\n',
          ),
          v.metadata({ examples: [0.8] }),
        ),
        mirostat: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Enable Mirostat sampling for controlling perplexity. \n(default: 0, 0 = disabled, 1 = Mirostat, 2 = Mirostat 2.0)\n',
          ),
          v.metadata({ examples: [0] }),
        ),
        mirostat_tau: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Controls the balance between coherence and diversity of the output.\nA lower value will result in more focused and coherent text. \n(Default: 5.0)\n',
          ),
          v.metadata({ examples: [5.8] }),
        ),
        mirostat_eta: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Influences how quickly the algorithm responds to feedback from the \ngenerated text. A lower learning rate will result in slower \nadjustments, while a higher learning rate will make the algorithm \nmore responsive. \n(Default: 0.1)\n',
          ),
          v.metadata({ examples: [0.1] }),
        ),
        penalize_newline: v.pipe(
          v.boolean(),
          v.description(
            'Determines whether the model should penalize the generation of \nnewlines, which can help control the structure and formatting of \nthe output. \n(Default: true)\n',
          ),
          v.metadata({ examples: [true] }),
        ),
        stop: v.pipe(
          v.array(v.string()),
          v.description(
            'Sets the stop sequences to use. When this pattern is encountered \nthe LLM will stop generating text and return. Multiple stop patterns \nmay be set by specifying multiple separate stop parameters in a \nmodelfile.\n',
          ),
          v.metadata({ examples: [['AI assistant.']] }),
        ),
        numa: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether to use Non-Uniform Memory Access (NUMA) for \noptimizing memory usage and performance on multi-processor systems. \n(Default: false)\n',
          ),
          v.metadata({ examples: [false] }),
        ),
        num_ctx: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Sets the size of the context window used to generate the next token. \n(Default: 2048)\n',
          ),
          v.metadata({ examples: [2048] }),
        ),
        num_batch: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Specifies the number of batches for processing. \n(Default: 512)\n'),
          v.metadata({ examples: [512] }),
        ),
        num_gpu: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Specifies the number of GPUs to use. A value of -1 uses all \navailable GPUs. \n(Default: -1)\n',
          ),
          v.metadata({ examples: [-1] }),
        ),
        main_gpu: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Specifies the primary GPU to use for processing. \n(Default: 0)\n'),
        ),
        low_vram: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether to optimize the model for low VRAM usage. \n(Default: false)\n',
          ),
          v.metadata({ examples: [false] }),
        ),
        f16_kv: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether to use 16-bit floating point precision for \nkey-value pairs, reducing memory usage. \n(Default: false)\n',
          ),
          v.metadata({ examples: [true] }),
        ),
        logits_all: v.pipe(
          v.boolean(),
          v.description('Specifies whether to output logits for all tokens. \n(Default: false)\n'),
          v.metadata({ examples: [false] }),
        ),
        vocab_only: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether to only load the vocabulary without the full model. \n(Default: false)\n',
          ),
          v.metadata({ examples: [false] }),
        ),
        use_mmap: v.pipe(
          v.boolean(),
          v.description(
            'Determines whether to use memory-mapped files for loading the model, \nimproving performance on large models. \n(Default: true)\n',
          ),
          v.metadata({ examples: [true] }),
        ),
        use_mlock: v.pipe(
          v.boolean(),
          v.description(
            'Determines whether to use memory locking to prevent swapping the \nmodel out of RAM. \n(Default: false)\n',
          ),
          v.metadata({ examples: [false] }),
        ),
        num_thread: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Specifies the number of threads to use for processing. A value of\n0 uses all available threads.\n(Default: 0)\n',
          ),
          v.metadata({ examples: [0] }),
        ),
      }),
    ),
    v.description('Advanced model and runner options for generation and chat requests\n'),
  ),
  v.metadata({ ref: 'Options' }),
)

export type Options = v.InferOutput<typeof OptionsSchema>

export const ChatRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        model: v.pipe(v.string(), v.description('The model name')),
        messages: v.pipe(
          v.array(MessageSchema),
          v.description('Messages of the chat - can be used to keep a chat memory'),
        ),
        stream: v.pipe(v.boolean(), v.description('Enable streaming of returned response')),
        format: v.pipe(v.string(), v.description('Format to return the response in (e.g. "json")')),
        keep_alive: DurationSchema,
        options: OptionsSchema,
      }),
    ),
    v.description('Request to generate a response in a chat'),
  ),
  v.metadata({ ref: 'ChatRequest' }),
)

export type ChatRequest = v.InferOutput<typeof ChatRequestSchema>

export const ChatResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        model: v.pipe(v.string(), v.description('The model name')),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp of the response'),
        ),
        message: MessageSchema,
        done_reason: v.pipe(v.string(), v.description('Reason the model stopped generating text')),
        done: v.pipe(v.boolean(), v.description('Specifies if the response is complete')),
        total_duration: v.pipe(v.number(), v.description('Total duration of the request')),
        load_duration: v.pipe(v.number(), v.description('Load duration of the request')),
        prompt_eval_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Count of prompt evaluations'),
        ),
        prompt_eval_duration: v.pipe(v.number(), v.description('Duration of prompt evaluations')),
        eval_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Count of evaluations')),
        eval_duration: v.pipe(v.number(), v.description('Duration of evaluations')),
      }),
    ),
    v.description('Response from a chat request'),
  ),
  v.metadata({ ref: 'ChatResponse' }),
)

export type ChatResponse = v.InferOutput<typeof ChatResponseSchema>

export const OpenAIModelSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The model name, to be used as the model field of chat completion requests'),
      ),
      object: v.pipe(v.string(), v.description("The object type, always 'model'")),
      created: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unix timestamp (seconds) of the model file creation, 0 when unknown'),
      ),
      owned_by: v.pipe(v.string(), v.description("The owner of the model, always 'Podman AI Lab'")),
    }),
    v.description('A locally available model, in the OpenAI API format'),
  ),
  v.metadata({ ref: 'OpenAIModel' }),
)

export type OpenAIModel = v.InferOutput<typeof OpenAIModelSchema>

export const OpenAIModelListResponseSchema = v.pipe(
  v.pipe(
    v.object({
      object: v.pipe(v.string(), v.description("The object type, always 'list'")),
      data: v.pipe(v.array(OpenAIModelSchema), v.description('The locally available models')),
    }),
    v.description('Response listing the locally available models, in the OpenAI API format'),
  ),
  v.metadata({ ref: 'OpenAIModelListResponse' }),
)

export type OpenAIModelListResponse = v.InferOutput<typeof OpenAIModelListResponseSchema>

export const OpenAIMessageSchema = v.pipe(
  v.pipe(
    v.object({
      role: v.pipe(
        v.string(),
        v.description('The role of the message author (e.g. system, user, assistant, tool)'),
      ),
      content: v.optional(
        v.pipe(
          v.union([v.nullable(v.string()), v.array(v.object({}))]),
          v.description(
            'The content of the message: a string, an array of content parts, or\nnull (e.g. for an assistant message carrying tool_calls). The\ncontent parts are not described here, as the inference server is\nthe authority on them.\n',
          ),
        ),
      ),
    }),
    v.description('A message in a chat, in the OpenAI API format'),
  ),
  v.metadata({ ref: 'OpenAIMessage' }),
)

export type OpenAIMessage = v.InferOutput<typeof OpenAIMessageSchema>

export const OpenAIChatCompletionRequestSchema = v.pipe(
  v.pipe(
    v.object({
      model: v.pipe(v.string(), v.description('The model name')),
      messages: v.pipe(v.array(OpenAIMessageSchema), v.description('The messages of the chat')),
      stream: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Enable streaming of the response as server-sent events'),
        ),
      ),
    }),
    v.description(
      "Chat completion request in the OpenAI API format. The request is\nforwarded as is to the inference server's OpenAI endpoint: only the\nmodel field is rewritten, and every other OpenAI field (tools,\ntool_choice, temperature, max_tokens, stream_options, ...) is passed\nthrough.\n",
    ),
  ),
  v.metadata({ ref: 'OpenAIChatCompletionRequest' }),
)

export type OpenAIChatCompletionRequest = v.InferOutput<typeof OpenAIChatCompletionRequestSchema>

export const OpenAIChatCompletionResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.description('The unique identifier of the completion')),
        object: v.pipe(
          v.string(),
          v.description(
            'The object type (chat.completion, or chat.completion.chunk when streaming)',
          ),
        ),
        created: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Unix timestamp (seconds) of the creation'),
        ),
        model: v.pipe(v.string(), v.description('The model name')),
        choices: v.pipe(v.array(v.object({})), v.description('The list of completion choices')),
      }),
    ),
    v.description(
      'Chat completion response in the OpenAI API format, returned by the\ninference server and passed through unchanged. Only the most common\nfields are described here; the complete shape is the OpenAI chat\ncompletion object served by the inference server.\n',
    ),
  ),
  v.metadata({ ref: 'OpenAIChatCompletionResponse' }),
)

export type OpenAIChatCompletionResponse = v.InferOutput<typeof OpenAIChatCompletionResponseSchema>

export const OpenAIErrorResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        error: v.object({
          message: v.pipe(v.string(), v.description('A human-readable description of the error')),
          type: v.pipe(
            v.string(),
            v.description('The type of the error (invalid_request_error or server_error)'),
          ),
          code: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description(
                'A machine-readable error code (e.g. model_not_found, upstream_unreachable), null when none',
              ),
            ),
          ),
        }),
      }),
    ),
    v.description('Error response in the OpenAI API format'),
  ),
  v.metadata({ ref: 'OpenAIErrorResponse' }),
)

export type OpenAIErrorResponse = v.InferOutput<typeof OpenAIErrorResponseSchema>
