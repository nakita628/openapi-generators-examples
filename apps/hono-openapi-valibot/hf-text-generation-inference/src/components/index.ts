import * as v from 'valibot'

export const FinishReasonSchema = v.pipe(
  v.pipe(
    v.picklist(['length', 'eos_token', 'stop_sequence']),
    v.metadata({ examples: ['Length'] }),
  ),
  v.metadata({ ref: 'FinishReason' }),
)

export type FinishReason = v.InferOutput<typeof FinishReasonSchema>

export const PrefillTokenSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      v.metadata({ examples: [0] }),
    ),
    logprob: v.pipe(
      v.nullable(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.metadata({ examples: [-0.34] }),
    ),
    text: v.pipe(v.string(), v.metadata({ examples: ['test'] })),
  }),
  v.metadata({ ref: 'PrefillToken' }),
)

export type PrefillToken = v.InferOutput<typeof PrefillTokenSchema>

export const TokenSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      v.metadata({ examples: [0] }),
    ),
    logprob: v.pipe(
      v.nullable(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.metadata({ examples: [-0.34] }),
    ),
    special: v.pipe(v.boolean(), v.metadata({ examples: ['false'] })),
    text: v.pipe(v.string(), v.metadata({ examples: ['test'] })),
  }),
  v.metadata({ ref: 'Token' }),
)

export type Token = v.InferOutput<typeof TokenSchema>

export const BestOfSequenceSchema = v.pipe(
  v.object({
    finish_reason: FinishReasonSchema,
    generated_text: v.pipe(v.string(), v.metadata({ examples: ['test'] })),
    generated_tokens: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      v.metadata({ examples: [1] }),
    ),
    prefill: v.array(PrefillTokenSchema),
    seed: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
        ),
        v.metadata({ examples: [42] }),
      ),
    ),
    tokens: v.array(TokenSchema),
    top_tokens: v.optional(v.array(v.array(TokenSchema))),
  }),
  v.metadata({ ref: 'BestOfSequence' }),
)

export type BestOfSequence = v.InferOutput<typeof BestOfSequenceSchema>

export const ChatCompletionTopLogprobSchema = v.pipe(
  v.object({
    logprob: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    token: v.string(),
  }),
  v.metadata({ ref: 'ChatCompletionTopLogprob' }),
)

export type ChatCompletionTopLogprob = v.InferOutput<typeof ChatCompletionTopLogprobSchema>

export const ChatCompletionLogprobSchema = v.pipe(
  v.object({
    logprob: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    token: v.string(),
    top_logprobs: v.array(ChatCompletionTopLogprobSchema),
  }),
  v.metadata({ ref: 'ChatCompletionLogprob' }),
)

export type ChatCompletionLogprob = v.InferOutput<typeof ChatCompletionLogprobSchema>

export const ChatCompletionLogprobsSchema = v.pipe(
  v.object({ content: v.array(ChatCompletionLogprobSchema) }),
  v.metadata({ ref: 'ChatCompletionLogprobs' }),
)

export type ChatCompletionLogprobs = v.InferOutput<typeof ChatCompletionLogprobsSchema>

export const TextMessageSchema = v.pipe(
  v.object({
    content: v.pipe(v.string(), v.metadata({ examples: ['My name is David and I'] })),
    role: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
    tool_call_id: v.optional(v.nullable(v.string())),
  }),
  v.metadata({ ref: 'TextMessage' }),
)

export type TextMessage = v.InferOutput<typeof TextMessageSchema>

export const FunctionDefinitionSchema = v.pipe(
  v.object({
    arguments: v.any(),
    description: v.optional(v.nullable(v.string())),
    name: v.string(),
  }),
  v.metadata({ ref: 'FunctionDefinition' }),
)

export type FunctionDefinition = v.InferOutput<typeof FunctionDefinitionSchema>

export const ToolCallSchema = v.pipe(
  v.object({ function: FunctionDefinitionSchema, id: v.string(), type: v.string() }),
  v.metadata({ ref: 'ToolCall' }),
)

export type ToolCall = v.InferOutput<typeof ToolCallSchema>

export const ToolCallMessageSchema = v.pipe(
  v.object({
    role: v.pipe(v.string(), v.metadata({ examples: ['assistant'] })),
    tool_calls: v.array(ToolCallSchema),
  }),
  v.metadata({ ref: 'ToolCallMessage' }),
)

export type ToolCallMessage = v.InferOutput<typeof ToolCallMessageSchema>

export const OutputMessageSchema = v.pipe(
  v.union([TextMessageSchema, ToolCallMessageSchema]),
  v.metadata({ ref: 'OutputMessage' }),
)

export type OutputMessage = v.InferOutput<typeof OutputMessageSchema>

export const ChatCompletionCompleteSchema = v.pipe(
  v.object({
    finish_reason: v.string(),
    index: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
    ),
    logprobs: v.optional(v.nullable(ChatCompletionLogprobsSchema)),
    message: OutputMessageSchema,
  }),
  v.metadata({ ref: 'ChatCompletionComplete' }),
)

export type ChatCompletionComplete = v.InferOutput<typeof ChatCompletionCompleteSchema>

export const UsageSchema = v.pipe(
  v.object({
    completion_tokens: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
    ),
    prompt_tokens: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
    ),
    total_tokens: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
    ),
  }),
  v.metadata({ ref: 'Usage' }),
)

export type Usage = v.InferOutput<typeof UsageSchema>

export const ChatCompletionSchema = v.pipe(
  v.object({
    choices: v.array(ChatCompletionCompleteSchema),
    created: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      v.metadata({ examples: ['1706270835'] }),
    ),
    id: v.string(),
    model: v.pipe(v.string(), v.metadata({ examples: ['mistralai/Mistral-7B-Instruct-v0.2'] })),
    system_fingerprint: v.string(),
    usage: UsageSchema,
  }),
  v.metadata({ ref: 'ChatCompletion' }),
)

export type ChatCompletion = v.InferOutput<typeof ChatCompletionSchema>

export const FunctionSchema = v.pipe(
  v.object({ arguments: v.string(), name: v.optional(v.nullable(v.string())) }),
  v.metadata({ ref: 'Function' }),
)

export type Function = v.InferOutput<typeof FunctionSchema>

export const DeltaToolCallSchema = v.pipe(
  v.object({
    function: FunctionSchema,
    id: v.string(),
    index: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
    ),
    type: v.string(),
  }),
  v.metadata({ ref: 'DeltaToolCall' }),
)

export type DeltaToolCall = v.InferOutput<typeof DeltaToolCallSchema>

export const ToolCallDeltaSchema = v.pipe(
  v.object({
    role: v.pipe(v.string(), v.metadata({ examples: ['assistant'] })),
    tool_calls: v.array(DeltaToolCallSchema),
  }),
  v.metadata({ ref: 'ToolCallDelta' }),
)

export type ToolCallDelta = v.InferOutput<typeof ToolCallDeltaSchema>

export const ChatCompletionDeltaSchema = v.pipe(
  v.union([TextMessageSchema, ToolCallDeltaSchema]),
  v.metadata({ ref: 'ChatCompletionDelta' }),
)

export type ChatCompletionDelta = v.InferOutput<typeof ChatCompletionDeltaSchema>

export const ChatCompletionChoiceSchema = v.pipe(
  v.object({
    delta: ChatCompletionDeltaSchema,
    finish_reason: v.optional(v.nullable(v.string())),
    index: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
    ),
    logprobs: v.optional(v.nullable(ChatCompletionLogprobsSchema)),
  }),
  v.metadata({ ref: 'ChatCompletionChoice' }),
)

export type ChatCompletionChoice = v.InferOutput<typeof ChatCompletionChoiceSchema>

export const ChatCompletionChunkSchema = v.pipe(
  v.object({
    choices: v.array(ChatCompletionChoiceSchema),
    created: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      v.metadata({ examples: ['1706270978'] }),
    ),
    id: v.string(),
    model: v.pipe(v.string(), v.metadata({ examples: ['mistralai/Mistral-7B-Instruct-v0.2'] })),
    system_fingerprint: v.string(),
    usage: v.optional(v.nullable(UsageSchema)),
  }),
  v.metadata({ ref: 'ChatCompletionChunk' }),
)

export type ChatCompletionChunk = v.InferOutput<typeof ChatCompletionChunkSchema>

export const UrlSchema = v.pipe(v.object({ url: v.string() }), v.metadata({ ref: 'Url' }))

export type Url = v.InferOutput<typeof UrlSchema>

export const MessageChunkSchema = v.pipe(
  v.variant('type', [
    v.object({ text: v.string(), type: v.literal('text') }),
    v.object({ image_url: UrlSchema, type: v.literal('image_url') }),
  ]),
  v.metadata({ ref: 'MessageChunk' }),
)

export type MessageChunk = v.InferOutput<typeof MessageChunkSchema>

export const MessageContentSchema = v.pipe(
  v.union([v.string(), v.array(MessageChunkSchema)]),
  v.metadata({ ref: 'MessageContent' }),
)

export type MessageContent = v.InferOutput<typeof MessageContentSchema>

export const MessageBodySchema = v.pipe(
  v.union([
    v.object({ content: MessageContentSchema }),
    v.object({ tool_calls: v.array(ToolCallSchema) }),
  ]),
  v.metadata({ ref: 'MessageBody' }),
)

export type MessageBody = v.InferOutput<typeof MessageBodySchema>

export const MessageSchema = v.pipe(
  v.intersect([
    MessageBodySchema,
    v.object({
      name: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['"David"'] }))),
      role: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
    }),
  ]),
  v.metadata({ ref: 'Message' }),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const JsonSchemaConfigSchema = v.pipe(
  v.object({
    name: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Optional name identifier for the schema')),
    ),
    schema: v.pipe(v.any(), v.description('The actual JSON schema definition')),
  }),
  v.metadata({ ref: 'JsonSchemaConfig' }),
)

export type JsonSchemaConfig = v.InferOutput<typeof JsonSchemaConfigSchema>

export const GrammarTypeSchema = v.pipe(
  v.variant('type', [
    v.object({
      type: v.literal('json'),
      value: v.pipe(
        v.any(),
        v.description(
          'A string that represents a [JSON Schema](https://json-schema.org/).\n\nJSON Schema is a declarative language that allows to annotate JSON documents\nwith types and descriptions.',
        ),
      ),
    }),
    v.object({ type: v.literal('regex'), value: v.string() }),
    v.object({ type: v.literal('json_schema'), value: JsonSchemaConfigSchema }),
  ]),
  v.metadata({ ref: 'GrammarType' }),
)

export type GrammarType = v.InferOutput<typeof GrammarTypeSchema>

export const StreamOptionsSchema = v.pipe(
  v.partial(
    v.object({
      include_usage: v.pipe(
        v.boolean(),
        v.description(
          'If set, an additional chunk will be streamed before the data: [DONE] message. The usage field on this chunk shows the token usage statistics for the entire request, and the choices field will always be an empty array. All other chunks will also include a usage field, but with a null value.',
        ),
        v.metadata({ examples: ['true'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'StreamOptions' }),
)

export type StreamOptions = v.InferOutput<typeof StreamOptionsSchema>

export const FunctionNameSchema = v.pipe(
  v.object({ name: v.string() }),
  v.metadata({ ref: 'FunctionName' }),
)

export type FunctionName = v.InferOutput<typeof FunctionNameSchema>

export const ToolChoiceSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(
        v.literal('auto'),
        v.description(
          'Means the model can pick between generating a message or calling one or more tools.',
        ),
      ),
      v.pipe(
        v.literal('none'),
        v.description('Means the model will not call any tool and instead generates a message.'),
      ),
      v.pipe(v.literal('required'), v.description('Means the model must call one or more tools.')),
      v.object({ function: FunctionNameSchema }),
    ]),
    v.description(
      '<https://platform.openai.com/docs/guides/function-calling/configuring-function-calling-behavior-using-the-tool_choice-parameter>',
    ),
  ),
  v.metadata({ ref: 'ToolChoice' }),
)

export type ToolChoice = v.InferOutput<typeof ToolChoiceSchema>

export const ToolSchema = v.pipe(
  v.object({
    function: FunctionDefinitionSchema,
    type: v.pipe(v.string(), v.metadata({ examples: ['function'] })),
  }),
  v.metadata({ ref: 'Tool' }),
)

export type Tool = v.InferOutput<typeof ToolSchema>

export const ChatRequestSchema = v.pipe(
  v.object({
    frequency_penalty: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        v.description(
          "Number between -2.0 and 2.0. Positive values penalize new tokens based on their existing frequency in the text so far,\ndecreasing the model's likelihood to repeat the same line verbatim.",
        ),
        v.metadata({ examples: ['1.0'] }),
      ),
    ),
    logit_bias: v.optional(
      v.pipe(
        v.nullable(
          v.array(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ),
        ),
        v.description(
          'UNUSED\nModify the likelihood of specified tokens appearing in the completion. Accepts a JSON object that maps tokens\n(specified by their token ID in the tokenizer) to an associated bias value from -100 to 100. Mathematically,\nthe bias is added to the logits generated by the model prior to sampling. The exact effect will vary per model,\nbut values between -1 and 1 should decrease or increase likelihood of selection; values like -100 or 100 should\nresult in a ban or exclusive selection of the relevant token.',
        ),
      ),
    ),
    logprobs: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Whether to return log probabilities of the output tokens or not. If true, returns the log probabilities of each\noutput token returned in the content of message.',
        ),
        v.metadata({ examples: ['false'] }),
      ),
    ),
    max_tokens: v.pipe(
      v.optional(
        v.nullable(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
        ),
        1024,
      ),
      v.description('The maximum number of tokens that can be generated in the chat completion.'),
      v.metadata({ examples: ['32'] }),
    ),
    messages: v.pipe(
      v.array(MessageSchema),
      v.description('A list of messages comprising the conversation so far.'),
      v.metadata({ examples: ['[{"role": "user", "content": "What is Deep Learning?"}]'] }),
    ),
    model: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          '[UNUSED] ID of the model to use. See the model endpoint compatibility table for details on which models work with the Chat API.',
        ),
        v.metadata({ examples: ['mistralai/Mistral-7B-Instruct-v0.2'] }),
      ),
    ),
    n: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
        ),
        v.description(
          'UNUSED\nHow many chat completion choices to generate for each input message. Note that you will be charged based on the\nnumber of generated tokens across all of the choices. Keep n as 1 to minimize costs.',
        ),
        v.metadata({ examples: ['2'] }),
      ),
    ),
    presence_penalty: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        v.description(
          "Number between -2.0 and 2.0. Positive values penalize new tokens based on whether they appear in the text so far,\nincreasing the model's likelihood to talk about new topics",
        ),
        v.metadata({ examples: [0.1] }),
      ),
    ),
    response_format: v.optional(v.nullable(GrammarTypeSchema), 'null'),
    seed: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
        ),
        v.metadata({ examples: [42] }),
      ),
    ),
    stop: v.optional(
      v.pipe(
        v.nullable(v.array(v.string())),
        v.description('Up to 4 sequences where the API will stop generating further tokens.'),
        v.metadata({ examples: ['null'] }),
      ),
    ),
    stream: v.optional(v.boolean()),
    stream_options: v.optional(v.nullable(StreamOptionsSchema)),
    temperature: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        v.description(
          'What sampling temperature to use, between 0 and 2. Higher values like 0.8 will make the output more random, while\nlower values like 0.2 will make it more focused and deterministic.\n\nWe generally recommend altering this or `top_p` but not both.',
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    tool_choice: v.optional(v.nullable(ToolChoiceSchema), 'auto'),
    tool_prompt: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('A prompt to be appended before the tools'),
        v.metadata({
          examples: [
            'Given the functions available, please respond with a JSON for a function call with its proper arguments that best answers the given prompt. Respond in the format {name: function name, parameters: dictionary of argument name and its value}.Do not use variables.',
          ],
        }),
      ),
    ),
    tools: v.optional(
      v.pipe(
        v.nullable(v.array(ToolSchema)),
        v.description(
          'A list of tools the model may call. Currently, only functions are supported as a tool. Use this to provide a list of\nfunctions the model may generate JSON inputs for.',
        ),
        v.metadata({ examples: ['null'] }),
      ),
    ),
    top_logprobs: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
        ),
        v.description(
          'An integer between 0 and 5 specifying the number of most likely tokens to return at each token position, each with\nan associated log probability. logprobs must be set to true if this parameter is used.',
        ),
        v.metadata({ examples: ['5'] }),
      ),
    ),
    top_p: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        v.description(
          'An alternative to sampling with temperature, called nucleus sampling, where the model considers the results of the\ntokens with top_p probability mass. So 0.1 means only the tokens comprising the top 10% probability mass are considered.',
        ),
        v.metadata({ examples: [0.95] }),
      ),
    ),
  }),
  v.metadata({ ref: 'ChatRequest' }),
)

export type ChatRequest = v.InferOutput<typeof ChatRequestSchema>

export const SimpleTokenSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      v.metadata({ examples: [0] }),
    ),
    start: v.pipe(v.pipe(v.number(), v.integer(), v.minValue(0)), v.metadata({ examples: [0] })),
    stop: v.pipe(v.pipe(v.number(), v.integer(), v.minValue(0)), v.metadata({ examples: [2] })),
    text: v.pipe(v.string(), v.metadata({ examples: ['test'] })),
  }),
  v.metadata({ ref: 'SimpleToken' }),
)

export type SimpleToken = v.InferOutput<typeof SimpleTokenSchema>

export const TokenizeResponseSchema = v.pipe(
  v.array(SimpleTokenSchema),
  v.metadata({ ref: 'TokenizeResponse' }),
)

export type TokenizeResponse = v.InferOutput<typeof TokenizeResponseSchema>

export const ChatTokenizeResponseSchema = v.pipe(
  v.object({ templated_text: v.string(), tokenize_response: TokenizeResponseSchema }),
  v.metadata({ ref: 'ChatTokenizeResponse' }),
)

export type ChatTokenizeResponse = v.InferOutput<typeof ChatTokenizeResponseSchema>

export const CompletionCompleteSchema = v.pipe(
  v.object({
    finish_reason: v.string(),
    index: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
    ),
    logprobs: v.optional(
      v.nullable(
        v.array(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
      ),
    ),
    text: v.string(),
  }),
  v.metadata({ ref: 'CompletionComplete' }),
)

export type CompletionComplete = v.InferOutput<typeof CompletionCompleteSchema>

export const ChunkSchema = v.pipe(
  v.object({
    choices: v.array(CompletionCompleteSchema),
    created: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(0n),
    ),
    id: v.string(),
    model: v.string(),
    system_fingerprint: v.string(),
  }),
  v.metadata({ ref: 'Chunk' }),
)

export type Chunk = v.InferOutput<typeof ChunkSchema>

export const GenerateParametersSchema = v.pipe(
  v.object({
    adapter_id: v.pipe(
      v.optional(v.nullable(v.string()), 'null'),
      v.description('Lora adapter id'),
      v.metadata({ examples: ['null'] }),
    ),
    best_of: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.gtValue(0))),
        v.description(
          'Generate best_of sequences and return the one if the highest token logprobs.',
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    decoder_input_details: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether to return decoder input token logprobs and ids.'),
    ),
    details: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Whether to return generation details.'),
    ),
    do_sample: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Activate logits sampling.'),
      v.metadata({ examples: [true] }),
    ),
    frequency_penalty: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.gtValue(-2),
          ),
        ),
        v.description(
          "The parameter for frequency penalty. 1.0 means no penalty\nPenalize new tokens based on their existing frequency in the text so far,\ndecreasing the model's likelihood to repeat the same line verbatim.",
        ),
        v.metadata({ examples: [0.1] }),
      ),
    ),
    grammar: v.optional(v.nullable(GrammarTypeSchema), 'null'),
    max_new_tokens: v.pipe(
      v.optional(
        v.nullable(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
        ),
        1024,
      ),
      v.description('Maximum number of tokens to generate.'),
      v.metadata({ examples: ['20'] }),
    ),
    repetition_penalty: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.gtValue(0),
          ),
        ),
        v.description(
          'The parameter for repetition penalty. 1.0 means no penalty.\nSee [this paper](https://arxiv.org/pdf/1909.05858.pdf) for more details.',
        ),
        v.metadata({ examples: [1.03] }),
      ),
    ),
    return_full_text: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description('Whether to prepend the prompt to the generated text'),
        v.metadata({ examples: [false] }),
      ),
    ),
    seed: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.gtValue(0n),
          ),
        ),
        v.description('Random sampling seed.'),
        v.metadata({ examples: ['null'] }),
      ),
    ),
    stop: v.optional(
      v.pipe(
        v.pipe(v.array(v.string()), v.maxLength(4)),
        v.description('Stop generating tokens if a member of `stop` is generated.'),
        v.metadata({ examples: [['photographer']] }),
      ),
    ),
    temperature: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.gtValue(0),
          ),
        ),
        v.description('The value used to module the logits distribution.'),
        v.metadata({ examples: [0.5] }),
      ),
    ),
    top_k: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.gtValue(0),
          ),
        ),
        v.description(
          'The number of highest probability vocabulary tokens to keep for top-k-filtering.',
        ),
        v.metadata({ examples: [10] }),
      ),
    ),
    top_n_tokens: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.gtValue(0),
          ),
        ),
        v.description(
          'The number of highest probability vocabulary tokens to keep for top-n-filtering.',
        ),
        v.metadata({ examples: [5] }),
      ),
    ),
    top_p: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.gtValue(0),
            v.maxValue(1),
          ),
        ),
        v.description('Top-p value for nucleus sampling.'),
        v.metadata({ examples: [0.95] }),
      ),
    ),
    truncate: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Truncate inputs tokens to the given size.'),
        v.metadata({ examples: ['null'] }),
      ),
    ),
    typical_p: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.gtValue(0),
            v.maxValue(1),
          ),
        ),
        v.description(
          'Typical Decoding mass\nSee [Typical Decoding for Natural Language Generation](https://arxiv.org/abs/2202.00666) for more information.',
        ),
        v.metadata({ examples: [0.95] }),
      ),
    ),
    watermark: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Watermarking with [A Watermark for Large Language Models](https://arxiv.org/abs/2301.10226).',
      ),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.metadata({ ref: 'GenerateParameters' }),
)

export type GenerateParameters = v.InferOutput<typeof GenerateParametersSchema>

export const CompatGenerateRequestSchema = v.pipe(
  v.object({
    inputs: v.pipe(v.string(), v.metadata({ examples: ['My name is Olivier and I'] })),
    parameters: v.optional(GenerateParametersSchema),
    stream: v.optional(v.boolean(), false),
  }),
  v.metadata({ ref: 'CompatGenerateRequest' }),
)

export type CompatGenerateRequest = v.InferOutput<typeof CompatGenerateRequestSchema>

export const CompletionFinalSchema = v.pipe(
  v.object({
    choices: v.array(CompletionCompleteSchema),
    created: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      v.metadata({ examples: ['1706270835'] }),
    ),
    id: v.string(),
    model: v.pipe(v.string(), v.metadata({ examples: ['mistralai/Mistral-7B-Instruct-v0.2'] })),
    system_fingerprint: v.string(),
    usage: UsageSchema,
  }),
  v.metadata({ ref: 'CompletionFinal' }),
)

export type CompletionFinal = v.InferOutput<typeof CompletionFinalSchema>

export const CompletionSchema = v.pipe(
  v.union([
    v.intersect([ChunkSchema, v.object({ object: v.literal('text_completion') })]),
    v.intersect([CompletionFinalSchema, v.object({ object: v.literal('text_completion') })]),
  ]),
  v.metadata({ ref: 'Completion' }),
)

export type Completion = v.InferOutput<typeof CompletionSchema>

export const PromptSchema = v.pipe(v.array(v.string()), v.metadata({ ref: 'Prompt' }))

export type Prompt = v.InferOutput<typeof PromptSchema>

export const CompletionRequestSchema = v.pipe(
  v.object({
    frequency_penalty: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        v.description(
          "Number between -2.0 and 2.0. Positive values penalize new tokens based on their existing frequency in the text so far,\ndecreasing the model's likelihood to repeat the same line verbatim.",
        ),
        v.metadata({ examples: ['1.0'] }),
      ),
    ),
    max_tokens: v.pipe(
      v.optional(
        v.nullable(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
        ),
        1024,
      ),
      v.description('The maximum number of tokens that can be generated in the chat completion.'),
      v.metadata({ examples: ['32'] }),
    ),
    model: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'UNUSED\nID of the model to use. See the model endpoint compatibility table for details on which models work with the Chat API.',
        ),
        v.metadata({ examples: ['mistralai/Mistral-7B-Instruct-v0.2'] }),
      ),
    ),
    prompt: PromptSchema,
    repetition_penalty: v.optional(
      v.nullable(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
    ),
    seed: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
        ),
        v.metadata({ examples: [42] }),
      ),
    ),
    stop: v.optional(
      v.pipe(
        v.nullable(v.array(v.string())),
        v.description('Up to 4 sequences where the API will stop generating further tokens.'),
        v.metadata({ examples: ['null'] }),
      ),
    ),
    stream: v.optional(v.boolean()),
    suffix: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          "The text to append to the prompt. This is useful for completing sentences or generating a paragraph of text.\nplease see the completion_template field in the model's tokenizer_config.json file for completion template.",
        ),
      ),
    ),
    temperature: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        v.description(
          'What sampling temperature to use, between 0 and 2. Higher values like 0.8 will make the output more random, while\nlower values like 0.2 will make it more focused and deterministic. We generally recommend altering this or `top_p` but not both.',
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    top_p: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        v.description(
          'An alternative to sampling with temperature, called nucleus sampling, where the model considers the results of the\ntokens with top_p probability mass. So 0.1 means only the tokens comprising the top 10% probability mass are considered.',
        ),
        v.metadata({ examples: [0.95] }),
      ),
    ),
  }),
  v.metadata({ ref: 'CompletionRequest' }),
)

export type CompletionRequest = v.InferOutput<typeof CompletionRequestSchema>

export const DetailsSchema = v.pipe(
  v.object({
    best_of_sequences: v.optional(v.nullable(v.array(BestOfSequenceSchema))),
    finish_reason: FinishReasonSchema,
    generated_tokens: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      v.metadata({ examples: [1] }),
    ),
    prefill: v.array(PrefillTokenSchema),
    seed: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
        ),
        v.metadata({ examples: [42] }),
      ),
    ),
    tokens: v.array(TokenSchema),
    top_tokens: v.optional(v.array(v.array(TokenSchema))),
  }),
  v.metadata({ ref: 'Details' }),
)

export type Details = v.InferOutput<typeof DetailsSchema>

export const ErrorResponseSchema = v.pipe(
  v.object({ error: v.string(), error_type: v.string() }),
  v.metadata({ ref: 'ErrorResponse' }),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const GenerateRequestSchema = v.pipe(
  v.object({
    inputs: v.pipe(v.string(), v.metadata({ examples: ['My name is Olivier and I'] })),
    parameters: v.optional(GenerateParametersSchema),
  }),
  v.metadata({ ref: 'GenerateRequest' }),
)

export type GenerateRequest = v.InferOutput<typeof GenerateRequestSchema>

export const GenerateResponseSchema = v.pipe(
  v.object({
    details: v.optional(v.nullable(DetailsSchema)),
    generated_text: v.pipe(v.string(), v.metadata({ examples: ['test'] })),
  }),
  v.metadata({ ref: 'GenerateResponse' }),
)

export type GenerateResponse = v.InferOutput<typeof GenerateResponseSchema>

export const InfoSchema = v.pipe(
  v.object({
    docker_label: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['null'] }))),
    max_best_of: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.metadata({ examples: ['2'] }),
    ),
    max_client_batch_size: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.metadata({ examples: ['32'] }),
    ),
    max_concurrent_requests: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Router Parameters'),
      v.metadata({ examples: ['128'] }),
    ),
    max_input_tokens: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.metadata({ examples: ['1024'] }),
    ),
    max_stop_sequences: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.metadata({ examples: ['4'] }),
    ),
    max_total_tokens: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.metadata({ examples: ['2048'] }),
    ),
    model_id: v.pipe(
      v.string(),
      v.description('Model info'),
      v.metadata({ examples: ['bigscience/blomm-560m'] }),
    ),
    model_pipeline_tag: v.optional(
      v.pipe(v.nullable(v.string()), v.metadata({ examples: ['text-generation'] })),
    ),
    model_sha: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.metadata({ examples: ['e985a63cdc139290c5f700ff1929f0b5942cced2'] }),
      ),
    ),
    router: v.pipe(
      v.string(),
      v.description('Router Info'),
      v.metadata({ examples: ['text-generation-router'] }),
    ),
    sha: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['null'] }))),
    validation_workers: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.metadata({ examples: ['2'] }),
    ),
    version: v.pipe(v.string(), v.metadata({ examples: ['0.5.0'] })),
  }),
  v.metadata({ ref: 'Info' }),
)

export type Info = v.InferOutput<typeof InfoSchema>

export const ModelInfoSchema = v.pipe(
  v.object({
    created: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      v.metadata({ examples: [1686935002] }),
    ),
    id: v.pipe(v.string(), v.metadata({ examples: ['gpt2'] })),
    object: v.pipe(v.string(), v.metadata({ examples: ['model'] })),
    owned_by: v.pipe(v.string(), v.metadata({ examples: ['openai'] })),
  }),
  v.metadata({ ref: 'ModelInfo' }),
)

export type ModelInfo = v.InferOutput<typeof ModelInfoSchema>

export const SagemakerRequestSchema = v.pipe(
  v.union([CompatGenerateRequestSchema, ChatRequestSchema, CompletionRequestSchema]),
  v.metadata({ ref: 'SagemakerRequest' }),
)

export type SagemakerRequest = v.InferOutput<typeof SagemakerRequestSchema>

export const SagemakerResponseSchema = v.pipe(
  v.union([GenerateResponseSchema, ChatCompletionSchema, CompletionFinalSchema]),
  v.metadata({ ref: 'SagemakerResponse' }),
)

export type SagemakerResponse = v.InferOutput<typeof SagemakerResponseSchema>

export const StreamDetailsSchema = v.pipe(
  v.object({
    finish_reason: FinishReasonSchema,
    generated_tokens: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      v.metadata({ examples: [1] }),
    ),
    input_length: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      v.metadata({ examples: [1] }),
    ),
    seed: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
        ),
        v.metadata({ examples: [42] }),
      ),
    ),
  }),
  v.metadata({ ref: 'StreamDetails' }),
)

export type StreamDetails = v.InferOutput<typeof StreamDetailsSchema>

export const StreamResponseSchema = v.pipe(
  v.object({
    details: v.optional(v.nullable(StreamDetailsSchema), 'null'),
    generated_text: v.pipe(
      v.optional(v.nullable(v.string()), 'null'),
      v.metadata({ examples: ['test'] }),
    ),
    index: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
    ),
    token: TokenSchema,
    top_tokens: v.optional(v.array(TokenSchema)),
  }),
  v.metadata({ ref: 'StreamResponse' }),
)

export type StreamResponse = v.InferOutput<typeof StreamResponseSchema>

export const SagemakerStreamResponseSchema = v.pipe(
  v.union([StreamResponseSchema, ChatCompletionChunkSchema, ChunkSchema]),
  v.metadata({ ref: 'SagemakerStreamResponse' }),
)

export type SagemakerStreamResponse = v.InferOutput<typeof SagemakerStreamResponseSchema>
