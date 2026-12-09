import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const ModelOptionsSchema = Schema.Struct({
  seed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Random seed used for reproducible outputs',
    }),
  ),
  temperature: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Controls randomness in generation (higher = more random)' }),
  ),
  top_k: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Limits next token selection to the K most likely',
    }),
  ),
  top_p: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Cumulative probability threshold for nucleus sampling' }),
  ),
  min_p: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Minimum probability threshold for token selection' }),
  ),
  stop: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Array(Schema.String)]).annotate({
      description: 'Stop sequences that will halt generation',
    }),
  ),
  num_ctx: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Context length size (number of tokens)',
    }),
  ),
  num_predict: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Maximum number of tokens to generate',
    }),
  ),
}).annotate({ description: 'Runtime options that control text generation' })

export type ModelOptions = Schema.Schema.Type<typeof ModelOptionsSchema>

export const ThinkValueSchema = Schema.Union([Schema.Boolean, Schema.String, Schema.Null]).annotate(
  {
    description:
      "Controls a model's thinking output. Use `/api/show` to discover the supported values and default for the selected model. `true` requests thinking, `false` requests no thinking output, and `null` uses the model default. String values are model-defined; supported names must match `/api/show` exactly. Numbers are not supported.",
  },
)

export type ThinkValue = Schema.Schema.Type<typeof ThinkValueSchema>

export const GenerateRequestSchema = Schema.Struct({
  model: Schema.String.annotate({ description: 'Model name' }),
  prompt: Schema.optionalKey(
    Schema.String.annotate({ description: 'Text for the model to generate a response from' }),
  ),
  suffix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Used for fill-in-the-middle models, text that appears after the user prompt and before the model response',
    }),
  ),
  images: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: 'Base64-encoded images for models that support image input',
      }),
    ),
  ),
  format: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Struct({})]).annotate({
      description:
        'Structured output format for the model to generate a response from. Supports either the string `"json"` or a JSON schema object.',
    }),
  ),
  system: Schema.optionalKey(
    Schema.String.annotate({
      description: 'System prompt for the model to generate a response from',
    }),
  ),
  stream: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'When true, returns a stream of partial responses',
  }),
  think: Schema.optionalKey(ThinkValueSchema),
  raw: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When true, returns the raw response from the model without any prompt templating',
    }),
  ),
  keep_alive: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Number]).annotate({
      description: 'Model keep-alive duration (for example `5m` or `0` to unload immediately)',
    }),
  ),
  options: Schema.optionalKey(ModelOptionsSchema),
  logprobs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to return log probabilities of the output tokens',
    }),
  ),
  top_logprobs: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Number of most likely tokens to return at each token position when logprobs are enabled',
    }),
  ),
})

export type GenerateRequest = Schema.Schema.Type<typeof GenerateRequestSchema>

export const TokenLogprobSchema = Schema.Struct({
  token: Schema.optionalKey(
    Schema.String.annotate({ description: 'The text representation of the token' }),
  ),
  logprob: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The log probability of this token' }),
  ),
  bytes: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The raw byte representation of the token',
    }),
  ),
}).annotate({ description: 'Log probability information for a single token alternative' })

export type TokenLogprob = Schema.Schema.Type<typeof TokenLogprobSchema>

export const LogprobSchema = Schema.Struct({
  token: Schema.optionalKey(
    Schema.String.annotate({ description: 'The text representation of the token' }),
  ),
  logprob: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The log probability of this token' }),
  ),
  bytes: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The raw byte representation of the token',
    }),
  ),
  top_logprobs: Schema.optionalKey(
    Schema.Array(TokenLogprobSchema).annotate({
      description: 'Most likely tokens and their log probabilities at this position',
    }),
  ),
}).annotate({ description: 'Log probability information for a generated token' })

export type Logprob = Schema.Schema.Type<typeof LogprobSchema>

export const GenerateResponseSchema = Schema.Struct({
  model: Schema.optionalKey(Schema.String.annotate({ description: 'Model name' })),
  created_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'ISO 8601 timestamp of response creation' }),
  ),
  response: Schema.optionalKey(
    Schema.String.annotate({ description: "The model's generated text response" }),
  ),
  thinking: Schema.optionalKey(
    Schema.String.annotate({ description: "The model's generated thinking output" }),
  ),
  done: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates whether generation has finished' }),
  ),
  done_reason: Schema.optionalKey(
    Schema.String.annotate({ description: 'Reason the generation stopped' }),
  ),
  total_duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Time spent generating the response in nanoseconds',
    }),
  ),
  load_duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Time spent loading the model in nanoseconds',
    }),
  ),
  prompt_eval_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of input tokens in the prompt',
    }),
  ),
  prompt_eval_cached_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of prompt tokens read from the cache',
    }),
  ),
  prompt_eval_duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Time spent evaluating uncached prompt tokens in nanoseconds',
    }),
  ),
  eval_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of output tokens generated in the response',
    }),
  ),
  eval_duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Time spent generating tokens in nanoseconds',
    }),
  ),
  logprobs: Schema.optionalKey(
    Schema.Array(LogprobSchema).annotate({
      description: 'Log probability information for the generated tokens when logprobs are enabled',
    }),
  ),
})

export type GenerateResponse = Schema.Schema.Type<typeof GenerateResponseSchema>

export const GenerateStreamEventSchema = Schema.Struct({
  model: Schema.optionalKey(Schema.String.annotate({ description: 'Model name' })),
  created_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'ISO 8601 timestamp of response creation' }),
  ),
  response: Schema.optionalKey(
    Schema.String.annotate({ description: "The model's generated text response for this chunk" }),
  ),
  thinking: Schema.optionalKey(
    Schema.String.annotate({ description: "The model's generated thinking output for this chunk" }),
  ),
  done: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates whether the stream has finished' }),
  ),
  done_reason: Schema.optionalKey(
    Schema.String.annotate({ description: 'Reason streaming finished' }),
  ),
  total_duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Time spent generating the response in nanoseconds',
    }),
  ),
  load_duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Time spent loading the model in nanoseconds',
    }),
  ),
  prompt_eval_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of input tokens in the prompt',
    }),
  ),
  prompt_eval_cached_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of prompt tokens read from the cache',
    }),
  ),
  prompt_eval_duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Time spent evaluating uncached prompt tokens in nanoseconds',
    }),
  ),
  eval_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of output tokens generated in the response',
    }),
  ),
  eval_duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Time spent generating tokens in nanoseconds',
    }),
  ),
})

export type GenerateStreamEvent = Schema.Schema.Type<typeof GenerateStreamEventSchema>

export const ToolCallSchema = Schema.Struct({
  function: Schema.optionalKey(
    Schema.Struct({
      name: Schema.String.annotate({ description: 'Name of the function to call' }),
      description: Schema.optionalKey(
        Schema.String.annotate({ description: 'What the function does' }),
      ),
      arguments: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description: 'JSON object of arguments to pass to the function',
        }),
      ),
    }),
  ),
})

export type ToolCall = Schema.Schema.Type<typeof ToolCallSchema>

export const ChatMessageSchema = Schema.Struct({
  role: Schema.Literals(['system', 'user', 'assistant', 'tool']).annotate({
    description: 'Author of the message.',
  }),
  content: Schema.String.annotate({ description: 'Message text content' }),
  images: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Base64-encoded image content' })).annotate({
      description: 'Optional list of inline images for multimodal models',
    }),
  ),
  tool_calls: Schema.optionalKey(
    Schema.Array(ToolCallSchema).annotate({
      description: 'Tool call requests produced by the model',
    }),
  ),
})

export type ChatMessage = Schema.Schema.Type<typeof ChatMessageSchema>

export const ToolDefinitionSchema = Schema.Struct({
  type: Schema.Literal('function').annotate({ description: 'Type of tool (always `function`)' }),
  function: Schema.Struct({
    name: Schema.String.annotate({ description: 'Function name exposed to the model' }),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'Human-readable description of the function' }),
    ),
    parameters: Schema.Struct({}).annotate({
      description: 'JSON Schema for the function parameters',
    }),
  }),
})

export type ToolDefinition = Schema.Schema.Type<typeof ToolDefinitionSchema>

export const ChatRequestSchema = Schema.Struct({
  model: Schema.String.annotate({ description: 'Model name' }),
  messages: Schema.Array(ChatMessageSchema).annotate({
    description: 'Chat history as an array of message objects (each with a role and content)',
  }),
  tools: Schema.optionalKey(
    Schema.Array(ToolDefinitionSchema).annotate({
      description: 'Optional list of function tools the model may call during the chat',
    }),
  ),
  format: Schema.optionalKey(
    Schema.Union([Schema.Literal('json'), Schema.Struct({})]).annotate({
      description: 'Format to return a response in. Can be `json` or a JSON schema',
    }),
  ),
  options: Schema.optionalKey(ModelOptionsSchema),
  stream: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  think: Schema.optionalKey(ThinkValueSchema),
  keep_alive: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Number]).annotate({
      description: 'Model keep-alive duration (for example `5m` or `0` to unload immediately)',
    }),
  ),
  logprobs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to return log probabilities of the output tokens',
    }),
  ),
  top_logprobs: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Number of most likely tokens to return at each token position when logprobs are enabled',
    }),
  ),
})

export type ChatRequest = Schema.Schema.Type<typeof ChatRequestSchema>

export const ChatResponseSchema = Schema.Struct({
  model: Schema.optionalKey(
    Schema.String.annotate({ description: 'Model name used to generate this message' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp of response creation (ISO 8601)' }),
  ),
  message: Schema.optionalKey(
    Schema.Struct({
      role: Schema.optionalKey(
        Schema.Literal('assistant').annotate({
          description: 'Always `assistant` for model responses',
        }),
      ),
      content: Schema.optionalKey(
        Schema.String.annotate({ description: 'Assistant message text' }),
      ),
      thinking: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Optional deliberate thinking trace when `think` is enabled',
        }),
      ),
      tool_calls: Schema.optionalKey(
        Schema.Array(ToolCallSchema).annotate({
          description: 'Tool calls requested by the assistant',
        }),
      ),
      images: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'Optional base64-encoded images in the response',
        }),
      ),
    }),
  ),
  done: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates whether the chat response has finished' }),
  ),
  done_reason: Schema.optionalKey(
    Schema.String.annotate({ description: 'Reason the response finished' }),
  ),
  total_duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total time spent generating in nanoseconds',
    }),
  ),
  load_duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Time spent loading the model in nanoseconds',
    }),
  ),
  prompt_eval_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of tokens in the prompt' }),
  ),
  prompt_eval_cached_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of prompt tokens read from the cache',
    }),
  ),
  prompt_eval_duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Time spent evaluating uncached prompt tokens in nanoseconds',
    }),
  ),
  eval_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of tokens generated in the response',
    }),
  ),
  eval_duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Time spent generating tokens in nanoseconds',
    }),
  ),
  logprobs: Schema.optionalKey(
    Schema.Array(LogprobSchema).annotate({
      description: 'Log probability information for the generated tokens when logprobs are enabled',
    }),
  ),
})

export type ChatResponse = Schema.Schema.Type<typeof ChatResponseSchema>

export const ChatStreamEventSchema = Schema.Struct({
  model: Schema.optionalKey(
    Schema.String.annotate({ description: 'Model name used for this stream event' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When this chunk was created (ISO 8601)' }),
  ),
  message: Schema.optionalKey(
    Schema.Struct({
      role: Schema.optionalKey(
        Schema.String.annotate({ description: 'Role of the message for this chunk' }),
      ),
      content: Schema.optionalKey(
        Schema.String.annotate({ description: 'Partial assistant message text' }),
      ),
      thinking: Schema.optionalKey(
        Schema.String.annotate({ description: 'Partial thinking text when `think` is enabled' }),
      ),
      tool_calls: Schema.optionalKey(
        Schema.Array(ToolCallSchema).annotate({ description: 'Partial tool calls, if any' }),
      ),
      images: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'Partial base64-encoded images, when present',
        }),
      ),
    }),
  ),
  done: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True for the final event in the stream' }),
  ),
})

export type ChatStreamEvent = Schema.Schema.Type<typeof ChatStreamEventSchema>

export const ThinkingSchema = Schema.Struct({
  values: Schema.Array(Schema.Union([Schema.Boolean, Schema.String])).annotate({
    description:
      "Values explicitly supported by the model's `think` request field. Booleans represent on/off controls and strings represent model-defined levels. An array containing only `false` identifies a model without thinking support.",
  }),
  default: Schema.Union([Schema.Boolean, Schema.String]).annotate({
    description:
      'Value used when `think` is not set. For models that use this metadata for named thinking levels, unsupported names resolve to this default.',
  }),
}).annotate({
  description:
    'Thinking controls advertised by a model. Models without thinking metadata omit this field.',
})

export type Thinking = Schema.Schema.Type<typeof ThinkingSchema>

export const StatusEventSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-readable status message' }),
  ),
  digest: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Content digest associated with the status, if applicable',
    }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of bytes expected for the operation',
    }),
  ),
  completed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of bytes transferred so far',
    }),
  ),
})

export type StatusEvent = Schema.Schema.Type<typeof StatusEventSchema>

export const StatusResponseSchema = Schema.Struct({
  status: Schema.optionalKey(Schema.String.annotate({ description: 'Current status message' })),
})

export type StatusResponse = Schema.Schema.Type<typeof StatusResponseSchema>

export const EmbedRequestSchema = Schema.Struct({
  model: Schema.String.annotate({ description: 'Model name' }),
  input: Schema.Union([Schema.String, Schema.Array(Schema.String)]).annotate({
    description: 'Text or array of texts to generate embeddings for',
  }),
  truncate: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'If true, truncate inputs that exceed the context window. If false, returns an error.',
  }),
  dimensions: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of dimensions to generate embeddings for',
    }),
  ),
  keep_alive: Schema.optionalKey(
    Schema.String.annotate({ description: 'Model keep-alive duration' }),
  ),
  options: Schema.optionalKey(ModelOptionsSchema),
})

export type EmbedRequest = Schema.Schema.Type<typeof EmbedRequestSchema>

export const EmbedResponseSchema = Schema.Struct({
  model: Schema.optionalKey(
    Schema.String.annotate({ description: 'Model that produced the embeddings' }),
  ),
  embeddings: Schema.optionalKey(
    Schema.Array(Schema.Array(Schema.Number)).annotate({
      description: 'Array of vector embeddings',
    }),
  ),
  total_duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total time spent generating in nanoseconds',
    }),
  ),
  load_duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Load time in nanoseconds' }),
  ),
  prompt_eval_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of input tokens processed to generate embeddings',
    }),
  ),
})

export type EmbedResponse = Schema.Schema.Type<typeof EmbedResponseSchema>

export const CreateRequestSchema = Schema.Struct({
  model: Schema.String.annotate({ description: 'Name for the model to create' }),
  from: Schema.optionalKey(
    Schema.String.annotate({ description: 'Existing model to create from' }),
  ),
  template: Schema.optionalKey(
    Schema.String.annotate({ description: 'Prompt template to use for the model' }),
  ),
  renderer: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the renderer for the model' }),
  ),
  parser: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the parser for the model' }),
  ),
  files: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Source file names mapped to their SHA-256 digests. Split GGUF models must include each shard under its original split filename.',
    }),
  ),
  draft_files: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Draft source file names mapped to their SHA-256 digests',
    }),
  ),
  license: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Array(Schema.String)]).annotate({
      description: 'License string or list of licenses for the model',
    }),
  ),
  system: Schema.optionalKey(
    Schema.String.annotate({ description: 'System prompt to embed in the model' }),
  ),
  parameters: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Key-value parameters for the model' }),
  ),
  messages: Schema.optionalKey(
    Schema.Array(ChatMessageSchema).annotate({
      description: 'Message history to use for the model',
    }),
  ),
  quantize: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Quantization level to apply during import (e.g. `nvfp4`)',
    }),
  ),
  draft_quantize: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Quantization level to apply to draft weights during import',
    }),
  ),
  requires: Schema.optionalKey(
    Schema.String.annotate({ description: 'Minimum Ollama version required by the model' }),
  ),
  capabilities: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Capabilities to add without removing inherited or inferred capabilities (e.g. `decision` for compatible decision models)',
    }),
  ),
  stream: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Stream status updates',
  }),
})

export type CreateRequest = Schema.Schema.Type<typeof CreateRequestSchema>

export const CopyRequestSchema = Schema.Struct({
  source: Schema.String.annotate({ description: 'Existing model name to copy from' }),
  destination: Schema.String.annotate({ description: 'New model name to create' }),
})

export type CopyRequest = Schema.Schema.Type<typeof CopyRequestSchema>

export const DeleteRequestSchema = Schema.Struct({
  model: Schema.String.annotate({ description: 'Model name to delete' }),
})

export type DeleteRequest = Schema.Schema.Type<typeof DeleteRequestSchema>

export const PullRequestSchema = Schema.Struct({
  model: Schema.String.annotate({ description: 'Name of the model to download' }),
  insecure: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Allow downloading over insecure connections' }),
  ),
  stream: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Stream progress updates',
  }),
})

export type PullRequest = Schema.Schema.Type<typeof PullRequestSchema>

export const PushRequestSchema = Schema.Struct({
  model: Schema.String.annotate({ description: 'Name of the model to publish' }),
  insecure: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Allow publishing over insecure connections' }),
  ),
  stream: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Stream progress updates',
  }),
})

export type PushRequest = Schema.Schema.Type<typeof PushRequestSchema>

export const ShowRequestSchema = Schema.Struct({
  model: Schema.String.annotate({ description: 'Model name to show' }),
  verbose: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, includes large verbose fields in the response.',
    }),
  ),
})

export type ShowRequest = Schema.Schema.Type<typeof ShowRequestSchema>

export const ShowResponseSchema = Schema.Struct({
  thinking: Schema.optionalKey(ThinkingSchema),
  parameters: Schema.optionalKey(
    Schema.String.annotate({ description: 'Model parameter settings serialized as text' }),
  ),
  license: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'All license text for the model, with multiple licenses joined by newlines. Use `licenses` instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
  licenses: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'One entry per license layer, in manifest order (for example, a base model and a draft model from different publishers)',
    }),
  ),
  modified_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'Last modified timestamp in ISO 8601 format' }),
  ),
  details: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'High-level model details' }),
  ),
  template: Schema.optionalKey(
    Schema.String.annotate({ description: 'The template used by the model to render prompts' }),
  ),
  renderer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The effective chat renderer of the model (aliases resolved), when one is set',
    }),
  ),
  parser: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The output parser configured on the model, when one is set',
    }),
  ),
  template_source: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Where the chat prompt actually comes from; one of `renderer_parser`, `renderer`, `parser` (a Go renderer runs and any packaged template is inert), `harmony`, `go_template`, `gguf_chat_template` (the runner renders the GGUF's embedded jinja), or `none`",
    }),
  ),
  capabilities: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of supported features' }),
  ),
  model_info: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Additional model metadata' }),
  ),
})

export type ShowResponse = Schema.Schema.Type<typeof ShowResponseSchema>

export const ModelSummarySchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Model name' })),
  model: Schema.optionalKey(Schema.String.annotate({ description: 'Model name' })),
  remote_model: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the upstream model, if the model is remote' }),
  ),
  remote_host: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL of the upstream Ollama host, if the model is remote',
    }),
  ),
  modified_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'Last modified timestamp in ISO 8601 format' }),
  ),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total size of the model on disk in bytes',
    }),
  ),
  digest: Schema.optionalKey(
    Schema.String.annotate({ description: 'SHA256 digest identifier of the model contents' }),
  ),
  details: Schema.optionalKey(
    Schema.Struct({
      format: Schema.optionalKey(
        Schema.String.annotate({ description: 'Model file format (for example `gguf`)' }),
      ),
      family: Schema.optionalKey(
        Schema.String.annotate({ description: 'Primary model family (for example `llama`)' }),
      ),
      families: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'All families the model belongs to, when applicable',
        }),
      ),
      parameter_size: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Approximate parameter count label (for example `7B`, `13B`)',
        }),
      ),
      quantization_level: Schema.optionalKey(
        Schema.String.annotate({ description: 'Quantization level used (for example `Q4_0`)' }),
      ),
    }).annotate({ description: "Additional information about the model's format and family" }),
  ),
}).annotate({ description: 'Summary information for a locally available model' })

export type ModelSummary = Schema.Schema.Type<typeof ModelSummarySchema>

export const ListResponseSchema = Schema.Struct({
  models: Schema.optionalKey(Schema.Array(ModelSummarySchema)),
})

export type ListResponse = Schema.Schema.Type<typeof ListResponseSchema>

export const PsSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the running model' })),
  model: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the running model' })),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Size of the model in bytes' }),
  ),
  digest: Schema.optionalKey(Schema.String.annotate({ description: 'SHA256 digest of the model' })),
  details: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Model details such as format and family' }),
  ),
  expires_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time when the model will be unloaded' }),
  ),
  size_vram: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'VRAM usage in bytes' }),
  ),
  context_length: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Context length for the running model',
    }),
  ),
})

export type Ps = Schema.Schema.Type<typeof PsSchema>

export const PsResponseSchema = Schema.Struct({
  models: Schema.optionalKey(
    Schema.Array(PsSchema).annotate({ description: 'Currently running models' }),
  ),
})

export type PsResponse = Schema.Schema.Type<typeof PsResponseSchema>

export const WebSearchRequestSchema = Schema.Struct({
  query: Schema.String.annotate({ description: 'Search query string' }),
  max_results: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(10),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(5)))
    .annotate({ description: 'Maximum number of results to return' }),
})

export type WebSearchRequest = Schema.Schema.Type<typeof WebSearchRequestSchema>

export const WebSearchResultSchema = Schema.Struct({
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Page title of the result' })),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Resolved URL for the result',
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'Extracted text content snippet' }),
  ),
})

export type WebSearchResult = Schema.Schema.Type<typeof WebSearchResultSchema>

export const WebSearchResponseSchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Array(WebSearchResultSchema).annotate({
      description: 'Array of matching search results',
    }),
  ),
})

export type WebSearchResponse = Schema.Schema.Type<typeof WebSearchResponseSchema>

export const WebFetchRequestSchema = Schema.Struct({
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL to fetch',
  }),
})

export type WebFetchRequest = Schema.Schema.Type<typeof WebFetchRequestSchema>

export const WebFetchResponseSchema = Schema.Struct({
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the fetched page' })),
  content: Schema.optionalKey(Schema.String.annotate({ description: 'Extracted page content' })),
  links: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'Links found on the page',
    }),
  ),
})

export type WebFetchResponse = Schema.Schema.Type<typeof WebFetchResponseSchema>

export const VersionResponseSchema = Schema.Struct({
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Version of Ollama' })),
})

export type VersionResponse = Schema.Schema.Type<typeof VersionResponseSchema>

export const SystemOneContentSchema = Schema.Union([
  Schema.String.check(Schema.isPattern(/\S/)),
  Schema.Record(Schema.String, Schema.Unknown),
  Schema.Array(Schema.Unknown),
]).annotate({
  description:
    'A nonempty string, or an object or array serialized as JSON text. Not interpreted as chat messages or multimodal input.',
})

export type SystemOneContent = Schema.Schema.Type<typeof SystemOneContentSchema>

export const SystemOneChoiceQuestionSchema = Schema.Struct({
  type: Schema.Literal('choice'),
  instructions: SystemOneContentSchema,
  criteria: Schema.StructWithRest(Schema.Struct({}), [Schema.Record(Schema.String, Schema.Unknown)])
    .check(
      Schema.makeFilter((input) => Object.keys(input).length >= 2),
      Schema.makeFilter((input) => Object.keys(input).length <= 255),
      Schema.makeFilter((input) =>
        ((re) => Object.keys(input).every((key) => re.test(key)))(new RegExp('\\S')),
      ),
      Schema.makeFilter((input) =>
        Object.values(input).every((value) =>
          Schema.is(Schema.toEncoded(Schema.NullOr(Schema.String)))(value),
        ),
      ),
    )
    .annotate({
      description:
        "Option keys mapped to descriptions, or null for a bare label. Keys must not be blank; ties follow the model's option order. The option limit depends on the model.",
    }),
})

export type SystemOneChoiceQuestion = Schema.Schema.Type<typeof SystemOneChoiceQuestionSchema>

export const SystemOneNoulQuestionSchema = Schema.Struct({
  type: Schema.Literal('noul'),
  instructions: SystemOneContentSchema,
  criteria: Schema.optionalKey(
    Schema.StructWithRest(
      Schema.Struct({
        false: Schema.optionalKey(Schema.String),
        true: Schema.optionalKey(Schema.String),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['false', 'true'].includes(key)),
        ),
      )
      .annotate({
        description:
          'Optional descriptions for the two outcomes. Omitted entries use model-specific defaults.',
      }),
  ),
})

export type SystemOneNoulQuestion = Schema.Schema.Type<typeof SystemOneNoulQuestionSchema>

export const SystemOneScoreQuestionSchema = Schema.Struct({
  type: Schema.Literal('score'),
  instructions: SystemOneContentSchema,
  criteria: Schema.Array(Schema.String)
    .check(Schema.isMinLength(2), Schema.isMaxLength(10))
    .annotate({
      description:
        'Descriptions ordered from the lowest score (index 0) to the highest. Defines a scale from 0 to the number of criteria minus 1.',
    }),
})

export type SystemOneScoreQuestion = Schema.Schema.Type<typeof SystemOneScoreQuestionSchema>

export const SystemOneRequestSchema = Schema.Struct({
  model: Schema.String.check(Schema.isPattern(/\S/)).annotate({
    description: "Model trained for System One, such as nimble, or clef:cloud for Ollama's cloud.",
  }),
  state: SystemOneContentSchema,
  images: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Base64-encoded images shared by all questions, in request order. Requires a model with vision, such as Clef. Models with audio input also accept WAV clips here. URLs and data URLs are not supported.',
    }),
  ),
  questions: Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ])
    .check(
      Schema.makeFilter((input) => Object.keys(input).length >= 1),
      Schema.makeFilter((input) => Object.keys(input).length <= 64),
      Schema.makeFilter((input) =>
        ((re) => Object.keys(input).every((key) => re.test(key)))(new RegExp('\\S')),
      ),
      Schema.makeFilter((input) =>
        Object.values(input).every((value) =>
          Schema.is(
            Schema.toEncoded(
              Schema.Union([
                SystemOneChoiceQuestionSchema,
                SystemOneNoulQuestionSchema,
                SystemOneScoreQuestionSchema,
              ]),
            ),
          )(value),
        ),
      ),
    )
    .annotate({
      description:
        'Named questions about the shared state. Answers are not passed to later questions. Cloud models accept names of up to 100 ASCII letters, digits, `_`, `.`, or `-`.',
    }),
  keep_alive: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Number]).annotate({
      description:
        "How long to keep the model loaded after the request, as a duration string (such as 5m) or seconds. Zero unloads after the request; a negative value keeps it loaded. Defaults to the server's keep-alive setting (5m unless configured otherwise).",
    }),
  ),
})

export type SystemOneRequest = Schema.Schema.Type<typeof SystemOneRequestSchema>

export const SystemOneProbabilitiesSchema = Schema.Record(
  Schema.String,
  Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
).annotate({
  description:
    'Probabilities normalized over the supplied candidates, summing to 1 subject to floating-point precision.',
})

export type SystemOneProbabilities = Schema.Schema.Type<typeof SystemOneProbabilitiesSchema>

export const SystemOneConfidenceSchema = Schema.Number.check(
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(1),
).annotate({
  description:
    'Distribution concentration, calculated as 1 - H(p) / ln(N), where H(p) is entropy and N is the candidate count. Zero means uniform probabilities; values near 1 mean one candidate dominates. Not calibrated correctness.',
})

export type SystemOneConfidence = Schema.Schema.Type<typeof SystemOneConfidenceSchema>

export const SystemOneChoiceAnswerSchema = Schema.Struct({
  type: Schema.Literal('choice'),
  choice: Schema.String.annotate({
    description: "Option key with the highest probability. Ties follow the model's option order.",
  }),
  probabilities: SystemOneProbabilitiesSchema,
  confidence: SystemOneConfidenceSchema,
})

export type SystemOneChoiceAnswer = Schema.Schema.Type<typeof SystemOneChoiceAnswerSchema>

export const SystemOneNoulAnswerSchema = Schema.Struct({
  type: Schema.Literal('noul'),
  noul: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(1),
  ).annotate({
    description:
      'Probability of true among the false and true candidates. This is a number, not a Boolean.',
  }),
})

export type SystemOneNoulAnswer = Schema.Schema.Type<typeof SystemOneNoulAnswerSchema>

export const SystemOneScoreAnswerSchema = Schema.Struct({
  type: Schema.Literal('score'),
  score: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(9),
  ).annotate({
    description:
      'Probability-weighted average of the zero-based criterion indices, from 0 to the number of criteria minus 1. Not rounded to a level or normalized to 0–1.',
  }),
  legend: Schema.Record(Schema.String, Schema.String).annotate({
    description: 'Zero-based indices as string keys mapped to the criterion descriptions.',
  }),
  probabilities: SystemOneProbabilitiesSchema.annotate({
    description: 'Probabilities keyed by zero-based criterion indices as strings.',
  }),
  confidence: SystemOneConfidenceSchema,
})

export type SystemOneScoreAnswer = Schema.Schema.Type<typeof SystemOneScoreAnswerSchema>

export const SystemOneResponseSchema = Schema.Struct({
  model: Schema.String.annotate({ description: 'Model name from the request.' }),
  answers: Schema.Record(
    Schema.String,
    Schema.Union([
      SystemOneChoiceAnswerSchema,
      SystemOneNoulAnswerSchema,
      SystemOneScoreAnswerSchema,
    ]),
  ).annotate({ description: 'Answers keyed by the question names in the request.' }),
  usage: Schema.Struct({
    input_tokens: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description:
        'Total evaluated input tokens, including image positions. Shared context is counted again when the model scores questions separately.',
    }),
    output_tokens: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description:
        'Tokens generated internally for scoring, including prefix preparation and retries. May exceed the question count; not the length of the JSON response.',
    }),
  }),
})

export type SystemOneResponse = Schema.Schema.Type<typeof SystemOneResponseSchema>

export const UsageMetricsSchema = Schema.Struct({
  request_count: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Number of recorded requests.',
  }),
  usage_usd: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Total value of the requests in USD, including usage covered by your plan and usage paid from purchased credits.',
    }),
  ),
  input_tokens: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Recorded input tokens, including cached input tokens.',
    }),
  ),
  cached_input_tokens: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Recorded input tokens read from cache, already included in input_tokens.',
    }),
  ),
  output_tokens: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Recorded output tokens.' }),
  ),
})

export type UsageMetrics = Schema.Schema.Type<typeof UsageMetricsSchema>

export const UsageGroupSchema = (() => {
  const M0 = UsageMetricsSchema
  const M1 = Schema.Struct({ model: Schema.String.annotate({ description: 'Model name.' }) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type UsageGroup = Schema.Schema.Type<typeof UsageGroupSchema>

export const UsageSummarySchema = (() => {
  const M0 = UsageMetricsSchema
  const M1 = Schema.Struct({
    groups: Schema.optionalKey(
      Schema.Array(UsageGroupSchema).annotate({
        description:
          'Present when group_by is requested. Currently returns up to 10 groups selected across the entire range, ranked by usage_usd or by request_count when the range includes legacy requests. Groups use the same order in every bucket; groups without requests in a bucket are omitted.',
      }),
    ),
    remainder: Schema.optionalKey(
      UsageMetricsSchema.annotate({
        description:
          'Combined usage from groups outside the current limit. Omitted when there are no requests from additional groups.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type UsageSummary = Schema.Schema.Type<typeof UsageSummarySchema>

export const UsageBucketSchema = (() => {
  const M0 = UsageSummarySchema
  const M1 = Schema.Struct({
    from: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Start of the bucket in UTC, inclusive.' }),
    until: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'End of the bucket in UTC, exclusive.' }),
    partial: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Present and true for the current hour or day, which is still in progress.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type UsageBucket = Schema.Schema.Type<typeof UsageBucketSchema>

export const UsageResponseSchema = Schema.Struct({
  range: Schema.Literals(['24h', '7d', '30d']).annotate({ description: 'Selected time range.' }),
  scope: Schema.Literals(['self', 'team']).annotate({ description: 'Selected usage scope.' }),
  granularity: Schema.Literals(['hour', 'day']).annotate({
    description: 'Set automatically: hour for 24h, day for 7d and 30d.',
  }),
  group_by: Schema.optionalKey(
    Schema.Literal('model').annotate({
      description: 'Selected grouping. Present when group_by is requested.',
    }),
  ),
  from: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Start of the range in UTC, inclusive.' }),
  until: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'End of the range in UTC, exclusive.' }),
  totals: UsageSummarySchema.annotate({
    description: 'Usage across the entire range, including groups in the remainder.',
  }),
  buckets: Schema.Array(UsageBucketSchema).annotate({
    description: 'Usage in chronological order, including buckets with no recorded requests.',
  }),
})

export type UsageResponse = Schema.Schema.Type<typeof UsageResponseSchema>

export const IncludedBalanceSchema = Schema.Struct({
  balance_usd: Schema.Number.annotate({ description: 'Remaining included credits in USD.' }),
  allowance_usd: Schema.Number.annotate({
    description: 'Included credits available for the full period in USD.',
  }),
  period: Schema.Struct({
    from: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Start of the included period in UTC, inclusive.' }),
    until: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'End of the included period in UTC, exclusive.' }),
  }),
})

export type IncludedBalance = Schema.Schema.Type<typeof IncludedBalanceSchema>

export const LegacyBalanceLimitSchema = Schema.Struct({
  remaining_percent: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(100),
  ).annotate({ description: 'Percentage of the limit remaining.' }),
  resets_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Next reset time in UTC.' }),
})

export type LegacyBalanceLimit = Schema.Schema.Type<typeof LegacyBalanceLimitSchema>

export const LegacyIncludedBalanceSchema = Schema.Struct({
  session: LegacyBalanceLimitSchema,
  weekly: LegacyBalanceLimitSchema,
})

export type LegacyIncludedBalance = Schema.Schema.Type<typeof LegacyIncludedBalanceSchema>

export const BalanceResponseSchema = Schema.Struct({
  included: Schema.Union([IncludedBalanceSchema, LegacyIncludedBalanceSchema]),
  purchased: Schema.Struct({
    balance_usd: Schema.Number.annotate({
      description: 'Remaining unexpired purchased credits in USD.',
    }),
  }),
})

export type BalanceResponse = Schema.Schema.Type<typeof BalanceResponseSchema>

export const ErrorResponseSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({ description: 'Error message describing what went wrong' }),
  ),
})

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const DigestParamParamsSchema = Schema.String

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'API Key' }

export const postV1SystemoneHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SystemOneRequestSchema),
  response: Schema.toStandardSchemaV1(SystemOneResponseSchema),
})

export const postApiGenerateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(GenerateRequestSchema),
  response: Schema.toStandardSchemaV1(GenerateResponseSchema),
})

export const postApiChatHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ChatRequestSchema),
  response: Schema.toStandardSchemaV1(ChatResponseSchema),
})

export const postApiEmbedHandler = defineHandler({
  json: Schema.toStandardSchemaV1(EmbedRequestSchema),
  response: Schema.toStandardSchemaV1(EmbedResponseSchema),
})

export const getApiTagsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ListResponseSchema),
})

export const getApiPsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PsResponseSchema),
})

export const postApiShowHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ShowRequestSchema),
  response: Schema.toStandardSchemaV1(ShowResponseSchema),
})

export const postApiCreateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateRequestSchema),
  response: Schema.toStandardSchemaV1(StatusResponseSchema),
})

export const postApiBlobsDigestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ digest: Schema.String })),
})

export const headApiBlobsDigestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ digest: Schema.String })),
})

export const postApiCopyHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CopyRequestSchema),
  response: Schema.toStandardSchemaV1(StatusResponseSchema),
})

export const postApiPullHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PullRequestSchema),
  response: Schema.toStandardSchemaV1(StatusResponseSchema),
})

export const postApiPushHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PushRequestSchema),
  response: Schema.toStandardSchemaV1(StatusResponseSchema),
})

export const deleteApiDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DeleteRequestSchema),
})

export const getApiVersionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(VersionResponseSchema),
})

export const getApiUsageHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      range: Schema.Literals(['24h', '7d', '30d']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('7d')),
      ),
      scope: Schema.Literals(['self', 'team']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('self')),
      ),
      group_by: Schema.optionalKey(Schema.Literal('model')),
    }),
  ),
  response: Schema.toStandardSchemaV1(UsageResponseSchema),
})

export const getApiBalanceHandler = defineHandler({
  response: Schema.toStandardSchemaV1(BalanceResponseSchema),
})
