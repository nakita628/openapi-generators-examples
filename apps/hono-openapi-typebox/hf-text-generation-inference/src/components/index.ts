import { Type, type Static } from 'typebox'

export const FinishReasonSchema = Type.Union(
  [Type.Literal('length'), Type.Literal('eos_token'), Type.Literal('stop_sequence')],
  { ref: 'FinishReason', examples: ['Length'] },
)

export type FinishReason = Static<typeof FinishReasonSchema>

export const PrefillTokenSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 0, examples: [0] }),
    logprob: Type.Union([Type.Number({ examples: [-0.34] }), Type.Null()]),
    text: Type.String({ examples: ['test'] }),
  },
  { ref: 'PrefillToken' },
)

export type PrefillToken = Static<typeof PrefillTokenSchema>

export const TokenSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 0, examples: [0] }),
    logprob: Type.Union([Type.Number({ examples: [-0.34] }), Type.Null()]),
    special: Type.Boolean({ examples: ['false'] }),
    text: Type.String({ examples: ['test'] }),
  },
  { ref: 'Token' },
)

export type Token = Static<typeof TokenSchema>

export const BestOfSequenceSchema = Type.Object(
  {
    finish_reason: FinishReasonSchema,
    generated_text: Type.String({ examples: ['test'] }),
    generated_tokens: Type.Integer({ minimum: 0, examples: [1] }),
    prefill: Type.Array(PrefillTokenSchema),
    seed: Type.Optional(Type.Union([Type.Integer({ minimum: 0, examples: [42] }), Type.Null()])),
    tokens: Type.Array(TokenSchema),
    top_tokens: Type.Optional(Type.Array(Type.Array(TokenSchema))),
  },
  { ref: 'BestOfSequence' },
)

export type BestOfSequence = Static<typeof BestOfSequenceSchema>

export const ChatCompletionTopLogprobSchema = Type.Object(
  { logprob: Type.Number(), token: Type.String() },
  { ref: 'ChatCompletionTopLogprob' },
)

export type ChatCompletionTopLogprob = Static<typeof ChatCompletionTopLogprobSchema>

export const ChatCompletionLogprobSchema = Type.Object(
  {
    logprob: Type.Number(),
    token: Type.String(),
    top_logprobs: Type.Array(ChatCompletionTopLogprobSchema),
  },
  { ref: 'ChatCompletionLogprob' },
)

export type ChatCompletionLogprob = Static<typeof ChatCompletionLogprobSchema>

export const ChatCompletionLogprobsSchema = Type.Object(
  { content: Type.Array(ChatCompletionLogprobSchema) },
  { ref: 'ChatCompletionLogprobs' },
)

export type ChatCompletionLogprobs = Static<typeof ChatCompletionLogprobsSchema>

export const TextMessageSchema = Type.Object(
  {
    content: Type.String({ examples: ['My name is David and I'] }),
    role: Type.String({ examples: ['user'] }),
    tool_call_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'TextMessage' },
)

export type TextMessage = Static<typeof TextMessageSchema>

export const FunctionDefinitionSchema = Type.Object(
  {
    arguments: Type.Any(),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.String(),
  },
  { ref: 'FunctionDefinition' },
)

export type FunctionDefinition = Static<typeof FunctionDefinitionSchema>

export const ToolCallSchema = Type.Object(
  { function: FunctionDefinitionSchema, id: Type.String(), type: Type.String() },
  { ref: 'ToolCall' },
)

export type ToolCall = Static<typeof ToolCallSchema>

export const ToolCallMessageSchema = Type.Object(
  { role: Type.String({ examples: ['assistant'] }), tool_calls: Type.Array(ToolCallSchema) },
  { ref: 'ToolCallMessage' },
)

export type ToolCallMessage = Static<typeof ToolCallMessageSchema>

export const OutputMessageSchema = Type.Union([TextMessageSchema, ToolCallMessageSchema], {
  ref: 'OutputMessage',
})

export type OutputMessage = Static<typeof OutputMessageSchema>

export const ChatCompletionCompleteSchema = Type.Object(
  {
    finish_reason: Type.String(),
    index: Type.Integer({ minimum: 0 }),
    logprobs: Type.Optional(Type.Union([ChatCompletionLogprobsSchema, Type.Null()])),
    message: OutputMessageSchema,
  },
  { ref: 'ChatCompletionComplete' },
)

export type ChatCompletionComplete = Static<typeof ChatCompletionCompleteSchema>

export const UsageSchema = Type.Object(
  {
    completion_tokens: Type.Integer({ minimum: 0 }),
    prompt_tokens: Type.Integer({ minimum: 0 }),
    total_tokens: Type.Integer({ minimum: 0 }),
  },
  { ref: 'Usage' },
)

export type Usage = Static<typeof UsageSchema>

export const ChatCompletionSchema = Type.Object(
  {
    choices: Type.Array(ChatCompletionCompleteSchema),
    created: Type.Integer({ minimum: 0, examples: ['1706270835'] }),
    id: Type.String(),
    model: Type.String({ examples: ['mistralai/Mistral-7B-Instruct-v0.2'] }),
    system_fingerprint: Type.String(),
    usage: UsageSchema,
  },
  { ref: 'ChatCompletion' },
)

export type ChatCompletion = Static<typeof ChatCompletionSchema>

export const FunctionSchema = Type.Object(
  { arguments: Type.String(), name: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'Function' },
)

export type Function = Static<typeof FunctionSchema>

export const DeltaToolCallSchema = Type.Object(
  {
    function: FunctionSchema,
    id: Type.String(),
    index: Type.Integer({ minimum: 0 }),
    type: Type.String(),
  },
  { ref: 'DeltaToolCall' },
)

export type DeltaToolCall = Static<typeof DeltaToolCallSchema>

export const ToolCallDeltaSchema = Type.Object(
  { role: Type.String({ examples: ['assistant'] }), tool_calls: Type.Array(DeltaToolCallSchema) },
  { ref: 'ToolCallDelta' },
)

export type ToolCallDelta = Static<typeof ToolCallDeltaSchema>

export const ChatCompletionDeltaSchema = Type.Union([TextMessageSchema, ToolCallDeltaSchema], {
  ref: 'ChatCompletionDelta',
})

export type ChatCompletionDelta = Static<typeof ChatCompletionDeltaSchema>

export const ChatCompletionChoiceSchema = Type.Object(
  {
    delta: ChatCompletionDeltaSchema,
    finish_reason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    index: Type.Integer({ minimum: 0 }),
    logprobs: Type.Optional(Type.Union([ChatCompletionLogprobsSchema, Type.Null()])),
  },
  { ref: 'ChatCompletionChoice' },
)

export type ChatCompletionChoice = Static<typeof ChatCompletionChoiceSchema>

export const ChatCompletionChunkSchema = Type.Object(
  {
    choices: Type.Array(ChatCompletionChoiceSchema),
    created: Type.Integer({ minimum: 0, examples: ['1706270978'] }),
    id: Type.String(),
    model: Type.String({ examples: ['mistralai/Mistral-7B-Instruct-v0.2'] }),
    system_fingerprint: Type.String(),
    usage: Type.Optional(Type.Union([UsageSchema, Type.Null()])),
  },
  { ref: 'ChatCompletionChunk' },
)

export type ChatCompletionChunk = Static<typeof ChatCompletionChunkSchema>

export const UrlSchema = Type.Object({ url: Type.String() }, { ref: 'Url' })

export type Url = Static<typeof UrlSchema>

export const MessageChunkSchema = Type.Union(
  [
    Type.Object({ text: Type.String(), type: Type.Literal('text') }),
    Type.Object({ image_url: UrlSchema, type: Type.Literal('image_url') }),
  ],
  { ref: 'MessageChunk' },
)

export type MessageChunk = Static<typeof MessageChunkSchema>

export const MessageContentSchema = Type.Union([Type.String(), Type.Array(MessageChunkSchema)], {
  ref: 'MessageContent',
})

export type MessageContent = Static<typeof MessageContentSchema>

export const MessageBodySchema = Type.Union(
  [
    Type.Object({ content: MessageContentSchema }),
    Type.Object({ tool_calls: Type.Array(ToolCallSchema) }),
  ],
  { ref: 'MessageBody' },
)

export type MessageBody = Static<typeof MessageBodySchema>

export const MessageSchema = Type.Intersect(
  [
    MessageBodySchema,
    Type.Object({
      name: Type.Optional(Type.Union([Type.String({ examples: ['"David"'] }), Type.Null()])),
      role: Type.String({ examples: ['user'] }),
    }),
  ],
  { ref: 'Message' },
)

export type Message = Static<typeof MessageSchema>

export const JsonSchemaConfigSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union([
        Type.String({ description: 'Optional name identifier for the schema' }),
        Type.Null(),
      ]),
    ),
    schema: Type.Any({ description: 'The actual JSON schema definition' }),
  },
  { ref: 'JsonSchemaConfig' },
)

export type JsonSchemaConfig = Static<typeof JsonSchemaConfigSchema>

export const GrammarTypeSchema = Type.Union(
  [
    Type.Object({
      type: Type.Literal('json'),
      value: Type.Any({
        description:
          'A string that represents a [JSON Schema](https://json-schema.org/).\n\nJSON Schema is a declarative language that allows to annotate JSON documents\nwith types and descriptions.',
      }),
    }),
    Type.Object({ type: Type.Literal('regex'), value: Type.String() }),
    Type.Object({ type: Type.Literal('json_schema'), value: JsonSchemaConfigSchema }),
  ],
  { ref: 'GrammarType' },
)

export type GrammarType = Static<typeof GrammarTypeSchema>

export const StreamOptionsSchema = Type.Object(
  {
    include_usage: Type.Optional(
      Type.Boolean({
        description:
          'If set, an additional chunk will be streamed before the data: [DONE] message. The usage field on this chunk shows the token usage statistics for the entire request, and the choices field will always be an empty array. All other chunks will also include a usage field, but with a null value.',
        examples: ['true'],
      }),
    ),
  },
  { ref: 'StreamOptions' },
)

export type StreamOptions = Static<typeof StreamOptionsSchema>

export const FunctionNameSchema = Type.Object({ name: Type.String() }, { ref: 'FunctionName' })

export type FunctionName = Static<typeof FunctionNameSchema>

export const ToolChoiceSchema = Type.Union(
  [
    Type.Literal('auto', {
      description:
        'Means the model can pick between generating a message or calling one or more tools.',
    }),
    Type.Literal('none', {
      description: 'Means the model will not call any tool and instead generates a message.',
    }),
    Type.Literal('required', { description: 'Means the model must call one or more tools.' }),
    Type.Object({ function: FunctionNameSchema }),
  ],
  {
    ref: 'ToolChoice',
    description:
      '<https://platform.openai.com/docs/guides/function-calling/configuring-function-calling-behavior-using-the-tool_choice-parameter>',
  },
)

export type ToolChoice = Static<typeof ToolChoiceSchema>

export const ToolSchema = Type.Object(
  { function: FunctionDefinitionSchema, type: Type.String({ examples: ['function'] }) },
  { ref: 'Tool' },
)

export type Tool = Static<typeof ToolSchema>

export const ChatRequestSchema = Type.Object(
  {
    frequency_penalty: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            "Number between -2.0 and 2.0. Positive values penalize new tokens based on their existing frequency in the text so far,\ndecreasing the model's likelihood to repeat the same line verbatim.",
          examples: ['1.0'],
        }),
        Type.Null(),
      ]),
    ),
    logit_bias: Type.Optional(
      Type.Union([
        Type.Array(Type.Number(), {
          description:
            'UNUSED\nModify the likelihood of specified tokens appearing in the completion. Accepts a JSON object that maps tokens\n(specified by their token ID in the tokenizer) to an associated bias value from -100 to 100. Mathematically,\nthe bias is added to the logits generated by the model prior to sampling. The exact effect will vary per model,\nbut values between -1 and 1 should decrease or increase likelihood of selection; values like -100 or 100 should\nresult in a ban or exclusive selection of the relevant token.',
        }),
        Type.Null(),
      ]),
    ),
    logprobs: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Whether to return log probabilities of the output tokens or not. If true, returns the log probabilities of each\noutput token returned in the content of message.',
          examples: ['false'],
        }),
        Type.Null(),
      ]),
    ),
    max_tokens: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description: 'The maximum number of tokens that can be generated in the chat completion.',
          examples: ['32'],
          default: 1024,
        }),
        Type.Null(),
      ]),
    ),
    messages: Type.Array(MessageSchema, {
      description: 'A list of messages comprising the conversation so far.',
      examples: ['[{"role": "user", "content": "What is Deep Learning?"}]'],
    }),
    model: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '[UNUSED] ID of the model to use. See the model endpoint compatibility table for details on which models work with the Chat API.',
          examples: ['mistralai/Mistral-7B-Instruct-v0.2'],
        }),
        Type.Null(),
      ]),
    ),
    n: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'UNUSED\nHow many chat completion choices to generate for each input message. Note that you will be charged based on the\nnumber of generated tokens across all of the choices. Keep n as 1 to minimize costs.',
          examples: ['2'],
        }),
        Type.Null(),
      ]),
    ),
    presence_penalty: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            "Number between -2.0 and 2.0. Positive values penalize new tokens based on whether they appear in the text so far,\nincreasing the model's likelihood to talk about new topics",
          examples: [0.1],
        }),
        Type.Null(),
      ]),
    ),
    response_format: Type.Optional(
      Type.Union([Type.Intersect([GrammarTypeSchema], { default: 'null' }), Type.Null()]),
    ),
    seed: Type.Optional(Type.Union([Type.Integer({ minimum: 0, examples: [42] }), Type.Null()])),
    stop: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'Up to 4 sequences where the API will stop generating further tokens.',
          examples: ['null'],
        }),
        Type.Null(),
      ]),
    ),
    stream: Type.Optional(Type.Boolean()),
    stream_options: Type.Optional(Type.Union([StreamOptionsSchema, Type.Null()])),
    temperature: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'What sampling temperature to use, between 0 and 2. Higher values like 0.8 will make the output more random, while\nlower values like 0.2 will make it more focused and deterministic.\n\nWe generally recommend altering this or `top_p` but not both.',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    tool_choice: Type.Optional(
      Type.Union([Type.Intersect([ToolChoiceSchema], { default: 'auto' }), Type.Null()]),
    ),
    tool_prompt: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A prompt to be appended before the tools',
          examples: [
            'Given the functions available, please respond with a JSON for a function call with its proper arguments that best answers the given prompt. Respond in the format {name: function name, parameters: dictionary of argument name and its value}.Do not use variables.',
          ],
        }),
        Type.Null(),
      ]),
    ),
    tools: Type.Optional(
      Type.Union([
        Type.Array(ToolSchema, {
          description:
            'A list of tools the model may call. Currently, only functions are supported as a tool. Use this to provide a list of\nfunctions the model may generate JSON inputs for.',
          examples: ['null'],
        }),
        Type.Null(),
      ]),
    ),
    top_logprobs: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'An integer between 0 and 5 specifying the number of most likely tokens to return at each token position, each with\nan associated log probability. logprobs must be set to true if this parameter is used.',
          examples: ['5'],
        }),
        Type.Null(),
      ]),
    ),
    top_p: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'An alternative to sampling with temperature, called nucleus sampling, where the model considers the results of the\ntokens with top_p probability mass. So 0.1 means only the tokens comprising the top 10% probability mass are considered.',
          examples: [0.95],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ChatRequest' },
)

export type ChatRequest = Static<typeof ChatRequestSchema>

export const SimpleTokenSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 0, examples: [0] }),
    start: Type.Integer({ minimum: 0, examples: [0] }),
    stop: Type.Integer({ minimum: 0, examples: [2] }),
    text: Type.String({ examples: ['test'] }),
  },
  { ref: 'SimpleToken' },
)

export type SimpleToken = Static<typeof SimpleTokenSchema>

export const TokenizeResponseSchema = Type.Array(SimpleTokenSchema, { ref: 'TokenizeResponse' })

export type TokenizeResponse = Static<typeof TokenizeResponseSchema>

export const ChatTokenizeResponseSchema = Type.Object(
  { templated_text: Type.String(), tokenize_response: TokenizeResponseSchema },
  { ref: 'ChatTokenizeResponse' },
)

export type ChatTokenizeResponse = Static<typeof ChatTokenizeResponseSchema>

export const CompletionCompleteSchema = Type.Object(
  {
    finish_reason: Type.String(),
    index: Type.Integer({ minimum: 0 }),
    logprobs: Type.Optional(Type.Union([Type.Array(Type.Number()), Type.Null()])),
    text: Type.String(),
  },
  { ref: 'CompletionComplete' },
)

export type CompletionComplete = Static<typeof CompletionCompleteSchema>

export const ChunkSchema = Type.Object(
  {
    choices: Type.Array(CompletionCompleteSchema),
    created: Type.Integer({ minimum: 0 }),
    id: Type.String(),
    model: Type.String(),
    system_fingerprint: Type.String(),
  },
  { ref: 'Chunk' },
)

export type Chunk = Static<typeof ChunkSchema>

export const GenerateParametersSchema = Type.Object(
  {
    adapter_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'Lora adapter id', examples: ['null'], default: 'null' }),
        Type.Null(),
      ]),
    ),
    best_of: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          exclusiveMinimum: 0,
          description:
            'Generate best_of sequences and return the one if the highest token logprobs.',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    decoder_input_details: Type.Optional(
      Type.Boolean({
        description: 'Whether to return decoder input token logprobs and ids.',
        default: false,
      }),
    ),
    details: Type.Optional(
      Type.Boolean({ description: 'Whether to return generation details.', default: true }),
    ),
    do_sample: Type.Optional(
      Type.Boolean({ description: 'Activate logits sampling.', examples: [true], default: false }),
    ),
    frequency_penalty: Type.Optional(
      Type.Union([
        Type.Number({
          exclusiveMinimum: -2,
          description:
            "The parameter for frequency penalty. 1.0 means no penalty\nPenalize new tokens based on their existing frequency in the text so far,\ndecreasing the model's likelihood to repeat the same line verbatim.",
          examples: [0.1],
        }),
        Type.Null(),
      ]),
    ),
    grammar: Type.Optional(
      Type.Union([Type.Intersect([GrammarTypeSchema], { default: 'null' }), Type.Null()]),
    ),
    max_new_tokens: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description: 'Maximum number of tokens to generate.',
          examples: ['20'],
          default: 1024,
        }),
        Type.Null(),
      ]),
    ),
    repetition_penalty: Type.Optional(
      Type.Union([
        Type.Number({
          exclusiveMinimum: 0,
          description:
            'The parameter for repetition penalty. 1.0 means no penalty.\nSee [this paper](https://arxiv.org/pdf/1909.05858.pdf) for more details.',
          examples: [1.03],
        }),
        Type.Null(),
      ]),
    ),
    return_full_text: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Whether to prepend the prompt to the generated text',
          examples: [false],
        }),
        Type.Null(),
      ]),
    ),
    seed: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          exclusiveMinimum: 0,
          description: 'Random sampling seed.',
          examples: ['null'],
        }),
        Type.Null(),
      ]),
    ),
    stop: Type.Optional(
      Type.Array(Type.String(), {
        maxItems: 4,
        description: 'Stop generating tokens if a member of `stop` is generated.',
        examples: [['photographer']],
      }),
    ),
    temperature: Type.Optional(
      Type.Union([
        Type.Number({
          exclusiveMinimum: 0,
          description: 'The value used to module the logits distribution.',
          examples: [0.5],
        }),
        Type.Null(),
      ]),
    ),
    top_k: Type.Optional(
      Type.Union([
        Type.Integer({
          exclusiveMinimum: 0,
          description:
            'The number of highest probability vocabulary tokens to keep for top-k-filtering.',
          examples: [10],
        }),
        Type.Null(),
      ]),
    ),
    top_n_tokens: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          exclusiveMinimum: 0,
          description:
            'The number of highest probability vocabulary tokens to keep for top-n-filtering.',
          examples: [5],
        }),
        Type.Null(),
      ]),
    ),
    top_p: Type.Optional(
      Type.Union([
        Type.Number({
          exclusiveMinimum: 0,
          maximum: 1,
          description: 'Top-p value for nucleus sampling.',
          examples: [0.95],
        }),
        Type.Null(),
      ]),
    ),
    truncate: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description: 'Truncate inputs tokens to the given size.',
          examples: ['null'],
        }),
        Type.Null(),
      ]),
    ),
    typical_p: Type.Optional(
      Type.Union([
        Type.Number({
          exclusiveMinimum: 0,
          maximum: 1,
          description:
            'Typical Decoding mass\nSee [Typical Decoding for Natural Language Generation](https://arxiv.org/abs/2202.00666) for more information.',
          examples: [0.95],
        }),
        Type.Null(),
      ]),
    ),
    watermark: Type.Optional(
      Type.Boolean({
        description:
          'Watermarking with [A Watermark for Large Language Models](https://arxiv.org/abs/2301.10226).',
        examples: [true],
        default: false,
      }),
    ),
  },
  { ref: 'GenerateParameters' },
)

export type GenerateParameters = Static<typeof GenerateParametersSchema>

export const CompatGenerateRequestSchema = Type.Object(
  {
    inputs: Type.String({ examples: ['My name is Olivier and I'] }),
    parameters: Type.Optional(GenerateParametersSchema),
    stream: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'CompatGenerateRequest' },
)

export type CompatGenerateRequest = Static<typeof CompatGenerateRequestSchema>

export const CompletionFinalSchema = Type.Object(
  {
    choices: Type.Array(CompletionCompleteSchema),
    created: Type.Integer({ minimum: 0, examples: ['1706270835'] }),
    id: Type.String(),
    model: Type.String({ examples: ['mistralai/Mistral-7B-Instruct-v0.2'] }),
    system_fingerprint: Type.String(),
    usage: UsageSchema,
  },
  { ref: 'CompletionFinal' },
)

export type CompletionFinal = Static<typeof CompletionFinalSchema>

export const CompletionSchema = Type.Union(
  [
    Type.Intersect([ChunkSchema, Type.Object({ object: Type.Literal('text_completion') })]),
    Type.Intersect([
      CompletionFinalSchema,
      Type.Object({ object: Type.Literal('text_completion') }),
    ]),
  ],
  { ref: 'Completion' },
)

export type Completion = Static<typeof CompletionSchema>

export const PromptSchema = Type.Array(Type.String(), { ref: 'Prompt' })

export type Prompt = Static<typeof PromptSchema>

export const CompletionRequestSchema = Type.Object(
  {
    frequency_penalty: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            "Number between -2.0 and 2.0. Positive values penalize new tokens based on their existing frequency in the text so far,\ndecreasing the model's likelihood to repeat the same line verbatim.",
          examples: ['1.0'],
        }),
        Type.Null(),
      ]),
    ),
    max_tokens: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description: 'The maximum number of tokens that can be generated in the chat completion.',
          examples: ['32'],
          default: 1024,
        }),
        Type.Null(),
      ]),
    ),
    model: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'UNUSED\nID of the model to use. See the model endpoint compatibility table for details on which models work with the Chat API.',
          examples: ['mistralai/Mistral-7B-Instruct-v0.2'],
        }),
        Type.Null(),
      ]),
    ),
    prompt: PromptSchema,
    repetition_penalty: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    seed: Type.Optional(Type.Union([Type.Integer({ minimum: 0, examples: [42] }), Type.Null()])),
    stop: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'Up to 4 sequences where the API will stop generating further tokens.',
          examples: ['null'],
        }),
        Type.Null(),
      ]),
    ),
    stream: Type.Optional(Type.Boolean()),
    suffix: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The text to append to the prompt. This is useful for completing sentences or generating a paragraph of text.\nplease see the completion_template field in the model's tokenizer_config.json file for completion template.",
        }),
        Type.Null(),
      ]),
    ),
    temperature: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'What sampling temperature to use, between 0 and 2. Higher values like 0.8 will make the output more random, while\nlower values like 0.2 will make it more focused and deterministic. We generally recommend altering this or `top_p` but not both.',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    top_p: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'An alternative to sampling with temperature, called nucleus sampling, where the model considers the results of the\ntokens with top_p probability mass. So 0.1 means only the tokens comprising the top 10% probability mass are considered.',
          examples: [0.95],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CompletionRequest' },
)

export type CompletionRequest = Static<typeof CompletionRequestSchema>

export const DetailsSchema = Type.Object(
  {
    best_of_sequences: Type.Optional(Type.Union([Type.Array(BestOfSequenceSchema), Type.Null()])),
    finish_reason: FinishReasonSchema,
    generated_tokens: Type.Integer({ minimum: 0, examples: [1] }),
    prefill: Type.Array(PrefillTokenSchema),
    seed: Type.Optional(Type.Union([Type.Integer({ minimum: 0, examples: [42] }), Type.Null()])),
    tokens: Type.Array(TokenSchema),
    top_tokens: Type.Optional(Type.Array(Type.Array(TokenSchema))),
  },
  { ref: 'Details' },
)

export type Details = Static<typeof DetailsSchema>

export const ErrorResponseSchema = Type.Object(
  { error: Type.String(), error_type: Type.String() },
  { ref: 'ErrorResponse' },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const GenerateRequestSchema = Type.Object(
  {
    inputs: Type.String({ examples: ['My name is Olivier and I'] }),
    parameters: Type.Optional(GenerateParametersSchema),
  },
  { ref: 'GenerateRequest' },
)

export type GenerateRequest = Static<typeof GenerateRequestSchema>

export const GenerateResponseSchema = Type.Object(
  {
    details: Type.Optional(Type.Union([DetailsSchema, Type.Null()])),
    generated_text: Type.String({ examples: ['test'] }),
  },
  { ref: 'GenerateResponse' },
)

export type GenerateResponse = Static<typeof GenerateResponseSchema>

export const InfoSchema = Type.Object(
  {
    docker_label: Type.Optional(Type.Union([Type.String({ examples: ['null'] }), Type.Null()])),
    max_best_of: Type.Integer({ minimum: 0, examples: ['2'] }),
    max_client_batch_size: Type.Integer({ minimum: 0, examples: ['32'] }),
    max_concurrent_requests: Type.Integer({
      minimum: 0,
      description: 'Router Parameters',
      examples: ['128'],
    }),
    max_input_tokens: Type.Integer({ minimum: 0, examples: ['1024'] }),
    max_stop_sequences: Type.Integer({ minimum: 0, examples: ['4'] }),
    max_total_tokens: Type.Integer({ minimum: 0, examples: ['2048'] }),
    model_id: Type.String({ description: 'Model info', examples: ['bigscience/blomm-560m'] }),
    model_pipeline_tag: Type.Optional(
      Type.Union([Type.String({ examples: ['text-generation'] }), Type.Null()]),
    ),
    model_sha: Type.Optional(
      Type.Union([
        Type.String({ examples: ['e985a63cdc139290c5f700ff1929f0b5942cced2'] }),
        Type.Null(),
      ]),
    ),
    router: Type.String({ description: 'Router Info', examples: ['text-generation-router'] }),
    sha: Type.Optional(Type.Union([Type.String({ examples: ['null'] }), Type.Null()])),
    validation_workers: Type.Integer({ minimum: 0, examples: ['2'] }),
    version: Type.String({ examples: ['0.5.0'] }),
  },
  { ref: 'Info' },
)

export type Info = Static<typeof InfoSchema>

export const ModelInfoSchema = Type.Object(
  {
    created: Type.Integer({ minimum: 0, examples: [1686935002] }),
    id: Type.String({ examples: ['gpt2'] }),
    object: Type.String({ examples: ['model'] }),
    owned_by: Type.String({ examples: ['openai'] }),
  },
  { ref: 'ModelInfo' },
)

export type ModelInfo = Static<typeof ModelInfoSchema>

export const SagemakerRequestSchema = Type.Union(
  [CompatGenerateRequestSchema, ChatRequestSchema, CompletionRequestSchema],
  { ref: 'SagemakerRequest' },
)

export type SagemakerRequest = Static<typeof SagemakerRequestSchema>

export const SagemakerResponseSchema = Type.Union(
  [GenerateResponseSchema, ChatCompletionSchema, CompletionFinalSchema],
  { ref: 'SagemakerResponse' },
)

export type SagemakerResponse = Static<typeof SagemakerResponseSchema>

export const StreamDetailsSchema = Type.Object(
  {
    finish_reason: FinishReasonSchema,
    generated_tokens: Type.Integer({ minimum: 0, examples: [1] }),
    input_length: Type.Integer({ minimum: 0, examples: [1] }),
    seed: Type.Optional(Type.Union([Type.Integer({ minimum: 0, examples: [42] }), Type.Null()])),
  },
  { ref: 'StreamDetails' },
)

export type StreamDetails = Static<typeof StreamDetailsSchema>

export const StreamResponseSchema = Type.Object(
  {
    details: Type.Optional(
      Type.Union([Type.Intersect([StreamDetailsSchema], { default: 'null' }), Type.Null()]),
    ),
    generated_text: Type.Optional(
      Type.Union([Type.String({ examples: ['test'], default: 'null' }), Type.Null()]),
    ),
    index: Type.Integer({ minimum: 0 }),
    token: TokenSchema,
    top_tokens: Type.Optional(Type.Array(TokenSchema)),
  },
  { ref: 'StreamResponse' },
)

export type StreamResponse = Static<typeof StreamResponseSchema>

export const SagemakerStreamResponseSchema = Type.Union(
  [StreamResponseSchema, ChatCompletionChunkSchema, ChunkSchema],
  { ref: 'SagemakerStreamResponse' },
)

export type SagemakerStreamResponse = Static<typeof SagemakerStreamResponseSchema>
