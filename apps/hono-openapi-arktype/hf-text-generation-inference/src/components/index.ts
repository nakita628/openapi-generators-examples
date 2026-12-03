import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const FinishReasonSchema = type("'length' | 'eos_token' | 'stop_sequence'").configure({
  ref: 'FinishReason',
})

export type FinishReason = typeof FinishReasonSchema.infer

export const PrefillTokenSchema = type({
  id: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  logprob: type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)).or(
    'null',
  ),
  text: 'string',
}).configure({ ref: 'PrefillToken' })

export type PrefillToken = typeof PrefillTokenSchema.infer

export const TokenSchema = type({
  id: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  logprob: type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)).or(
    'null',
  ),
  special: 'boolean',
  text: 'string',
}).configure({ ref: 'Token' })

export type Token = typeof TokenSchema.infer

export const BestOfSequenceSchema = type({
  finish_reason: FinishReasonSchema,
  generated_text: 'string',
  generated_tokens:
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  prefill: type(PrefillTokenSchema).array(),
  'seed?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  ).or('null'),
  tokens: type(TokenSchema).array(),
  'top_tokens?': type(type(TokenSchema).array()).array(),
}).configure({ ref: 'BestOfSequence' })

export type BestOfSequence = typeof BestOfSequenceSchema.infer

export const ChatCompletionTopLogprobSchema = type({
  logprob: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  token: 'string',
}).configure({ ref: 'ChatCompletionTopLogprob' })

export type ChatCompletionTopLogprob = typeof ChatCompletionTopLogprobSchema.infer

export const ChatCompletionLogprobSchema = type({
  logprob: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  token: 'string',
  top_logprobs: type(ChatCompletionTopLogprobSchema).array(),
}).configure({ ref: 'ChatCompletionLogprob' })

export type ChatCompletionLogprob = typeof ChatCompletionLogprobSchema.infer

export const ChatCompletionLogprobsSchema = type({
  content: type(ChatCompletionLogprobSchema).array(),
}).configure({ ref: 'ChatCompletionLogprobs' })

export type ChatCompletionLogprobs = typeof ChatCompletionLogprobsSchema.infer

export const TextMessageSchema = type({
  content: 'string',
  role: 'string',
  'tool_call_id?': 'string | null',
}).configure({ ref: 'TextMessage' })

export type TextMessage = typeof TextMessageSchema.infer

export const FunctionDefinitionSchema = type({
  arguments: 'unknown',
  'description?': 'string | null',
  name: 'string',
}).configure({ ref: 'FunctionDefinition' })

export type FunctionDefinition = typeof FunctionDefinitionSchema.infer

export const ToolCallSchema = type({
  function: FunctionDefinitionSchema,
  id: 'string',
  type: 'string',
}).configure({ ref: 'ToolCall' })

export type ToolCall = typeof ToolCallSchema.infer

export const ToolCallMessageSchema = type({
  role: 'string',
  tool_calls: type(ToolCallSchema).array(),
}).configure({ ref: 'ToolCallMessage' })

export type ToolCallMessage = typeof ToolCallMessageSchema.infer

export const OutputMessageSchema = type(TextMessageSchema)
  .or(ToolCallMessageSchema)
  .configure({ ref: 'OutputMessage' })

export type OutputMessage = typeof OutputMessageSchema.infer

export const ChatCompletionCompleteSchema = type({
  finish_reason: 'string',
  index: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  'logprobs?': type(ChatCompletionLogprobsSchema).or('null'),
  message: OutputMessageSchema,
}).configure({ ref: 'ChatCompletionComplete' })

export type ChatCompletionComplete = typeof ChatCompletionCompleteSchema.infer

export const UsageSchema = type({
  completion_tokens:
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  prompt_tokens:
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  total_tokens:
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
}).configure({ ref: 'Usage' })

export type Usage = typeof UsageSchema.infer

export const ChatCompletionSchema = type({
  choices: type(ChatCompletionCompleteSchema).array(),
  created: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  id: 'string',
  model: 'string',
  system_fingerprint: 'string',
  usage: UsageSchema,
}).configure({ ref: 'ChatCompletion' })

export type ChatCompletion = typeof ChatCompletionSchema.infer

export const FunctionSchema = type({ arguments: 'string', 'name?': 'string | null' }).configure({
  ref: 'Function',
})

export type Function = typeof FunctionSchema.infer

export const DeltaToolCallSchema = type({
  function: FunctionSchema,
  id: 'string',
  index: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  type: 'string',
}).configure({ ref: 'DeltaToolCall' })

export type DeltaToolCall = typeof DeltaToolCallSchema.infer

export const ToolCallDeltaSchema = type({
  role: 'string',
  tool_calls: type(DeltaToolCallSchema).array(),
}).configure({ ref: 'ToolCallDelta' })

export type ToolCallDelta = typeof ToolCallDeltaSchema.infer

export const ChatCompletionDeltaSchema = type(TextMessageSchema)
  .or(ToolCallDeltaSchema)
  .configure({ ref: 'ChatCompletionDelta' })

export type ChatCompletionDelta = typeof ChatCompletionDeltaSchema.infer

export const ChatCompletionChoiceSchema = type({
  delta: ChatCompletionDeltaSchema,
  'finish_reason?': 'string | null',
  index: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  'logprobs?': type(ChatCompletionLogprobsSchema).or('null'),
}).configure({ ref: 'ChatCompletionChoice' })

export type ChatCompletionChoice = typeof ChatCompletionChoiceSchema.infer

export const ChatCompletionChunkSchema = type({
  choices: type(ChatCompletionChoiceSchema).array(),
  created: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  id: 'string',
  model: 'string',
  system_fingerprint: 'string',
  'usage?': type(UsageSchema).or('null'),
}).configure({ ref: 'ChatCompletionChunk' })

export type ChatCompletionChunk = typeof ChatCompletionChunkSchema.infer

export const UrlSchema = type({ url: 'string' }).configure({ ref: 'Url' })

export type Url = typeof UrlSchema.infer

export const MessageChunkSchema = type(type({ text: 'string', type: "'text'" }))
  .or(type({ image_url: UrlSchema, type: "'image_url'" }))
  .configure({ ref: 'MessageChunk' })

export type MessageChunk = typeof MessageChunkSchema.infer

export const MessageContentSchema = type('string')
  .or(type(MessageChunkSchema).array())
  .configure({ ref: 'MessageContent' })

export type MessageContent = typeof MessageContentSchema.infer

export const MessageBodySchema = type(type({ content: MessageContentSchema }))
  .or(type({ tool_calls: type(ToolCallSchema).array() }))
  .configure({ ref: 'MessageBody' })

export type MessageBody = typeof MessageBodySchema.infer

export const MessageSchema = type(MessageBodySchema)
  .and(type({ 'name?': 'string | null', role: 'string' }))
  .configure({ ref: 'Message' })

export type Message = typeof MessageSchema.infer

export const JsonSchemaConfigSchema = type({
  'name?': type('string | null').describe('Optional name identifier for the schema'),
  schema: type('unknown').describe('The actual JSON schema definition'),
}).configure({ ref: 'JsonSchemaConfig' })

export type JsonSchemaConfig = typeof JsonSchemaConfigSchema.infer

export const GrammarTypeSchema = type(
  type(
    type({
      type: "'json'",
      value: type('unknown').describe(
        'A string that represents a [JSON Schema](https://json-schema.org/).\n\nJSON Schema is a declarative language that allows to annotate JSON documents\nwith types and descriptions.',
      ),
    }),
  ).or(type({ type: "'regex'", value: 'string' })),
)
  .or(type({ type: "'json_schema'", value: JsonSchemaConfigSchema }))
  .configure({ ref: 'GrammarType' })

export type GrammarType = typeof GrammarTypeSchema.infer

export const StreamOptionsSchema = type({
  'include_usage?': type('boolean').describe(
    'If set, an additional chunk will be streamed before the data: [DONE] message. The usage field on this chunk shows the token usage statistics for the entire request, and the choices field will always be an empty array. All other chunks will also include a usage field, but with a null value.',
  ),
}).configure({ ref: 'StreamOptions' })

export type StreamOptions = typeof StreamOptionsSchema.infer

export const FunctionNameSchema = type({ name: 'string' }).configure({ ref: 'FunctionName' })

export type FunctionName = typeof FunctionNameSchema.infer

export const ToolChoiceSchema = type(
  type(
    type(
      type("'auto'").describe(
        'Means the model can pick between generating a message or calling one or more tools.',
      ),
    ).or(
      type("'none'").describe(
        'Means the model will not call any tool and instead generates a message.',
      ),
    ),
  ).or(type("'required'").describe('Means the model must call one or more tools.')),
)
  .or(type({ function: FunctionNameSchema }))
  .describe(
    '<https://platform.openai.com/docs/guides/function-calling/configuring-function-calling-behavior-using-the-tool_choice-parameter>',
  )
  .configure({ ref: 'ToolChoice' })

export type ToolChoice = typeof ToolChoiceSchema.infer

export const ToolSchema = type({ function: FunctionDefinitionSchema, type: 'string' }).configure({
  ref: 'Tool',
})

export type Tool = typeof ToolSchema.infer

export const ChatRequestSchema = type({
  'frequency_penalty?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .or('null')
    .describe(
      "Number between -2.0 and 2.0. Positive values penalize new tokens based on their existing frequency in the text so far,\ndecreasing the model's likelihood to repeat the same line verbatim.",
    ),
  'logit_bias?': type(
    type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)).array(),
  )
    .or('null')
    .describe(
      'UNUSED\nModify the likelihood of specified tokens appearing in the completion. Accepts a JSON object that maps tokens\n(specified by their token ID in the tokenizer) to an associated bias value from -100 to 100. Mathematically,\nthe bias is added to the logits generated by the model prior to sampling. The exact effect will vary per model,\nbut values between -1 and 1 should decrease or increase likelihood of selection; values like -100 or 100 should\nresult in a ban or exclusive selection of the relevant token.',
    ),
  'logprobs?': type('boolean | null').describe(
    'Whether to return log probabilities of the output tokens or not. If true, returns the log probabilities of each\noutput token returned in the content of message.',
  ),
  'max_tokens?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 | null',
  ).describe('The maximum number of tokens that can be generated in the chat completion.'),
  messages: type(MessageSchema)
    .array()
    .describe('A list of messages comprising the conversation so far.'),
  'model?': type('string | null').describe(
    '[UNUSED] ID of the model to use. See the model endpoint compatibility table for details on which models work with the Chat API.',
  ),
  'n?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 | null',
  ).describe(
    'UNUSED\nHow many chat completion choices to generate for each input message. Note that you will be charged based on the\nnumber of generated tokens across all of the choices. Keep n as 1 to minimize costs.',
  ),
  'presence_penalty?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .or('null')
    .describe(
      "Number between -2.0 and 2.0. Positive values penalize new tokens based on whether they appear in the text so far,\nincreasing the model's likelihood to talk about new topics",
    ),
  'response_format?': type(GrammarTypeSchema).or('null'),
  'seed?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  ).or('null'),
  'stop?': type('string[] | null').describe(
    'Up to 4 sequences where the API will stop generating further tokens.',
  ),
  'stream?': 'boolean',
  'stream_options?': type(StreamOptionsSchema).or('null'),
  'temperature?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
    .or('null')
    .describe(
      'What sampling temperature to use, between 0 and 2. Higher values like 0.8 will make the output more random, while\nlower values like 0.2 will make it more focused and deterministic.\n\nWe generally recommend altering this or `top_p` but not both.',
    ),
  'tool_choice?': type(ToolChoiceSchema).or('null'),
  'tool_prompt?': type('string | null').describe('A prompt to be appended before the tools'),
  'tools?': type(type(ToolSchema).array())
    .or('null')
    .describe(
      'A list of tools the model may call. Currently, only functions are supported as a tool. Use this to provide a list of\nfunctions the model may generate JSON inputs for.',
    ),
  'top_logprobs?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 | null',
  ).describe(
    'An integer between 0 and 5 specifying the number of most likely tokens to return at each token position, each with\nan associated log probability. logprobs must be set to true if this parameter is used.',
  ),
  'top_p?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
    .or('null')
    .describe(
      'An alternative to sampling with temperature, called nucleus sampling, where the model considers the results of the\ntokens with top_p probability mass. So 0.1 means only the tokens comprising the top 10% probability mass are considered.',
    ),
}).configure({ ref: 'ChatRequest' })

export type ChatRequest = typeof ChatRequestSchema.infer

export const SimpleTokenSchema = type({
  id: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  start: 'number.integer >= 0',
  stop: 'number.integer >= 0',
  text: 'string',
}).configure({ ref: 'SimpleToken' })

export type SimpleToken = typeof SimpleTokenSchema.infer

export const TokenizeResponseSchema = type(SimpleTokenSchema)
  .array()
  .configure({ ref: 'TokenizeResponse' })

export type TokenizeResponse = typeof TokenizeResponseSchema.infer

export const ChatTokenizeResponseSchema = type({
  templated_text: 'string',
  tokenize_response: TokenizeResponseSchema,
}).configure({ ref: 'ChatTokenizeResponse' })

export type ChatTokenizeResponse = typeof ChatTokenizeResponseSchema.infer

export const CompletionCompleteSchema = type({
  finish_reason: 'string',
  index: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  'logprobs?': type(
    type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)).array(),
  ).or('null'),
  text: 'string',
}).configure({ ref: 'CompletionComplete' })

export type CompletionComplete = typeof CompletionCompleteSchema.infer

export const ChunkSchema = type({
  choices: type(CompletionCompleteSchema).array(),
  created: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  id: 'string',
  model: 'string',
  system_fingerprint: 'string',
}).configure({ ref: 'Chunk' })

export type Chunk = typeof ChunkSchema.infer

export const GenerateParametersSchema = type({
  'adapter_id?': type('string | null').describe('Lora adapter id'),
  'best_of?': type('number.integer > 0 | null').describe(
    'Generate best_of sequences and return the one if the highest token logprobs.',
  ),
  'decoder_input_details?': type('boolean').describe(
    'Whether to return decoder input token logprobs and ids.',
  ),
  'details?': type('boolean').describe('Whether to return generation details.'),
  'do_sample?': type('boolean').describe('Activate logits sampling.'),
  'frequency_penalty?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38).moreThan(-2),
  )
    .or('null')
    .describe(
      "The parameter for frequency penalty. 1.0 means no penalty\nPenalize new tokens based on their existing frequency in the text so far,\ndecreasing the model's likelihood to repeat the same line verbatim.",
    ),
  'grammar?': type(GrammarTypeSchema).or('null'),
  'max_new_tokens?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 | null',
  ).describe('Maximum number of tokens to generate.'),
  'repetition_penalty?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38).moreThan(0),
  )
    .or('null')
    .describe(
      'The parameter for repetition penalty. 1.0 means no penalty.\nSee [this paper](https://arxiv.org/pdf/1909.05858.pdf) for more details.',
    ),
  'return_full_text?': type('boolean | null').describe(
    'Whether to prepend the prompt to the generated text',
  ),
  'seed?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
      .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0')),
  )
    .or('null')
    .describe('Random sampling seed.'),
  'stop?': type('string[]')
    .and(type('unknown[] <= 4'))
    .describe('Stop generating tokens if a member of `stop` is generated.'),
  'temperature?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38).moreThan(0),
  )
    .or('null')
    .describe('The value used to module the logits distribution.'),
  'top_k?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer > 0 | null',
  ).describe('The number of highest probability vocabulary tokens to keep for top-k-filtering.'),
  'top_n_tokens?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer > 0 | null',
  ).describe('The number of highest probability vocabulary tokens to keep for top-n-filtering.'),
  'top_p?': type(
    type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .moreThan(0)
      .atMost(1),
  )
    .or('null')
    .describe('Top-p value for nucleus sampling.'),
  'truncate?': type('number.integer >= 0 | null').describe(
    'Truncate inputs tokens to the given size.',
  ),
  'typical_p?': type(
    type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .moreThan(0)
      .atMost(1),
  )
    .or('null')
    .describe(
      'Typical Decoding mass\nSee [Typical Decoding for Natural Language Generation](https://arxiv.org/abs/2202.00666) for more information.',
    ),
  'watermark?': type('boolean').describe(
    'Watermarking with [A Watermark for Large Language Models](https://arxiv.org/abs/2301.10226).',
  ),
}).configure({ ref: 'GenerateParameters' })

export type GenerateParameters = typeof GenerateParametersSchema.infer

export const CompatGenerateRequestSchema = type({
  inputs: 'string',
  'parameters?': GenerateParametersSchema,
  'stream?': 'boolean',
}).configure({ ref: 'CompatGenerateRequest' })

export type CompatGenerateRequest = typeof CompatGenerateRequestSchema.infer

export const CompletionFinalSchema = type({
  choices: type(CompletionCompleteSchema).array(),
  created: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  id: 'string',
  model: 'string',
  system_fingerprint: 'string',
  usage: UsageSchema,
}).configure({ ref: 'CompletionFinal' })

export type CompletionFinal = typeof CompletionFinalSchema.infer

export const CompletionSchema = type(type(ChunkSchema).and(type({ object: "'text_completion'" })))
  .or(type(CompletionFinalSchema).and(type({ object: "'text_completion'" })))
  .configure({ ref: 'Completion' })

export type Completion = typeof CompletionSchema.infer

export const PromptSchema = type('string[]').configure({ ref: 'Prompt' })

export type Prompt = typeof PromptSchema.infer

export const CompletionRequestSchema = type({
  'frequency_penalty?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .or('null')
    .describe(
      "Number between -2.0 and 2.0. Positive values penalize new tokens based on their existing frequency in the text so far,\ndecreasing the model's likelihood to repeat the same line verbatim.",
    ),
  'max_tokens?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 | null',
  ).describe('The maximum number of tokens that can be generated in the chat completion.'),
  'model?': type('string | null').describe(
    'UNUSED\nID of the model to use. See the model endpoint compatibility table for details on which models work with the Chat API.',
  ),
  prompt: PromptSchema,
  'repetition_penalty?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  ).or('null'),
  'seed?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  ).or('null'),
  'stop?': type('string[] | null').describe(
    'Up to 4 sequences where the API will stop generating further tokens.',
  ),
  'stream?': 'boolean',
  'suffix?': type('string | null').describe(
    "The text to append to the prompt. This is useful for completing sentences or generating a paragraph of text.\nplease see the completion_template field in the model's tokenizer_config.json file for completion template.",
  ),
  'temperature?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
    .or('null')
    .describe(
      'What sampling temperature to use, between 0 and 2. Higher values like 0.8 will make the output more random, while\nlower values like 0.2 will make it more focused and deterministic. We generally recommend altering this or `top_p` but not both.',
    ),
  'top_p?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
    .or('null')
    .describe(
      'An alternative to sampling with temperature, called nucleus sampling, where the model considers the results of the\ntokens with top_p probability mass. So 0.1 means only the tokens comprising the top 10% probability mass are considered.',
    ),
}).configure({ ref: 'CompletionRequest' })

export type CompletionRequest = typeof CompletionRequestSchema.infer

export const DetailsSchema = type({
  'best_of_sequences?': type(type(BestOfSequenceSchema).array()).or('null'),
  finish_reason: FinishReasonSchema,
  generated_tokens:
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  prefill: type(PrefillTokenSchema).array(),
  'seed?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  ).or('null'),
  tokens: type(TokenSchema).array(),
  'top_tokens?': type(type(TokenSchema).array()).array(),
}).configure({ ref: 'Details' })

export type Details = typeof DetailsSchema.infer

export const ErrorResponseSchema = type({ error: 'string', error_type: 'string' }).configure({
  ref: 'ErrorResponse',
})

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const GenerateRequestSchema = type({
  inputs: 'string',
  'parameters?': GenerateParametersSchema,
}).configure({ ref: 'GenerateRequest' })

export type GenerateRequest = typeof GenerateRequestSchema.infer

export const GenerateResponseSchema = type({
  'details?': type(DetailsSchema).or('null'),
  generated_text: 'string',
}).configure({ ref: 'GenerateResponse' })

export type GenerateResponse = typeof GenerateResponseSchema.infer

export const InfoSchema = type({
  'docker_label?': 'string | null',
  max_best_of: 'number.integer >= 0',
  max_client_batch_size: 'number.integer >= 0',
  max_concurrent_requests: type('number.integer >= 0').describe('Router Parameters'),
  max_input_tokens: 'number.integer >= 0',
  max_stop_sequences: 'number.integer >= 0',
  max_total_tokens: 'number.integer >= 0',
  model_id: type('string').describe('Model info'),
  'model_pipeline_tag?': 'string | null',
  'model_sha?': 'string | null',
  router: type('string').describe('Router Info'),
  'sha?': 'string | null',
  validation_workers: 'number.integer >= 0',
  version: 'string',
}).configure({ ref: 'Info' })

export type Info = typeof InfoSchema.infer

export const ModelInfoSchema = type({
  created: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  id: 'string',
  object: 'string',
  owned_by: 'string',
}).configure({ ref: 'ModelInfo' })

export type ModelInfo = typeof ModelInfoSchema.infer

export const SagemakerRequestSchema = type(type(CompatGenerateRequestSchema).or(ChatRequestSchema))
  .or(CompletionRequestSchema)
  .configure({ ref: 'SagemakerRequest' })

export type SagemakerRequest = typeof SagemakerRequestSchema.infer

export const SagemakerResponseSchema = type(type(GenerateResponseSchema).or(ChatCompletionSchema))
  .or(CompletionFinalSchema)
  .configure({ ref: 'SagemakerResponse' })

export type SagemakerResponse = typeof SagemakerResponseSchema.infer

export const StreamDetailsSchema = type({
  finish_reason: FinishReasonSchema,
  generated_tokens:
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  input_length:
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  'seed?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  ).or('null'),
}).configure({ ref: 'StreamDetails' })

export type StreamDetails = typeof StreamDetailsSchema.infer

export const StreamResponseSchema = type({
  'details?': type(StreamDetailsSchema).or('null'),
  'generated_text?': 'string | null',
  index: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  token: TokenSchema,
  'top_tokens?': type(TokenSchema).array(),
}).configure({ ref: 'StreamResponse' })

export type StreamResponse = typeof StreamResponseSchema.infer

export const SagemakerStreamResponseSchema = type(
  type(StreamResponseSchema).or(ChatCompletionChunkSchema),
)
  .or(ChunkSchema)
  .configure({ ref: 'SagemakerStreamResponse' })

export type SagemakerStreamResponse = typeof SagemakerStreamResponseSchema.infer
