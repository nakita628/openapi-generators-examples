import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ModelOptionsSchema = Type.Object(
  {
    seed: Type.Optional(Type.Integer({ description: 'Random seed used for reproducible outputs' })),
    temperature: Type.Optional(
      Type.Number({
        minimum: -3.4028234663852886e38,
        maximum: 3.4028234663852886e38,
        description: 'Controls randomness in generation (higher = more random)',
      }),
    ),
    top_k: Type.Optional(
      Type.Integer({ description: 'Limits next token selection to the K most likely' }),
    ),
    top_p: Type.Optional(
      Type.Number({
        minimum: -3.4028234663852886e38,
        maximum: 3.4028234663852886e38,
        description: 'Cumulative probability threshold for nucleus sampling',
      }),
    ),
    min_p: Type.Optional(
      Type.Number({
        minimum: -3.4028234663852886e38,
        maximum: 3.4028234663852886e38,
        description: 'Minimum probability threshold for token selection',
      }),
    ),
    stop: Type.Optional(
      Type.Union([Type.String(), Type.Array(Type.String())], {
        description: 'Stop sequences that will halt generation',
      }),
    ),
    num_ctx: Type.Optional(Type.Integer({ description: 'Context length size (number of tokens)' })),
    num_predict: Type.Optional(
      Type.Integer({ description: 'Maximum number of tokens to generate' }),
    ),
  },
  { ref: 'ModelOptions', description: 'Runtime options that control text generation' },
)

export type ModelOptions = Static<typeof ModelOptionsSchema>

export const ThinkValueSchema = Type.Union([Type.Boolean(), Type.String(), Type.Null()], {
  ref: 'ThinkValue',
  description:
    "Controls a model's thinking output. Use `/api/show` to discover the supported values and default for the selected model. `true` requests thinking, `false` requests no thinking output, and `null` uses the model default. String values are model-defined; supported names must match `/api/show` exactly. Numbers are not supported.",
})

export type ThinkValue = Static<typeof ThinkValueSchema>

export const GenerateRequestSchema = Type.Object(
  {
    model: Type.String({ description: 'Model name' }),
    prompt: Type.Optional(
      Type.String({ description: 'Text for the model to generate a response from' }),
    ),
    suffix: Type.Optional(
      Type.String({
        description:
          'Used for fill-in-the-middle models, text that appears after the user prompt and before the model response',
      }),
    ),
    images: Type.Optional(
      Type.Array(
        Type.String({ description: 'Base64-encoded images for models that support image input' }),
      ),
    ),
    format: Type.Optional(
      Type.Union([Type.String(), Type.Object({})], {
        description:
          'Structured output format for the model to generate a response from. Supports either the string `"json"` or a JSON schema object.',
      }),
    ),
    system: Type.Optional(
      Type.String({ description: 'System prompt for the model to generate a response from' }),
    ),
    stream: Type.Optional(
      Type.Boolean({
        description: 'When true, returns a stream of partial responses',
        default: true,
      }),
    ),
    think: Type.Optional(ThinkValueSchema),
    raw: Type.Optional(
      Type.Boolean({
        description:
          'When true, returns the raw response from the model without any prompt templating',
      }),
    ),
    keep_alive: Type.Optional(
      Type.Union([Type.String(), Type.Number()], {
        description: 'Model keep-alive duration (for example `5m` or `0` to unload immediately)',
      }),
    ),
    options: Type.Optional(ModelOptionsSchema),
    logprobs: Type.Optional(
      Type.Boolean({ description: 'Whether to return log probabilities of the output tokens' }),
    ),
    top_logprobs: Type.Optional(
      Type.Integer({
        description:
          'Number of most likely tokens to return at each token position when logprobs are enabled',
      }),
    ),
  },
  { ref: 'GenerateRequest' },
)

export type GenerateRequest = Static<typeof GenerateRequestSchema>

export const TokenLogprobSchema = Type.Object(
  {
    token: Type.Optional(Type.String({ description: 'The text representation of the token' })),
    logprob: Type.Optional(Type.Number({ description: 'The log probability of this token' })),
    bytes: Type.Optional(
      Type.Array(Type.Integer(), { description: 'The raw byte representation of the token' }),
    ),
  },
  {
    ref: 'TokenLogprob',
    description: 'Log probability information for a single token alternative',
  },
)

export type TokenLogprob = Static<typeof TokenLogprobSchema>

export const LogprobSchema = Type.Object(
  {
    token: Type.Optional(Type.String({ description: 'The text representation of the token' })),
    logprob: Type.Optional(Type.Number({ description: 'The log probability of this token' })),
    bytes: Type.Optional(
      Type.Array(Type.Integer(), { description: 'The raw byte representation of the token' }),
    ),
    top_logprobs: Type.Optional(
      Type.Array(TokenLogprobSchema, {
        description: 'Most likely tokens and their log probabilities at this position',
      }),
    ),
  },
  { ref: 'Logprob', description: 'Log probability information for a generated token' },
)

export type Logprob = Static<typeof LogprobSchema>

export const GenerateResponseSchema = Type.Object(
  {
    model: Type.Optional(Type.String({ description: 'Model name' })),
    created_at: Type.Optional(
      Type.String({ description: 'ISO 8601 timestamp of response creation' }),
    ),
    response: Type.Optional(Type.String({ description: "The model's generated text response" })),
    thinking: Type.Optional(Type.String({ description: "The model's generated thinking output" })),
    done: Type.Optional(Type.Boolean({ description: 'Indicates whether generation has finished' })),
    done_reason: Type.Optional(Type.String({ description: 'Reason the generation stopped' })),
    total_duration: Type.Optional(
      Type.Integer({ description: 'Time spent generating the response in nanoseconds' }),
    ),
    load_duration: Type.Optional(
      Type.Integer({ description: 'Time spent loading the model in nanoseconds' }),
    ),
    prompt_eval_count: Type.Optional(
      Type.Integer({ description: 'Number of input tokens in the prompt' }),
    ),
    prompt_eval_cached_count: Type.Optional(
      Type.Integer({ description: 'Number of prompt tokens read from the cache' }),
    ),
    prompt_eval_duration: Type.Optional(
      Type.Integer({ description: 'Time spent evaluating uncached prompt tokens in nanoseconds' }),
    ),
    eval_count: Type.Optional(
      Type.Integer({ description: 'Number of output tokens generated in the response' }),
    ),
    eval_duration: Type.Optional(
      Type.Integer({ description: 'Time spent generating tokens in nanoseconds' }),
    ),
    logprobs: Type.Optional(
      Type.Array(LogprobSchema, {
        description:
          'Log probability information for the generated tokens when logprobs are enabled',
      }),
    ),
  },
  { ref: 'GenerateResponse' },
)

export type GenerateResponse = Static<typeof GenerateResponseSchema>

export const GenerateStreamEventSchema = Type.Object(
  {
    model: Type.Optional(Type.String({ description: 'Model name' })),
    created_at: Type.Optional(
      Type.String({ description: 'ISO 8601 timestamp of response creation' }),
    ),
    response: Type.Optional(
      Type.String({ description: "The model's generated text response for this chunk" }),
    ),
    thinking: Type.Optional(
      Type.String({ description: "The model's generated thinking output for this chunk" }),
    ),
    done: Type.Optional(Type.Boolean({ description: 'Indicates whether the stream has finished' })),
    done_reason: Type.Optional(Type.String({ description: 'Reason streaming finished' })),
    total_duration: Type.Optional(
      Type.Integer({ description: 'Time spent generating the response in nanoseconds' }),
    ),
    load_duration: Type.Optional(
      Type.Integer({ description: 'Time spent loading the model in nanoseconds' }),
    ),
    prompt_eval_count: Type.Optional(
      Type.Integer({ description: 'Number of input tokens in the prompt' }),
    ),
    prompt_eval_cached_count: Type.Optional(
      Type.Integer({ description: 'Number of prompt tokens read from the cache' }),
    ),
    prompt_eval_duration: Type.Optional(
      Type.Integer({ description: 'Time spent evaluating uncached prompt tokens in nanoseconds' }),
    ),
    eval_count: Type.Optional(
      Type.Integer({ description: 'Number of output tokens generated in the response' }),
    ),
    eval_duration: Type.Optional(
      Type.Integer({ description: 'Time spent generating tokens in nanoseconds' }),
    ),
  },
  { ref: 'GenerateStreamEvent' },
)

export type GenerateStreamEvent = Static<typeof GenerateStreamEventSchema>

export const ToolCallSchema = Type.Object(
  {
    function: Type.Optional(
      Type.Object({
        name: Type.String({ description: 'Name of the function to call' }),
        description: Type.Optional(Type.String({ description: 'What the function does' })),
        arguments: Type.Optional(
          Type.Object({}, { description: 'JSON object of arguments to pass to the function' }),
        ),
      }),
    ),
  },
  { ref: 'ToolCall' },
)

export type ToolCall = Static<typeof ToolCallSchema>

export const ChatMessageSchema = Type.Object(
  {
    role: Type.Union(
      [
        Type.Literal('system'),
        Type.Literal('user'),
        Type.Literal('assistant'),
        Type.Literal('tool'),
      ],
      { description: 'Author of the message.' },
    ),
    content: Type.String({ description: 'Message text content' }),
    images: Type.Optional(
      Type.Array(Type.String({ description: 'Base64-encoded image content' }), {
        description: 'Optional list of inline images for multimodal models',
      }),
    ),
    tool_calls: Type.Optional(
      Type.Array(ToolCallSchema, { description: 'Tool call requests produced by the model' }),
    ),
  },
  { ref: 'ChatMessage' },
)

export type ChatMessage = Static<typeof ChatMessageSchema>

export const ToolDefinitionSchema = Type.Object(
  {
    type: Type.Literal('function', { description: 'Type of tool (always `function`)' }),
    function: Type.Object({
      name: Type.String({ description: 'Function name exposed to the model' }),
      description: Type.Optional(
        Type.String({ description: 'Human-readable description of the function' }),
      ),
      parameters: Type.Object({}, { description: 'JSON Schema for the function parameters' }),
    }),
  },
  { ref: 'ToolDefinition' },
)

export type ToolDefinition = Static<typeof ToolDefinitionSchema>

export const ChatRequestSchema = Type.Object(
  {
    model: Type.String({ description: 'Model name' }),
    messages: Type.Array(ChatMessageSchema, {
      description: 'Chat history as an array of message objects (each with a role and content)',
    }),
    tools: Type.Optional(
      Type.Array(ToolDefinitionSchema, {
        description: 'Optional list of function tools the model may call during the chat',
      }),
    ),
    format: Type.Optional(
      Type.Union([Type.Literal('json'), Type.Object({})], {
        description: 'Format to return a response in. Can be `json` or a JSON schema',
      }),
    ),
    options: Type.Optional(ModelOptionsSchema),
    stream: Type.Optional(Type.Boolean({ default: true })),
    think: Type.Optional(ThinkValueSchema),
    keep_alive: Type.Optional(
      Type.Union([Type.String(), Type.Number()], {
        description: 'Model keep-alive duration (for example `5m` or `0` to unload immediately)',
      }),
    ),
    logprobs: Type.Optional(
      Type.Boolean({ description: 'Whether to return log probabilities of the output tokens' }),
    ),
    top_logprobs: Type.Optional(
      Type.Integer({
        description:
          'Number of most likely tokens to return at each token position when logprobs are enabled',
      }),
    ),
  },
  { ref: 'ChatRequest' },
)

export type ChatRequest = Static<typeof ChatRequestSchema>

export const ChatResponseSchema = Type.Object(
  {
    model: Type.Optional(Type.String({ description: 'Model name used to generate this message' })),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of response creation (ISO 8601)',
      }),
    ),
    message: Type.Optional(
      Type.Object({
        role: Type.Optional(
          Type.Literal('assistant', { description: 'Always `assistant` for model responses' }),
        ),
        content: Type.Optional(Type.String({ description: 'Assistant message text' })),
        thinking: Type.Optional(
          Type.String({
            description: 'Optional deliberate thinking trace when `think` is enabled',
          }),
        ),
        tool_calls: Type.Optional(
          Type.Array(ToolCallSchema, { description: 'Tool calls requested by the assistant' }),
        ),
        images: Type.Optional(
          Type.Array(Type.String(), {
            description: 'Optional base64-encoded images in the response',
          }),
        ),
      }),
    ),
    done: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the chat response has finished' }),
    ),
    done_reason: Type.Optional(Type.String({ description: 'Reason the response finished' })),
    total_duration: Type.Optional(
      Type.Integer({ description: 'Total time spent generating in nanoseconds' }),
    ),
    load_duration: Type.Optional(
      Type.Integer({ description: 'Time spent loading the model in nanoseconds' }),
    ),
    prompt_eval_count: Type.Optional(
      Type.Integer({ description: 'Number of tokens in the prompt' }),
    ),
    prompt_eval_cached_count: Type.Optional(
      Type.Integer({ description: 'Number of prompt tokens read from the cache' }),
    ),
    prompt_eval_duration: Type.Optional(
      Type.Integer({ description: 'Time spent evaluating uncached prompt tokens in nanoseconds' }),
    ),
    eval_count: Type.Optional(
      Type.Integer({ description: 'Number of tokens generated in the response' }),
    ),
    eval_duration: Type.Optional(
      Type.Integer({ description: 'Time spent generating tokens in nanoseconds' }),
    ),
    logprobs: Type.Optional(
      Type.Array(LogprobSchema, {
        description:
          'Log probability information for the generated tokens when logprobs are enabled',
      }),
    ),
  },
  { ref: 'ChatResponse' },
)

export type ChatResponse = Static<typeof ChatResponseSchema>

export const ChatStreamEventSchema = Type.Object(
  {
    model: Type.Optional(Type.String({ description: 'Model name used for this stream event' })),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'When this chunk was created (ISO 8601)' }),
    ),
    message: Type.Optional(
      Type.Object({
        role: Type.Optional(Type.String({ description: 'Role of the message for this chunk' })),
        content: Type.Optional(Type.String({ description: 'Partial assistant message text' })),
        thinking: Type.Optional(
          Type.String({ description: 'Partial thinking text when `think` is enabled' }),
        ),
        tool_calls: Type.Optional(
          Type.Array(ToolCallSchema, { description: 'Partial tool calls, if any' }),
        ),
        images: Type.Optional(
          Type.Array(Type.String(), { description: 'Partial base64-encoded images, when present' }),
        ),
      }),
    ),
    done: Type.Optional(Type.Boolean({ description: 'True for the final event in the stream' })),
  },
  { ref: 'ChatStreamEvent' },
)

export type ChatStreamEvent = Static<typeof ChatStreamEventSchema>

export const ThinkingSchema = Type.Object(
  {
    values: Type.Array(Type.Union([Type.Boolean(), Type.String()]), {
      description:
        "Values explicitly supported by the model's `think` request field. Booleans represent on/off controls and strings represent model-defined levels. An array containing only `false` identifies a model without thinking support.",
    }),
    default: Type.Union([Type.Boolean(), Type.String()], {
      description:
        'Value used when `think` is not set. For models that use this metadata for named thinking levels, unsupported names resolve to this default.',
    }),
  },
  {
    ref: 'Thinking',
    description:
      'Thinking controls advertised by a model. Models without thinking metadata omit this field.',
  },
)

export type Thinking = Static<typeof ThinkingSchema>

export const StatusEventSchema = Type.Object(
  {
    status: Type.Optional(Type.String({ description: 'Human-readable status message' })),
    digest: Type.Optional(
      Type.String({ description: 'Content digest associated with the status, if applicable' }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'Total number of bytes expected for the operation' }),
    ),
    completed: Type.Optional(Type.Integer({ description: 'Number of bytes transferred so far' })),
  },
  { ref: 'StatusEvent' },
)

export type StatusEvent = Static<typeof StatusEventSchema>

export const StatusResponseSchema = Type.Object(
  { status: Type.Optional(Type.String({ description: 'Current status message' })) },
  { ref: 'StatusResponse' },
)

export type StatusResponse = Static<typeof StatusResponseSchema>

export const EmbedRequestSchema = Type.Object(
  {
    model: Type.String({ description: 'Model name' }),
    input: Type.Union([Type.String(), Type.Array(Type.String())], {
      description: 'Text or array of texts to generate embeddings for',
    }),
    truncate: Type.Optional(
      Type.Boolean({
        description:
          'If true, truncate inputs that exceed the context window. If false, returns an error.',
        default: true,
      }),
    ),
    dimensions: Type.Optional(
      Type.Integer({ description: 'Number of dimensions to generate embeddings for' }),
    ),
    keep_alive: Type.Optional(Type.String({ description: 'Model keep-alive duration' })),
    options: Type.Optional(ModelOptionsSchema),
  },
  { ref: 'EmbedRequest' },
)

export type EmbedRequest = Static<typeof EmbedRequestSchema>

export const EmbedResponseSchema = Type.Object(
  {
    model: Type.Optional(Type.String({ description: 'Model that produced the embeddings' })),
    embeddings: Type.Optional(
      Type.Array(Type.Array(Type.Number()), { description: 'Array of vector embeddings' }),
    ),
    total_duration: Type.Optional(
      Type.Integer({ description: 'Total time spent generating in nanoseconds' }),
    ),
    load_duration: Type.Optional(Type.Integer({ description: 'Load time in nanoseconds' })),
    prompt_eval_count: Type.Optional(
      Type.Integer({ description: 'Number of input tokens processed to generate embeddings' }),
    ),
  },
  { ref: 'EmbedResponse' },
)

export type EmbedResponse = Static<typeof EmbedResponseSchema>

export const CreateRequestSchema = Type.Object(
  {
    model: Type.String({ description: 'Name for the model to create' }),
    from: Type.Optional(Type.String({ description: 'Existing model to create from' })),
    template: Type.Optional(Type.String({ description: 'Prompt template to use for the model' })),
    renderer: Type.Optional(Type.String({ description: 'Name of the renderer for the model' })),
    parser: Type.Optional(Type.String({ description: 'Name of the parser for the model' })),
    files: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Source file names mapped to their SHA-256 digests. Split GGUF models must include each shard under its original split filename.',
      }),
    ),
    draft_files: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Draft source file names mapped to their SHA-256 digests',
      }),
    ),
    license: Type.Optional(
      Type.Union([Type.String(), Type.Array(Type.String())], {
        description: 'License string or list of licenses for the model',
      }),
    ),
    system: Type.Optional(Type.String({ description: 'System prompt to embed in the model' })),
    parameters: Type.Optional(
      Type.Object({}, { description: 'Key-value parameters for the model' }),
    ),
    messages: Type.Optional(
      Type.Array(ChatMessageSchema, { description: 'Message history to use for the model' }),
    ),
    quantize: Type.Optional(
      Type.String({ description: 'Quantization level to apply during import (e.g. `nvfp4`)' }),
    ),
    draft_quantize: Type.Optional(
      Type.String({ description: 'Quantization level to apply to draft weights during import' }),
    ),
    requires: Type.Optional(
      Type.String({ description: 'Minimum Ollama version required by the model' }),
    ),
    capabilities: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Capabilities to add without removing inherited or inferred capabilities (e.g. `decision` for compatible decision models)',
      }),
    ),
    stream: Type.Optional(Type.Boolean({ description: 'Stream status updates', default: true })),
  },
  { ref: 'CreateRequest' },
)

export type CreateRequest = Static<typeof CreateRequestSchema>

export const CopyRequestSchema = Type.Object(
  {
    source: Type.String({ description: 'Existing model name to copy from' }),
    destination: Type.String({ description: 'New model name to create' }),
  },
  { ref: 'CopyRequest' },
)

export type CopyRequest = Static<typeof CopyRequestSchema>

export const DeleteRequestSchema = Type.Object(
  { model: Type.String({ description: 'Model name to delete' }) },
  { ref: 'DeleteRequest' },
)

export type DeleteRequest = Static<typeof DeleteRequestSchema>

export const PullRequestSchema = Type.Object(
  {
    model: Type.String({ description: 'Name of the model to download' }),
    insecure: Type.Optional(
      Type.Boolean({ description: 'Allow downloading over insecure connections' }),
    ),
    stream: Type.Optional(Type.Boolean({ description: 'Stream progress updates', default: true })),
  },
  { ref: 'PullRequest' },
)

export type PullRequest = Static<typeof PullRequestSchema>

export const PushRequestSchema = Type.Object(
  {
    model: Type.String({ description: 'Name of the model to publish' }),
    insecure: Type.Optional(
      Type.Boolean({ description: 'Allow publishing over insecure connections' }),
    ),
    stream: Type.Optional(Type.Boolean({ description: 'Stream progress updates', default: true })),
  },
  { ref: 'PushRequest' },
)

export type PushRequest = Static<typeof PushRequestSchema>

export const ShowRequestSchema = Type.Object(
  {
    model: Type.String({ description: 'Model name to show' }),
    verbose: Type.Optional(
      Type.Boolean({ description: 'If true, includes large verbose fields in the response.' }),
    ),
  },
  { ref: 'ShowRequest' },
)

export type ShowRequest = Static<typeof ShowRequestSchema>

export const ShowResponseSchema = Type.Object(
  {
    thinking: Type.Optional(ThinkingSchema),
    parameters: Type.Optional(
      Type.String({ description: 'Model parameter settings serialized as text' }),
    ),
    license: Type.Optional(
      Type.String({
        description:
          'All license text for the model, with multiple licenses joined by newlines. Use `licenses` instead.',
        deprecated: true,
      }),
    ),
    licenses: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'One entry per license layer, in manifest order (for example, a base model and a draft model from different publishers)',
      }),
    ),
    modified_at: Type.Optional(
      Type.String({ description: 'Last modified timestamp in ISO 8601 format' }),
    ),
    details: Type.Optional(Type.Object({}, { description: 'High-level model details' })),
    template: Type.Optional(
      Type.String({ description: 'The template used by the model to render prompts' }),
    ),
    renderer: Type.Optional(
      Type.String({
        description: 'The effective chat renderer of the model (aliases resolved), when one is set',
      }),
    ),
    parser: Type.Optional(
      Type.String({ description: 'The output parser configured on the model, when one is set' }),
    ),
    template_source: Type.Optional(
      Type.String({
        description:
          "Where the chat prompt actually comes from; one of `renderer_parser`, `renderer`, `parser` (a Go renderer runs and any packaged template is inert), `harmony`, `go_template`, `gguf_chat_template` (the runner renders the GGUF's embedded jinja), or `none`",
      }),
    ),
    capabilities: Type.Optional(
      Type.Array(Type.String(), { description: 'List of supported features' }),
    ),
    model_info: Type.Optional(Type.Object({}, { description: 'Additional model metadata' })),
  },
  { ref: 'ShowResponse' },
)

export type ShowResponse = Static<typeof ShowResponseSchema>

export const ModelSummarySchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Model name' })),
    model: Type.Optional(Type.String({ description: 'Model name' })),
    remote_model: Type.Optional(
      Type.String({ description: 'Name of the upstream model, if the model is remote' }),
    ),
    remote_host: Type.Optional(
      Type.String({ description: 'URL of the upstream Ollama host, if the model is remote' }),
    ),
    modified_at: Type.Optional(
      Type.String({ description: 'Last modified timestamp in ISO 8601 format' }),
    ),
    size: Type.Optional(Type.Integer({ description: 'Total size of the model on disk in bytes' })),
    digest: Type.Optional(
      Type.String({ description: 'SHA256 digest identifier of the model contents' }),
    ),
    details: Type.Optional(
      Type.Object(
        {
          format: Type.Optional(
            Type.String({ description: 'Model file format (for example `gguf`)' }),
          ),
          family: Type.Optional(
            Type.String({ description: 'Primary model family (for example `llama`)' }),
          ),
          families: Type.Optional(
            Type.Array(Type.String(), {
              description: 'All families the model belongs to, when applicable',
            }),
          ),
          parameter_size: Type.Optional(
            Type.String({
              description: 'Approximate parameter count label (for example `7B`, `13B`)',
            }),
          ),
          quantization_level: Type.Optional(
            Type.String({ description: 'Quantization level used (for example `Q4_0`)' }),
          ),
        },
        { description: "Additional information about the model's format and family" },
      ),
    ),
  },
  { ref: 'ModelSummary', description: 'Summary information for a locally available model' },
)

export type ModelSummary = Static<typeof ModelSummarySchema>

export const ListResponseSchema = Type.Object(
  { models: Type.Optional(Type.Array(ModelSummarySchema)) },
  { ref: 'ListResponse' },
)

export type ListResponse = Static<typeof ListResponseSchema>

export const PsSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name of the running model' })),
    model: Type.Optional(Type.String({ description: 'Name of the running model' })),
    size: Type.Optional(Type.Integer({ description: 'Size of the model in bytes' })),
    digest: Type.Optional(Type.String({ description: 'SHA256 digest of the model' })),
    details: Type.Optional(
      Type.Object({}, { description: 'Model details such as format and family' }),
    ),
    expires_at: Type.Optional(Type.String({ description: 'Time when the model will be unloaded' })),
    size_vram: Type.Optional(Type.Integer({ description: 'VRAM usage in bytes' })),
    context_length: Type.Optional(
      Type.Integer({ description: 'Context length for the running model' }),
    ),
  },
  { ref: 'Ps' },
)

export type Ps = Static<typeof PsSchema>

export const PsResponseSchema = Type.Object(
  { models: Type.Optional(Type.Array(PsSchema, { description: 'Currently running models' })) },
  { ref: 'PsResponse' },
)

export type PsResponse = Static<typeof PsResponseSchema>

export const WebSearchRequestSchema = Type.Object(
  {
    query: Type.String({ description: 'Search query string' }),
    max_results: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 10,
        description: 'Maximum number of results to return',
        default: 5,
      }),
    ),
  },
  { ref: 'WebSearchRequest' },
)

export type WebSearchRequest = Static<typeof WebSearchRequestSchema>

export const WebSearchResultSchema = Type.Object(
  {
    title: Type.Optional(Type.String({ description: 'Page title of the result' })),
    url: Type.Optional(Type.String({ format: 'uri', description: 'Resolved URL for the result' })),
    content: Type.Optional(Type.String({ description: 'Extracted text content snippet' })),
  },
  { ref: 'WebSearchResult' },
)

export type WebSearchResult = Static<typeof WebSearchResultSchema>

export const WebSearchResponseSchema = Type.Object(
  {
    results: Type.Optional(
      Type.Array(WebSearchResultSchema, { description: 'Array of matching search results' }),
    ),
  },
  { ref: 'WebSearchResponse' },
)

export type WebSearchResponse = Static<typeof WebSearchResponseSchema>

export const WebFetchRequestSchema = Type.Object(
  { url: Type.String({ format: 'uri', description: 'The URL to fetch' }) },
  { ref: 'WebFetchRequest' },
)

export type WebFetchRequest = Static<typeof WebFetchRequestSchema>

export const WebFetchResponseSchema = Type.Object(
  {
    title: Type.Optional(Type.String({ description: 'Title of the fetched page' })),
    content: Type.Optional(Type.String({ description: 'Extracted page content' })),
    links: Type.Optional(
      Type.Array(Type.String({ format: 'uri' }), { description: 'Links found on the page' }),
    ),
  },
  { ref: 'WebFetchResponse' },
)

export type WebFetchResponse = Static<typeof WebFetchResponseSchema>

export const VersionResponseSchema = Type.Object(
  { version: Type.Optional(Type.String({ description: 'Version of Ollama' })) },
  { ref: 'VersionResponse' },
)

export type VersionResponse = Static<typeof VersionResponseSchema>

export const SystemOneContentSchema = Type.Union(
  [Type.String({ pattern: '\\S' }), Type.Any(), Type.Array(Type.Any())],
  {
    ref: 'SystemOneContent',
    description:
      'A nonempty string, or an object or array serialized as JSON text. Not interpreted as chat messages or multimodal input.',
  },
)

export type SystemOneContent = Static<typeof SystemOneContentSchema>

export const SystemOneChoiceQuestionSchema = Type.Object(
  {
    type: Type.Literal('choice'),
    instructions: SystemOneContentSchema,
    criteria: Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()]), {
      minProperties: 2,
      maxProperties: 255,
      propertyNames: Type.String({ pattern: '\\S' }),
      description:
        "Option keys mapped to descriptions, or null for a bare label. Keys must not be blank; ties follow the model's option order. The option limit depends on the model.",
    }),
  },
  { ref: 'SystemOneChoiceQuestion' },
)

export type SystemOneChoiceQuestion = Static<typeof SystemOneChoiceQuestionSchema>

export const SystemOneNoulQuestionSchema = Type.Object(
  {
    type: Type.Literal('noul'),
    instructions: SystemOneContentSchema,
    criteria: Type.Optional(
      Type.Object(
        { false: Type.Optional(Type.String()), true: Type.Optional(Type.String()) },
        {
          additionalProperties: false,
          description:
            'Optional descriptions for the two outcomes. Omitted entries use model-specific defaults.',
        },
      ),
    ),
  },
  { ref: 'SystemOneNoulQuestion' },
)

export type SystemOneNoulQuestion = Static<typeof SystemOneNoulQuestionSchema>

export const SystemOneScoreQuestionSchema = Type.Object(
  {
    type: Type.Literal('score'),
    instructions: SystemOneContentSchema,
    criteria: Type.Array(Type.String(), {
      minItems: 2,
      maxItems: 10,
      description:
        'Descriptions ordered from the lowest score (index 0) to the highest. Defines a scale from 0 to the number of criteria minus 1.',
    }),
  },
  { ref: 'SystemOneScoreQuestion' },
)

export type SystemOneScoreQuestion = Static<typeof SystemOneScoreQuestionSchema>

export const SystemOneRequestSchema = Type.Object(
  {
    model: Type.String({
      pattern: '\\S',
      description:
        "Model trained for System One, such as nimble, or clef:cloud for Ollama's cloud.",
    }),
    state: SystemOneContentSchema,
    images: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Base64-encoded images shared by all questions, in request order. Requires a model with vision, such as Clef. Models with audio input also accept WAV clips here. URLs and data URLs are not supported.',
      }),
    ),
    questions: Type.Record(
      Type.String(),
      Type.Union([
        SystemOneChoiceQuestionSchema,
        SystemOneNoulQuestionSchema,
        SystemOneScoreQuestionSchema,
      ]),
      {
        minProperties: 1,
        maxProperties: 64,
        propertyNames: Type.String({ pattern: '\\S' }),
        description:
          'Named questions about the shared state. Answers are not passed to later questions. Cloud models accept names of up to 100 ASCII letters, digits, `_`, `.`, or `-`.',
      },
    ),
    keep_alive: Type.Optional(
      Type.Union([Type.String(), Type.Number()], {
        description:
          "How long to keep the model loaded after the request, as a duration string (such as 5m) or seconds. Zero unloads after the request; a negative value keeps it loaded. Defaults to the server's keep-alive setting (5m unless configured otherwise).",
      }),
    ),
  },
  { ref: 'SystemOneRequest' },
)

export type SystemOneRequest = Static<typeof SystemOneRequestSchema>

export const SystemOneProbabilitiesSchema = Type.Record(
  Type.String(),
  Type.Number({ minimum: 0, maximum: 1 }),
  {
    ref: 'SystemOneProbabilities',
    description:
      'Probabilities normalized over the supplied candidates, summing to 1 subject to floating-point precision.',
  },
)

export type SystemOneProbabilities = Static<typeof SystemOneProbabilitiesSchema>

export const SystemOneConfidenceSchema = Type.Number({
  ref: 'SystemOneConfidence',
  minimum: 0,
  maximum: 1,
  description:
    'Distribution concentration, calculated as 1 - H(p) / ln(N), where H(p) is entropy and N is the candidate count. Zero means uniform probabilities; values near 1 mean one candidate dominates. Not calibrated correctness.',
})

export type SystemOneConfidence = Static<typeof SystemOneConfidenceSchema>

export const SystemOneChoiceAnswerSchema = Type.Object(
  {
    type: Type.Literal('choice'),
    choice: Type.String({
      description: "Option key with the highest probability. Ties follow the model's option order.",
    }),
    probabilities: SystemOneProbabilitiesSchema,
    confidence: SystemOneConfidenceSchema,
  },
  { ref: 'SystemOneChoiceAnswer' },
)

export type SystemOneChoiceAnswer = Static<typeof SystemOneChoiceAnswerSchema>

export const SystemOneNoulAnswerSchema = Type.Object(
  {
    type: Type.Literal('noul'),
    noul: Type.Number({
      minimum: 0,
      maximum: 1,
      description:
        'Probability of true among the false and true candidates. This is a number, not a Boolean.',
    }),
  },
  { ref: 'SystemOneNoulAnswer' },
)

export type SystemOneNoulAnswer = Static<typeof SystemOneNoulAnswerSchema>

export const SystemOneScoreAnswerSchema = Type.Object(
  {
    type: Type.Literal('score'),
    score: Type.Number({
      minimum: 0,
      maximum: 9,
      description:
        'Probability-weighted average of the zero-based criterion indices, from 0 to the number of criteria minus 1. Not rounded to a level or normalized to 0–1.',
    }),
    legend: Type.Record(Type.String(), Type.String(), {
      description: 'Zero-based indices as string keys mapped to the criterion descriptions.',
    }),
    probabilities: SystemOneProbabilitiesSchema,
    confidence: SystemOneConfidenceSchema,
  },
  { ref: 'SystemOneScoreAnswer' },
)

export type SystemOneScoreAnswer = Static<typeof SystemOneScoreAnswerSchema>

export const SystemOneResponseSchema = Type.Object(
  {
    model: Type.String({ description: 'Model name from the request.' }),
    answers: Type.Record(
      Type.String(),
      Type.Union([
        SystemOneChoiceAnswerSchema,
        SystemOneNoulAnswerSchema,
        SystemOneScoreAnswerSchema,
      ]),
      { description: 'Answers keyed by the question names in the request.' },
    ),
    usage: Type.Object({
      input_tokens: Type.Integer({
        minimum: 0,
        description:
          'Total evaluated input tokens, including image positions. Shared context is counted again when the model scores questions separately.',
      }),
      output_tokens: Type.Integer({
        minimum: 0,
        description:
          'Tokens generated internally for scoring, including prefix preparation and retries. May exceed the question count; not the length of the JSON response.',
      }),
    }),
  },
  { ref: 'SystemOneResponse' },
)

export type SystemOneResponse = Static<typeof SystemOneResponseSchema>

export const UsageMetricsSchema = Type.Object(
  {
    request_count: Type.Integer({ minimum: 0, description: 'Number of recorded requests.' }),
    usage_usd: Type.Optional(
      Type.Number({
        description:
          'Total value of the requests in USD, including usage covered by your plan and usage paid from purchased credits.',
      }),
    ),
    input_tokens: Type.Optional(
      Type.Integer({ description: 'Recorded input tokens, including cached input tokens.' }),
    ),
    cached_input_tokens: Type.Optional(
      Type.Integer({
        description: 'Recorded input tokens read from cache, already included in input_tokens.',
      }),
    ),
    output_tokens: Type.Optional(Type.Integer({ description: 'Recorded output tokens.' })),
  },
  { ref: 'UsageMetrics' },
)

export type UsageMetrics = Static<typeof UsageMetricsSchema>

export const UsageGroupSchema = Type.Intersect(
  [UsageMetricsSchema, Type.Object({ model: Type.String({ description: 'Model name.' }) })],
  { ref: 'UsageGroup' },
)

export type UsageGroup = Static<typeof UsageGroupSchema>

export const UsageSummarySchema = Type.Intersect(
  [
    UsageMetricsSchema,
    Type.Object({
      groups: Type.Optional(
        Type.Array(UsageGroupSchema, {
          description:
            'Present when group_by is requested. Currently returns up to 10 groups selected across the entire range, ranked by usage_usd or by request_count when the range includes legacy requests. Groups use the same order in every bucket; groups without requests in a bucket are omitted.',
        }),
      ),
      remainder: Type.Optional(UsageMetricsSchema),
    }),
  ],
  { ref: 'UsageSummary' },
)

export type UsageSummary = Static<typeof UsageSummarySchema>

export const UsageBucketSchema = Type.Intersect(
  [
    UsageSummarySchema,
    Type.Object({
      from: Type.String({
        format: 'date-time',
        description: 'Start of the bucket in UTC, inclusive.',
      }),
      until: Type.String({
        format: 'date-time',
        description: 'End of the bucket in UTC, exclusive.',
      }),
      partial: Type.Optional(
        Type.Boolean({
          description: 'Present and true for the current hour or day, which is still in progress.',
        }),
      ),
    }),
  ],
  { ref: 'UsageBucket' },
)

export type UsageBucket = Static<typeof UsageBucketSchema>

export const UsageResponseSchema = Type.Object(
  {
    range: Type.Union([Type.Literal('24h'), Type.Literal('7d'), Type.Literal('30d')], {
      description: 'Selected time range.',
    }),
    scope: Type.Union([Type.Literal('self'), Type.Literal('team')], {
      description: 'Selected usage scope.',
    }),
    granularity: Type.Union([Type.Literal('hour'), Type.Literal('day')], {
      description: 'Set automatically: hour for 24h, day for 7d and 30d.',
    }),
    group_by: Type.Optional(
      Type.Literal('model', {
        description: 'Selected grouping. Present when group_by is requested.',
      }),
    ),
    from: Type.String({
      format: 'date-time',
      description: 'Start of the range in UTC, inclusive.',
    }),
    until: Type.String({ format: 'date-time', description: 'End of the range in UTC, exclusive.' }),
    totals: UsageSummarySchema,
    buckets: Type.Array(UsageBucketSchema, {
      description: 'Usage in chronological order, including buckets with no recorded requests.',
    }),
  },
  { ref: 'UsageResponse' },
)

export type UsageResponse = Static<typeof UsageResponseSchema>

export const IncludedBalanceSchema = Type.Object(
  {
    balance_usd: Type.Number({ description: 'Remaining included credits in USD.' }),
    allowance_usd: Type.Number({
      description: 'Included credits available for the full period in USD.',
    }),
    period: Type.Object({
      from: Type.String({
        format: 'date-time',
        description: 'Start of the included period in UTC, inclusive.',
      }),
      until: Type.String({
        format: 'date-time',
        description: 'End of the included period in UTC, exclusive.',
      }),
    }),
  },
  { ref: 'IncludedBalance' },
)

export type IncludedBalance = Static<typeof IncludedBalanceSchema>

export const LegacyBalanceLimitSchema = Type.Object(
  {
    remaining_percent: Type.Number({
      minimum: 0,
      maximum: 100,
      description: 'Percentage of the limit remaining.',
    }),
    resets_at: Type.String({ format: 'date-time', description: 'Next reset time in UTC.' }),
  },
  { ref: 'LegacyBalanceLimit' },
)

export type LegacyBalanceLimit = Static<typeof LegacyBalanceLimitSchema>

export const LegacyIncludedBalanceSchema = Type.Object(
  { session: LegacyBalanceLimitSchema, weekly: LegacyBalanceLimitSchema },
  { ref: 'LegacyIncludedBalance' },
)

export type LegacyIncludedBalance = Static<typeof LegacyIncludedBalanceSchema>

export const BalanceResponseSchema = Type.Object(
  {
    included: Type.Union([IncludedBalanceSchema, LegacyIncludedBalanceSchema]),
    purchased: Type.Object({
      balance_usd: Type.Number({ description: 'Remaining unexpired purchased credits in USD.' }),
    }),
  },
  { ref: 'BalanceResponse' },
)

export type BalanceResponse = Static<typeof BalanceResponseSchema>

export const ErrorResponseSchema = Type.Object(
  {
    error: Type.Optional(Type.String({ description: 'Error message describing what went wrong' })),
  },
  { ref: 'ErrorResponse' },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const DigestParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'API Key' }
