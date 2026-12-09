import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ModelOptionsSchema = z
  .looseObject({
    seed: z
      .int()
      .meta({ description: 'Random seed used for reproducible outputs' })
      .exactOptional(),
    temperature: z
      .float32()
      .meta({ description: 'Controls randomness in generation (higher = more random)' })
      .exactOptional(),
    top_k: z
      .int()
      .meta({ description: 'Limits next token selection to the K most likely' })
      .exactOptional(),
    top_p: z
      .float32()
      .meta({ description: 'Cumulative probability threshold for nucleus sampling' })
      .exactOptional(),
    min_p: z
      .float32()
      .meta({ description: 'Minimum probability threshold for token selection' })
      .exactOptional(),
    stop: z
      .xor([z.string(), z.array(z.string())])
      .meta({ description: 'Stop sequences that will halt generation' })
      .exactOptional(),
    num_ctx: z
      .int()
      .meta({ description: 'Context length size (number of tokens)' })
      .exactOptional(),
    num_predict: z
      .int()
      .meta({ description: 'Maximum number of tokens to generate' })
      .exactOptional(),
  })
  .meta({ description: 'Runtime options that control text generation' })
  .meta({ ref: 'ModelOptions' })

export type ModelOptions = z.infer<typeof ModelOptionsSchema>

export const ThinkValueSchema = z
  .xor([z.boolean(), z.string(), z.null()])
  .meta({
    description:
      "Controls a model's thinking output. Use `/api/show` to discover the supported values and default for the selected model. `true` requests thinking, `false` requests no thinking output, and `null` uses the model default. String values are model-defined; supported names must match `/api/show` exactly. Numbers are not supported.",
  })
  .meta({ ref: 'ThinkValue' })

export type ThinkValue = z.infer<typeof ThinkValueSchema>

export const GenerateRequestSchema = z
  .object({
    model: z.string().meta({ description: 'Model name' }),
    prompt: z
      .string()
      .meta({ description: 'Text for the model to generate a response from' })
      .exactOptional(),
    suffix: z
      .string()
      .meta({
        description:
          'Used for fill-in-the-middle models, text that appears after the user prompt and before the model response',
      })
      .exactOptional(),
    images: z
      .array(
        z
          .string()
          .meta({ description: 'Base64-encoded images for models that support image input' }),
      )
      .exactOptional(),
    format: z
      .xor([z.string(), z.object({})])
      .meta({
        description:
          'Structured output format for the model to generate a response from. Supports either the string `"json"` or a JSON schema object.',
      })
      .exactOptional(),
    system: z
      .string()
      .meta({ description: 'System prompt for the model to generate a response from' })
      .exactOptional(),
    stream: z
      .boolean()
      .default(true)
      .meta({ description: 'When true, returns a stream of partial responses' })
      .exactOptional(),
    think: ThinkValueSchema.exactOptional(),
    raw: z
      .boolean()
      .meta({
        description:
          'When true, returns the raw response from the model without any prompt templating',
      })
      .exactOptional(),
    keep_alive: z
      .xor([z.string(), z.number()])
      .meta({
        description: 'Model keep-alive duration (for example `5m` or `0` to unload immediately)',
      })
      .exactOptional(),
    options: ModelOptionsSchema.exactOptional(),
    logprobs: z
      .boolean()
      .meta({ description: 'Whether to return log probabilities of the output tokens' })
      .exactOptional(),
    top_logprobs: z
      .int()
      .meta({
        description:
          'Number of most likely tokens to return at each token position when logprobs are enabled',
      })
      .exactOptional(),
  })
  .meta({ ref: 'GenerateRequest' })

export type GenerateRequest = z.infer<typeof GenerateRequestSchema>

export const TokenLogprobSchema = z
  .object({
    token: z.string().meta({ description: 'The text representation of the token' }).exactOptional(),
    logprob: z.number().meta({ description: 'The log probability of this token' }).exactOptional(),
    bytes: z
      .array(z.int())
      .meta({ description: 'The raw byte representation of the token' })
      .exactOptional(),
  })
  .meta({ description: 'Log probability information for a single token alternative' })
  .meta({ ref: 'TokenLogprob' })

export type TokenLogprob = z.infer<typeof TokenLogprobSchema>

export const LogprobSchema = z
  .object({
    token: z.string().meta({ description: 'The text representation of the token' }).exactOptional(),
    logprob: z.number().meta({ description: 'The log probability of this token' }).exactOptional(),
    bytes: z
      .array(z.int())
      .meta({ description: 'The raw byte representation of the token' })
      .exactOptional(),
    top_logprobs: z
      .array(TokenLogprobSchema)
      .meta({ description: 'Most likely tokens and their log probabilities at this position' })
      .exactOptional(),
  })
  .meta({ description: 'Log probability information for a generated token' })
  .meta({ ref: 'Logprob' })

export type Logprob = z.infer<typeof LogprobSchema>

export const GenerateResponseSchema = z
  .object({
    model: z.string().meta({ description: 'Model name' }).exactOptional(),
    created_at: z
      .string()
      .meta({ description: 'ISO 8601 timestamp of response creation' })
      .exactOptional(),
    response: z
      .string()
      .meta({ description: "The model's generated text response" })
      .exactOptional(),
    thinking: z
      .string()
      .meta({ description: "The model's generated thinking output" })
      .exactOptional(),
    done: z
      .boolean()
      .meta({ description: 'Indicates whether generation has finished' })
      .exactOptional(),
    done_reason: z.string().meta({ description: 'Reason the generation stopped' }).exactOptional(),
    total_duration: z
      .int()
      .meta({ description: 'Time spent generating the response in nanoseconds' })
      .exactOptional(),
    load_duration: z
      .int()
      .meta({ description: 'Time spent loading the model in nanoseconds' })
      .exactOptional(),
    prompt_eval_count: z
      .int()
      .meta({ description: 'Number of input tokens in the prompt' })
      .exactOptional(),
    prompt_eval_cached_count: z
      .int()
      .meta({ description: 'Number of prompt tokens read from the cache' })
      .exactOptional(),
    prompt_eval_duration: z
      .int()
      .meta({ description: 'Time spent evaluating uncached prompt tokens in nanoseconds' })
      .exactOptional(),
    eval_count: z
      .int()
      .meta({ description: 'Number of output tokens generated in the response' })
      .exactOptional(),
    eval_duration: z
      .int()
      .meta({ description: 'Time spent generating tokens in nanoseconds' })
      .exactOptional(),
    logprobs: z
      .array(LogprobSchema)
      .meta({
        description:
          'Log probability information for the generated tokens when logprobs are enabled',
      })
      .exactOptional(),
  })
  .meta({ ref: 'GenerateResponse' })

export type GenerateResponse = z.infer<typeof GenerateResponseSchema>

export const GenerateStreamEventSchema = z
  .object({
    model: z.string().meta({ description: 'Model name' }).exactOptional(),
    created_at: z
      .string()
      .meta({ description: 'ISO 8601 timestamp of response creation' })
      .exactOptional(),
    response: z
      .string()
      .meta({ description: "The model's generated text response for this chunk" })
      .exactOptional(),
    thinking: z
      .string()
      .meta({ description: "The model's generated thinking output for this chunk" })
      .exactOptional(),
    done: z
      .boolean()
      .meta({ description: 'Indicates whether the stream has finished' })
      .exactOptional(),
    done_reason: z.string().meta({ description: 'Reason streaming finished' }).exactOptional(),
    total_duration: z
      .int()
      .meta({ description: 'Time spent generating the response in nanoseconds' })
      .exactOptional(),
    load_duration: z
      .int()
      .meta({ description: 'Time spent loading the model in nanoseconds' })
      .exactOptional(),
    prompt_eval_count: z
      .int()
      .meta({ description: 'Number of input tokens in the prompt' })
      .exactOptional(),
    prompt_eval_cached_count: z
      .int()
      .meta({ description: 'Number of prompt tokens read from the cache' })
      .exactOptional(),
    prompt_eval_duration: z
      .int()
      .meta({ description: 'Time spent evaluating uncached prompt tokens in nanoseconds' })
      .exactOptional(),
    eval_count: z
      .int()
      .meta({ description: 'Number of output tokens generated in the response' })
      .exactOptional(),
    eval_duration: z
      .int()
      .meta({ description: 'Time spent generating tokens in nanoseconds' })
      .exactOptional(),
  })
  .meta({ ref: 'GenerateStreamEvent' })

export type GenerateStreamEvent = z.infer<typeof GenerateStreamEventSchema>

export const ToolCallSchema = z
  .object({
    function: z
      .object({
        name: z.string().meta({ description: 'Name of the function to call' }),
        description: z.string().meta({ description: 'What the function does' }).exactOptional(),
        arguments: z
          .object({})
          .meta({ description: 'JSON object of arguments to pass to the function' })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'ToolCall' })

export type ToolCall = z.infer<typeof ToolCallSchema>

export const ChatMessageSchema = z
  .object({
    role: z
      .enum(['system', 'user', 'assistant', 'tool'])
      .meta({ description: 'Author of the message.' }),
    content: z.string().meta({ description: 'Message text content' }),
    images: z
      .array(z.string().meta({ description: 'Base64-encoded image content' }))
      .meta({ description: 'Optional list of inline images for multimodal models' })
      .exactOptional(),
    tool_calls: z
      .array(ToolCallSchema)
      .meta({ description: 'Tool call requests produced by the model' })
      .exactOptional(),
  })
  .meta({ ref: 'ChatMessage' })

export type ChatMessage = z.infer<typeof ChatMessageSchema>

export const ToolDefinitionSchema = z
  .object({
    type: z.literal('function').meta({ description: 'Type of tool (always `function`)' }),
    function: z.object({
      name: z.string().meta({ description: 'Function name exposed to the model' }),
      description: z
        .string()
        .meta({ description: 'Human-readable description of the function' })
        .exactOptional(),
      parameters: z.object({}).meta({ description: 'JSON Schema for the function parameters' }),
    }),
  })
  .meta({ ref: 'ToolDefinition' })

export type ToolDefinition = z.infer<typeof ToolDefinitionSchema>

export const ChatRequestSchema = z
  .object({
    model: z.string().meta({ description: 'Model name' }),
    messages: z
      .array(ChatMessageSchema)
      .meta({
        description: 'Chat history as an array of message objects (each with a role and content)',
      }),
    tools: z
      .array(ToolDefinitionSchema)
      .meta({ description: 'Optional list of function tools the model may call during the chat' })
      .exactOptional(),
    format: z
      .xor([z.literal('json'), z.object({})])
      .meta({ description: 'Format to return a response in. Can be `json` or a JSON schema' })
      .exactOptional(),
    options: ModelOptionsSchema.exactOptional(),
    stream: z.boolean().default(true).exactOptional(),
    think: ThinkValueSchema.exactOptional(),
    keep_alive: z
      .xor([z.string(), z.number()])
      .meta({
        description: 'Model keep-alive duration (for example `5m` or `0` to unload immediately)',
      })
      .exactOptional(),
    logprobs: z
      .boolean()
      .meta({ description: 'Whether to return log probabilities of the output tokens' })
      .exactOptional(),
    top_logprobs: z
      .int()
      .meta({
        description:
          'Number of most likely tokens to return at each token position when logprobs are enabled',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ChatRequest' })

export type ChatRequest = z.infer<typeof ChatRequestSchema>

export const ChatResponseSchema = z
  .object({
    model: z
      .string()
      .meta({ description: 'Model name used to generate this message' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp of response creation (ISO 8601)' })
      .exactOptional(),
    message: z
      .object({
        role: z
          .literal('assistant')
          .meta({ description: 'Always `assistant` for model responses' })
          .exactOptional(),
        content: z.string().meta({ description: 'Assistant message text' }).exactOptional(),
        thinking: z
          .string()
          .meta({ description: 'Optional deliberate thinking trace when `think` is enabled' })
          .exactOptional(),
        tool_calls: z
          .array(ToolCallSchema)
          .meta({ description: 'Tool calls requested by the assistant' })
          .exactOptional(),
        images: z
          .array(z.string())
          .meta({ description: 'Optional base64-encoded images in the response' })
          .exactOptional(),
      })
      .exactOptional(),
    done: z
      .boolean()
      .meta({ description: 'Indicates whether the chat response has finished' })
      .exactOptional(),
    done_reason: z.string().meta({ description: 'Reason the response finished' }).exactOptional(),
    total_duration: z
      .int()
      .meta({ description: 'Total time spent generating in nanoseconds' })
      .exactOptional(),
    load_duration: z
      .int()
      .meta({ description: 'Time spent loading the model in nanoseconds' })
      .exactOptional(),
    prompt_eval_count: z
      .int()
      .meta({ description: 'Number of tokens in the prompt' })
      .exactOptional(),
    prompt_eval_cached_count: z
      .int()
      .meta({ description: 'Number of prompt tokens read from the cache' })
      .exactOptional(),
    prompt_eval_duration: z
      .int()
      .meta({ description: 'Time spent evaluating uncached prompt tokens in nanoseconds' })
      .exactOptional(),
    eval_count: z
      .int()
      .meta({ description: 'Number of tokens generated in the response' })
      .exactOptional(),
    eval_duration: z
      .int()
      .meta({ description: 'Time spent generating tokens in nanoseconds' })
      .exactOptional(),
    logprobs: z
      .array(LogprobSchema)
      .meta({
        description:
          'Log probability information for the generated tokens when logprobs are enabled',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ChatResponse' })

export type ChatResponse = z.infer<typeof ChatResponseSchema>

export const ChatStreamEventSchema = z
  .object({
    model: z
      .string()
      .meta({ description: 'Model name used for this stream event' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When this chunk was created (ISO 8601)' })
      .exactOptional(),
    message: z
      .object({
        role: z
          .string()
          .meta({ description: 'Role of the message for this chunk' })
          .exactOptional(),
        content: z.string().meta({ description: 'Partial assistant message text' }).exactOptional(),
        thinking: z
          .string()
          .meta({ description: 'Partial thinking text when `think` is enabled' })
          .exactOptional(),
        tool_calls: z
          .array(ToolCallSchema)
          .meta({ description: 'Partial tool calls, if any' })
          .exactOptional(),
        images: z
          .array(z.string())
          .meta({ description: 'Partial base64-encoded images, when present' })
          .exactOptional(),
      })
      .exactOptional(),
    done: z
      .boolean()
      .meta({ description: 'True for the final event in the stream' })
      .exactOptional(),
  })
  .meta({ ref: 'ChatStreamEvent' })

export type ChatStreamEvent = z.infer<typeof ChatStreamEventSchema>

export const ThinkingSchema = z
  .object({
    values: z
      .array(z.xor([z.boolean(), z.string()]))
      .meta({
        description:
          "Values explicitly supported by the model's `think` request field. Booleans represent on/off controls and strings represent model-defined levels. An array containing only `false` identifies a model without thinking support.",
      }),
    default: z
      .xor([z.boolean(), z.string()])
      .meta({
        description:
          'Value used when `think` is not set. For models that use this metadata for named thinking levels, unsupported names resolve to this default.',
      }),
  })
  .meta({
    description:
      'Thinking controls advertised by a model. Models without thinking metadata omit this field.',
  })
  .meta({ ref: 'Thinking' })

export type Thinking = z.infer<typeof ThinkingSchema>

export const StatusEventSchema = z
  .object({
    status: z.string().meta({ description: 'Human-readable status message' }).exactOptional(),
    digest: z
      .string()
      .meta({ description: 'Content digest associated with the status, if applicable' })
      .exactOptional(),
    total: z
      .int()
      .meta({ description: 'Total number of bytes expected for the operation' })
      .exactOptional(),
    completed: z.int().meta({ description: 'Number of bytes transferred so far' }).exactOptional(),
  })
  .meta({ ref: 'StatusEvent' })

export type StatusEvent = z.infer<typeof StatusEventSchema>

export const StatusResponseSchema = z
  .object({ status: z.string().meta({ description: 'Current status message' }).exactOptional() })
  .meta({ ref: 'StatusResponse' })

export type StatusResponse = z.infer<typeof StatusResponseSchema>

export const EmbedRequestSchema = z
  .object({
    model: z.string().meta({ description: 'Model name' }),
    input: z
      .xor([z.string(), z.array(z.string())])
      .meta({ description: 'Text or array of texts to generate embeddings for' }),
    truncate: z
      .boolean()
      .default(true)
      .meta({
        description:
          'If true, truncate inputs that exceed the context window. If false, returns an error.',
      })
      .exactOptional(),
    dimensions: z
      .int()
      .meta({ description: 'Number of dimensions to generate embeddings for' })
      .exactOptional(),
    keep_alive: z.string().meta({ description: 'Model keep-alive duration' }).exactOptional(),
    options: ModelOptionsSchema.exactOptional(),
  })
  .meta({ ref: 'EmbedRequest' })

export type EmbedRequest = z.infer<typeof EmbedRequestSchema>

export const EmbedResponseSchema = z
  .object({
    model: z.string().meta({ description: 'Model that produced the embeddings' }).exactOptional(),
    embeddings: z
      .array(z.array(z.number()))
      .meta({ description: 'Array of vector embeddings' })
      .exactOptional(),
    total_duration: z
      .int()
      .meta({ description: 'Total time spent generating in nanoseconds' })
      .exactOptional(),
    load_duration: z.int().meta({ description: 'Load time in nanoseconds' }).exactOptional(),
    prompt_eval_count: z
      .int()
      .meta({ description: 'Number of input tokens processed to generate embeddings' })
      .exactOptional(),
  })
  .meta({ ref: 'EmbedResponse' })

export type EmbedResponse = z.infer<typeof EmbedResponseSchema>

export const CreateRequestSchema = z
  .object({
    model: z.string().meta({ description: 'Name for the model to create' }),
    from: z.string().meta({ description: 'Existing model to create from' }).exactOptional(),
    template: z
      .string()
      .meta({ description: 'Prompt template to use for the model' })
      .exactOptional(),
    renderer: z
      .string()
      .meta({ description: 'Name of the renderer for the model' })
      .exactOptional(),
    parser: z.string().meta({ description: 'Name of the parser for the model' }).exactOptional(),
    files: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Source file names mapped to their SHA-256 digests. Split GGUF models must include each shard under its original split filename.',
      })
      .exactOptional(),
    draft_files: z
      .record(z.string(), z.string())
      .meta({ description: 'Draft source file names mapped to their SHA-256 digests' })
      .exactOptional(),
    license: z
      .xor([z.string(), z.array(z.string())])
      .meta({ description: 'License string or list of licenses for the model' })
      .exactOptional(),
    system: z.string().meta({ description: 'System prompt to embed in the model' }).exactOptional(),
    parameters: z
      .object({})
      .meta({ description: 'Key-value parameters for the model' })
      .exactOptional(),
    messages: z
      .array(ChatMessageSchema)
      .meta({ description: 'Message history to use for the model' })
      .exactOptional(),
    quantize: z
      .string()
      .meta({ description: 'Quantization level to apply during import (e.g. `nvfp4`)' })
      .exactOptional(),
    draft_quantize: z
      .string()
      .meta({ description: 'Quantization level to apply to draft weights during import' })
      .exactOptional(),
    requires: z
      .string()
      .meta({ description: 'Minimum Ollama version required by the model' })
      .exactOptional(),
    capabilities: z
      .array(z.string())
      .meta({
        description:
          'Capabilities to add without removing inherited or inferred capabilities (e.g. `decision` for compatible decision models)',
      })
      .exactOptional(),
    stream: z
      .boolean()
      .default(true)
      .meta({ description: 'Stream status updates' })
      .exactOptional(),
  })
  .meta({ ref: 'CreateRequest' })

export type CreateRequest = z.infer<typeof CreateRequestSchema>

export const CopyRequestSchema = z
  .object({
    source: z.string().meta({ description: 'Existing model name to copy from' }),
    destination: z.string().meta({ description: 'New model name to create' }),
  })
  .meta({ ref: 'CopyRequest' })

export type CopyRequest = z.infer<typeof CopyRequestSchema>

export const DeleteRequestSchema = z
  .object({ model: z.string().meta({ description: 'Model name to delete' }) })
  .meta({ ref: 'DeleteRequest' })

export type DeleteRequest = z.infer<typeof DeleteRequestSchema>

export const PullRequestSchema = z
  .object({
    model: z.string().meta({ description: 'Name of the model to download' }),
    insecure: z
      .boolean()
      .meta({ description: 'Allow downloading over insecure connections' })
      .exactOptional(),
    stream: z
      .boolean()
      .default(true)
      .meta({ description: 'Stream progress updates' })
      .exactOptional(),
  })
  .meta({ ref: 'PullRequest' })

export type PullRequest = z.infer<typeof PullRequestSchema>

export const PushRequestSchema = z
  .object({
    model: z.string().meta({ description: 'Name of the model to publish' }),
    insecure: z
      .boolean()
      .meta({ description: 'Allow publishing over insecure connections' })
      .exactOptional(),
    stream: z
      .boolean()
      .default(true)
      .meta({ description: 'Stream progress updates' })
      .exactOptional(),
  })
  .meta({ ref: 'PushRequest' })

export type PushRequest = z.infer<typeof PushRequestSchema>

export const ShowRequestSchema = z
  .object({
    model: z.string().meta({ description: 'Model name to show' }),
    verbose: z
      .boolean()
      .meta({ description: 'If true, includes large verbose fields in the response.' })
      .exactOptional(),
  })
  .meta({ ref: 'ShowRequest' })

export type ShowRequest = z.infer<typeof ShowRequestSchema>

export const ShowResponseSchema = z
  .object({
    thinking: ThinkingSchema.exactOptional(),
    parameters: z
      .string()
      .meta({ description: 'Model parameter settings serialized as text' })
      .exactOptional(),
    license: z
      .string()
      .meta({
        description:
          'All license text for the model, with multiple licenses joined by newlines. Use `licenses` instead.',
        deprecated: true,
      })
      .exactOptional(),
    licenses: z
      .array(z.string())
      .meta({
        description:
          'One entry per license layer, in manifest order (for example, a base model and a draft model from different publishers)',
      })
      .exactOptional(),
    modified_at: z
      .string()
      .meta({ description: 'Last modified timestamp in ISO 8601 format' })
      .exactOptional(),
    details: z.object({}).meta({ description: 'High-level model details' }).exactOptional(),
    template: z
      .string()
      .meta({ description: 'The template used by the model to render prompts' })
      .exactOptional(),
    renderer: z
      .string()
      .meta({
        description: 'The effective chat renderer of the model (aliases resolved), when one is set',
      })
      .exactOptional(),
    parser: z
      .string()
      .meta({ description: 'The output parser configured on the model, when one is set' })
      .exactOptional(),
    template_source: z
      .string()
      .meta({
        description:
          "Where the chat prompt actually comes from; one of `renderer_parser`, `renderer`, `parser` (a Go renderer runs and any packaged template is inert), `harmony`, `go_template`, `gguf_chat_template` (the runner renders the GGUF's embedded jinja), or `none`",
      })
      .exactOptional(),
    capabilities: z
      .array(z.string())
      .meta({ description: 'List of supported features' })
      .exactOptional(),
    model_info: z.object({}).meta({ description: 'Additional model metadata' }).exactOptional(),
  })
  .meta({ ref: 'ShowResponse' })

export type ShowResponse = z.infer<typeof ShowResponseSchema>

export const ModelSummarySchema = z
  .object({
    name: z.string().meta({ description: 'Model name' }).exactOptional(),
    model: z.string().meta({ description: 'Model name' }).exactOptional(),
    remote_model: z
      .string()
      .meta({ description: 'Name of the upstream model, if the model is remote' })
      .exactOptional(),
    remote_host: z
      .string()
      .meta({ description: 'URL of the upstream Ollama host, if the model is remote' })
      .exactOptional(),
    modified_at: z
      .string()
      .meta({ description: 'Last modified timestamp in ISO 8601 format' })
      .exactOptional(),
    size: z.int().meta({ description: 'Total size of the model on disk in bytes' }).exactOptional(),
    digest: z
      .string()
      .meta({ description: 'SHA256 digest identifier of the model contents' })
      .exactOptional(),
    details: z
      .object({
        format: z
          .string()
          .meta({ description: 'Model file format (for example `gguf`)' })
          .exactOptional(),
        family: z
          .string()
          .meta({ description: 'Primary model family (for example `llama`)' })
          .exactOptional(),
        families: z
          .array(z.string())
          .meta({ description: 'All families the model belongs to, when applicable' })
          .exactOptional(),
        parameter_size: z
          .string()
          .meta({ description: 'Approximate parameter count label (for example `7B`, `13B`)' })
          .exactOptional(),
        quantization_level: z
          .string()
          .meta({ description: 'Quantization level used (for example `Q4_0`)' })
          .exactOptional(),
      })
      .meta({ description: "Additional information about the model's format and family" })
      .exactOptional(),
  })
  .meta({ description: 'Summary information for a locally available model' })
  .meta({ ref: 'ModelSummary' })

export type ModelSummary = z.infer<typeof ModelSummarySchema>

export const ListResponseSchema = z
  .object({ models: z.array(ModelSummarySchema).exactOptional() })
  .meta({ ref: 'ListResponse' })

export type ListResponse = z.infer<typeof ListResponseSchema>

export const PsSchema = z
  .object({
    name: z.string().meta({ description: 'Name of the running model' }).exactOptional(),
    model: z.string().meta({ description: 'Name of the running model' }).exactOptional(),
    size: z.int().meta({ description: 'Size of the model in bytes' }).exactOptional(),
    digest: z.string().meta({ description: 'SHA256 digest of the model' }).exactOptional(),
    details: z
      .object({})
      .meta({ description: 'Model details such as format and family' })
      .exactOptional(),
    expires_at: z
      .string()
      .meta({ description: 'Time when the model will be unloaded' })
      .exactOptional(),
    size_vram: z.int().meta({ description: 'VRAM usage in bytes' }).exactOptional(),
    context_length: z
      .int()
      .meta({ description: 'Context length for the running model' })
      .exactOptional(),
  })
  .meta({ ref: 'Ps' })

export type Ps = z.infer<typeof PsSchema>

export const PsResponseSchema = z
  .object({
    models: z.array(PsSchema).meta({ description: 'Currently running models' }).exactOptional(),
  })
  .meta({ ref: 'PsResponse' })

export type PsResponse = z.infer<typeof PsResponseSchema>

export const WebSearchRequestSchema = z
  .object({
    query: z.string().meta({ description: 'Search query string' }),
    max_results: z
      .int()
      .min(1)
      .max(10)
      .default(5)
      .meta({ description: 'Maximum number of results to return' })
      .exactOptional(),
  })
  .meta({ ref: 'WebSearchRequest' })

export type WebSearchRequest = z.infer<typeof WebSearchRequestSchema>

export const WebSearchResultSchema = z
  .object({
    title: z.string().meta({ description: 'Page title of the result' }).exactOptional(),
    url: z.url().meta({ description: 'Resolved URL for the result' }).exactOptional(),
    content: z.string().meta({ description: 'Extracted text content snippet' }).exactOptional(),
  })
  .meta({ ref: 'WebSearchResult' })

export type WebSearchResult = z.infer<typeof WebSearchResultSchema>

export const WebSearchResponseSchema = z
  .object({
    results: z
      .array(WebSearchResultSchema)
      .meta({ description: 'Array of matching search results' })
      .exactOptional(),
  })
  .meta({ ref: 'WebSearchResponse' })

export type WebSearchResponse = z.infer<typeof WebSearchResponseSchema>

export const WebFetchRequestSchema = z
  .object({ url: z.url().meta({ description: 'The URL to fetch' }) })
  .meta({ ref: 'WebFetchRequest' })

export type WebFetchRequest = z.infer<typeof WebFetchRequestSchema>

export const WebFetchResponseSchema = z
  .object({
    title: z.string().meta({ description: 'Title of the fetched page' }).exactOptional(),
    content: z.string().meta({ description: 'Extracted page content' }).exactOptional(),
    links: z.array(z.url()).meta({ description: 'Links found on the page' }).exactOptional(),
  })
  .meta({ ref: 'WebFetchResponse' })

export type WebFetchResponse = z.infer<typeof WebFetchResponseSchema>

export const VersionResponseSchema = z
  .object({ version: z.string().meta({ description: 'Version of Ollama' }).exactOptional() })
  .meta({ ref: 'VersionResponse' })

export type VersionResponse = z.infer<typeof VersionResponseSchema>

export const SystemOneContentSchema = z
  .xor([z.string().regex(/\S/), z.looseObject({}), z.array(z.any())])
  .meta({
    description:
      'A nonempty string, or an object or array serialized as JSON text. Not interpreted as chat messages or multimodal input.',
  })
  .meta({ ref: 'SystemOneContent' })

export type SystemOneContent = z.infer<typeof SystemOneContentSchema>

export const SystemOneChoiceQuestionSchema = z
  .object({
    type: z.literal('choice'),
    instructions: SystemOneContentSchema,
    criteria: z
      .looseObject({})
      .refine((val) => Object.keys(val).length >= 2)
      .refine((val) => Object.keys(val).length <= 255)
      .refine((val) => ((re) => Object.keys(val).every((key) => re.test(key)))(new RegExp('\\S')))
      .refine((val) =>
        Object.values(val).every((value) => z.string().nullable().safeParse(value).success),
      )
      .meta({
        description:
          "Option keys mapped to descriptions, or null for a bare label. Keys must not be blank; ties follow the model's option order. The option limit depends on the model.",
      }),
  })
  .meta({ ref: 'SystemOneChoiceQuestion' })

export type SystemOneChoiceQuestion = z.infer<typeof SystemOneChoiceQuestionSchema>

export const SystemOneNoulQuestionSchema = z
  .object({
    type: z.literal('noul'),
    instructions: SystemOneContentSchema,
    criteria: z
      .strictObject({ false: z.string().exactOptional(), true: z.string().exactOptional() })
      .meta({
        description:
          'Optional descriptions for the two outcomes. Omitted entries use model-specific defaults.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'SystemOneNoulQuestion' })

export type SystemOneNoulQuestion = z.infer<typeof SystemOneNoulQuestionSchema>

export const SystemOneScoreQuestionSchema = z
  .object({
    type: z.literal('score'),
    instructions: SystemOneContentSchema,
    criteria: z
      .array(z.string())
      .min(2)
      .max(10)
      .meta({
        description:
          'Descriptions ordered from the lowest score (index 0) to the highest. Defines a scale from 0 to the number of criteria minus 1.',
      }),
  })
  .meta({ ref: 'SystemOneScoreQuestion' })

export type SystemOneScoreQuestion = z.infer<typeof SystemOneScoreQuestionSchema>

export const SystemOneRequestSchema = z
  .object({
    model: z
      .string()
      .regex(/\S/)
      .meta({
        description:
          "Model trained for System One, such as nimble, or clef:cloud for Ollama's cloud.",
      }),
    state: SystemOneContentSchema,
    images: z
      .array(z.string())
      .meta({
        description:
          'Base64-encoded images shared by all questions, in request order. Requires a model with vision, such as Clef. Models with audio input also accept WAV clips here. URLs and data URLs are not supported.',
      })
      .exactOptional(),
    questions: z
      .looseObject({})
      .refine((val) => Object.keys(val).length >= 1)
      .refine((val) => Object.keys(val).length <= 64)
      .refine((val) => ((re) => Object.keys(val).every((key) => re.test(key)))(new RegExp('\\S')))
      .refine((val) =>
        Object.values(val).every(
          (value) =>
            z
              .xor([
                SystemOneChoiceQuestionSchema,
                SystemOneNoulQuestionSchema,
                SystemOneScoreQuestionSchema,
              ])
              .safeParse(value).success,
        ),
      )
      .meta({
        description:
          'Named questions about the shared state. Answers are not passed to later questions. Cloud models accept names of up to 100 ASCII letters, digits, `_`, `.`, or `-`.',
      }),
    keep_alive: z
      .xor([z.string(), z.number()])
      .meta({
        description:
          "How long to keep the model loaded after the request, as a duration string (such as 5m) or seconds. Zero unloads after the request; a negative value keeps it loaded. Defaults to the server's keep-alive setting (5m unless configured otherwise).",
      })
      .exactOptional(),
  })
  .meta({ ref: 'SystemOneRequest' })

export type SystemOneRequest = z.infer<typeof SystemOneRequestSchema>

export const SystemOneProbabilitiesSchema = z
  .record(z.string(), z.number().min(0).max(1))
  .meta({
    description:
      'Probabilities normalized over the supplied candidates, summing to 1 subject to floating-point precision.',
  })
  .meta({ ref: 'SystemOneProbabilities' })

export type SystemOneProbabilities = z.infer<typeof SystemOneProbabilitiesSchema>

export const SystemOneConfidenceSchema = z
  .number()
  .min(0)
  .max(1)
  .meta({
    description:
      'Distribution concentration, calculated as 1 - H(p) / ln(N), where H(p) is entropy and N is the candidate count. Zero means uniform probabilities; values near 1 mean one candidate dominates. Not calibrated correctness.',
  })
  .meta({ ref: 'SystemOneConfidence' })

export type SystemOneConfidence = z.infer<typeof SystemOneConfidenceSchema>

export const SystemOneChoiceAnswerSchema = z
  .object({
    type: z.literal('choice'),
    choice: z
      .string()
      .meta({
        description:
          "Option key with the highest probability. Ties follow the model's option order.",
      }),
    probabilities: SystemOneProbabilitiesSchema,
    confidence: SystemOneConfidenceSchema,
  })
  .meta({ ref: 'SystemOneChoiceAnswer' })

export type SystemOneChoiceAnswer = z.infer<typeof SystemOneChoiceAnswerSchema>

export const SystemOneNoulAnswerSchema = z
  .object({
    type: z.literal('noul'),
    noul: z
      .number()
      .min(0)
      .max(1)
      .meta({
        description:
          'Probability of true among the false and true candidates. This is a number, not a Boolean.',
      }),
  })
  .meta({ ref: 'SystemOneNoulAnswer' })

export type SystemOneNoulAnswer = z.infer<typeof SystemOneNoulAnswerSchema>

export const SystemOneScoreAnswerSchema = z
  .object({
    type: z.literal('score'),
    score: z
      .number()
      .min(0)
      .max(9)
      .meta({
        description:
          'Probability-weighted average of the zero-based criterion indices, from 0 to the number of criteria minus 1. Not rounded to a level or normalized to 0–1.',
      }),
    legend: z
      .record(z.string(), z.string())
      .meta({
        description: 'Zero-based indices as string keys mapped to the criterion descriptions.',
      }),
    probabilities: SystemOneProbabilitiesSchema.meta({
      description: 'Probabilities keyed by zero-based criterion indices as strings.',
    }),
    confidence: SystemOneConfidenceSchema,
  })
  .meta({ ref: 'SystemOneScoreAnswer' })

export type SystemOneScoreAnswer = z.infer<typeof SystemOneScoreAnswerSchema>

export const SystemOneResponseSchema = z
  .object({
    model: z.string().meta({ description: 'Model name from the request.' }),
    answers: z
      .record(
        z.string(),
        z.xor([SystemOneChoiceAnswerSchema, SystemOneNoulAnswerSchema, SystemOneScoreAnswerSchema]),
      )
      .meta({ description: 'Answers keyed by the question names in the request.' }),
    usage: z.object({
      input_tokens: z
        .int()
        .min(0)
        .meta({
          description:
            'Total evaluated input tokens, including image positions. Shared context is counted again when the model scores questions separately.',
        }),
      output_tokens: z
        .int()
        .min(0)
        .meta({
          description:
            'Tokens generated internally for scoring, including prefix preparation and retries. May exceed the question count; not the length of the JSON response.',
        }),
    }),
  })
  .meta({ ref: 'SystemOneResponse' })

export type SystemOneResponse = z.infer<typeof SystemOneResponseSchema>

export const UsageMetricsSchema = z
  .object({
    request_count: z.int().min(0).meta({ description: 'Number of recorded requests.' }),
    usage_usd: z
      .number()
      .meta({
        description:
          'Total value of the requests in USD, including usage covered by your plan and usage paid from purchased credits.',
      })
      .exactOptional(),
    input_tokens: z
      .int()
      .meta({ description: 'Recorded input tokens, including cached input tokens.' })
      .exactOptional(),
    cached_input_tokens: z
      .int()
      .meta({
        description: 'Recorded input tokens read from cache, already included in input_tokens.',
      })
      .exactOptional(),
    output_tokens: z.int().meta({ description: 'Recorded output tokens.' }).exactOptional(),
  })
  .meta({ ref: 'UsageMetrics' })

export type UsageMetrics = z.infer<typeof UsageMetricsSchema>

export const UsageGroupSchema = z
  .intersection(
    UsageMetricsSchema,
    z.object({ model: z.string().meta({ description: 'Model name.' }) }),
  )
  .meta({ ref: 'UsageGroup' })

export type UsageGroup = z.infer<typeof UsageGroupSchema>

export const UsageSummarySchema = z
  .intersection(
    UsageMetricsSchema,
    z.object({
      groups: z
        .array(UsageGroupSchema)
        .meta({
          description:
            'Present when group_by is requested. Currently returns up to 10 groups selected across the entire range, ranked by usage_usd or by request_count when the range includes legacy requests. Groups use the same order in every bucket; groups without requests in a bucket are omitted.',
        })
        .exactOptional(),
      remainder: UsageMetricsSchema.meta({
        description:
          'Combined usage from groups outside the current limit. Omitted when there are no requests from additional groups.',
      }).exactOptional(),
    }),
  )
  .meta({ ref: 'UsageSummary' })

export type UsageSummary = z.infer<typeof UsageSummarySchema>

export const UsageBucketSchema = z
  .intersection(
    UsageSummarySchema,
    z.object({
      from: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Start of the bucket in UTC, inclusive.' }),
      until: z.iso
        .datetime({ offset: true })
        .meta({ description: 'End of the bucket in UTC, exclusive.' }),
      partial: z
        .boolean()
        .meta({
          description: 'Present and true for the current hour or day, which is still in progress.',
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'UsageBucket' })

export type UsageBucket = z.infer<typeof UsageBucketSchema>

export const UsageResponseSchema = z
  .object({
    range: z.enum(['24h', '7d', '30d']).meta({ description: 'Selected time range.' }),
    scope: z.enum(['self', 'team']).meta({ description: 'Selected usage scope.' }),
    granularity: z
      .enum(['hour', 'day'])
      .meta({ description: 'Set automatically: hour for 24h, day for 7d and 30d.' }),
    group_by: z
      .literal('model')
      .meta({ description: 'Selected grouping. Present when group_by is requested.' })
      .exactOptional(),
    from: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Start of the range in UTC, inclusive.' }),
    until: z.iso
      .datetime({ offset: true })
      .meta({ description: 'End of the range in UTC, exclusive.' }),
    totals: UsageSummarySchema.meta({
      description: 'Usage across the entire range, including groups in the remainder.',
    }),
    buckets: z
      .array(UsageBucketSchema)
      .meta({
        description: 'Usage in chronological order, including buckets with no recorded requests.',
      }),
  })
  .meta({ ref: 'UsageResponse' })

export type UsageResponse = z.infer<typeof UsageResponseSchema>

export const IncludedBalanceSchema = z
  .object({
    balance_usd: z.number().meta({ description: 'Remaining included credits in USD.' }),
    allowance_usd: z
      .number()
      .meta({ description: 'Included credits available for the full period in USD.' }),
    period: z.object({
      from: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Start of the included period in UTC, inclusive.' }),
      until: z.iso
        .datetime({ offset: true })
        .meta({ description: 'End of the included period in UTC, exclusive.' }),
    }),
  })
  .meta({ ref: 'IncludedBalance' })

export type IncludedBalance = z.infer<typeof IncludedBalanceSchema>

export const LegacyBalanceLimitSchema = z
  .object({
    remaining_percent: z
      .number()
      .min(0)
      .max(100)
      .meta({ description: 'Percentage of the limit remaining.' }),
    resets_at: z.iso.datetime({ offset: true }).meta({ description: 'Next reset time in UTC.' }),
  })
  .meta({ ref: 'LegacyBalanceLimit' })

export type LegacyBalanceLimit = z.infer<typeof LegacyBalanceLimitSchema>

export const LegacyIncludedBalanceSchema = z
  .object({ session: LegacyBalanceLimitSchema, weekly: LegacyBalanceLimitSchema })
  .meta({ ref: 'LegacyIncludedBalance' })

export type LegacyIncludedBalance = z.infer<typeof LegacyIncludedBalanceSchema>

export const BalanceResponseSchema = z
  .object({
    included: z.xor([IncludedBalanceSchema, LegacyIncludedBalanceSchema]),
    purchased: z.object({
      balance_usd: z
        .number()
        .meta({ description: 'Remaining unexpired purchased credits in USD.' }),
    }),
  })
  .meta({ ref: 'BalanceResponse' })

export type BalanceResponse = z.infer<typeof BalanceResponseSchema>

export const ErrorResponseSchema = z
  .object({
    error: z
      .string()
      .meta({ description: 'Error message describing what went wrong' })
      .exactOptional(),
  })
  .meta({ ref: 'ErrorResponse' })

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const DigestParamParamsSchema = resolver(z.string())

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'API Key' }
