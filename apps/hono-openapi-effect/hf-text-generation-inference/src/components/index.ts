import { Effect, Schema, SchemaTransformation } from 'effect'

export const FinishReasonSchema = Schema.Literals(['length', 'eos_token', 'stop_sequence'])
  .annotate({ jsonSchemaExamples: ['Length'] })
  .annotate({ identifier: 'FinishReason' })

export type FinishReason = Schema.Schema.Type<typeof FinishReasonSchema>

export const PrefillTokenSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    jsonSchemaExamples: [0],
  }),
  logprob: Schema.NullOr(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ).annotate({ jsonSchemaExamples: [-0.34] }),
  text: Schema.String.annotate({ jsonSchemaExamples: ['test'] }),
}).annotate({ identifier: 'PrefillToken' })

export type PrefillToken = Schema.Schema.Type<typeof PrefillTokenSchema>

export const TokenSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    jsonSchemaExamples: [0],
  }),
  logprob: Schema.NullOr(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ).annotate({ jsonSchemaExamples: [-0.34] }),
  special: Schema.Boolean.annotate({ jsonSchemaExamples: ['false'] }),
  text: Schema.String.annotate({ jsonSchemaExamples: ['test'] }),
}).annotate({ identifier: 'Token' })

export type Token = Schema.Schema.Type<typeof TokenSchema>

export const BestOfSequenceSchema = Schema.Struct({
  finish_reason: FinishReasonSchema,
  generated_text: Schema.String.annotate({ jsonSchemaExamples: ['test'] }),
  generated_tokens: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(0),
  ).annotate({ jsonSchemaExamples: [1] }),
  prefill: Schema.Array(PrefillTokenSchema),
  seed: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ),
    ).annotate({ jsonSchemaExamples: [42] }),
  ),
  tokens: Schema.Array(TokenSchema),
  top_tokens: Schema.optionalKey(Schema.Array(Schema.Array(TokenSchema))),
}).annotate({ identifier: 'BestOfSequence' })

export type BestOfSequence = Schema.Schema.Type<typeof BestOfSequenceSchema>

export const ChatCompletionTopLogprobSchema = Schema.Struct({
  logprob: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ),
  token: Schema.String,
}).annotate({ identifier: 'ChatCompletionTopLogprob' })

export type ChatCompletionTopLogprob = Schema.Schema.Type<typeof ChatCompletionTopLogprobSchema>

export const ChatCompletionLogprobSchema = Schema.Struct({
  logprob: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ),
  token: Schema.String,
  top_logprobs: Schema.Array(ChatCompletionTopLogprobSchema),
}).annotate({ identifier: 'ChatCompletionLogprob' })

export type ChatCompletionLogprob = Schema.Schema.Type<typeof ChatCompletionLogprobSchema>

export const ChatCompletionLogprobsSchema = Schema.Struct({
  content: Schema.Array(ChatCompletionLogprobSchema),
}).annotate({ identifier: 'ChatCompletionLogprobs' })

export type ChatCompletionLogprobs = Schema.Schema.Type<typeof ChatCompletionLogprobsSchema>

export const TextMessageSchema = Schema.Struct({
  content: Schema.String.annotate({ jsonSchemaExamples: ['My name is David and I'] }),
  role: Schema.String.annotate({ jsonSchemaExamples: ['user'] }),
  tool_call_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'TextMessage' })

export type TextMessage = Schema.Schema.Type<typeof TextMessageSchema>

export const FunctionDefinitionSchema = Schema.Struct({
  arguments: Schema.Unknown,
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name: Schema.String,
}).annotate({ identifier: 'FunctionDefinition' })

export type FunctionDefinition = Schema.Schema.Type<typeof FunctionDefinitionSchema>

export const ToolCallSchema = Schema.Struct({
  function: FunctionDefinitionSchema,
  id: Schema.String,
  type: Schema.String,
}).annotate({ identifier: 'ToolCall' })

export type ToolCall = Schema.Schema.Type<typeof ToolCallSchema>

export const ToolCallMessageSchema = Schema.Struct({
  role: Schema.String.annotate({ jsonSchemaExamples: ['assistant'] }),
  tool_calls: Schema.Array(ToolCallSchema),
}).annotate({ identifier: 'ToolCallMessage' })

export type ToolCallMessage = Schema.Schema.Type<typeof ToolCallMessageSchema>

export const OutputMessageSchema = Schema.Union([
  TextMessageSchema,
  ToolCallMessageSchema,
]).annotate({ identifier: 'OutputMessage' })

export type OutputMessage = Schema.Schema.Type<typeof OutputMessageSchema>

export const ChatCompletionCompleteSchema = Schema.Struct({
  finish_reason: Schema.String,
  index: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
  logprobs: Schema.optionalKey(Schema.NullOr(ChatCompletionLogprobsSchema)),
  message: OutputMessageSchema,
}).annotate({ identifier: 'ChatCompletionComplete' })

export type ChatCompletionComplete = Schema.Schema.Type<typeof ChatCompletionCompleteSchema>

export const UsageSchema = Schema.Struct({
  completion_tokens: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
  prompt_tokens: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
  total_tokens: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
}).annotate({ identifier: 'Usage' })

export type Usage = Schema.Schema.Type<typeof UsageSchema>

export const ChatCompletionSchema = Schema.Struct({
  choices: Schema.Array(ChatCompletionCompleteSchema),
  created: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({ jsonSchemaExamples: ['1706270835'] }),
  id: Schema.String,
  model: Schema.String.annotate({ jsonSchemaExamples: ['mistralai/Mistral-7B-Instruct-v0.2'] }),
  system_fingerprint: Schema.String,
  usage: UsageSchema,
}).annotate({ identifier: 'ChatCompletion' })

export type ChatCompletion = Schema.Schema.Type<typeof ChatCompletionSchema>

export const FunctionSchema = Schema.Struct({
  arguments: Schema.String,
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'Function' })

export type Function = Schema.Schema.Type<typeof FunctionSchema>

export const DeltaToolCallSchema = Schema.Struct({
  function: FunctionSchema,
  id: Schema.String,
  index: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
  type: Schema.String,
}).annotate({ identifier: 'DeltaToolCall' })

export type DeltaToolCall = Schema.Schema.Type<typeof DeltaToolCallSchema>

export const ToolCallDeltaSchema = Schema.Struct({
  role: Schema.String.annotate({ jsonSchemaExamples: ['assistant'] }),
  tool_calls: Schema.Array(DeltaToolCallSchema),
}).annotate({ identifier: 'ToolCallDelta' })

export type ToolCallDelta = Schema.Schema.Type<typeof ToolCallDeltaSchema>

export const ChatCompletionDeltaSchema = Schema.Union([
  TextMessageSchema,
  ToolCallDeltaSchema,
]).annotate({ identifier: 'ChatCompletionDelta' })

export type ChatCompletionDelta = Schema.Schema.Type<typeof ChatCompletionDeltaSchema>

export const ChatCompletionChoiceSchema = Schema.Struct({
  delta: ChatCompletionDeltaSchema,
  finish_reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
  index: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
  logprobs: Schema.optionalKey(Schema.NullOr(ChatCompletionLogprobsSchema)),
}).annotate({ identifier: 'ChatCompletionChoice' })

export type ChatCompletionChoice = Schema.Schema.Type<typeof ChatCompletionChoiceSchema>

export const ChatCompletionChunkSchema = Schema.Struct({
  choices: Schema.Array(ChatCompletionChoiceSchema),
  created: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({ jsonSchemaExamples: ['1706270978'] }),
  id: Schema.String,
  model: Schema.String.annotate({ jsonSchemaExamples: ['mistralai/Mistral-7B-Instruct-v0.2'] }),
  system_fingerprint: Schema.String,
  usage: Schema.optionalKey(Schema.NullOr(UsageSchema)),
}).annotate({ identifier: 'ChatCompletionChunk' })

export type ChatCompletionChunk = Schema.Schema.Type<typeof ChatCompletionChunkSchema>

export const UrlSchema = Schema.Struct({ url: Schema.String }).annotate({ identifier: 'Url' })

export type Url = Schema.Schema.Type<typeof UrlSchema>

export const MessageChunkSchema = Schema.Union([
  Schema.Struct({ text: Schema.String, type: Schema.Literal('text') }),
  Schema.Struct({ image_url: UrlSchema, type: Schema.Literal('image_url') }),
]).annotate({ identifier: 'MessageChunk' })

export type MessageChunk = Schema.Schema.Type<typeof MessageChunkSchema>

export const MessageContentSchema = Schema.Union([
  Schema.String,
  Schema.Array(MessageChunkSchema),
]).annotate({ identifier: 'MessageContent' })

export type MessageContent = Schema.Schema.Type<typeof MessageContentSchema>

export const MessageBodySchema = Schema.Union([
  Schema.Struct({ content: MessageContentSchema }),
  Schema.Struct({ tool_calls: Schema.Array(ToolCallSchema) }),
]).annotate({ identifier: 'MessageBody' })

export type MessageBody = Schema.Schema.Type<typeof MessageBodySchema>

export const MessageSchema = (() => {
  const M0 = MessageBodySchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['"David"'] }),
    ),
    role: Schema.String.annotate({ jsonSchemaExamples: ['user'] }),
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
})().annotate({ identifier: 'Message' })

export type Message = Schema.Schema.Type<typeof MessageSchema>

export const JsonSchemaConfigSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Optional name identifier for the schema',
    }),
  ),
  schema: Schema.Unknown.annotate({ description: 'The actual JSON schema definition' }),
}).annotate({ identifier: 'JsonSchemaConfig' })

export type JsonSchemaConfig = Schema.Schema.Type<typeof JsonSchemaConfigSchema>

export const GrammarTypeSchema = Schema.Union([
  Schema.Struct({
    type: Schema.Literal('json'),
    value: Schema.Unknown.annotate({
      description:
        'A string that represents a [JSON Schema](https://json-schema.org/).\n\nJSON Schema is a declarative language that allows to annotate JSON documents\nwith types and descriptions.',
    }),
  }),
  Schema.Struct({ type: Schema.Literal('regex'), value: Schema.String }),
  Schema.Struct({ type: Schema.Literal('json_schema'), value: JsonSchemaConfigSchema }),
]).annotate({ identifier: 'GrammarType' })

export type GrammarType = Schema.Schema.Type<typeof GrammarTypeSchema>

export const StreamOptionsSchema = Schema.Struct({
  include_usage: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set, an additional chunk will be streamed before the data: [DONE] message. The usage field on this chunk shows the token usage statistics for the entire request, and the choices field will always be an empty array. All other chunks will also include a usage field, but with a null value.',
      jsonSchemaExamples: ['true'],
    }),
  ),
}).annotate({ identifier: 'StreamOptions' })

export type StreamOptions = Schema.Schema.Type<typeof StreamOptionsSchema>

export const FunctionNameSchema = Schema.Struct({ name: Schema.String }).annotate({
  identifier: 'FunctionName',
})

export type FunctionName = Schema.Schema.Type<typeof FunctionNameSchema>

export const ToolChoiceSchema = Schema.Union([
  Schema.Literal('auto').annotate({
    description:
      'Means the model can pick between generating a message or calling one or more tools.',
  }),
  Schema.Literal('none').annotate({
    description: 'Means the model will not call any tool and instead generates a message.',
  }),
  Schema.Literal('required').annotate({
    description: 'Means the model must call one or more tools.',
  }),
  Schema.Struct({ function: FunctionNameSchema }),
])
  .annotate({
    description:
      '<https://platform.openai.com/docs/guides/function-calling/configuring-function-calling-behavior-using-the-tool_choice-parameter>',
  })
  .annotate({ identifier: 'ToolChoice' })

export type ToolChoice = Schema.Schema.Type<typeof ToolChoiceSchema>

export const ToolSchema = Schema.Struct({
  function: FunctionDefinitionSchema,
  type: Schema.String.annotate({ jsonSchemaExamples: ['function'] }),
}).annotate({ identifier: 'Tool' })

export type Tool = Schema.Schema.Type<typeof ToolSchema>

export const ChatRequestSchema = Schema.Struct({
  frequency_penalty: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({
      description:
        "Number between -2.0 and 2.0. Positive values penalize new tokens based on their existing frequency in the text so far,\ndecreasing the model's likelihood to repeat the same line verbatim.",
      jsonSchemaExamples: ['1.0'],
    }),
  ),
  logit_bias: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ),
    ).annotate({
      description:
        'UNUSED\nModify the likelihood of specified tokens appearing in the completion. Accepts a JSON object that maps tokens\n(specified by their token ID in the tokenizer) to an associated bias value from -100 to 100. Mathematically,\nthe bias is added to the logits generated by the model prior to sampling. The exact effect will vary per model,\nbut values between -1 and 1 should decrease or increase likelihood of selection; values like -100 or 100 should\nresult in a ban or exclusive selection of the relevant token.',
    }),
  ),
  logprobs: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Whether to return log probabilities of the output tokens or not. If true, returns the log probabilities of each\noutput token returned in the content of message.',
      jsonSchemaExamples: ['false'],
    }),
  ),
  max_tokens: Schema.NullOr(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)))
    .pipe(Schema.withDecodingDefault(Effect.succeed(1024)))
    .annotate({
      description: 'The maximum number of tokens that can be generated in the chat completion.',
      jsonSchemaExamples: ['32'],
    }),
  messages: Schema.Array(MessageSchema).annotate({
    description: 'A list of messages comprising the conversation so far.',
    jsonSchemaExamples: ['[{"role": "user", "content": "What is Deep Learning?"}]'],
  }),
  model: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '[UNUSED] ID of the model to use. See the model endpoint compatibility table for details on which models work with the Chat API.',
      jsonSchemaExamples: ['mistralai/Mistral-7B-Instruct-v0.2'],
    }),
  ),
  n: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))).annotate(
      {
        description:
          'UNUSED\nHow many chat completion choices to generate for each input message. Note that you will be charged based on the\nnumber of generated tokens across all of the choices. Keep n as 1 to minimize costs.',
        jsonSchemaExamples: ['2'],
      },
    ),
  ),
  presence_penalty: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({
      description:
        "Number between -2.0 and 2.0. Positive values penalize new tokens based on whether they appear in the text so far,\nincreasing the model's likelihood to talk about new topics",
      jsonSchemaExamples: [0.1],
    }),
  ),
  response_format: Schema.NullOr(GrammarTypeSchema).pipe(
    Schema.withDecodingDefault(Effect.succeed('null')),
  ),
  seed: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ),
    ).annotate({ jsonSchemaExamples: [42] }),
  ),
  stop: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'Up to 4 sequences where the API will stop generating further tokens.',
      jsonSchemaExamples: ['null'],
    }),
  ),
  stream: Schema.optionalKey(Schema.Boolean),
  stream_options: Schema.optionalKey(Schema.NullOr(StreamOptionsSchema)),
  temperature: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({
      description:
        'What sampling temperature to use, between 0 and 2. Higher values like 0.8 will make the output more random, while\nlower values like 0.2 will make it more focused and deterministic.\n\nWe generally recommend altering this or `top_p` but not both.',
      jsonSchemaExamples: [1],
    }),
  ),
  tool_choice: Schema.NullOr(ToolChoiceSchema).pipe(
    Schema.withDecodingDefault(Effect.succeed('auto')),
  ),
  tool_prompt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A prompt to be appended before the tools',
      jsonSchemaExamples: [
        'Given the functions available, please respond with a JSON for a function call with its proper arguments that best answers the given prompt. Respond in the format {name: function name, parameters: dictionary of argument name and its value}.Do not use variables.',
      ],
    }),
  ),
  tools: Schema.optionalKey(
    Schema.NullOr(Schema.Array(ToolSchema)).annotate({
      description:
        'A list of tools the model may call. Currently, only functions are supported as a tool. Use this to provide a list of\nfunctions the model may generate JSON inputs for.',
      jsonSchemaExamples: ['null'],
    }),
  ),
  top_logprobs: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))).annotate(
      {
        description:
          'An integer between 0 and 5 specifying the number of most likely tokens to return at each token position, each with\nan associated log probability. logprobs must be set to true if this parameter is used.',
        jsonSchemaExamples: ['5'],
      },
    ),
  ),
  top_p: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({
      description:
        'An alternative to sampling with temperature, called nucleus sampling, where the model considers the results of the\ntokens with top_p probability mass. So 0.1 means only the tokens comprising the top 10% probability mass are considered.',
      jsonSchemaExamples: [0.95],
    }),
  ),
}).annotate({ identifier: 'ChatRequest' })

export type ChatRequest = Schema.Schema.Type<typeof ChatRequestSchema>

export const SimpleTokenSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    jsonSchemaExamples: [0],
  }),
  start: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    jsonSchemaExamples: [0],
  }),
  stop: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    jsonSchemaExamples: [2],
  }),
  text: Schema.String.annotate({ jsonSchemaExamples: ['test'] }),
}).annotate({ identifier: 'SimpleToken' })

export type SimpleToken = Schema.Schema.Type<typeof SimpleTokenSchema>

export const TokenizeResponseSchema = Schema.Array(SimpleTokenSchema).annotate({
  identifier: 'TokenizeResponse',
})

export type TokenizeResponse = Schema.Schema.Type<typeof TokenizeResponseSchema>

export const ChatTokenizeResponseSchema = Schema.Struct({
  templated_text: Schema.String,
  tokenize_response: TokenizeResponseSchema,
}).annotate({ identifier: 'ChatTokenizeResponse' })

export type ChatTokenizeResponse = Schema.Schema.Type<typeof ChatTokenizeResponseSchema>

export const CompletionCompleteSchema = Schema.Struct({
  finish_reason: Schema.String,
  index: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
  logprobs: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ),
    ),
  ),
  text: Schema.String,
}).annotate({ identifier: 'CompletionComplete' })

export type CompletionComplete = Schema.Schema.Type<typeof CompletionCompleteSchema>

export const ChunkSchema = Schema.Struct({
  choices: Schema.Array(CompletionCompleteSchema),
  created: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    ),
  id: Schema.String,
  model: Schema.String,
  system_fingerprint: Schema.String,
}).annotate({ identifier: 'Chunk' })

export type Chunk = Schema.Schema.Type<typeof ChunkSchema>

export const GenerateParametersSchema = Schema.Struct({
  adapter_id: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed('null')))
    .annotate({ description: 'Lora adapter id', jsonSchemaExamples: ['null'] }),
  best_of: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isGreaterThan(0),
      ),
    ).annotate({
      description: 'Generate best_of sequences and return the one if the highest token logprobs.',
      jsonSchemaExamples: [1],
    }),
  ),
  decoder_input_details: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Whether to return decoder input token logprobs and ids.' }),
  details: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Whether to return generation details.',
  }),
  do_sample: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Activate logits sampling.',
    jsonSchemaExamples: [true],
  }),
  frequency_penalty: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        Schema.isGreaterThan(-2),
      ),
    ).annotate({
      description:
        "The parameter for frequency penalty. 1.0 means no penalty\nPenalize new tokens based on their existing frequency in the text so far,\ndecreasing the model's likelihood to repeat the same line verbatim.",
      jsonSchemaExamples: [0.1],
    }),
  ),
  grammar: Schema.NullOr(GrammarTypeSchema).pipe(
    Schema.withDecodingDefault(Effect.succeed('null')),
  ),
  max_new_tokens: Schema.NullOr(
    Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(1024)))
    .annotate({ description: 'Maximum number of tokens to generate.', jsonSchemaExamples: ['20'] }),
  repetition_penalty: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        Schema.isGreaterThan(0),
      ),
    ).annotate({
      description:
        'The parameter for repetition penalty. 1.0 means no penalty.\nSee [this paper](https://arxiv.org/pdf/1909.05858.pdf) for more details.',
      jsonSchemaExamples: [1.03],
    }),
  ),
  return_full_text: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether to prepend the prompt to the generated text',
      jsonSchemaExamples: [false],
    }),
  ),
  seed: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
          Schema.isGreaterThanBigInt(0n),
        ),
    ).annotate({ description: 'Random sampling seed.', jsonSchemaExamples: ['null'] }),
  ),
  stop: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMaxLength(4))
      .annotate({
        description: 'Stop generating tokens if a member of `stop` is generated.',
        jsonSchemaExamples: [['photographer']],
      }),
  ),
  temperature: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        Schema.isGreaterThan(0),
      ),
    ).annotate({
      description: 'The value used to module the logits distribution.',
      jsonSchemaExamples: [0.5],
    }),
  ),
  top_k: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThan(0))).annotate({
      description:
        'The number of highest probability vocabulary tokens to keep for top-k-filtering.',
      jsonSchemaExamples: [10],
    }),
  ),
  top_n_tokens: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isGreaterThan(0),
      ),
    ).annotate({
      description:
        'The number of highest probability vocabulary tokens to keep for top-n-filtering.',
      jsonSchemaExamples: [5],
    }),
  ),
  top_p: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        Schema.isGreaterThan(0),
        Schema.isLessThanOrEqualTo(1),
      ),
    ).annotate({ description: 'Top-p value for nucleus sampling.', jsonSchemaExamples: [0.95] }),
  ),
  truncate: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'Truncate inputs tokens to the given size.',
      jsonSchemaExamples: ['null'],
    }),
  ),
  typical_p: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        Schema.isGreaterThan(0),
        Schema.isLessThanOrEqualTo(1),
      ),
    ).annotate({
      description:
        'Typical Decoding mass\nSee [Typical Decoding for Natural Language Generation](https://arxiv.org/abs/2202.00666) for more information.',
      jsonSchemaExamples: [0.95],
    }),
  ),
  watermark: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Watermarking with [A Watermark for Large Language Models](https://arxiv.org/abs/2301.10226).',
    jsonSchemaExamples: [true],
  }),
}).annotate({ identifier: 'GenerateParameters' })

export type GenerateParameters = Schema.Schema.Type<typeof GenerateParametersSchema>

export const CompatGenerateRequestSchema = Schema.Struct({
  inputs: Schema.String.annotate({ jsonSchemaExamples: ['My name is Olivier and I'] }),
  parameters: Schema.optionalKey(GenerateParametersSchema),
  stream: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
}).annotate({ identifier: 'CompatGenerateRequest' })

export type CompatGenerateRequest = Schema.Schema.Type<typeof CompatGenerateRequestSchema>

export const CompletionFinalSchema = Schema.Struct({
  choices: Schema.Array(CompletionCompleteSchema),
  created: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({ jsonSchemaExamples: ['1706270835'] }),
  id: Schema.String,
  model: Schema.String.annotate({ jsonSchemaExamples: ['mistralai/Mistral-7B-Instruct-v0.2'] }),
  system_fingerprint: Schema.String,
  usage: UsageSchema,
}).annotate({ identifier: 'CompletionFinal' })

export type CompletionFinal = Schema.Schema.Type<typeof CompletionFinalSchema>

export const CompletionSchema = Schema.Union([
  (() => {
    const M0 = ChunkSchema
    const M1 = Schema.Struct({ object: Schema.Literal('text_completion') })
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
  })(),
  (() => {
    const M0 = CompletionFinalSchema
    const M1 = Schema.Struct({ object: Schema.Literal('text_completion') })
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
  })(),
]).annotate({ identifier: 'Completion' })

export type Completion = Schema.Schema.Type<typeof CompletionSchema>

export const PromptSchema = Schema.Array(Schema.String).annotate({ identifier: 'Prompt' })

export type Prompt = Schema.Schema.Type<typeof PromptSchema>

export const CompletionRequestSchema = Schema.Struct({
  frequency_penalty: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({
      description:
        "Number between -2.0 and 2.0. Positive values penalize new tokens based on their existing frequency in the text so far,\ndecreasing the model's likelihood to repeat the same line verbatim.",
      jsonSchemaExamples: ['1.0'],
    }),
  ),
  max_tokens: Schema.NullOr(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)))
    .pipe(Schema.withDecodingDefault(Effect.succeed(1024)))
    .annotate({
      description: 'The maximum number of tokens that can be generated in the chat completion.',
      jsonSchemaExamples: ['32'],
    }),
  model: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'UNUSED\nID of the model to use. See the model endpoint compatibility table for details on which models work with the Chat API.',
      jsonSchemaExamples: ['mistralai/Mistral-7B-Instruct-v0.2'],
    }),
  ),
  prompt: PromptSchema,
  repetition_penalty: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
  ),
  seed: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ),
    ).annotate({ jsonSchemaExamples: [42] }),
  ),
  stop: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'Up to 4 sequences where the API will stop generating further tokens.',
      jsonSchemaExamples: ['null'],
    }),
  ),
  stream: Schema.optionalKey(Schema.Boolean),
  suffix: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The text to append to the prompt. This is useful for completing sentences or generating a paragraph of text.\nplease see the completion_template field in the model's tokenizer_config.json file for completion template.",
    }),
  ),
  temperature: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({
      description:
        'What sampling temperature to use, between 0 and 2. Higher values like 0.8 will make the output more random, while\nlower values like 0.2 will make it more focused and deterministic. We generally recommend altering this or `top_p` but not both.',
      jsonSchemaExamples: [1],
    }),
  ),
  top_p: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({
      description:
        'An alternative to sampling with temperature, called nucleus sampling, where the model considers the results of the\ntokens with top_p probability mass. So 0.1 means only the tokens comprising the top 10% probability mass are considered.',
      jsonSchemaExamples: [0.95],
    }),
  ),
}).annotate({ identifier: 'CompletionRequest' })

export type CompletionRequest = Schema.Schema.Type<typeof CompletionRequestSchema>

export const DetailsSchema = Schema.Struct({
  best_of_sequences: Schema.optionalKey(Schema.NullOr(Schema.Array(BestOfSequenceSchema))),
  finish_reason: FinishReasonSchema,
  generated_tokens: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(0),
  ).annotate({ jsonSchemaExamples: [1] }),
  prefill: Schema.Array(PrefillTokenSchema),
  seed: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ),
    ).annotate({ jsonSchemaExamples: [42] }),
  ),
  tokens: Schema.Array(TokenSchema),
  top_tokens: Schema.optionalKey(Schema.Array(Schema.Array(TokenSchema))),
}).annotate({ identifier: 'Details' })

export type Details = Schema.Schema.Type<typeof DetailsSchema>

export const ErrorResponseSchema = Schema.Struct({
  error: Schema.String,
  error_type: Schema.String,
}).annotate({ identifier: 'ErrorResponse' })

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const GenerateRequestSchema = Schema.Struct({
  inputs: Schema.String.annotate({ jsonSchemaExamples: ['My name is Olivier and I'] }),
  parameters: Schema.optionalKey(GenerateParametersSchema),
}).annotate({ identifier: 'GenerateRequest' })

export type GenerateRequest = Schema.Schema.Type<typeof GenerateRequestSchema>

export const GenerateResponseSchema = Schema.Struct({
  details: Schema.optionalKey(Schema.NullOr(DetailsSchema)),
  generated_text: Schema.String.annotate({ jsonSchemaExamples: ['test'] }),
}).annotate({ identifier: 'GenerateResponse' })

export type GenerateResponse = Schema.Schema.Type<typeof GenerateResponseSchema>

export const InfoSchema = Schema.Struct({
  docker_label: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['null'] }),
  ),
  max_best_of: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    jsonSchemaExamples: ['2'],
  }),
  max_client_batch_size: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
  ).annotate({ jsonSchemaExamples: ['32'] }),
  max_concurrent_requests: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
  ).annotate({ description: 'Router Parameters', jsonSchemaExamples: ['128'] }),
  max_input_tokens: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    jsonSchemaExamples: ['1024'],
  }),
  max_stop_sequences: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
  ).annotate({ jsonSchemaExamples: ['4'] }),
  max_total_tokens: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    jsonSchemaExamples: ['2048'],
  }),
  model_id: Schema.String.annotate({
    description: 'Model info',
    jsonSchemaExamples: ['bigscience/blomm-560m'],
  }),
  model_pipeline_tag: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['text-generation'] }),
  ),
  model_sha: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      jsonSchemaExamples: ['e985a63cdc139290c5f700ff1929f0b5942cced2'],
    }),
  ),
  router: Schema.String.annotate({
    description: 'Router Info',
    jsonSchemaExamples: ['text-generation-router'],
  }),
  sha: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['null'] })),
  validation_workers: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
  ).annotate({ jsonSchemaExamples: ['2'] }),
  version: Schema.String.annotate({ jsonSchemaExamples: ['0.5.0'] }),
}).annotate({ identifier: 'Info' })

export type Info = Schema.Schema.Type<typeof InfoSchema>

export const ModelInfoSchema = Schema.Struct({
  created: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({ jsonSchemaExamples: [1686935002] }),
  id: Schema.String.annotate({ jsonSchemaExamples: ['gpt2'] }),
  object: Schema.String.annotate({ jsonSchemaExamples: ['model'] }),
  owned_by: Schema.String.annotate({ jsonSchemaExamples: ['openai'] }),
}).annotate({ identifier: 'ModelInfo' })

export type ModelInfo = Schema.Schema.Type<typeof ModelInfoSchema>

export const SagemakerRequestSchema = Schema.Union([
  CompatGenerateRequestSchema,
  ChatRequestSchema,
  CompletionRequestSchema,
]).annotate({ identifier: 'SagemakerRequest' })

export type SagemakerRequest = Schema.Schema.Type<typeof SagemakerRequestSchema>

export const SagemakerResponseSchema = Schema.Union([
  GenerateResponseSchema,
  ChatCompletionSchema,
  CompletionFinalSchema,
]).annotate({ identifier: 'SagemakerResponse' })

export type SagemakerResponse = Schema.Schema.Type<typeof SagemakerResponseSchema>

export const StreamDetailsSchema = Schema.Struct({
  finish_reason: FinishReasonSchema,
  generated_tokens: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(0),
  ).annotate({ jsonSchemaExamples: [1] }),
  input_length: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    jsonSchemaExamples: [1],
  }),
  seed: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ),
    ).annotate({ jsonSchemaExamples: [42] }),
  ),
}).annotate({ identifier: 'StreamDetails' })

export type StreamDetails = Schema.Schema.Type<typeof StreamDetailsSchema>

export const StreamResponseSchema = Schema.Struct({
  details: Schema.NullOr(StreamDetailsSchema).pipe(
    Schema.withDecodingDefault(Effect.succeed('null')),
  ),
  generated_text: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed('null')))
    .annotate({ jsonSchemaExamples: ['test'] }),
  index: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
  token: TokenSchema,
  top_tokens: Schema.optionalKey(Schema.Array(TokenSchema)),
}).annotate({ identifier: 'StreamResponse' })

export type StreamResponse = Schema.Schema.Type<typeof StreamResponseSchema>

export const SagemakerStreamResponseSchema = Schema.Union([
  StreamResponseSchema,
  ChatCompletionChunkSchema,
  ChunkSchema,
]).annotate({ identifier: 'SagemakerStreamResponse' })

export type SagemakerStreamResponse = Schema.Schema.Type<typeof SagemakerStreamResponseSchema>
