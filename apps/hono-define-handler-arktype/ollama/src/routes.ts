import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ModelOptionsSchema = type({
  'seed?': type('number.integer').describe('Random seed used for reproducible outputs'),
  'temperature?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Controls randomness in generation (higher = more random)'),
  'top_k?': type('number.integer').describe('Limits next token selection to the K most likely'),
  'top_p?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Cumulative probability threshold for nucleus sampling'),
  'min_p?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Minimum probability threshold for token selection'),
  'stop?': type('string | string[]').describe('Stop sequences that will halt generation'),
  'num_ctx?': type('number.integer').describe('Context length size (number of tokens)'),
  'num_predict?': type('number.integer').describe('Maximum number of tokens to generate'),
  '+': 'delete',
}).describe('Runtime options that control text generation')

export type ModelOptions = typeof ModelOptionsSchema.infer

export const ThinkValueSchema = type('boolean | string | null').describe(
  "Controls a model's thinking output. Use `/api/show` to discover the supported values and default for the selected model. `true` requests thinking, `false` requests no thinking output, and `null` uses the model default. String values are model-defined; supported names must match `/api/show` exactly. Numbers are not supported.",
)

export type ThinkValue = typeof ThinkValueSchema.infer

export const GenerateRequestSchema = type({
  model: type('string').describe('Model name'),
  'prompt?': type('string').describe('Text for the model to generate a response from'),
  'suffix?': type('string').describe(
    'Used for fill-in-the-middle models, text that appears after the user prompt and before the model response',
  ),
  'images?': type(
    type('string').describe('Base64-encoded images for models that support image input'),
  ).array(),
  'format?': type('string')
    .or(type({}))
    .describe(
      'Structured output format for the model to generate a response from. Supports either the string `"json"` or a JSON schema object.',
    ),
  'system?': type('string').describe('System prompt for the model to generate a response from'),
  'stream?': type('boolean').describe('When true, returns a stream of partial responses'),
  'think?': ThinkValueSchema,
  'raw?': type('boolean').describe(
    'When true, returns the raw response from the model without any prompt templating',
  ),
  'keep_alive?': type('string | number').describe(
    'Model keep-alive duration (for example `5m` or `0` to unload immediately)',
  ),
  'options?': ModelOptionsSchema,
  'logprobs?': type('boolean').describe('Whether to return log probabilities of the output tokens'),
  'top_logprobs?': type('number.integer').describe(
    'Number of most likely tokens to return at each token position when logprobs are enabled',
  ),
})

export type GenerateRequest = typeof GenerateRequestSchema.infer

export const TokenLogprobSchema = type({
  'token?': type('string').describe('The text representation of the token'),
  'logprob?': type('number').describe('The log probability of this token'),
  'bytes?': type('number.integer[]').describe('The raw byte representation of the token'),
}).describe('Log probability information for a single token alternative')

export type TokenLogprob = typeof TokenLogprobSchema.infer

export const LogprobSchema = type({
  'token?': type('string').describe('The text representation of the token'),
  'logprob?': type('number').describe('The log probability of this token'),
  'bytes?': type('number.integer[]').describe('The raw byte representation of the token'),
  'top_logprobs?': type(TokenLogprobSchema)
    .array()
    .describe('Most likely tokens and their log probabilities at this position'),
}).describe('Log probability information for a generated token')

export type Logprob = typeof LogprobSchema.infer

export const GenerateResponseSchema = type({
  'model?': type('string').describe('Model name'),
  'created_at?': type('string').describe('ISO 8601 timestamp of response creation'),
  'response?': type('string').describe("The model's generated text response"),
  'thinking?': type('string').describe("The model's generated thinking output"),
  'done?': type('boolean').describe('Indicates whether generation has finished'),
  'done_reason?': type('string').describe('Reason the generation stopped'),
  'total_duration?': type('number.integer').describe(
    'Time spent generating the response in nanoseconds',
  ),
  'load_duration?': type('number.integer').describe('Time spent loading the model in nanoseconds'),
  'prompt_eval_count?': type('number.integer').describe('Number of input tokens in the prompt'),
  'prompt_eval_cached_count?': type('number.integer').describe(
    'Number of prompt tokens read from the cache',
  ),
  'prompt_eval_duration?': type('number.integer').describe(
    'Time spent evaluating uncached prompt tokens in nanoseconds',
  ),
  'eval_count?': type('number.integer').describe(
    'Number of output tokens generated in the response',
  ),
  'eval_duration?': type('number.integer').describe('Time spent generating tokens in nanoseconds'),
  'logprobs?': type(LogprobSchema)
    .array()
    .describe('Log probability information for the generated tokens when logprobs are enabled'),
})

export type GenerateResponse = typeof GenerateResponseSchema.infer

export const GenerateStreamEventSchema = type({
  'model?': type('string').describe('Model name'),
  'created_at?': type('string').describe('ISO 8601 timestamp of response creation'),
  'response?': type('string').describe("The model's generated text response for this chunk"),
  'thinking?': type('string').describe("The model's generated thinking output for this chunk"),
  'done?': type('boolean').describe('Indicates whether the stream has finished'),
  'done_reason?': type('string').describe('Reason streaming finished'),
  'total_duration?': type('number.integer').describe(
    'Time spent generating the response in nanoseconds',
  ),
  'load_duration?': type('number.integer').describe('Time spent loading the model in nanoseconds'),
  'prompt_eval_count?': type('number.integer').describe('Number of input tokens in the prompt'),
  'prompt_eval_cached_count?': type('number.integer').describe(
    'Number of prompt tokens read from the cache',
  ),
  'prompt_eval_duration?': type('number.integer').describe(
    'Time spent evaluating uncached prompt tokens in nanoseconds',
  ),
  'eval_count?': type('number.integer').describe(
    'Number of output tokens generated in the response',
  ),
  'eval_duration?': type('number.integer').describe('Time spent generating tokens in nanoseconds'),
})

export type GenerateStreamEvent = typeof GenerateStreamEventSchema.infer

export const ToolCallSchema = type({
  'function?': type({
    name: type('string').describe('Name of the function to call'),
    'description?': type('string').describe('What the function does'),
    'arguments?': type({}).describe('JSON object of arguments to pass to the function'),
  }),
})

export type ToolCall = typeof ToolCallSchema.infer

export const ChatMessageSchema = type({
  role: type("'system' | 'user' | 'assistant' | 'tool'").describe('Author of the message.'),
  content: type('string').describe('Message text content'),
  'images?': type(type('string').describe('Base64-encoded image content'))
    .array()
    .describe('Optional list of inline images for multimodal models'),
  'tool_calls?': type(ToolCallSchema).array().describe('Tool call requests produced by the model'),
})

export type ChatMessage = typeof ChatMessageSchema.infer

export const ToolDefinitionSchema = type({
  type: type("'function'").describe('Type of tool (always `function`)'),
  function: type({
    name: type('string').describe('Function name exposed to the model'),
    'description?': type('string').describe('Human-readable description of the function'),
    parameters: type({}).describe('JSON Schema for the function parameters'),
  }),
})

export type ToolDefinition = typeof ToolDefinitionSchema.infer

export const ChatRequestSchema = type({
  model: type('string').describe('Model name'),
  messages: type(ChatMessageSchema)
    .array()
    .describe('Chat history as an array of message objects (each with a role and content)'),
  'tools?': type(ToolDefinitionSchema)
    .array()
    .describe('Optional list of function tools the model may call during the chat'),
  'format?': type("'json'")
    .or(type({}))
    .describe('Format to return a response in. Can be `json` or a JSON schema'),
  'options?': ModelOptionsSchema,
  'stream?': 'boolean',
  'think?': ThinkValueSchema,
  'keep_alive?': type('string | number').describe(
    'Model keep-alive duration (for example `5m` or `0` to unload immediately)',
  ),
  'logprobs?': type('boolean').describe('Whether to return log probabilities of the output tokens'),
  'top_logprobs?': type('number.integer').describe(
    'Number of most likely tokens to return at each token position when logprobs are enabled',
  ),
})

export type ChatRequest = typeof ChatRequestSchema.infer

export const ChatResponseSchema = type({
  'model?': type('string').describe('Model name used to generate this message'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of response creation (ISO 8601)'),
  'message?': type({
    'role?': type("'assistant'").describe('Always `assistant` for model responses'),
    'content?': type('string').describe('Assistant message text'),
    'thinking?': type('string').describe(
      'Optional deliberate thinking trace when `think` is enabled',
    ),
    'tool_calls?': type(ToolCallSchema).array().describe('Tool calls requested by the assistant'),
    'images?': type('string[]').describe('Optional base64-encoded images in the response'),
  }),
  'done?': type('boolean').describe('Indicates whether the chat response has finished'),
  'done_reason?': type('string').describe('Reason the response finished'),
  'total_duration?': type('number.integer').describe('Total time spent generating in nanoseconds'),
  'load_duration?': type('number.integer').describe('Time spent loading the model in nanoseconds'),
  'prompt_eval_count?': type('number.integer').describe('Number of tokens in the prompt'),
  'prompt_eval_cached_count?': type('number.integer').describe(
    'Number of prompt tokens read from the cache',
  ),
  'prompt_eval_duration?': type('number.integer').describe(
    'Time spent evaluating uncached prompt tokens in nanoseconds',
  ),
  'eval_count?': type('number.integer').describe('Number of tokens generated in the response'),
  'eval_duration?': type('number.integer').describe('Time spent generating tokens in nanoseconds'),
  'logprobs?': type(LogprobSchema)
    .array()
    .describe('Log probability information for the generated tokens when logprobs are enabled'),
})

export type ChatResponse = typeof ChatResponseSchema.infer

export const ChatStreamEventSchema = type({
  'model?': type('string').describe('Model name used for this stream event'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this chunk was created (ISO 8601)'),
  'message?': type({
    'role?': type('string').describe('Role of the message for this chunk'),
    'content?': type('string').describe('Partial assistant message text'),
    'thinking?': type('string').describe('Partial thinking text when `think` is enabled'),
    'tool_calls?': type(ToolCallSchema).array().describe('Partial tool calls, if any'),
    'images?': type('string[]').describe('Partial base64-encoded images, when present'),
  }),
  'done?': type('boolean').describe('True for the final event in the stream'),
})

export type ChatStreamEvent = typeof ChatStreamEventSchema.infer

export const ThinkingSchema = type({
  values: type('boolean | string')
    .array()
    .describe(
      "Values explicitly supported by the model's `think` request field. Booleans represent on/off controls and strings represent model-defined levels. An array containing only `false` identifies a model without thinking support.",
    ),
  default: type('boolean | string').describe(
    'Value used when `think` is not set. For models that use this metadata for named thinking levels, unsupported names resolve to this default.',
  ),
}).describe(
  'Thinking controls advertised by a model. Models without thinking metadata omit this field.',
)

export type Thinking = typeof ThinkingSchema.infer

export const StatusEventSchema = type({
  'status?': type('string').describe('Human-readable status message'),
  'digest?': type('string').describe('Content digest associated with the status, if applicable'),
  'total?': type('number.integer').describe('Total number of bytes expected for the operation'),
  'completed?': type('number.integer').describe('Number of bytes transferred so far'),
})

export type StatusEvent = typeof StatusEventSchema.infer

export const StatusResponseSchema = type({
  'status?': type('string').describe('Current status message'),
})

export type StatusResponse = typeof StatusResponseSchema.infer

export const EmbedRequestSchema = type({
  model: type('string').describe('Model name'),
  input: type('string | string[]').describe('Text or array of texts to generate embeddings for'),
  'truncate?': type('boolean').describe(
    'If true, truncate inputs that exceed the context window. If false, returns an error.',
  ),
  'dimensions?': type('number.integer').describe('Number of dimensions to generate embeddings for'),
  'keep_alive?': type('string').describe('Model keep-alive duration'),
  'options?': ModelOptionsSchema,
})

export type EmbedRequest = typeof EmbedRequestSchema.infer

export const EmbedResponseSchema = type({
  'model?': type('string').describe('Model that produced the embeddings'),
  'embeddings?': type('number[][]').describe('Array of vector embeddings'),
  'total_duration?': type('number.integer').describe('Total time spent generating in nanoseconds'),
  'load_duration?': type('number.integer').describe('Load time in nanoseconds'),
  'prompt_eval_count?': type('number.integer').describe(
    'Number of input tokens processed to generate embeddings',
  ),
})

export type EmbedResponse = typeof EmbedResponseSchema.infer

export const CreateRequestSchema = type({
  model: type('string').describe('Name for the model to create'),
  'from?': type('string').describe('Existing model to create from'),
  'template?': type('string').describe('Prompt template to use for the model'),
  'renderer?': type('string').describe('Name of the renderer for the model'),
  'parser?': type('string').describe('Name of the parser for the model'),
  'files?': type({ '[string]': 'string' }).describe(
    'Source file names mapped to their SHA-256 digests. Split GGUF models must include each shard under its original split filename.',
  ),
  'draft_files?': type({ '[string]': 'string' }).describe(
    'Draft source file names mapped to their SHA-256 digests',
  ),
  'license?': type('string | string[]').describe(
    'License string or list of licenses for the model',
  ),
  'system?': type('string').describe('System prompt to embed in the model'),
  'parameters?': type({}).describe('Key-value parameters for the model'),
  'messages?': type(ChatMessageSchema).array().describe('Message history to use for the model'),
  'quantize?': type('string').describe('Quantization level to apply during import (e.g. `nvfp4`)'),
  'draft_quantize?': type('string').describe(
    'Quantization level to apply to draft weights during import',
  ),
  'requires?': type('string').describe('Minimum Ollama version required by the model'),
  'capabilities?': type('string[]').describe(
    'Capabilities to add without removing inherited or inferred capabilities (e.g. `decision` for compatible decision models)',
  ),
  'stream?': type('boolean').describe('Stream status updates'),
})

export type CreateRequest = typeof CreateRequestSchema.infer

export const CopyRequestSchema = type({
  source: type('string').describe('Existing model name to copy from'),
  destination: type('string').describe('New model name to create'),
})

export type CopyRequest = typeof CopyRequestSchema.infer

export const DeleteRequestSchema = type({ model: type('string').describe('Model name to delete') })

export type DeleteRequest = typeof DeleteRequestSchema.infer

export const PullRequestSchema = type({
  model: type('string').describe('Name of the model to download'),
  'insecure?': type('boolean').describe('Allow downloading over insecure connections'),
  'stream?': type('boolean').describe('Stream progress updates'),
})

export type PullRequest = typeof PullRequestSchema.infer

export const PushRequestSchema = type({
  model: type('string').describe('Name of the model to publish'),
  'insecure?': type('boolean').describe('Allow publishing over insecure connections'),
  'stream?': type('boolean').describe('Stream progress updates'),
})

export type PushRequest = typeof PushRequestSchema.infer

export const ShowRequestSchema = type({
  model: type('string').describe('Model name to show'),
  'verbose?': type('boolean').describe('If true, includes large verbose fields in the response.'),
})

export type ShowRequest = typeof ShowRequestSchema.infer

export const ShowResponseSchema = type({
  'thinking?': ThinkingSchema,
  'parameters?': type('string').describe('Model parameter settings serialized as text'),
  'license?': type('string').describe(
    'All license text for the model, with multiple licenses joined by newlines. Use `licenses` instead.',
  ),
  'licenses?': type('string[]').describe(
    'One entry per license layer, in manifest order (for example, a base model and a draft model from different publishers)',
  ),
  'modified_at?': type('string').describe('Last modified timestamp in ISO 8601 format'),
  'details?': type({}).describe('High-level model details'),
  'template?': type('string').describe('The template used by the model to render prompts'),
  'renderer?': type('string').describe(
    'The effective chat renderer of the model (aliases resolved), when one is set',
  ),
  'parser?': type('string').describe('The output parser configured on the model, when one is set'),
  'template_source?': type('string').describe(
    "Where the chat prompt actually comes from; one of `renderer_parser`, `renderer`, `parser` (a Go renderer runs and any packaged template is inert), `harmony`, `go_template`, `gguf_chat_template` (the runner renders the GGUF's embedded jinja), or `none`",
  ),
  'capabilities?': type('string[]').describe('List of supported features'),
  'model_info?': type({}).describe('Additional model metadata'),
})

export type ShowResponse = typeof ShowResponseSchema.infer

export const ModelSummarySchema = type({
  'name?': type('string').describe('Model name'),
  'model?': type('string').describe('Model name'),
  'remote_model?': type('string').describe('Name of the upstream model, if the model is remote'),
  'remote_host?': type('string').describe(
    'URL of the upstream Ollama host, if the model is remote',
  ),
  'modified_at?': type('string').describe('Last modified timestamp in ISO 8601 format'),
  'size?': type('number.integer').describe('Total size of the model on disk in bytes'),
  'digest?': type('string').describe('SHA256 digest identifier of the model contents'),
  'details?': type({
    'format?': type('string').describe('Model file format (for example `gguf`)'),
    'family?': type('string').describe('Primary model family (for example `llama`)'),
    'families?': type('string[]').describe('All families the model belongs to, when applicable'),
    'parameter_size?': type('string').describe(
      'Approximate parameter count label (for example `7B`, `13B`)',
    ),
    'quantization_level?': type('string').describe('Quantization level used (for example `Q4_0`)'),
  }).describe("Additional information about the model's format and family"),
}).describe('Summary information for a locally available model')

export type ModelSummary = typeof ModelSummarySchema.infer

export const ListResponseSchema = type({ 'models?': type(ModelSummarySchema).array() })

export type ListResponse = typeof ListResponseSchema.infer

export const PsSchema = type({
  'name?': type('string').describe('Name of the running model'),
  'model?': type('string').describe('Name of the running model'),
  'size?': type('number.integer').describe('Size of the model in bytes'),
  'digest?': type('string').describe('SHA256 digest of the model'),
  'details?': type({}).describe('Model details such as format and family'),
  'expires_at?': type('string').describe('Time when the model will be unloaded'),
  'size_vram?': type('number.integer').describe('VRAM usage in bytes'),
  'context_length?': type('number.integer').describe('Context length for the running model'),
})

export type Ps = typeof PsSchema.infer

export const PsResponseSchema = type({
  'models?': type(PsSchema).array().describe('Currently running models'),
})

export type PsResponse = typeof PsResponseSchema.infer

export const WebSearchRequestSchema = type({
  query: type('string').describe('Search query string'),
  'max_results?': type('number.integer >= 1 & number.integer <= 10').describe(
    'Maximum number of results to return',
  ),
})

export type WebSearchRequest = typeof WebSearchRequestSchema.infer

export const WebSearchResultSchema = type({
  'title?': type('string').describe('Page title of the result'),
  'url?': type('string.url').describe('Resolved URL for the result'),
  'content?': type('string').describe('Extracted text content snippet'),
})

export type WebSearchResult = typeof WebSearchResultSchema.infer

export const WebSearchResponseSchema = type({
  'results?': type(WebSearchResultSchema).array().describe('Array of matching search results'),
})

export type WebSearchResponse = typeof WebSearchResponseSchema.infer

export const WebFetchRequestSchema = type({ url: type('string.url').describe('The URL to fetch') })

export type WebFetchRequest = typeof WebFetchRequestSchema.infer

export const WebFetchResponseSchema = type({
  'title?': type('string').describe('Title of the fetched page'),
  'content?': type('string').describe('Extracted page content'),
  'links?': type('string.url[]').describe('Links found on the page'),
})

export type WebFetchResponse = typeof WebFetchResponseSchema.infer

export const VersionResponseSchema = type({
  'version?': type('string').describe('Version of Ollama'),
})

export type VersionResponse = typeof VersionResponseSchema.infer

export const SystemOneContentSchema = type(type(type('string').and(/\S/)).or(type({})))
  .or('unknown[]')
  .describe(
    'A nonempty string, or an object or array serialized as JSON text. Not interpreted as chat messages or multimodal input.',
  )

export type SystemOneContent = typeof SystemOneContentSchema.infer

export const SystemOneChoiceQuestionSchema = type({
  type: "'choice'",
  instructions: SystemOneContentSchema,
  criteria: type({})
    .narrow((data) => Object.keys(data).length >= 2)
    .narrow((data) => Object.keys(data).length <= 255)
    .narrow((data) => ((re) => Object.keys(data).every((key) => re.test(key)))(new RegExp('\\S')))
    .narrow((data) => Object.values(data).every((value) => type('string | null').allows(value)))
    .describe(
      "Option keys mapped to descriptions, or null for a bare label. Keys must not be blank; ties follow the model's option order. The option limit depends on the model.",
    ),
})

export type SystemOneChoiceQuestion = typeof SystemOneChoiceQuestionSchema.infer

export const SystemOneNoulQuestionSchema = type({
  type: "'noul'",
  instructions: SystemOneContentSchema,
  'criteria?': type({ 'false?': 'string', 'true?': 'string', '+': 'reject' }).describe(
    'Optional descriptions for the two outcomes. Omitted entries use model-specific defaults.',
  ),
})

export type SystemOneNoulQuestion = typeof SystemOneNoulQuestionSchema.infer

export const SystemOneScoreQuestionSchema = type({
  type: "'score'",
  instructions: SystemOneContentSchema,
  criteria: type('string[]')
    .and(type('2 <= unknown[] <= 10'))
    .describe(
      'Descriptions ordered from the lowest score (index 0) to the highest. Defines a scale from 0 to the number of criteria minus 1.',
    ),
})

export type SystemOneScoreQuestion = typeof SystemOneScoreQuestionSchema.infer

export const SystemOneRequestSchema = type({
  model: type('string')
    .and(/\S/)
    .describe("Model trained for System One, such as nimble, or clef:cloud for Ollama's cloud."),
  state: SystemOneContentSchema,
  'images?': type('string[]').describe(
    'Base64-encoded images shared by all questions, in request order. Requires a model with vision, such as Clef. Models with audio input also accept WAV clips here. URLs and data URLs are not supported.',
  ),
  questions: type({})
    .narrow((data) => Object.keys(data).length >= 1)
    .narrow((data) => Object.keys(data).length <= 64)
    .narrow((data) => ((re) => Object.keys(data).every((key) => re.test(key)))(new RegExp('\\S')))
    .narrow((data) =>
      Object.values(data).every((value) =>
        type(type(SystemOneChoiceQuestionSchema).or(SystemOneNoulQuestionSchema))
          .or(SystemOneScoreQuestionSchema)
          .allows(value),
      ),
    )
    .describe(
      'Named questions about the shared state. Answers are not passed to later questions. Cloud models accept names of up to 100 ASCII letters, digits, `_`, `.`, or `-`.',
    ),
  'keep_alive?': type('string | number').describe(
    "How long to keep the model loaded after the request, as a duration string (such as 5m) or seconds. Zero unloads after the request; a negative value keeps it loaded. Defaults to the server's keep-alive setting (5m unless configured otherwise).",
  ),
})

export type SystemOneRequest = typeof SystemOneRequestSchema.infer

export const SystemOneProbabilitiesSchema = type({
  '[string]': 'number >= 0 & number <= 1',
}).describe(
  'Probabilities normalized over the supplied candidates, summing to 1 subject to floating-point precision.',
)

export type SystemOneProbabilities = typeof SystemOneProbabilitiesSchema.infer

export const SystemOneConfidenceSchema = type('number >= 0 & number <= 1').describe(
  'Distribution concentration, calculated as 1 - H(p) / ln(N), where H(p) is entropy and N is the candidate count. Zero means uniform probabilities; values near 1 mean one candidate dominates. Not calibrated correctness.',
)

export type SystemOneConfidence = typeof SystemOneConfidenceSchema.infer

export const SystemOneChoiceAnswerSchema = type({
  type: "'choice'",
  choice: type('string').describe(
    "Option key with the highest probability. Ties follow the model's option order.",
  ),
  probabilities: SystemOneProbabilitiesSchema,
  confidence: SystemOneConfidenceSchema,
})

export type SystemOneChoiceAnswer = typeof SystemOneChoiceAnswerSchema.infer

export const SystemOneNoulAnswerSchema = type({
  type: "'noul'",
  noul: type('number >= 0 & number <= 1').describe(
    'Probability of true among the false and true candidates. This is a number, not a Boolean.',
  ),
})

export type SystemOneNoulAnswer = typeof SystemOneNoulAnswerSchema.infer

export const SystemOneScoreAnswerSchema = type({
  type: "'score'",
  score: type('number >= 0 & number <= 9').describe(
    'Probability-weighted average of the zero-based criterion indices, from 0 to the number of criteria minus 1. Not rounded to a level or normalized to 0–1.',
  ),
  legend: type({ '[string]': 'string' }).describe(
    'Zero-based indices as string keys mapped to the criterion descriptions.',
  ),
  probabilities: SystemOneProbabilitiesSchema.describe(
    'Probabilities keyed by zero-based criterion indices as strings.',
  ),
  confidence: SystemOneConfidenceSchema,
})

export type SystemOneScoreAnswer = typeof SystemOneScoreAnswerSchema.infer

export const SystemOneResponseSchema = type({
  model: type('string').describe('Model name from the request.'),
  answers: type({
    '[string]': type(type(SystemOneChoiceAnswerSchema).or(SystemOneNoulAnswerSchema)).or(
      SystemOneScoreAnswerSchema,
    ),
  }).describe('Answers keyed by the question names in the request.'),
  usage: type({
    input_tokens: type('number.integer >= 0').describe(
      'Total evaluated input tokens, including image positions. Shared context is counted again when the model scores questions separately.',
    ),
    output_tokens: type('number.integer >= 0').describe(
      'Tokens generated internally for scoring, including prefix preparation and retries. May exceed the question count; not the length of the JSON response.',
    ),
  }),
})

export type SystemOneResponse = typeof SystemOneResponseSchema.infer

export const UsageMetricsSchema = type({
  request_count: type('number.integer >= 0').describe('Number of recorded requests.'),
  'usage_usd?': type('number').describe(
    'Total value of the requests in USD, including usage covered by your plan and usage paid from purchased credits.',
  ),
  'input_tokens?': type('number.integer').describe(
    'Recorded input tokens, including cached input tokens.',
  ),
  'cached_input_tokens?': type('number.integer').describe(
    'Recorded input tokens read from cache, already included in input_tokens.',
  ),
  'output_tokens?': type('number.integer').describe('Recorded output tokens.'),
})

export type UsageMetrics = typeof UsageMetricsSchema.infer

export const UsageGroupSchema = type(UsageMetricsSchema).and(
  type({ model: type('string').describe('Model name.') }),
)

export type UsageGroup = typeof UsageGroupSchema.infer

export const UsageSummarySchema = type(UsageMetricsSchema).and(
  type({
    'groups?': type(UsageGroupSchema)
      .array()
      .describe(
        'Present when group_by is requested. Currently returns up to 10 groups selected across the entire range, ranked by usage_usd or by request_count when the range includes legacy requests. Groups use the same order in every bucket; groups without requests in a bucket are omitted.',
      ),
    'remainder?': UsageMetricsSchema.describe(
      'Combined usage from groups outside the current limit. Omitted when there are no requests from additional groups.',
    ),
  }),
)

export type UsageSummary = typeof UsageSummarySchema.infer

export const UsageBucketSchema = type(UsageSummarySchema).and(
  type({
    from: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Start of the bucket in UTC, inclusive.'),
    until: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('End of the bucket in UTC, exclusive.'),
    'partial?': type('boolean').describe(
      'Present and true for the current hour or day, which is still in progress.',
    ),
  }),
)

export type UsageBucket = typeof UsageBucketSchema.infer

export const UsageResponseSchema = type({
  range: type("'24h' | '7d' | '30d'").describe('Selected time range.'),
  scope: type("'self' | 'team'").describe('Selected usage scope.'),
  granularity: type("'hour' | 'day'").describe(
    'Set automatically: hour for 24h, day for 7d and 30d.',
  ),
  'group_by?': type("'model'").describe('Selected grouping. Present when group_by is requested.'),
  from: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Start of the range in UTC, inclusive.'),
  until: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('End of the range in UTC, exclusive.'),
  totals: UsageSummarySchema.describe(
    'Usage across the entire range, including groups in the remainder.',
  ),
  buckets: type(UsageBucketSchema)
    .array()
    .describe('Usage in chronological order, including buckets with no recorded requests.'),
})

export type UsageResponse = typeof UsageResponseSchema.infer

export const IncludedBalanceSchema = type({
  balance_usd: type('number').describe('Remaining included credits in USD.'),
  allowance_usd: type('number').describe('Included credits available for the full period in USD.'),
  period: type({
    from: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Start of the included period in UTC, inclusive.'),
    until: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('End of the included period in UTC, exclusive.'),
  }),
})

export type IncludedBalance = typeof IncludedBalanceSchema.infer

export const LegacyBalanceLimitSchema = type({
  remaining_percent: type('number >= 0 & number <= 100').describe(
    'Percentage of the limit remaining.',
  ),
  resets_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Next reset time in UTC.'),
})

export type LegacyBalanceLimit = typeof LegacyBalanceLimitSchema.infer

export const LegacyIncludedBalanceSchema = type({
  session: LegacyBalanceLimitSchema,
  weekly: LegacyBalanceLimitSchema,
})

export type LegacyIncludedBalance = typeof LegacyIncludedBalanceSchema.infer

export const BalanceResponseSchema = type({
  included: type(IncludedBalanceSchema).or(LegacyIncludedBalanceSchema),
  purchased: type({
    balance_usd: type('number').describe('Remaining unexpired purchased credits in USD.'),
  }),
})

export type BalanceResponse = typeof BalanceResponseSchema.infer

export const ErrorResponseSchema = type({
  'error?': type('string').describe('Error message describing what went wrong'),
})

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const DigestParamParamsSchema = type('string')

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'API Key' }

export const postV1SystemoneHandler = defineHandler({
  json: { '~standard': SystemOneRequestSchema['~standard'] },
  response: { '~standard': SystemOneResponseSchema['~standard'] },
})

export const postApiGenerateHandler = defineHandler({
  json: { '~standard': GenerateRequestSchema['~standard'] },
  response: { '~standard': GenerateResponseSchema['~standard'] },
})

export const postApiChatHandler = defineHandler({
  json: { '~standard': ChatRequestSchema['~standard'] },
  response: { '~standard': ChatResponseSchema['~standard'] },
})

export const postApiEmbedHandler = defineHandler({
  json: { '~standard': EmbedRequestSchema['~standard'] },
  response: { '~standard': EmbedResponseSchema['~standard'] },
})

export const getApiTagsHandler = defineHandler({
  response: { '~standard': ListResponseSchema['~standard'] },
})

export const getApiPsHandler = defineHandler({
  response: { '~standard': PsResponseSchema['~standard'] },
})

export const postApiShowHandler = defineHandler({
  json: { '~standard': ShowRequestSchema['~standard'] },
  response: { '~standard': ShowResponseSchema['~standard'] },
})

export const postApiCreateHandler = defineHandler({
  json: { '~standard': CreateRequestSchema['~standard'] },
  response: { '~standard': StatusResponseSchema['~standard'] },
})

export const postApiBlobsDigestHandler = defineHandler({
  param: { '~standard': type({ digest: 'string' })['~standard'] },
})

export const headApiBlobsDigestHandler = defineHandler({
  param: { '~standard': type({ digest: 'string' })['~standard'] },
})

export const postApiCopyHandler = defineHandler({
  json: { '~standard': CopyRequestSchema['~standard'] },
  response: { '~standard': StatusResponseSchema['~standard'] },
})

export const postApiPullHandler = defineHandler({
  json: { '~standard': PullRequestSchema['~standard'] },
  response: { '~standard': StatusResponseSchema['~standard'] },
})

export const postApiPushHandler = defineHandler({
  json: { '~standard': PushRequestSchema['~standard'] },
  response: { '~standard': StatusResponseSchema['~standard'] },
})

export const deleteApiDeleteHandler = defineHandler({
  json: { '~standard': DeleteRequestSchema['~standard'] },
})

export const getApiVersionHandler = defineHandler({
  response: { '~standard': VersionResponseSchema['~standard'] },
})

export const getApiUsageHandler = defineHandler({
  query: {
    '~standard': type({
      'range?': "'24h' | '7d' | '30d'",
      'scope?': "'self' | 'team'",
      'group_by?': "'model'",
    })['~standard'],
  },
  response: { '~standard': UsageResponseSchema['~standard'] },
})

export const getApiBalanceHandler = defineHandler({
  response: { '~standard': BalanceResponseSchema['~standard'] },
})
