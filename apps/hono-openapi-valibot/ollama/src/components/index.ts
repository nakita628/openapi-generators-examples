import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ModelOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        seed: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Random seed used for reproducible outputs'),
        ),
        temperature: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Controls randomness in generation (higher = more random)'),
        ),
        top_k: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Limits next token selection to the K most likely'),
        ),
        top_p: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Cumulative probability threshold for nucleus sampling'),
        ),
        min_p: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Minimum probability threshold for token selection'),
        ),
        stop: v.pipe(
          v.union([v.string(), v.array(v.string())]),
          v.description('Stop sequences that will halt generation'),
        ),
        num_ctx: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Context length size (number of tokens)'),
        ),
        num_predict: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Maximum number of tokens to generate'),
        ),
      }),
    ),
    v.description('Runtime options that control text generation'),
  ),
  v.metadata({ ref: 'ModelOptions' }),
)

export type ModelOptions = v.InferOutput<typeof ModelOptionsSchema>

export const ThinkValueSchema = v.pipe(
  v.pipe(
    v.union([v.boolean(), v.string(), v.null()]),
    v.description(
      "Controls a model's thinking output. Use `/api/show` to discover the supported values and default for the selected model. `true` requests thinking, `false` requests no thinking output, and `null` uses the model default. String values are model-defined; supported names must match `/api/show` exactly. Numbers are not supported.",
    ),
  ),
  v.metadata({ ref: 'ThinkValue' }),
)

export type ThinkValue = v.InferOutput<typeof ThinkValueSchema>

export const GenerateRequestSchema = v.pipe(
  v.object({
    model: v.pipe(v.string(), v.description('Model name')),
    prompt: v.optional(
      v.pipe(v.string(), v.description('Text for the model to generate a response from')),
    ),
    suffix: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Used for fill-in-the-middle models, text that appears after the user prompt and before the model response',
        ),
      ),
    ),
    images: v.optional(
      v.array(
        v.pipe(
          v.string(),
          v.description('Base64-encoded images for models that support image input'),
        ),
      ),
    ),
    format: v.optional(
      v.pipe(
        v.union([v.string(), v.object({})]),
        v.description(
          'Structured output format for the model to generate a response from. Supports either the string `"json"` or a JSON schema object.',
        ),
      ),
    ),
    system: v.optional(
      v.pipe(v.string(), v.description('System prompt for the model to generate a response from')),
    ),
    stream: v.pipe(
      v.optional(v.boolean(), true),
      v.description('When true, returns a stream of partial responses'),
    ),
    think: v.optional(ThinkValueSchema),
    raw: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When true, returns the raw response from the model without any prompt templating',
        ),
      ),
    ),
    keep_alive: v.optional(
      v.pipe(
        v.union([v.string(), v.number()]),
        v.description('Model keep-alive duration (for example `5m` or `0` to unload immediately)'),
      ),
    ),
    options: v.optional(ModelOptionsSchema),
    logprobs: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether to return log probabilities of the output tokens'),
      ),
    ),
    top_logprobs: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Number of most likely tokens to return at each token position when logprobs are enabled',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'GenerateRequest' }),
)

export type GenerateRequest = v.InferOutput<typeof GenerateRequestSchema>

export const TokenLogprobSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        token: v.pipe(v.string(), v.description('The text representation of the token')),
        logprob: v.pipe(v.number(), v.description('The log probability of this token')),
        bytes: v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('The raw byte representation of the token'),
        ),
      }),
    ),
    v.description('Log probability information for a single token alternative'),
  ),
  v.metadata({ ref: 'TokenLogprob' }),
)

export type TokenLogprob = v.InferOutput<typeof TokenLogprobSchema>

export const LogprobSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        token: v.pipe(v.string(), v.description('The text representation of the token')),
        logprob: v.pipe(v.number(), v.description('The log probability of this token')),
        bytes: v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('The raw byte representation of the token'),
        ),
        top_logprobs: v.pipe(
          v.array(TokenLogprobSchema),
          v.description('Most likely tokens and their log probabilities at this position'),
        ),
      }),
    ),
    v.description('Log probability information for a generated token'),
  ),
  v.metadata({ ref: 'Logprob' }),
)

export type Logprob = v.InferOutput<typeof LogprobSchema>

export const GenerateResponseSchema = v.pipe(
  v.partial(
    v.object({
      model: v.pipe(v.string(), v.description('Model name')),
      created_at: v.pipe(v.string(), v.description('ISO 8601 timestamp of response creation')),
      response: v.pipe(v.string(), v.description("The model's generated text response")),
      thinking: v.pipe(v.string(), v.description("The model's generated thinking output")),
      done: v.pipe(v.boolean(), v.description('Indicates whether generation has finished')),
      done_reason: v.pipe(v.string(), v.description('Reason the generation stopped')),
      total_duration: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Time spent generating the response in nanoseconds'),
      ),
      load_duration: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Time spent loading the model in nanoseconds'),
      ),
      prompt_eval_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of input tokens in the prompt'),
      ),
      prompt_eval_cached_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of prompt tokens read from the cache'),
      ),
      prompt_eval_duration: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Time spent evaluating uncached prompt tokens in nanoseconds'),
      ),
      eval_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of output tokens generated in the response'),
      ),
      eval_duration: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Time spent generating tokens in nanoseconds'),
      ),
      logprobs: v.pipe(
        v.array(LogprobSchema),
        v.description(
          'Log probability information for the generated tokens when logprobs are enabled',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'GenerateResponse' }),
)

export type GenerateResponse = v.InferOutput<typeof GenerateResponseSchema>

export const GenerateStreamEventSchema = v.pipe(
  v.partial(
    v.object({
      model: v.pipe(v.string(), v.description('Model name')),
      created_at: v.pipe(v.string(), v.description('ISO 8601 timestamp of response creation')),
      response: v.pipe(
        v.string(),
        v.description("The model's generated text response for this chunk"),
      ),
      thinking: v.pipe(
        v.string(),
        v.description("The model's generated thinking output for this chunk"),
      ),
      done: v.pipe(v.boolean(), v.description('Indicates whether the stream has finished')),
      done_reason: v.pipe(v.string(), v.description('Reason streaming finished')),
      total_duration: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Time spent generating the response in nanoseconds'),
      ),
      load_duration: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Time spent loading the model in nanoseconds'),
      ),
      prompt_eval_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of input tokens in the prompt'),
      ),
      prompt_eval_cached_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of prompt tokens read from the cache'),
      ),
      prompt_eval_duration: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Time spent evaluating uncached prompt tokens in nanoseconds'),
      ),
      eval_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of output tokens generated in the response'),
      ),
      eval_duration: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Time spent generating tokens in nanoseconds'),
      ),
    }),
  ),
  v.metadata({ ref: 'GenerateStreamEvent' }),
)

export type GenerateStreamEvent = v.InferOutput<typeof GenerateStreamEventSchema>

export const ToolCallSchema = v.pipe(
  v.partial(
    v.object({
      function: v.object({
        name: v.pipe(v.string(), v.description('Name of the function to call')),
        description: v.optional(v.pipe(v.string(), v.description('What the function does'))),
        arguments: v.optional(
          v.pipe(v.object({}), v.description('JSON object of arguments to pass to the function')),
        ),
      }),
    }),
  ),
  v.metadata({ ref: 'ToolCall' }),
)

export type ToolCall = v.InferOutput<typeof ToolCallSchema>

export const ChatMessageSchema = v.pipe(
  v.object({
    role: v.pipe(
      v.picklist(['system', 'user', 'assistant', 'tool']),
      v.description('Author of the message.'),
    ),
    content: v.pipe(v.string(), v.description('Message text content')),
    images: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.description('Base64-encoded image content'))),
        v.description('Optional list of inline images for multimodal models'),
      ),
    ),
    tool_calls: v.optional(
      v.pipe(v.array(ToolCallSchema), v.description('Tool call requests produced by the model')),
    ),
  }),
  v.metadata({ ref: 'ChatMessage' }),
)

export type ChatMessage = v.InferOutput<typeof ChatMessageSchema>

export const ToolDefinitionSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('function'), v.description('Type of tool (always `function`)')),
    function: v.object({
      name: v.pipe(v.string(), v.description('Function name exposed to the model')),
      description: v.optional(
        v.pipe(v.string(), v.description('Human-readable description of the function')),
      ),
      parameters: v.pipe(v.object({}), v.description('JSON Schema for the function parameters')),
    }),
  }),
  v.metadata({ ref: 'ToolDefinition' }),
)

export type ToolDefinition = v.InferOutput<typeof ToolDefinitionSchema>

export const ChatRequestSchema = v.pipe(
  v.object({
    model: v.pipe(v.string(), v.description('Model name')),
    messages: v.pipe(
      v.array(ChatMessageSchema),
      v.description('Chat history as an array of message objects (each with a role and content)'),
    ),
    tools: v.optional(
      v.pipe(
        v.array(ToolDefinitionSchema),
        v.description('Optional list of function tools the model may call during the chat'),
      ),
    ),
    format: v.optional(
      v.pipe(
        v.union([v.literal('json'), v.object({})]),
        v.description('Format to return a response in. Can be `json` or a JSON schema'),
      ),
    ),
    options: v.optional(ModelOptionsSchema),
    stream: v.optional(v.boolean(), true),
    think: v.optional(ThinkValueSchema),
    keep_alive: v.optional(
      v.pipe(
        v.union([v.string(), v.number()]),
        v.description('Model keep-alive duration (for example `5m` or `0` to unload immediately)'),
      ),
    ),
    logprobs: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether to return log probabilities of the output tokens'),
      ),
    ),
    top_logprobs: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Number of most likely tokens to return at each token position when logprobs are enabled',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'ChatRequest' }),
)

export type ChatRequest = v.InferOutput<typeof ChatRequestSchema>

export const ChatResponseSchema = v.pipe(
  v.partial(
    v.object({
      model: v.pipe(v.string(), v.description('Model name used to generate this message')),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of response creation (ISO 8601)'),
      ),
      message: v.partial(
        v.object({
          role: v.pipe(
            v.literal('assistant'),
            v.description('Always `assistant` for model responses'),
          ),
          content: v.pipe(v.string(), v.description('Assistant message text')),
          thinking: v.pipe(
            v.string(),
            v.description('Optional deliberate thinking trace when `think` is enabled'),
          ),
          tool_calls: v.pipe(
            v.array(ToolCallSchema),
            v.description('Tool calls requested by the assistant'),
          ),
          images: v.pipe(
            v.array(v.string()),
            v.description('Optional base64-encoded images in the response'),
          ),
        }),
      ),
      done: v.pipe(v.boolean(), v.description('Indicates whether the chat response has finished')),
      done_reason: v.pipe(v.string(), v.description('Reason the response finished')),
      total_duration: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total time spent generating in nanoseconds'),
      ),
      load_duration: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Time spent loading the model in nanoseconds'),
      ),
      prompt_eval_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of tokens in the prompt'),
      ),
      prompt_eval_cached_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of prompt tokens read from the cache'),
      ),
      prompt_eval_duration: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Time spent evaluating uncached prompt tokens in nanoseconds'),
      ),
      eval_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of tokens generated in the response'),
      ),
      eval_duration: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Time spent generating tokens in nanoseconds'),
      ),
      logprobs: v.pipe(
        v.array(LogprobSchema),
        v.description(
          'Log probability information for the generated tokens when logprobs are enabled',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ChatResponse' }),
)

export type ChatResponse = v.InferOutput<typeof ChatResponseSchema>

export const ChatStreamEventSchema = v.pipe(
  v.partial(
    v.object({
      model: v.pipe(v.string(), v.description('Model name used for this stream event')),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When this chunk was created (ISO 8601)'),
      ),
      message: v.partial(
        v.object({
          role: v.pipe(v.string(), v.description('Role of the message for this chunk')),
          content: v.pipe(v.string(), v.description('Partial assistant message text')),
          thinking: v.pipe(
            v.string(),
            v.description('Partial thinking text when `think` is enabled'),
          ),
          tool_calls: v.pipe(v.array(ToolCallSchema), v.description('Partial tool calls, if any')),
          images: v.pipe(
            v.array(v.string()),
            v.description('Partial base64-encoded images, when present'),
          ),
        }),
      ),
      done: v.pipe(v.boolean(), v.description('True for the final event in the stream')),
    }),
  ),
  v.metadata({ ref: 'ChatStreamEvent' }),
)

export type ChatStreamEvent = v.InferOutput<typeof ChatStreamEventSchema>

export const ThinkingSchema = v.pipe(
  v.pipe(
    v.object({
      values: v.pipe(
        v.array(v.union([v.boolean(), v.string()])),
        v.description(
          "Values explicitly supported by the model's `think` request field. Booleans represent on/off controls and strings represent model-defined levels. An array containing only `false` identifies a model without thinking support.",
        ),
      ),
      default: v.pipe(
        v.union([v.boolean(), v.string()]),
        v.description(
          'Value used when `think` is not set. For models that use this metadata for named thinking levels, unsupported names resolve to this default.',
        ),
      ),
    }),
    v.description(
      'Thinking controls advertised by a model. Models without thinking metadata omit this field.',
    ),
  ),
  v.metadata({ ref: 'Thinking' }),
)

export type Thinking = v.InferOutput<typeof ThinkingSchema>

export const StatusEventSchema = v.pipe(
  v.partial(
    v.object({
      status: v.pipe(v.string(), v.description('Human-readable status message')),
      digest: v.pipe(
        v.string(),
        v.description('Content digest associated with the status, if applicable'),
      ),
      total: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of bytes expected for the operation'),
      ),
      completed: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of bytes transferred so far'),
      ),
    }),
  ),
  v.metadata({ ref: 'StatusEvent' }),
)

export type StatusEvent = v.InferOutput<typeof StatusEventSchema>

export const StatusResponseSchema = v.pipe(
  v.partial(v.object({ status: v.pipe(v.string(), v.description('Current status message')) })),
  v.metadata({ ref: 'StatusResponse' }),
)

export type StatusResponse = v.InferOutput<typeof StatusResponseSchema>

export const EmbedRequestSchema = v.pipe(
  v.object({
    model: v.pipe(v.string(), v.description('Model name')),
    input: v.pipe(
      v.union([v.string(), v.array(v.string())]),
      v.description('Text or array of texts to generate embeddings for'),
    ),
    truncate: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'If true, truncate inputs that exceed the context window. If false, returns an error.',
      ),
    ),
    dimensions: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of dimensions to generate embeddings for'),
      ),
    ),
    keep_alive: v.optional(v.pipe(v.string(), v.description('Model keep-alive duration'))),
    options: v.optional(ModelOptionsSchema),
  }),
  v.metadata({ ref: 'EmbedRequest' }),
)

export type EmbedRequest = v.InferOutput<typeof EmbedRequestSchema>

export const EmbedResponseSchema = v.pipe(
  v.partial(
    v.object({
      model: v.pipe(v.string(), v.description('Model that produced the embeddings')),
      embeddings: v.pipe(v.array(v.array(v.number())), v.description('Array of vector embeddings')),
      total_duration: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total time spent generating in nanoseconds'),
      ),
      load_duration: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Load time in nanoseconds'),
      ),
      prompt_eval_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of input tokens processed to generate embeddings'),
      ),
    }),
  ),
  v.metadata({ ref: 'EmbedResponse' }),
)

export type EmbedResponse = v.InferOutput<typeof EmbedResponseSchema>

export const CreateRequestSchema = v.pipe(
  v.object({
    model: v.pipe(v.string(), v.description('Name for the model to create')),
    from: v.optional(v.pipe(v.string(), v.description('Existing model to create from'))),
    template: v.optional(v.pipe(v.string(), v.description('Prompt template to use for the model'))),
    renderer: v.optional(v.pipe(v.string(), v.description('Name of the renderer for the model'))),
    parser: v.optional(v.pipe(v.string(), v.description('Name of the parser for the model'))),
    files: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Source file names mapped to their SHA-256 digests. Split GGUF models must include each shard under its original split filename.',
        ),
      ),
    ),
    draft_files: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description('Draft source file names mapped to their SHA-256 digests'),
      ),
    ),
    license: v.optional(
      v.pipe(
        v.union([v.string(), v.array(v.string())]),
        v.description('License string or list of licenses for the model'),
      ),
    ),
    system: v.optional(v.pipe(v.string(), v.description('System prompt to embed in the model'))),
    parameters: v.optional(
      v.pipe(v.object({}), v.description('Key-value parameters for the model')),
    ),
    messages: v.optional(
      v.pipe(v.array(ChatMessageSchema), v.description('Message history to use for the model')),
    ),
    quantize: v.optional(
      v.pipe(v.string(), v.description('Quantization level to apply during import (e.g. `nvfp4`)')),
    ),
    draft_quantize: v.optional(
      v.pipe(
        v.string(),
        v.description('Quantization level to apply to draft weights during import'),
      ),
    ),
    requires: v.optional(
      v.pipe(v.string(), v.description('Minimum Ollama version required by the model')),
    ),
    capabilities: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Capabilities to add without removing inherited or inferred capabilities (e.g. `decision` for compatible decision models)',
        ),
      ),
    ),
    stream: v.pipe(v.optional(v.boolean(), true), v.description('Stream status updates')),
  }),
  v.metadata({ ref: 'CreateRequest' }),
)

export type CreateRequest = v.InferOutput<typeof CreateRequestSchema>

export const CopyRequestSchema = v.pipe(
  v.object({
    source: v.pipe(v.string(), v.description('Existing model name to copy from')),
    destination: v.pipe(v.string(), v.description('New model name to create')),
  }),
  v.metadata({ ref: 'CopyRequest' }),
)

export type CopyRequest = v.InferOutput<typeof CopyRequestSchema>

export const DeleteRequestSchema = v.pipe(
  v.object({ model: v.pipe(v.string(), v.description('Model name to delete')) }),
  v.metadata({ ref: 'DeleteRequest' }),
)

export type DeleteRequest = v.InferOutput<typeof DeleteRequestSchema>

export const PullRequestSchema = v.pipe(
  v.object({
    model: v.pipe(v.string(), v.description('Name of the model to download')),
    insecure: v.optional(
      v.pipe(v.boolean(), v.description('Allow downloading over insecure connections')),
    ),
    stream: v.pipe(v.optional(v.boolean(), true), v.description('Stream progress updates')),
  }),
  v.metadata({ ref: 'PullRequest' }),
)

export type PullRequest = v.InferOutput<typeof PullRequestSchema>

export const PushRequestSchema = v.pipe(
  v.object({
    model: v.pipe(v.string(), v.description('Name of the model to publish')),
    insecure: v.optional(
      v.pipe(v.boolean(), v.description('Allow publishing over insecure connections')),
    ),
    stream: v.pipe(v.optional(v.boolean(), true), v.description('Stream progress updates')),
  }),
  v.metadata({ ref: 'PushRequest' }),
)

export type PushRequest = v.InferOutput<typeof PushRequestSchema>

export const ShowRequestSchema = v.pipe(
  v.object({
    model: v.pipe(v.string(), v.description('Model name to show')),
    verbose: v.optional(
      v.pipe(v.boolean(), v.description('If true, includes large verbose fields in the response.')),
    ),
  }),
  v.metadata({ ref: 'ShowRequest' }),
)

export type ShowRequest = v.InferOutput<typeof ShowRequestSchema>

export const ShowResponseSchema = v.pipe(
  v.partial(
    v.object({
      thinking: ThinkingSchema,
      parameters: v.pipe(v.string(), v.description('Model parameter settings serialized as text')),
      license: v.pipe(
        v.string(),
        v.description(
          'All license text for the model, with multiple licenses joined by newlines. Use `licenses` instead.',
        ),
        v.metadata({ deprecated: true }),
      ),
      licenses: v.pipe(
        v.array(v.string()),
        v.description(
          'One entry per license layer, in manifest order (for example, a base model and a draft model from different publishers)',
        ),
      ),
      modified_at: v.pipe(v.string(), v.description('Last modified timestamp in ISO 8601 format')),
      details: v.pipe(v.object({}), v.description('High-level model details')),
      template: v.pipe(
        v.string(),
        v.description('The template used by the model to render prompts'),
      ),
      renderer: v.pipe(
        v.string(),
        v.description(
          'The effective chat renderer of the model (aliases resolved), when one is set',
        ),
      ),
      parser: v.pipe(
        v.string(),
        v.description('The output parser configured on the model, when one is set'),
      ),
      template_source: v.pipe(
        v.string(),
        v.description(
          "Where the chat prompt actually comes from; one of `renderer_parser`, `renderer`, `parser` (a Go renderer runs and any packaged template is inert), `harmony`, `go_template`, `gguf_chat_template` (the runner renders the GGUF's embedded jinja), or `none`",
        ),
      ),
      capabilities: v.pipe(v.array(v.string()), v.description('List of supported features')),
      model_info: v.pipe(v.object({}), v.description('Additional model metadata')),
    }),
  ),
  v.metadata({ ref: 'ShowResponse' }),
)

export type ShowResponse = v.InferOutput<typeof ShowResponseSchema>

export const ModelSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('Model name')),
        model: v.pipe(v.string(), v.description('Model name')),
        remote_model: v.pipe(
          v.string(),
          v.description('Name of the upstream model, if the model is remote'),
        ),
        remote_host: v.pipe(
          v.string(),
          v.description('URL of the upstream Ollama host, if the model is remote'),
        ),
        modified_at: v.pipe(
          v.string(),
          v.description('Last modified timestamp in ISO 8601 format'),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Total size of the model on disk in bytes'),
        ),
        digest: v.pipe(v.string(), v.description('SHA256 digest identifier of the model contents')),
        details: v.pipe(
          v.partial(
            v.object({
              format: v.pipe(v.string(), v.description('Model file format (for example `gguf`)')),
              family: v.pipe(
                v.string(),
                v.description('Primary model family (for example `llama`)'),
              ),
              families: v.pipe(
                v.array(v.string()),
                v.description('All families the model belongs to, when applicable'),
              ),
              parameter_size: v.pipe(
                v.string(),
                v.description('Approximate parameter count label (for example `7B`, `13B`)'),
              ),
              quantization_level: v.pipe(
                v.string(),
                v.description('Quantization level used (for example `Q4_0`)'),
              ),
            }),
          ),
          v.description("Additional information about the model's format and family"),
        ),
      }),
    ),
    v.description('Summary information for a locally available model'),
  ),
  v.metadata({ ref: 'ModelSummary' }),
)

export type ModelSummary = v.InferOutput<typeof ModelSummarySchema>

export const ListResponseSchema = v.pipe(
  v.partial(v.object({ models: v.array(ModelSummarySchema) })),
  v.metadata({ ref: 'ListResponse' }),
)

export type ListResponse = v.InferOutput<typeof ListResponseSchema>

export const PsSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Name of the running model')),
      model: v.pipe(v.string(), v.description('Name of the running model')),
      size: v.pipe(v.pipe(v.number(), v.integer()), v.description('Size of the model in bytes')),
      digest: v.pipe(v.string(), v.description('SHA256 digest of the model')),
      details: v.pipe(v.object({}), v.description('Model details such as format and family')),
      expires_at: v.pipe(v.string(), v.description('Time when the model will be unloaded')),
      size_vram: v.pipe(v.pipe(v.number(), v.integer()), v.description('VRAM usage in bytes')),
      context_length: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Context length for the running model'),
      ),
    }),
  ),
  v.metadata({ ref: 'Ps' }),
)

export type Ps = v.InferOutput<typeof PsSchema>

export const PsResponseSchema = v.pipe(
  v.partial(
    v.object({ models: v.pipe(v.array(PsSchema), v.description('Currently running models')) }),
  ),
  v.metadata({ ref: 'PsResponse' }),
)

export type PsResponse = v.InferOutput<typeof PsResponseSchema>

export const WebSearchRequestSchema = v.pipe(
  v.object({
    query: v.pipe(v.string(), v.description('Search query string')),
    max_results: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)), 5),
      v.description('Maximum number of results to return'),
    ),
  }),
  v.metadata({ ref: 'WebSearchRequest' }),
)

export type WebSearchRequest = v.InferOutput<typeof WebSearchRequestSchema>

export const WebSearchResultSchema = v.pipe(
  v.partial(
    v.object({
      title: v.pipe(v.string(), v.description('Page title of the result')),
      url: v.pipe(v.pipe(v.string(), v.url()), v.description('Resolved URL for the result')),
      content: v.pipe(v.string(), v.description('Extracted text content snippet')),
    }),
  ),
  v.metadata({ ref: 'WebSearchResult' }),
)

export type WebSearchResult = v.InferOutput<typeof WebSearchResultSchema>

export const WebSearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      results: v.pipe(
        v.array(WebSearchResultSchema),
        v.description('Array of matching search results'),
      ),
    }),
  ),
  v.metadata({ ref: 'WebSearchResponse' }),
)

export type WebSearchResponse = v.InferOutput<typeof WebSearchResponseSchema>

export const WebFetchRequestSchema = v.pipe(
  v.object({ url: v.pipe(v.pipe(v.string(), v.url()), v.description('The URL to fetch')) }),
  v.metadata({ ref: 'WebFetchRequest' }),
)

export type WebFetchRequest = v.InferOutput<typeof WebFetchRequestSchema>

export const WebFetchResponseSchema = v.pipe(
  v.partial(
    v.object({
      title: v.pipe(v.string(), v.description('Title of the fetched page')),
      content: v.pipe(v.string(), v.description('Extracted page content')),
      links: v.pipe(v.array(v.pipe(v.string(), v.url())), v.description('Links found on the page')),
    }),
  ),
  v.metadata({ ref: 'WebFetchResponse' }),
)

export type WebFetchResponse = v.InferOutput<typeof WebFetchResponseSchema>

export const VersionResponseSchema = v.pipe(
  v.partial(v.object({ version: v.pipe(v.string(), v.description('Version of Ollama')) })),
  v.metadata({ ref: 'VersionResponse' }),
)

export type VersionResponse = v.InferOutput<typeof VersionResponseSchema>

export const SystemOneContentSchema = v.pipe(
  v.pipe(
    v.union([v.pipe(v.string(), v.regex(/\S/)), v.looseObject({}), v.array(v.any())]),
    v.description(
      'A nonempty string, or an object or array serialized as JSON text. Not interpreted as chat messages or multimodal input.',
    ),
  ),
  v.metadata({ ref: 'SystemOneContent' }),
)

export type SystemOneContent = v.InferOutput<typeof SystemOneContentSchema>

export const SystemOneChoiceQuestionSchema = v.pipe(
  v.object({
    type: v.literal('choice'),
    instructions: SystemOneContentSchema,
    criteria: v.pipe(
      v.pipe(
        v.partial(v.looseObject({})),
        v.check((input) => Object.keys(input).length >= 2),
        v.check((input) => Object.keys(input).length <= 255),
        v.check((input) =>
          ((re) => Object.keys(input).every((key) => re.test(key)))(new RegExp('\\S')),
        ),
        v.check((input) =>
          Object.values(input).every((value) => v.safeParse(v.nullable(v.string()), value).success),
        ),
      ),
      v.description(
        "Option keys mapped to descriptions, or null for a bare label. Keys must not be blank; ties follow the model's option order. The option limit depends on the model.",
      ),
    ),
  }),
  v.metadata({ ref: 'SystemOneChoiceQuestion' }),
)

export type SystemOneChoiceQuestion = v.InferOutput<typeof SystemOneChoiceQuestionSchema>

export const SystemOneNoulQuestionSchema = v.pipe(
  v.object({
    type: v.literal('noul'),
    instructions: SystemOneContentSchema,
    criteria: v.optional(
      v.pipe(
        v.partial(v.strictObject({ false: v.string(), true: v.string() })),
        v.description(
          'Optional descriptions for the two outcomes. Omitted entries use model-specific defaults.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'SystemOneNoulQuestion' }),
)

export type SystemOneNoulQuestion = v.InferOutput<typeof SystemOneNoulQuestionSchema>

export const SystemOneScoreQuestionSchema = v.pipe(
  v.object({
    type: v.literal('score'),
    instructions: SystemOneContentSchema,
    criteria: v.pipe(
      v.pipe(v.array(v.string()), v.minLength(2), v.maxLength(10)),
      v.description(
        'Descriptions ordered from the lowest score (index 0) to the highest. Defines a scale from 0 to the number of criteria minus 1.',
      ),
    ),
  }),
  v.metadata({ ref: 'SystemOneScoreQuestion' }),
)

export type SystemOneScoreQuestion = v.InferOutput<typeof SystemOneScoreQuestionSchema>

export const SystemOneRequestSchema = v.pipe(
  v.object({
    model: v.pipe(
      v.pipe(v.string(), v.regex(/\S/)),
      v.description(
        "Model trained for System One, such as nimble, or clef:cloud for Ollama's cloud.",
      ),
    ),
    state: SystemOneContentSchema,
    images: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Base64-encoded images shared by all questions, in request order. Requires a model with vision, such as Clef. Models with audio input also accept WAV clips here. URLs and data URLs are not supported.',
        ),
      ),
    ),
    questions: v.pipe(
      v.pipe(
        v.partial(v.looseObject({})),
        v.check((input) => Object.keys(input).length >= 1),
        v.check((input) => Object.keys(input).length <= 64),
        v.check((input) =>
          ((re) => Object.keys(input).every((key) => re.test(key)))(new RegExp('\\S')),
        ),
        v.check((input) =>
          Object.values(input).every(
            (value) =>
              v.safeParse(
                v.union([
                  SystemOneChoiceQuestionSchema,
                  SystemOneNoulQuestionSchema,
                  SystemOneScoreQuestionSchema,
                ]),
                value,
              ).success,
          ),
        ),
      ),
      v.description(
        'Named questions about the shared state. Answers are not passed to later questions. Cloud models accept names of up to 100 ASCII letters, digits, `_`, `.`, or `-`.',
      ),
    ),
    keep_alive: v.optional(
      v.pipe(
        v.union([v.string(), v.number()]),
        v.description(
          "How long to keep the model loaded after the request, as a duration string (such as 5m) or seconds. Zero unloads after the request; a negative value keeps it loaded. Defaults to the server's keep-alive setting (5m unless configured otherwise).",
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'SystemOneRequest' }),
)

export type SystemOneRequest = v.InferOutput<typeof SystemOneRequestSchema>

export const SystemOneProbabilitiesSchema = v.pipe(
  v.pipe(
    v.record(v.string(), v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
    v.description(
      'Probabilities normalized over the supplied candidates, summing to 1 subject to floating-point precision.',
    ),
  ),
  v.metadata({ ref: 'SystemOneProbabilities' }),
)

export type SystemOneProbabilities = v.InferOutput<typeof SystemOneProbabilitiesSchema>

export const SystemOneConfidenceSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
    v.description(
      'Distribution concentration, calculated as 1 - H(p) / ln(N), where H(p) is entropy and N is the candidate count. Zero means uniform probabilities; values near 1 mean one candidate dominates. Not calibrated correctness.',
    ),
  ),
  v.metadata({ ref: 'SystemOneConfidence' }),
)

export type SystemOneConfidence = v.InferOutput<typeof SystemOneConfidenceSchema>

export const SystemOneChoiceAnswerSchema = v.pipe(
  v.object({
    type: v.literal('choice'),
    choice: v.pipe(
      v.string(),
      v.description(
        "Option key with the highest probability. Ties follow the model's option order.",
      ),
    ),
    probabilities: SystemOneProbabilitiesSchema,
    confidence: SystemOneConfidenceSchema,
  }),
  v.metadata({ ref: 'SystemOneChoiceAnswer' }),
)

export type SystemOneChoiceAnswer = v.InferOutput<typeof SystemOneChoiceAnswerSchema>

export const SystemOneNoulAnswerSchema = v.pipe(
  v.object({
    type: v.literal('noul'),
    noul: v.pipe(
      v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
      v.description(
        'Probability of true among the false and true candidates. This is a number, not a Boolean.',
      ),
    ),
  }),
  v.metadata({ ref: 'SystemOneNoulAnswer' }),
)

export type SystemOneNoulAnswer = v.InferOutput<typeof SystemOneNoulAnswerSchema>

export const SystemOneScoreAnswerSchema = v.pipe(
  v.object({
    type: v.literal('score'),
    score: v.pipe(
      v.pipe(v.number(), v.minValue(0), v.maxValue(9)),
      v.description(
        'Probability-weighted average of the zero-based criterion indices, from 0 to the number of criteria minus 1. Not rounded to a level or normalized to 0–1.',
      ),
    ),
    legend: v.pipe(
      v.record(v.string(), v.string()),
      v.description('Zero-based indices as string keys mapped to the criterion descriptions.'),
    ),
    probabilities: v.pipe(
      SystemOneProbabilitiesSchema,
      v.description('Probabilities keyed by zero-based criterion indices as strings.'),
    ),
    confidence: SystemOneConfidenceSchema,
  }),
  v.metadata({ ref: 'SystemOneScoreAnswer' }),
)

export type SystemOneScoreAnswer = v.InferOutput<typeof SystemOneScoreAnswerSchema>

export const SystemOneResponseSchema = v.pipe(
  v.object({
    model: v.pipe(v.string(), v.description('Model name from the request.')),
    answers: v.pipe(
      v.record(
        v.string(),
        v.union([
          SystemOneChoiceAnswerSchema,
          SystemOneNoulAnswerSchema,
          SystemOneScoreAnswerSchema,
        ]),
      ),
      v.description('Answers keyed by the question names in the request.'),
    ),
    usage: v.object({
      input_tokens: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description(
          'Total evaluated input tokens, including image positions. Shared context is counted again when the model scores questions separately.',
        ),
      ),
      output_tokens: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description(
          'Tokens generated internally for scoring, including prefix preparation and retries. May exceed the question count; not the length of the JSON response.',
        ),
      ),
    }),
  }),
  v.metadata({ ref: 'SystemOneResponse' }),
)

export type SystemOneResponse = v.InferOutput<typeof SystemOneResponseSchema>

export const UsageMetricsSchema = v.pipe(
  v.object({
    request_count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Number of recorded requests.'),
    ),
    usage_usd: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Total value of the requests in USD, including usage covered by your plan and usage paid from purchased credits.',
        ),
      ),
    ),
    input_tokens: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Recorded input tokens, including cached input tokens.'),
      ),
    ),
    cached_input_tokens: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Recorded input tokens read from cache, already included in input_tokens.'),
      ),
    ),
    output_tokens: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Recorded output tokens.')),
    ),
  }),
  v.metadata({ ref: 'UsageMetrics' }),
)

export type UsageMetrics = v.InferOutput<typeof UsageMetricsSchema>

export const UsageGroupSchema = v.pipe(
  v.intersect([
    UsageMetricsSchema,
    v.object({ model: v.pipe(v.string(), v.description('Model name.')) }),
  ]),
  v.metadata({ ref: 'UsageGroup' }),
)

export type UsageGroup = v.InferOutput<typeof UsageGroupSchema>

export const UsageSummarySchema = v.pipe(
  v.intersect([
    UsageMetricsSchema,
    v.partial(
      v.object({
        groups: v.pipe(
          v.array(UsageGroupSchema),
          v.description(
            'Present when group_by is requested. Currently returns up to 10 groups selected across the entire range, ranked by usage_usd or by request_count when the range includes legacy requests. Groups use the same order in every bucket; groups without requests in a bucket are omitted.',
          ),
        ),
        remainder: v.pipe(
          UsageMetricsSchema,
          v.description(
            'Combined usage from groups outside the current limit. Omitted when there are no requests from additional groups.',
          ),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'UsageSummary' }),
)

export type UsageSummary = v.InferOutput<typeof UsageSummarySchema>

export const UsageBucketSchema = v.pipe(
  v.intersect([
    UsageSummarySchema,
    v.object({
      from: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Start of the bucket in UTC, inclusive.'),
      ),
      until: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('End of the bucket in UTC, exclusive.'),
      ),
      partial: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Present and true for the current hour or day, which is still in progress.',
          ),
        ),
      ),
    }),
  ]),
  v.metadata({ ref: 'UsageBucket' }),
)

export type UsageBucket = v.InferOutput<typeof UsageBucketSchema>

export const UsageResponseSchema = v.pipe(
  v.object({
    range: v.pipe(v.picklist(['24h', '7d', '30d']), v.description('Selected time range.')),
    scope: v.pipe(v.picklist(['self', 'team']), v.description('Selected usage scope.')),
    granularity: v.pipe(
      v.picklist(['hour', 'day']),
      v.description('Set automatically: hour for 24h, day for 7d and 30d.'),
    ),
    group_by: v.optional(
      v.pipe(
        v.literal('model'),
        v.description('Selected grouping. Present when group_by is requested.'),
      ),
    ),
    from: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Start of the range in UTC, inclusive.'),
    ),
    until: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('End of the range in UTC, exclusive.'),
    ),
    totals: v.pipe(
      UsageSummarySchema,
      v.description('Usage across the entire range, including groups in the remainder.'),
    ),
    buckets: v.pipe(
      v.array(UsageBucketSchema),
      v.description('Usage in chronological order, including buckets with no recorded requests.'),
    ),
  }),
  v.metadata({ ref: 'UsageResponse' }),
)

export type UsageResponse = v.InferOutput<typeof UsageResponseSchema>

export const IncludedBalanceSchema = v.pipe(
  v.object({
    balance_usd: v.pipe(v.number(), v.description('Remaining included credits in USD.')),
    allowance_usd: v.pipe(
      v.number(),
      v.description('Included credits available for the full period in USD.'),
    ),
    period: v.object({
      from: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Start of the included period in UTC, inclusive.'),
      ),
      until: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('End of the included period in UTC, exclusive.'),
      ),
    }),
  }),
  v.metadata({ ref: 'IncludedBalance' }),
)

export type IncludedBalance = v.InferOutput<typeof IncludedBalanceSchema>

export const LegacyBalanceLimitSchema = v.pipe(
  v.object({
    remaining_percent: v.pipe(
      v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
      v.description('Percentage of the limit remaining.'),
    ),
    resets_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Next reset time in UTC.'),
    ),
  }),
  v.metadata({ ref: 'LegacyBalanceLimit' }),
)

export type LegacyBalanceLimit = v.InferOutput<typeof LegacyBalanceLimitSchema>

export const LegacyIncludedBalanceSchema = v.pipe(
  v.object({ session: LegacyBalanceLimitSchema, weekly: LegacyBalanceLimitSchema }),
  v.metadata({ ref: 'LegacyIncludedBalance' }),
)

export type LegacyIncludedBalance = v.InferOutput<typeof LegacyIncludedBalanceSchema>

export const BalanceResponseSchema = v.pipe(
  v.object({
    included: v.union([IncludedBalanceSchema, LegacyIncludedBalanceSchema]),
    purchased: v.object({
      balance_usd: v.pipe(
        v.number(),
        v.description('Remaining unexpired purchased credits in USD.'),
      ),
    }),
  }),
  v.metadata({ ref: 'BalanceResponse' }),
)

export type BalanceResponse = v.InferOutput<typeof BalanceResponseSchema>

export const ErrorResponseSchema = v.pipe(
  v.partial(
    v.object({
      error: v.pipe(v.string(), v.description('Error message describing what went wrong')),
    }),
  ),
  v.metadata({ ref: 'ErrorResponse' }),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const DigestParamParamsSchema = resolver(v.string())

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'API Key' }
