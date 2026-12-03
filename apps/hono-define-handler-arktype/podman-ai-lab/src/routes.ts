import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ModelDetailsSchema = type({
  'parent_model?': 'string',
  'format?': 'string',
  'family?': 'string',
  'families?': 'string[]',
  'parameter_size?': 'string',
  'quantization_level?': 'string',
}).describe('Details about a model')

export type ModelDetails = typeof ModelDetailsSchema.infer

export const ListModelResponseSchema = type({
  'name?': 'string',
  'model?': 'string',
  'modified_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'size?': 'number.integer',
  'digest?': 'string',
  'details?': ModelDetailsSchema,
}).describe('Response from a list request')

export type ListModelResponse = typeof ListModelResponseSchema.infer

export const ListResponseSchema = type({
  'models?': type(ListModelResponseSchema).array(),
}).describe('Response from a list request')

export type ListResponse = typeof ListResponseSchema.infer

export const ProcessModelResponseSchema = type({
  'name?': 'string',
  'model?': 'string',
  'size?': 'number.integer',
  'digest?': 'string',
  'details?': ModelDetailsSchema,
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'size_vram?': 'number.integer',
}).describe('Running model description')

export type ProcessModelResponse = typeof ProcessModelResponseSchema.infer

export const ProcessResponseSchema = type({
  'models?': type(ProcessModelResponseSchema).array(),
}).describe('Response with a list of running models')

export type ProcessResponse = typeof ProcessResponseSchema.infer

export const PullRequestSchema = type({
  model: type('string').describe('The name of the model to pull'),
  'insecure?': type('boolean').describe('allow insecure connections to the catalog.\n'),
  'stream?': type('boolean').describe(
    'If false the response will be returned as a single response object,\nrather than a stream of objects\n',
  ),
}).describe('Request to pull a model')

export type PullRequest = typeof PullRequestSchema.infer

export const ProgressResponseSchema = type({
  'status?': type('string').describe('The status of the request'),
  'digest?': type('string').describe('The SHA256 digest of the blob'),
  'total?': type('number.integer').describe('The total size of the task'),
  'completed?': type('number.integer').describe('The completed size of the task'),
}).describe('The response returned from various streaming endpoints')

export type ProgressResponse = typeof ProgressResponseSchema.infer

export const ShowRequestSchema = type({
  model: type('string').describe('The name of the model to show'),
}).describe('Request to show a model')

export type ShowRequest = typeof ShowRequestSchema.infer

export const MessageSchema = type({
  'role?': 'string',
  'content?': 'string',
  'images?': 'string[]',
}).describe('A message in a chat')

export type Message = typeof MessageSchema.infer

export const ShowResponseSchema = type({
  'license?': type('string').describe('The model license'),
  'modelfile?': type('string').describe('The modelfile content'),
  'parameters?': type('string').describe('The model parameters'),
  'template?': type('string').describe('The model template'),
  'system?': type('string').describe('The model system message/prompt'),
  'details?': ModelDetailsSchema,
  'messages?': type(MessageSchema).array(),
}).describe('Response from a show request')

export type ShowResponse = typeof ShowResponseSchema.infer

export const DurationSchema = type('string').describe('A string representing the duration')

export type Duration = typeof DurationSchema.infer

export const GenerateRequestSchema = type({
  model: type('string').describe('The model name'),
  'prompt?': type('string').describe('The prompt to generate a response for'),
  'suffix?': 'string',
  'images?': type('string[]').describe(
    'A list of base64-encoded images (for multimodal models such as \nllava)        \n',
  ),
  'format?': type('string').describe(
    'The format to return a response in. Currently the only accepted \nvalue is json\n',
  ),
  'system?': type('string').describe(
    'System message to (overrides what is defined in the Modelfile)\n',
  ),
  'template?': type('string').describe(
    'The prompt template to use (overrides what is defined in the \nModelfile)\n',
  ),
  'context?': type('number.integer[]').describe(
    'The context parameter returned from a previous request to generate, \nthis can be used to keep a short conversational memory\n',
  ),
  'stream?': type('boolean').describe(
    'If false the response will be returned as a single response object, \nrather than a stream of objects\n',
  ),
  'raw?': type('boolean').describe(
    'If true no formatting will be applied to the prompt. You may choose \nto use the raw parameter if you are specifying a full templated \nprompt in your request to the API\n',
  ),
  'keep_alive?': DurationSchema,
}).describe('Request to generate a response')

export type GenerateRequest = typeof GenerateRequestSchema.infer

export const GenerateResponseSchema = type({
  'model?': type('string').describe('The model name that generated the response'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of the response'),
  'response?': type('string').describe(
    'The textual response itself. When done, empty if the response was \nstreamed, if not streamed, this will contain the full response\n',
  ),
  'done?': type('boolean').describe('Specifies if the response is complete'),
  'context?': type('number.integer[]').describe(
    'When done, encoding of the conversation used in this response\n',
  ),
  'total_duration?': type('number').describe('When done, time spent generating the response'),
  'load_duration?': type('number').describe(
    'When done, time spent in nanoseconds loading the model',
  ),
  'prompt_eval_count?': type('number.integer').describe(
    'When done, number of tokens in the prompt',
  ),
  'prompt_eval_duration?': type('number').describe(
    'When done, time spent in nanoseconds evaluating the prompt\n',
  ),
  'eval_count?': type('number.integer').describe('When done, number of tokens in the response'),
  'eval_duration?': type('number').describe(
    'When done, time in nanoseconds spent generating the response \n',
  ),
}).describe('Response from a generate request')

export type GenerateResponse = typeof GenerateResponseSchema.infer

export const OptionsSchema = type({
  'num_keep?': type('number.integer').describe(
    'Specifies the number of tokens from the beginning of \nthe context ot retain when the context limit is reached. \n(Default: 4)\n',
  ),
  'seed?': type('number.integer').describe(
    'Sets the random number seed to use for generation. Setting this to \na specific number will make the model generate the same text for \nthe same prompt. \n(Default: 0)\n',
  ),
  'num_predict?': type('number.integer').describe(
    'Maximum number of tokens to predict when generating text. \n(Default: 128, -1 = infinite generation, -2 = fill context)\n',
  ),
  'top_k?': type('number.integer').describe(
    'Reduces the probability of generating nonsense. A higher value \n(e.g. 100) will give more diverse answers, while a lower value \n(e.g. 10) will be more conservative. \n(Default: 40)\n',
  ),
  'top_p?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Works together with top-k. A higher value (e.g., 0.95) will lead to \nmore diverse text, while a lower value (e.g., 0.5) will generate \nmore focused and conservative text. \n(Default: 0.9)\n',
    ),
  'tfs_z?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Tail free sampling is used to reduce the impact of less probable \ntokens from the output. A higher value (e.g., 2.0) will reduce the \nimpact more, while a value of 1.0 disables this setting. \n(default: 1)\n',
    ),
  'typical_p?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Controls the selection of typical words based on their probability \ndistribution. A higher value (e.g., 0.95) focuses on more typical \nwords, reducing the chance of unusual words being selected. \n(Default: 1.0)\n',
    ),
  'repeat_last_n?': type('number.integer').describe(
    'Sets how far back for the model to look back to prevent repetition. \n(Default: 64, 0 = disabled, -1 = num_ctx)\n',
  ),
  'temperature?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The temperature of the model. Increasing the temperature will make \nthe model answer more creatively. \n(Default: 0.8)\n',
    ),
  'repeat_penalty?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Sets how strongly to penalize repetitions. A higher value \n(e.g., 1.5) will penalize repetitions more strongly, while a lower \nvalue (e.g., 0.9) will be more lenient. \n(Default: 1.1)\n',
    ),
  'presence_penalty?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Applies a penalty to tokens that have already appeared in the \ngenerated text, encouraging the model to introduce new tokens. A \nhigher value increases this penalty, promoting more varied and less \nrepetitive output. \n(Default: 0.8)\n',
    ),
  'frequency_penalty?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Penalizes tokens based on their frequency in the generated text so \nfar. A higher value reduces the likelihood of frequent tokens being \ngenerated again, promoting more diverse outputs. \n(Default: 0.8)\n',
    ),
  'mirostat?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Enable Mirostat sampling for controlling perplexity. \n(default: 0, 0 = disabled, 1 = Mirostat, 2 = Mirostat 2.0)\n',
    ),
  'mirostat_tau?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Controls the balance between coherence and diversity of the output.\nA lower value will result in more focused and coherent text. \n(Default: 5.0)\n',
    ),
  'mirostat_eta?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Influences how quickly the algorithm responds to feedback from the \ngenerated text. A lower learning rate will result in slower \nadjustments, while a higher learning rate will make the algorithm \nmore responsive. \n(Default: 0.1)\n',
    ),
  'penalize_newline?': type('boolean').describe(
    'Determines whether the model should penalize the generation of \nnewlines, which can help control the structure and formatting of \nthe output. \n(Default: true)\n',
  ),
  'stop?': type('string[]').describe(
    'Sets the stop sequences to use. When this pattern is encountered \nthe LLM will stop generating text and return. Multiple stop patterns \nmay be set by specifying multiple separate stop parameters in a \nmodelfile.\n',
  ),
  'numa?': type('boolean').describe(
    'Indicates whether to use Non-Uniform Memory Access (NUMA) for \noptimizing memory usage and performance on multi-processor systems. \n(Default: false)\n',
  ),
  'num_ctx?': type('number.integer').describe(
    'Sets the size of the context window used to generate the next token. \n(Default: 2048)\n',
  ),
  'num_batch?': type('number.integer').describe(
    'Specifies the number of batches for processing. \n(Default: 512)\n',
  ),
  'num_gpu?': type('number.integer').describe(
    'Specifies the number of GPUs to use. A value of -1 uses all \navailable GPUs. \n(Default: -1)\n',
  ),
  'main_gpu?': type('number.integer').describe(
    'Specifies the primary GPU to use for processing. \n(Default: 0)\n',
  ),
  'low_vram?': type('boolean').describe(
    'Indicates whether to optimize the model for low VRAM usage. \n(Default: false)\n',
  ),
  'f16_kv?': type('boolean').describe(
    'Indicates whether to use 16-bit floating point precision for \nkey-value pairs, reducing memory usage. \n(Default: false)\n',
  ),
  'logits_all?': type('boolean').describe(
    'Specifies whether to output logits for all tokens. \n(Default: false)\n',
  ),
  'vocab_only?': type('boolean').describe(
    'Indicates whether to only load the vocabulary without the full model. \n(Default: false)\n',
  ),
  'use_mmap?': type('boolean').describe(
    'Determines whether to use memory-mapped files for loading the model, \nimproving performance on large models. \n(Default: true)\n',
  ),
  'use_mlock?': type('boolean').describe(
    'Determines whether to use memory locking to prevent swapping the \nmodel out of RAM. \n(Default: false)\n',
  ),
  'num_thread?': type('number.integer').describe(
    'Specifies the number of threads to use for processing. A value of\n0 uses all available threads.\n(Default: 0)\n',
  ),
}).describe('Advanced model and runner options for generation and chat requests\n')

export type Options = typeof OptionsSchema.infer

export const ChatRequestSchema = type({
  'model?': type('string').describe('The model name'),
  'messages?': type(MessageSchema)
    .array()
    .describe('Messages of the chat - can be used to keep a chat memory'),
  'stream?': type('boolean').describe('Enable streaming of returned response'),
  'format?': type('string').describe('Format to return the response in (e.g. "json")'),
  'keep_alive?': DurationSchema,
  'options?': OptionsSchema,
}).describe('Request to generate a response in a chat')

export type ChatRequest = typeof ChatRequestSchema.infer

export const ChatResponseSchema = type({
  'model?': type('string').describe('The model name'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of the response'),
  'message?': MessageSchema,
  'done_reason?': type('string').describe('Reason the model stopped generating text'),
  'done?': type('boolean').describe('Specifies if the response is complete'),
  'total_duration?': type('number').describe('Total duration of the request'),
  'load_duration?': type('number').describe('Load duration of the request'),
  'prompt_eval_count?': type('number.integer').describe('Count of prompt evaluations'),
  'prompt_eval_duration?': type('number').describe('Duration of prompt evaluations'),
  'eval_count?': type('number.integer').describe('Count of evaluations'),
  'eval_duration?': type('number').describe('Duration of evaluations'),
}).describe('Response from a chat request')

export type ChatResponse = typeof ChatResponseSchema.infer

export const OpenAIModelSchema = type({
  id: type('string').describe(
    'The model name, to be used as the model field of chat completion requests',
  ),
  object: type('string').describe("The object type, always 'model'"),
  created: type('number.integer').describe(
    'Unix timestamp (seconds) of the model file creation, 0 when unknown',
  ),
  owned_by: type('string').describe("The owner of the model, always 'Podman AI Lab'"),
}).describe('A locally available model, in the OpenAI API format')

export type OpenAIModel = typeof OpenAIModelSchema.infer

export const OpenAIModelListResponseSchema = type({
  object: type('string').describe("The object type, always 'list'"),
  data: type(OpenAIModelSchema).array().describe('The locally available models'),
}).describe('Response listing the locally available models, in the OpenAI API format')

export type OpenAIModelListResponse = typeof OpenAIModelListResponseSchema.infer

export const OpenAIMessageSchema = type({
  role: type('string').describe(
    'The role of the message author (e.g. system, user, assistant, tool)',
  ),
  'content?': type('string | null')
    .or(type(type({})).array())
    .describe(
      'The content of the message: a string, an array of content parts, or\nnull (e.g. for an assistant message carrying tool_calls). The\ncontent parts are not described here, as the inference server is\nthe authority on them.\n',
    ),
}).describe('A message in a chat, in the OpenAI API format')

export type OpenAIMessage = typeof OpenAIMessageSchema.infer

export const OpenAIChatCompletionRequestSchema = type({
  model: type('string').describe('The model name'),
  messages: type(OpenAIMessageSchema).array().describe('The messages of the chat'),
  'stream?': type('boolean').describe('Enable streaming of the response as server-sent events'),
}).describe(
  "Chat completion request in the OpenAI API format. The request is\nforwarded as is to the inference server's OpenAI endpoint: only the\nmodel field is rewritten, and every other OpenAI field (tools,\ntool_choice, temperature, max_tokens, stream_options, ...) is passed\nthrough.\n",
)

export type OpenAIChatCompletionRequest = typeof OpenAIChatCompletionRequestSchema.infer

export const OpenAIChatCompletionResponseSchema = type({
  'id?': type('string').describe('The unique identifier of the completion'),
  'object?': type('string').describe(
    'The object type (chat.completion, or chat.completion.chunk when streaming)',
  ),
  'created?': type('number.integer').describe('Unix timestamp (seconds) of the creation'),
  'model?': type('string').describe('The model name'),
  'choices?': type(type({})).array().describe('The list of completion choices'),
}).describe(
  'Chat completion response in the OpenAI API format, returned by the\ninference server and passed through unchanged. Only the most common\nfields are described here; the complete shape is the OpenAI chat\ncompletion object served by the inference server.\n',
)

export type OpenAIChatCompletionResponse = typeof OpenAIChatCompletionResponseSchema.infer

export const OpenAIErrorResponseSchema = type({
  'error?': type({
    message: type('string').describe('A human-readable description of the error'),
    type: type('string').describe('The type of the error (invalid_request_error or server_error)'),
    'code?': type('string | null').describe(
      'A machine-readable error code (e.g. model_not_found, upstream_unreachable), null when none',
    ),
  }),
}).describe('Error response in the OpenAI API format')

export type OpenAIErrorResponse = typeof OpenAIErrorResponseSchema.infer

export const getApiVersionHandler = defineHandler({
  response: { '~standard': type({ version: 'string', '+': 'reject' })['~standard'] },
})

export const getApiTagsHandler = defineHandler({
  response: { '~standard': ListResponseSchema['~standard'] },
})

export const postApiPullHandler = defineHandler({
  json: { '~standard': PullRequestSchema['~standard'] },
})

export const postApiShowHandler = defineHandler({
  json: { '~standard': ShowRequestSchema['~standard'] },
  response: { '~standard': ShowResponseSchema['~standard'] },
})

export const postApiGenerateHandler = defineHandler({
  json: { '~standard': GenerateRequestSchema['~standard'] },
  response: { '~standard': GenerateResponseSchema['~standard'] },
})

export const postApiChatHandler = defineHandler({
  json: { '~standard': ChatRequestSchema['~standard'] },
  response: { '~standard': ChatResponseSchema['~standard'] },
})

export const getApiPsHandler = defineHandler({
  response: { '~standard': ProcessResponseSchema['~standard'] },
})

export const getV1ModelsHandler = defineHandler({
  response: { '~standard': OpenAIModelListResponseSchema['~standard'] },
})

export const postV1ChatCompletionsHandler = defineHandler({
  json: { '~standard': OpenAIChatCompletionRequestSchema['~standard'] },
  response: { '~standard': OpenAIChatCompletionResponseSchema['~standard'] },
})
