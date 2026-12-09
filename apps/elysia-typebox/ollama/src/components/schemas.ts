import { t } from 'elysia'

export const ModelOptionsSchema = t.Object(
  {
    seed: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Random seed used for reproducible outputs',
      }),
    ),
    temperature: t.Optional(
      t.Number({
        format: 'float',
        description: 'Controls randomness in generation (higher = more random)',
      }),
    ),
    top_k: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Limits next token selection to the K most likely',
      }),
    ),
    top_p: t.Optional(
      t.Number({
        format: 'float',
        description: 'Cumulative probability threshold for nucleus sampling',
      }),
    ),
    min_p: t.Optional(
      t.Number({
        format: 'float',
        description: 'Minimum probability threshold for token selection',
      }),
    ),
    stop: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description: 'Stop sequences that will halt generation',
      }),
    ),
    num_ctx: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Context length size (number of tokens)',
      }),
    ),
    num_predict: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Maximum number of tokens to generate' }),
    ),
  },
  { description: 'Runtime options that control text generation' },
)

export const ThinkValueSchema = t.Union([t.Boolean(), t.String(), t.Null()], {
  description:
    "Controls a model's thinking output. Use `/api/show` to discover the supported values and default for the selected model. `true` requests thinking, `false` requests no thinking output, and `null` uses the model default. String values are model-defined; supported names must match `/api/show` exactly. Numbers are not supported.",
})

export const GenerateRequestSchema = t.Object({
  model: t.String({ description: 'Model name' }),
  prompt: t.Optional(t.String({ description: 'Text for the model to generate a response from' })),
  suffix: t.Optional(
    t.String({
      description:
        'Used for fill-in-the-middle models, text that appears after the user prompt and before the model response',
    }),
  ),
  images: t.Optional(
    t.Array(t.String({ description: 'Base64-encoded images for models that support image input' })),
  ),
  format: t.Optional(
    t.Union([t.String(), t.Object({})], {
      description:
        'Structured output format for the model to generate a response from. Supports either the string `"json"` or a JSON schema object.',
    }),
  ),
  system: t.Optional(
    t.String({ description: 'System prompt for the model to generate a response from' }),
  ),
  stream: t.Optional(
    t.Boolean({ description: 'When true, returns a stream of partial responses', default: true }),
  ),
  think: t.Optional(ThinkValueSchema),
  raw: t.Optional(
    t.Boolean({
      description:
        'When true, returns the raw response from the model without any prompt templating',
    }),
  ),
  keep_alive: t.Optional(
    t.Union([t.String(), t.Number()], {
      description: 'Model keep-alive duration (for example `5m` or `0` to unload immediately)',
    }),
  ),
  options: t.Optional(ModelOptionsSchema),
  logprobs: t.Optional(
    t.Boolean({ description: 'Whether to return log probabilities of the output tokens' }),
  ),
  top_logprobs: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Number of most likely tokens to return at each token position when logprobs are enabled',
    }),
  ),
})

export const TokenLogprobSchema = t.Object(
  {
    token: t.Optional(t.String({ description: 'The text representation of the token' })),
    logprob: t.Optional(t.Number({ description: 'The log probability of this token' })),
    bytes: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        description: 'The raw byte representation of the token',
      }),
    ),
  },
  { description: 'Log probability information for a single token alternative' },
)

export const LogprobSchema = t.Object(
  {
    token: t.Optional(t.String({ description: 'The text representation of the token' })),
    logprob: t.Optional(t.Number({ description: 'The log probability of this token' })),
    bytes: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        description: 'The raw byte representation of the token',
      }),
    ),
    top_logprobs: t.Optional(
      t.Array(TokenLogprobSchema, {
        description: 'Most likely tokens and their log probabilities at this position',
      }),
    ),
  },
  { description: 'Log probability information for a generated token' },
)

export const GenerateResponseSchema = t.Object({
  model: t.Optional(t.String({ description: 'Model name' })),
  created_at: t.Optional(t.String({ description: 'ISO 8601 timestamp of response creation' })),
  response: t.Optional(t.String({ description: "The model's generated text response" })),
  thinking: t.Optional(t.String({ description: "The model's generated thinking output" })),
  done: t.Optional(t.Boolean({ description: 'Indicates whether generation has finished' })),
  done_reason: t.Optional(t.String({ description: 'Reason the generation stopped' })),
  total_duration: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Time spent generating the response in nanoseconds',
    }),
  ),
  load_duration: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Time spent loading the model in nanoseconds',
    }),
  ),
  prompt_eval_count: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Number of input tokens in the prompt' }),
  ),
  prompt_eval_cached_count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Number of prompt tokens read from the cache',
    }),
  ),
  prompt_eval_duration: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Time spent evaluating uncached prompt tokens in nanoseconds',
    }),
  ),
  eval_count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Number of output tokens generated in the response',
    }),
  ),
  eval_duration: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Time spent generating tokens in nanoseconds',
    }),
  ),
  logprobs: t.Optional(
    t.Array(LogprobSchema, {
      description: 'Log probability information for the generated tokens when logprobs are enabled',
    }),
  ),
})

export const GenerateStreamEventSchema = t.Object({
  model: t.Optional(t.String({ description: 'Model name' })),
  created_at: t.Optional(t.String({ description: 'ISO 8601 timestamp of response creation' })),
  response: t.Optional(
    t.String({ description: "The model's generated text response for this chunk" }),
  ),
  thinking: t.Optional(
    t.String({ description: "The model's generated thinking output for this chunk" }),
  ),
  done: t.Optional(t.Boolean({ description: 'Indicates whether the stream has finished' })),
  done_reason: t.Optional(t.String({ description: 'Reason streaming finished' })),
  total_duration: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Time spent generating the response in nanoseconds',
    }),
  ),
  load_duration: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Time spent loading the model in nanoseconds',
    }),
  ),
  prompt_eval_count: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Number of input tokens in the prompt' }),
  ),
  prompt_eval_cached_count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Number of prompt tokens read from the cache',
    }),
  ),
  prompt_eval_duration: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Time spent evaluating uncached prompt tokens in nanoseconds',
    }),
  ),
  eval_count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Number of output tokens generated in the response',
    }),
  ),
  eval_duration: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Time spent generating tokens in nanoseconds',
    }),
  ),
})

export const ToolCallSchema = t.Object({
  function: t.Optional(
    t.Object({
      name: t.String({ description: 'Name of the function to call' }),
      description: t.Optional(t.String({ description: 'What the function does' })),
      arguments: t.Optional(
        t.Object({}, { description: 'JSON object of arguments to pass to the function' }),
      ),
    }),
  ),
})

export const ChatMessageSchema = t.Object({
  role: t.UnionEnum(['system', 'user', 'assistant', 'tool'], {
    description: 'Author of the message.',
    default: undefined,
  }),
  content: t.String({ description: 'Message text content' }),
  images: t.Optional(
    t.Array(t.String({ description: 'Base64-encoded image content' }), {
      description: 'Optional list of inline images for multimodal models',
    }),
  ),
  tool_calls: t.Optional(
    t.Array(ToolCallSchema, { description: 'Tool call requests produced by the model' }),
  ),
})

export const ToolDefinitionSchema = t.Object({
  type: t.Literal('function', { description: 'Type of tool (always `function`)' }),
  function: t.Object({
    name: t.String({ description: 'Function name exposed to the model' }),
    description: t.Optional(
      t.String({ description: 'Human-readable description of the function' }),
    ),
    parameters: t.Object({}, { description: 'JSON Schema for the function parameters' }),
  }),
})

export const ChatRequestSchema = t.Object({
  model: t.String({ description: 'Model name' }),
  messages: t.Array(ChatMessageSchema, {
    description: 'Chat history as an array of message objects (each with a role and content)',
  }),
  tools: t.Optional(
    t.Array(ToolDefinitionSchema, {
      description: 'Optional list of function tools the model may call during the chat',
    }),
  ),
  format: t.Optional(
    t.Union([t.Literal('json'), t.Object({})], {
      description: 'Format to return a response in. Can be `json` or a JSON schema',
    }),
  ),
  options: t.Optional(ModelOptionsSchema),
  stream: t.Optional(t.Boolean({ default: true })),
  think: t.Optional(ThinkValueSchema),
  keep_alive: t.Optional(
    t.Union([t.String(), t.Number()], {
      description: 'Model keep-alive duration (for example `5m` or `0` to unload immediately)',
    }),
  ),
  logprobs: t.Optional(
    t.Boolean({ description: 'Whether to return log probabilities of the output tokens' }),
  ),
  top_logprobs: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Number of most likely tokens to return at each token position when logprobs are enabled',
    }),
  ),
})

export const ChatResponseSchema = t.Object({
  model: t.Optional(t.String({ description: 'Model name used to generate this message' })),
  created_at: t.Optional(t.Date({ description: 'Timestamp of response creation (ISO 8601)' })),
  message: t.Optional(
    t.Object({
      role: t.Optional(
        t.Literal('assistant', { description: 'Always `assistant` for model responses' }),
      ),
      content: t.Optional(t.String({ description: 'Assistant message text' })),
      thinking: t.Optional(
        t.String({ description: 'Optional deliberate thinking trace when `think` is enabled' }),
      ),
      tool_calls: t.Optional(
        t.Array(ToolCallSchema, { description: 'Tool calls requested by the assistant' }),
      ),
      images: t.Optional(
        t.Array(t.String(), { description: 'Optional base64-encoded images in the response' }),
      ),
    }),
  ),
  done: t.Optional(t.Boolean({ description: 'Indicates whether the chat response has finished' })),
  done_reason: t.Optional(t.String({ description: 'Reason the response finished' })),
  total_duration: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Total time spent generating in nanoseconds',
    }),
  ),
  load_duration: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Time spent loading the model in nanoseconds',
    }),
  ),
  prompt_eval_count: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Number of tokens in the prompt' }),
  ),
  prompt_eval_cached_count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Number of prompt tokens read from the cache',
    }),
  ),
  prompt_eval_duration: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Time spent evaluating uncached prompt tokens in nanoseconds',
    }),
  ),
  eval_count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Number of tokens generated in the response',
    }),
  ),
  eval_duration: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Time spent generating tokens in nanoseconds',
    }),
  ),
  logprobs: t.Optional(
    t.Array(LogprobSchema, {
      description: 'Log probability information for the generated tokens when logprobs are enabled',
    }),
  ),
})

export const ChatStreamEventSchema = t.Object({
  model: t.Optional(t.String({ description: 'Model name used for this stream event' })),
  created_at: t.Optional(t.Date({ description: 'When this chunk was created (ISO 8601)' })),
  message: t.Optional(
    t.Object({
      role: t.Optional(t.String({ description: 'Role of the message for this chunk' })),
      content: t.Optional(t.String({ description: 'Partial assistant message text' })),
      thinking: t.Optional(
        t.String({ description: 'Partial thinking text when `think` is enabled' }),
      ),
      tool_calls: t.Optional(
        t.Array(ToolCallSchema, { description: 'Partial tool calls, if any' }),
      ),
      images: t.Optional(
        t.Array(t.String(), { description: 'Partial base64-encoded images, when present' }),
      ),
    }),
  ),
  done: t.Optional(t.Boolean({ description: 'True for the final event in the stream' })),
})

export const ThinkingSchema = t.Object(
  {
    values: t.Array(t.Union([t.Boolean(), t.String()]), {
      description:
        "Values explicitly supported by the model's `think` request field. Booleans represent on/off controls and strings represent model-defined levels. An array containing only `false` identifies a model without thinking support.",
    }),
    default: t.Union([t.Boolean(), t.String()], {
      description:
        'Value used when `think` is not set. For models that use this metadata for named thinking levels, unsupported names resolve to this default.',
    }),
  },
  {
    description:
      'Thinking controls advertised by a model. Models without thinking metadata omit this field.',
  },
)

export const StatusEventSchema = t.Object({
  status: t.Optional(t.String({ description: 'Human-readable status message' })),
  digest: t.Optional(
    t.String({ description: 'Content digest associated with the status, if applicable' }),
  ),
  total: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of bytes expected for the operation',
    }),
  ),
  completed: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Number of bytes transferred so far' }),
  ),
})

export const StatusResponseSchema = t.Object({
  status: t.Optional(t.String({ description: 'Current status message' })),
})

export const EmbedRequestSchema = t.Object({
  model: t.String({ description: 'Model name' }),
  input: t.Union([t.String(), t.Array(t.String())], {
    description: 'Text or array of texts to generate embeddings for',
  }),
  truncate: t.Optional(
    t.Boolean({
      description:
        'If true, truncate inputs that exceed the context window. If false, returns an error.',
      default: true,
    }),
  ),
  dimensions: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Number of dimensions to generate embeddings for',
    }),
  ),
  keep_alive: t.Optional(t.String({ description: 'Model keep-alive duration' })),
  options: t.Optional(ModelOptionsSchema),
})

export const EmbedResponseSchema = t.Object({
  model: t.Optional(t.String({ description: 'Model that produced the embeddings' })),
  embeddings: t.Optional(
    t.Array(t.Array(t.Number()), { description: 'Array of vector embeddings' }),
  ),
  total_duration: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Total time spent generating in nanoseconds',
    }),
  ),
  load_duration: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Load time in nanoseconds' }),
  ),
  prompt_eval_count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Number of input tokens processed to generate embeddings',
    }),
  ),
})

export const CreateRequestSchema = t.Object({
  model: t.String({ description: 'Name for the model to create' }),
  from: t.Optional(t.String({ description: 'Existing model to create from' })),
  template: t.Optional(t.String({ description: 'Prompt template to use for the model' })),
  renderer: t.Optional(t.String({ description: 'Name of the renderer for the model' })),
  parser: t.Optional(t.String({ description: 'Name of the parser for the model' })),
  files: t.Optional(
    t.Record(t.String(), t.String(), {
      description:
        'Source file names mapped to their SHA-256 digests. Split GGUF models must include each shard under its original split filename.',
    }),
  ),
  draft_files: t.Optional(
    t.Record(t.String(), t.String(), {
      description: 'Draft source file names mapped to their SHA-256 digests',
    }),
  ),
  license: t.Optional(
    t.Union([t.String(), t.Array(t.String())], {
      description: 'License string or list of licenses for the model',
    }),
  ),
  system: t.Optional(t.String({ description: 'System prompt to embed in the model' })),
  parameters: t.Optional(t.Object({}, { description: 'Key-value parameters for the model' })),
  messages: t.Optional(
    t.Array(ChatMessageSchema, { description: 'Message history to use for the model' }),
  ),
  quantize: t.Optional(
    t.String({ description: 'Quantization level to apply during import (e.g. `nvfp4`)' }),
  ),
  draft_quantize: t.Optional(
    t.String({ description: 'Quantization level to apply to draft weights during import' }),
  ),
  requires: t.Optional(t.String({ description: 'Minimum Ollama version required by the model' })),
  capabilities: t.Optional(
    t.Array(t.String(), {
      description:
        'Capabilities to add without removing inherited or inferred capabilities (e.g. `decision` for compatible decision models)',
    }),
  ),
  stream: t.Optional(t.Boolean({ description: 'Stream status updates', default: true })),
})

export const CopyRequestSchema = t.Object({
  source: t.String({ description: 'Existing model name to copy from' }),
  destination: t.String({ description: 'New model name to create' }),
})

export const DeleteRequestSchema = t.Object({
  model: t.String({ description: 'Model name to delete' }),
})

export const PullRequestSchema = t.Object({
  model: t.String({ description: 'Name of the model to download' }),
  insecure: t.Optional(t.Boolean({ description: 'Allow downloading over insecure connections' })),
  stream: t.Optional(t.Boolean({ description: 'Stream progress updates', default: true })),
})

export const PushRequestSchema = t.Object({
  model: t.String({ description: 'Name of the model to publish' }),
  insecure: t.Optional(t.Boolean({ description: 'Allow publishing over insecure connections' })),
  stream: t.Optional(t.Boolean({ description: 'Stream progress updates', default: true })),
})

export const ShowRequestSchema = t.Object({
  model: t.String({ description: 'Model name to show' }),
  verbose: t.Optional(
    t.Boolean({ description: 'If true, includes large verbose fields in the response.' }),
  ),
})

export const ShowResponseSchema = t.Object({
  thinking: t.Optional(ThinkingSchema),
  parameters: t.Optional(t.String({ description: 'Model parameter settings serialized as text' })),
  license: t.Optional(
    t.String({
      description:
        'All license text for the model, with multiple licenses joined by newlines. Use `licenses` instead.',
      deprecated: true,
    }),
  ),
  licenses: t.Optional(
    t.Array(t.String(), {
      description:
        'One entry per license layer, in manifest order (for example, a base model and a draft model from different publishers)',
    }),
  ),
  modified_at: t.Optional(t.String({ description: 'Last modified timestamp in ISO 8601 format' })),
  details: t.Optional(t.Object({}, { description: 'High-level model details' })),
  template: t.Optional(
    t.String({ description: 'The template used by the model to render prompts' }),
  ),
  renderer: t.Optional(
    t.String({
      description: 'The effective chat renderer of the model (aliases resolved), when one is set',
    }),
  ),
  parser: t.Optional(
    t.String({ description: 'The output parser configured on the model, when one is set' }),
  ),
  template_source: t.Optional(
    t.String({
      description:
        "Where the chat prompt actually comes from; one of `renderer_parser`, `renderer`, `parser` (a Go renderer runs and any packaged template is inert), `harmony`, `go_template`, `gguf_chat_template` (the runner renders the GGUF's embedded jinja), or `none`",
    }),
  ),
  capabilities: t.Optional(t.Array(t.String(), { description: 'List of supported features' })),
  model_info: t.Optional(t.Object({}, { description: 'Additional model metadata' })),
})

export const ModelSummarySchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Model name' })),
    model: t.Optional(t.String({ description: 'Model name' })),
    remote_model: t.Optional(
      t.String({ description: 'Name of the upstream model, if the model is remote' }),
    ),
    remote_host: t.Optional(
      t.String({ description: 'URL of the upstream Ollama host, if the model is remote' }),
    ),
    modified_at: t.Optional(
      t.String({ description: 'Last modified timestamp in ISO 8601 format' }),
    ),
    size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total size of the model on disk in bytes',
      }),
    ),
    digest: t.Optional(t.String({ description: 'SHA256 digest identifier of the model contents' })),
    details: t.Optional(
      t.Object(
        {
          format: t.Optional(t.String({ description: 'Model file format (for example `gguf`)' })),
          family: t.Optional(
            t.String({ description: 'Primary model family (for example `llama`)' }),
          ),
          families: t.Optional(
            t.Array(t.String(), {
              description: 'All families the model belongs to, when applicable',
            }),
          ),
          parameter_size: t.Optional(
            t.String({
              description: 'Approximate parameter count label (for example `7B`, `13B`)',
            }),
          ),
          quantization_level: t.Optional(
            t.String({ description: 'Quantization level used (for example `Q4_0`)' }),
          ),
        },
        { description: "Additional information about the model's format and family" },
      ),
    ),
  },
  { description: 'Summary information for a locally available model' },
)

export const ListResponseSchema = t.Object({ models: t.Optional(t.Array(ModelSummarySchema)) })

export const PsSchema = t.Object({
  name: t.Optional(t.String({ description: 'Name of the running model' })),
  model: t.Optional(t.String({ description: 'Name of the running model' })),
  size: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Size of the model in bytes' }),
  ),
  digest: t.Optional(t.String({ description: 'SHA256 digest of the model' })),
  details: t.Optional(t.Object({}, { description: 'Model details such as format and family' })),
  expires_at: t.Optional(t.String({ description: 'Time when the model will be unloaded' })),
  size_vram: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'VRAM usage in bytes' }),
  ),
  context_length: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Context length for the running model' }),
  ),
})

export const PsResponseSchema = t.Object({
  models: t.Optional(t.Array(PsSchema, { description: 'Currently running models' })),
})

export const WebSearchRequestSchema = t.Object({
  query: t.String({ description: 'Search query string' }),
  max_results: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 10,
      description: 'Maximum number of results to return',
      default: 5,
    }),
  ),
})

export const WebSearchResultSchema = t.Object({
  title: t.Optional(t.String({ description: 'Page title of the result' })),
  url: t.Optional(t.String({ format: 'uri', description: 'Resolved URL for the result' })),
  content: t.Optional(t.String({ description: 'Extracted text content snippet' })),
})

export const WebSearchResponseSchema = t.Object({
  results: t.Optional(
    t.Array(WebSearchResultSchema, { description: 'Array of matching search results' }),
  ),
})

export const WebFetchRequestSchema = t.Object({
  url: t.String({ format: 'uri', description: 'The URL to fetch' }),
})

export const WebFetchResponseSchema = t.Object({
  title: t.Optional(t.String({ description: 'Title of the fetched page' })),
  content: t.Optional(t.String({ description: 'Extracted page content' })),
  links: t.Optional(
    t.Array(t.String({ format: 'uri' }), { description: 'Links found on the page' }),
  ),
})

export const VersionResponseSchema = t.Object({
  version: t.Optional(t.String({ description: 'Version of Ollama' })),
})

export const SystemOneContentSchema = t.Union(
  [t.String({ pattern: '\\S' }), t.Object({}), t.Array(t.Unknown())],
  {
    description:
      'A nonempty string, or an object or array serialized as JSON text. Not interpreted as chat messages or multimodal input.',
  },
)

export const SystemOneChoiceQuestionSchema = t.Object(
  {
    type: t.Literal('choice'),
    instructions: SystemOneContentSchema,
    criteria: t.Record(t.String(), t.Union([t.String(), t.Null()]), {
      minProperties: 2,
      maxProperties: 255,
      description:
        "Option keys mapped to descriptions, or null for a bare label. Keys must not be blank; ties follow the model's option order. The option limit depends on the model.",
    }),
  },
  { title: 'Choice' },
)

export const SystemOneNoulQuestionSchema = t.Object(
  {
    type: t.Literal('noul'),
    instructions: SystemOneContentSchema,
    criteria: t.Optional(
      t.Object(
        { false: t.Optional(t.String()), true: t.Optional(t.String()) },
        {
          additionalProperties: false,
          description:
            'Optional descriptions for the two outcomes. Omitted entries use model-specific defaults.',
        },
      ),
    ),
  },
  { title: 'Noul' },
)

export const SystemOneScoreQuestionSchema = t.Object(
  {
    type: t.Literal('score'),
    instructions: SystemOneContentSchema,
    criteria: t.Array(t.String(), {
      minItems: 2,
      maxItems: 10,
      description:
        'Descriptions ordered from the lowest score (index 0) to the highest. Defines a scale from 0 to the number of criteria minus 1.',
    }),
  },
  { title: 'Score' },
)

export const SystemOneRequestSchema = t.Object({
  model: t.String({
    pattern: '\\S',
    description: "Model trained for System One, such as nimble, or clef:cloud for Ollama's cloud.",
  }),
  state: SystemOneContentSchema,
  images: t.Optional(
    t.Array(t.String({ format: 'byte' }), {
      description:
        'Base64-encoded images shared by all questions, in request order. Requires a model with vision, such as Clef. Models with audio input also accept WAV clips here. URLs and data URLs are not supported.',
    }),
  ),
  questions: t.Record(
    t.String(),
    t.Union([
      SystemOneChoiceQuestionSchema,
      SystemOneNoulQuestionSchema,
      SystemOneScoreQuestionSchema,
    ]),
    {
      minProperties: 1,
      maxProperties: 64,
      description:
        'Named questions about the shared state. Answers are not passed to later questions. Cloud models accept names of up to 100 ASCII letters, digits, `_`, `.`, or `-`.',
    },
  ),
  keep_alive: t.Optional(
    t.Union([t.String(), t.Number()], {
      description:
        "How long to keep the model loaded after the request, as a duration string (such as 5m) or seconds. Zero unloads after the request; a negative value keeps it loaded. Defaults to the server's keep-alive setting (5m unless configured otherwise).",
    }),
  ),
})

export const SystemOneProbabilitiesSchema = t.Record(
  t.String(),
  t.Number({ minimum: 0, maximum: 1 }),
  {
    description:
      'Probabilities normalized over the supplied candidates, summing to 1 subject to floating-point precision.',
  },
)

export const SystemOneConfidenceSchema = t.Number({
  minimum: 0,
  maximum: 1,
  description:
    'Distribution concentration, calculated as 1 - H(p) / ln(N), where H(p) is entropy and N is the candidate count. Zero means uniform probabilities; values near 1 mean one candidate dominates. Not calibrated correctness.',
})

export const SystemOneChoiceAnswerSchema = t.Object(
  {
    type: t.Literal('choice'),
    choice: t.String({
      description: "Option key with the highest probability. Ties follow the model's option order.",
    }),
    probabilities: SystemOneProbabilitiesSchema,
    confidence: SystemOneConfidenceSchema,
  },
  { title: 'Choice' },
)

export const SystemOneNoulAnswerSchema = t.Object(
  {
    type: t.Literal('noul'),
    noul: t.Number({
      minimum: 0,
      maximum: 1,
      description:
        'Probability of true among the false and true candidates. This is a number, not a Boolean.',
    }),
  },
  { title: 'Noul' },
)

export const SystemOneScoreAnswerSchema = t.Object(
  {
    type: t.Literal('score'),
    score: t.Number({
      minimum: 0,
      maximum: 9,
      description:
        'Probability-weighted average of the zero-based criterion indices, from 0 to the number of criteria minus 1. Not rounded to a level or normalized to 0–1.',
    }),
    legend: t.Record(t.String(), t.String(), {
      description: 'Zero-based indices as string keys mapped to the criterion descriptions.',
    }),
    probabilities: SystemOneProbabilitiesSchema,
    confidence: SystemOneConfidenceSchema,
  },
  { title: 'Score' },
)

export const SystemOneResponseSchema = t.Object({
  model: t.String({ description: 'Model name from the request.' }),
  answers: t.Record(
    t.String(),
    t.Union([SystemOneChoiceAnswerSchema, SystemOneNoulAnswerSchema, SystemOneScoreAnswerSchema]),
    { description: 'Answers keyed by the question names in the request.' },
  ),
  usage: t.Object({
    input_tokens: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description:
        'Total evaluated input tokens, including image positions. Shared context is counted again when the model scores questions separately.',
    }),
    output_tokens: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description:
        'Tokens generated internally for scoring, including prefix preparation and retries. May exceed the question count; not the length of the JSON response.',
    }),
  }),
})

export const UsageMetricsSchema = t.Object({
  request_count: t.Integer({
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Number of recorded requests.',
  }),
  usage_usd: t.Optional(
    t.Number({
      description:
        'Total value of the requests in USD, including usage covered by your plan and usage paid from purchased credits.',
    }),
  ),
  input_tokens: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Recorded input tokens, including cached input tokens.',
    }),
  ),
  cached_input_tokens: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Recorded input tokens read from cache, already included in input_tokens.',
    }),
  ),
  output_tokens: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Recorded output tokens.' }),
  ),
})

export const UsageGroupSchema = t.Intersect([
  UsageMetricsSchema,
  t.Object({ model: t.String({ description: 'Model name.' }) }),
])

export const UsageSummarySchema = t.Intersect([
  UsageMetricsSchema,
  t.Object({
    groups: t.Optional(
      t.Array(UsageGroupSchema, {
        description:
          'Present when group_by is requested. Currently returns up to 10 groups selected across the entire range, ranked by usage_usd or by request_count when the range includes legacy requests. Groups use the same order in every bucket; groups without requests in a bucket are omitted.',
      }),
    ),
    remainder: t.Optional(UsageMetricsSchema),
  }),
])

export const UsageBucketSchema = t.Intersect([
  UsageSummarySchema,
  t.Object({
    from: t.Date({ description: 'Start of the bucket in UTC, inclusive.' }),
    until: t.Date({ description: 'End of the bucket in UTC, exclusive.' }),
    partial: t.Optional(
      t.Boolean({
        description: 'Present and true for the current hour or day, which is still in progress.',
      }),
    ),
  }),
])

export const UsageResponseSchema = t.Object({
  range: t.UnionEnum(['24h', '7d', '30d'], {
    description: 'Selected time range.',
    default: undefined,
  }),
  scope: t.UnionEnum(['self', 'team'], {
    description: 'Selected usage scope.',
    default: undefined,
  }),
  granularity: t.UnionEnum(['hour', 'day'], {
    description: 'Set automatically: hour for 24h, day for 7d and 30d.',
    default: undefined,
  }),
  group_by: t.Optional(
    t.Literal('model', { description: 'Selected grouping. Present when group_by is requested.' }),
  ),
  from: t.Date({ description: 'Start of the range in UTC, inclusive.' }),
  until: t.Date({ description: 'End of the range in UTC, exclusive.' }),
  totals: UsageSummarySchema,
  buckets: t.Array(UsageBucketSchema, {
    description: 'Usage in chronological order, including buckets with no recorded requests.',
  }),
})

export const IncludedBalanceSchema = t.Object(
  {
    balance_usd: t.Number({ description: 'Remaining included credits in USD.' }),
    allowance_usd: t.Number({
      description: 'Included credits available for the full period in USD.',
    }),
    period: t.Object({
      from: t.Date({ description: 'Start of the included period in UTC, inclusive.' }),
      until: t.Date({ description: 'End of the included period in UTC, exclusive.' }),
    }),
  },
  { title: 'Included credits' },
)

export const LegacyBalanceLimitSchema = t.Object({
  remaining_percent: t.Number({
    minimum: 0,
    maximum: 100,
    description: 'Percentage of the limit remaining.',
  }),
  resets_at: t.Date({ description: 'Next reset time in UTC.' }),
})

export const LegacyIncludedBalanceSchema = t.Object(
  { session: LegacyBalanceLimitSchema, weekly: LegacyBalanceLimitSchema },
  { title: 'Legacy plan limits' },
)

export const BalanceResponseSchema = t.Object({
  included: t.Union([IncludedBalanceSchema, LegacyIncludedBalanceSchema]),
  purchased: t.Object({
    balance_usd: t.Number({ description: 'Remaining unexpired purchased credits in USD.' }),
  }),
})

export const ErrorResponseSchema = t.Object({
  error: t.Optional(t.String({ description: 'Error message describing what went wrong' })),
})
