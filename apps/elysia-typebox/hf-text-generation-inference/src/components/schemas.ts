import { t } from 'elysia'

export const FinishReasonSchema = t.UnionEnum(['length', 'eos_token', 'stop_sequence'], {
  example: 'Length',
  default: undefined,
})

export const PrefillTokenSchema = t.Object({
  id: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, example: 0 }),
  logprob: t.Union([t.Number({ format: 'float', example: -0.34 }), t.Null()]),
  text: t.String({ example: 'test' }),
})

export const TokenSchema = t.Object({
  id: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, example: 0 }),
  logprob: t.Union([t.Number({ format: 'float', example: -0.34 }), t.Null()]),
  special: t.Boolean({ example: 'false' }),
  text: t.String({ example: 'test' }),
})

export const BestOfSequenceSchema = t.Object({
  finish_reason: FinishReasonSchema,
  generated_text: t.String({ example: 'test' }),
  generated_tokens: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, example: 1 }),
  prefill: t.Array(PrefillTokenSchema),
  seed: t.Optional(
    t.Union([
      t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991, example: 42 }),
      t.Null(),
    ]),
  ),
  tokens: t.Array(TokenSchema),
  top_tokens: t.Optional(t.Array(t.Array(TokenSchema))),
})

export const ChatCompletionTopLogprobSchema = t.Object({
  logprob: t.Number({ format: 'float' }),
  token: t.String(),
})

export const ChatCompletionLogprobSchema = t.Object({
  logprob: t.Number({ format: 'float' }),
  token: t.String(),
  top_logprobs: t.Array(ChatCompletionTopLogprobSchema),
})

export const ChatCompletionLogprobsSchema = t.Object({
  content: t.Array(ChatCompletionLogprobSchema),
})

export const TextMessageSchema = t.Object({
  content: t.String({ example: 'My name is David and I' }),
  role: t.String({ example: 'user' }),
  tool_call_id: t.Optional(t.Union([t.String(), t.Null()])),
})

export const FunctionDefinitionSchema = t.Object({
  arguments: t.Unknown(),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  name: t.String(),
})

export const ToolCallSchema = t.Object({
  function: FunctionDefinitionSchema,
  id: t.String(),
  type: t.String(),
})

export const ToolCallMessageSchema = t.Object({
  role: t.String({ example: 'assistant' }),
  tool_calls: t.Array(ToolCallSchema),
})

export const OutputMessageSchema = t.Union([TextMessageSchema, ToolCallMessageSchema])

export const ChatCompletionCompleteSchema = t.Object({
  finish_reason: t.String(),
  index: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 }),
  logprobs: t.Optional(t.Union([ChatCompletionLogprobsSchema, t.Null()])),
  message: OutputMessageSchema,
})

export const UsageSchema = t.Object({
  completion_tokens: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 }),
  prompt_tokens: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 }),
  total_tokens: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 }),
})

export const ChatCompletionSchema = t.Object({
  choices: t.Array(ChatCompletionCompleteSchema),
  created: t.Integer({
    format: 'int64',
    minimum: 0,
    maximum: 9007199254740991,
    example: '1706270835',
  }),
  id: t.String(),
  model: t.String({ example: 'mistralai/Mistral-7B-Instruct-v0.2' }),
  system_fingerprint: t.String(),
  usage: UsageSchema,
})

export const FunctionSchema = t.Object({
  arguments: t.String(),
  name: t.Optional(t.Union([t.String(), t.Null()])),
})

export const DeltaToolCallSchema = t.Object({
  function: FunctionSchema,
  id: t.String(),
  index: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 }),
  type: t.String(),
})

export const ToolCallDeltaSchema = t.Object({
  role: t.String({ example: 'assistant' }),
  tool_calls: t.Array(DeltaToolCallSchema),
})

export const ChatCompletionDeltaSchema = t.Union([TextMessageSchema, ToolCallDeltaSchema])

export const ChatCompletionChoiceSchema = t.Object({
  delta: ChatCompletionDeltaSchema,
  finish_reason: t.Optional(t.Union([t.String(), t.Null()])),
  index: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 }),
  logprobs: t.Optional(t.Union([ChatCompletionLogprobsSchema, t.Null()])),
})

export const ChatCompletionChunkSchema = t.Object({
  choices: t.Array(ChatCompletionChoiceSchema),
  created: t.Integer({
    format: 'int64',
    minimum: 0,
    maximum: 9007199254740991,
    example: '1706270978',
  }),
  id: t.String(),
  model: t.String({ example: 'mistralai/Mistral-7B-Instruct-v0.2' }),
  system_fingerprint: t.String(),
  usage: t.Optional(t.Union([UsageSchema, t.Null()])),
})

export const UrlSchema = t.Object({ url: t.String() })

export const MessageChunkSchema = t.Union([
  t.Object({ text: t.String(), type: t.Literal('text') }),
  t.Object({ image_url: UrlSchema, type: t.Literal('image_url') }),
])

export const MessageContentSchema = t.Union([t.String(), t.Array(MessageChunkSchema)])

export const MessageBodySchema = t.Union([
  t.Object({ content: MessageContentSchema }),
  t.Object({ tool_calls: t.Array(ToolCallSchema) }),
])

export const MessageSchema = t.Intersect([
  MessageBodySchema,
  t.Object({
    name: t.Optional(t.Union([t.String({ example: '"David"' }), t.Null()])),
    role: t.String({ example: 'user' }),
  }),
])

export const JsonSchemaConfigSchema = t.Object({
  name: t.Optional(
    t.Union([t.String({ description: 'Optional name identifier for the schema' }), t.Null()]),
  ),
  schema: t.Unknown(),
})

export const GrammarTypeSchema = t.Union([
  t.Object({ type: t.Literal('json'), value: t.Unknown() }),
  t.Object({ type: t.Literal('regex'), value: t.String() }),
  t.Object({ type: t.Literal('json_schema'), value: JsonSchemaConfigSchema }),
])

export const StreamOptionsSchema = t.Object({
  include_usage: t.Optional(
    t.Boolean({
      example: 'true',
      description:
        'If set, an additional chunk will be streamed before the data: [DONE] message. The usage field on this chunk shows the token usage statistics for the entire request, and the choices field will always be an empty array. All other chunks will also include a usage field, but with a null value.',
    }),
  ),
})

export const FunctionNameSchema = t.Object({ name: t.String() })

export const ToolChoiceSchema = t.Union(
  [
    t.Literal('auto', {
      description:
        'Means the model can pick between generating a message or calling one or more tools.',
    }),
    t.Literal('none', {
      description: 'Means the model will not call any tool and instead generates a message.',
    }),
    t.Literal('required', { description: 'Means the model must call one or more tools.' }),
    t.Object({ function: FunctionNameSchema }),
  ],
  {
    description:
      '<https://platform.openai.com/docs/guides/function-calling/configuring-function-calling-behavior-using-the-tool_choice-parameter>',
  },
)

export const ToolSchema = t.Object({
  function: FunctionDefinitionSchema,
  type: t.String({ example: 'function' }),
})

export const ChatRequestSchema = t.Object({
  frequency_penalty: t.Optional(
    t.Union([
      t.Number({
        format: 'float',
        example: '1.0',
        description:
          "Number between -2.0 and 2.0. Positive values penalize new tokens based on their existing frequency in the text so far,\ndecreasing the model's likelihood to repeat the same line verbatim.",
      }),
      t.Null(),
    ]),
  ),
  logit_bias: t.Optional(
    t.Union([
      t.Array(t.Number({ format: 'float' }), {
        description:
          'UNUSED\nModify the likelihood of specified tokens appearing in the completion. Accepts a JSON object that maps tokens\n(specified by their token ID in the tokenizer) to an associated bias value from -100 to 100. Mathematically,\nthe bias is added to the logits generated by the model prior to sampling. The exact effect will vary per model,\nbut values between -1 and 1 should decrease or increase likelihood of selection; values like -100 or 100 should\nresult in a ban or exclusive selection of the relevant token.',
      }),
      t.Null(),
    ]),
  ),
  logprobs: t.Optional(
    t.Union([
      t.Boolean({
        example: 'false',
        description:
          'Whether to return log probabilities of the output tokens or not. If true, returns the log probabilities of each\noutput token returned in the content of message.',
      }),
      t.Null(),
    ]),
  ),
  max_tokens: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 2147483647,
        example: '32',
        description: 'The maximum number of tokens that can be generated in the chat completion.',
        default: '1024',
      }),
      t.Null(),
    ]),
  ),
  messages: t.Array(MessageSchema, {
    example: '[{"role": "user", "content": "What is Deep Learning?"}]',
    description: 'A list of messages comprising the conversation so far.',
  }),
  model: t.Optional(
    t.Union([
      t.String({
        example: 'mistralai/Mistral-7B-Instruct-v0.2',
        description:
          '[UNUSED] ID of the model to use. See the model endpoint compatibility table for details on which models work with the Chat API.',
      }),
      t.Null(),
    ]),
  ),
  n: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 2147483647,
        example: '2',
        description:
          'UNUSED\nHow many chat completion choices to generate for each input message. Note that you will be charged based on the\nnumber of generated tokens across all of the choices. Keep n as 1 to minimize costs.',
      }),
      t.Null(),
    ]),
  ),
  presence_penalty: t.Optional(
    t.Union([
      t.Number({
        format: 'float',
        example: 0.1,
        description:
          "Number between -2.0 and 2.0. Positive values penalize new tokens based on whether they appear in the text so far,\nincreasing the model's likelihood to talk about new topics",
      }),
      t.Null(),
    ]),
  ),
  response_format: t.Optional(t.Union([GrammarTypeSchema, t.Null()])),
  seed: t.Optional(
    t.Union([
      t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991, example: 42 }),
      t.Null(),
    ]),
  ),
  stop: t.Optional(
    t.Union([
      t.Array(t.String(), {
        example: 'null',
        description: 'Up to 4 sequences where the API will stop generating further tokens.',
      }),
      t.Null(),
    ]),
  ),
  stream: t.Optional(t.Boolean()),
  stream_options: t.Optional(t.Union([StreamOptionsSchema, t.Null()])),
  temperature: t.Optional(
    t.Union([
      t.Number({
        format: 'float',
        example: 1,
        description:
          'What sampling temperature to use, between 0 and 2. Higher values like 0.8 will make the output more random, while\nlower values like 0.2 will make it more focused and deterministic.\n\nWe generally recommend altering this or `top_p` but not both.',
      }),
      t.Null(),
    ]),
  ),
  tool_choice: t.Optional(t.Union([ToolChoiceSchema, t.Null()])),
  tool_prompt: t.Optional(
    t.Union([
      t.String({
        example:
          'Given the functions available, please respond with a JSON for a function call with its proper arguments that best answers the given prompt. Respond in the format {name: function name, parameters: dictionary of argument name and its value}.Do not use variables.',
        description: 'A prompt to be appended before the tools',
      }),
      t.Null(),
    ]),
  ),
  tools: t.Optional(
    t.Union([
      t.Array(ToolSchema, {
        example: 'null',
        description:
          'A list of tools the model may call. Currently, only functions are supported as a tool. Use this to provide a list of\nfunctions the model may generate JSON inputs for.',
      }),
      t.Null(),
    ]),
  ),
  top_logprobs: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 2147483647,
        example: '5',
        description:
          'An integer between 0 and 5 specifying the number of most likely tokens to return at each token position, each with\nan associated log probability. logprobs must be set to true if this parameter is used.',
      }),
      t.Null(),
    ]),
  ),
  top_p: t.Optional(
    t.Union([
      t.Number({
        format: 'float',
        example: 0.95,
        description:
          'An alternative to sampling with temperature, called nucleus sampling, where the model considers the results of the\ntokens with top_p probability mass. So 0.1 means only the tokens comprising the top 10% probability mass are considered.',
      }),
      t.Null(),
    ]),
  ),
})

export const SimpleTokenSchema = t.Object({
  id: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, example: 0 }),
  start: t.Integer({ minimum: 0, maximum: 9007199254740991, example: 0 }),
  stop: t.Integer({ minimum: 0, maximum: 9007199254740991, example: 2 }),
  text: t.String({ example: 'test' }),
})

export const TokenizeResponseSchema = t.Array(SimpleTokenSchema)

export const ChatTokenizeResponseSchema = t.Object({
  templated_text: t.String(),
  tokenize_response: TokenizeResponseSchema,
})

export const CompletionCompleteSchema = t.Object({
  finish_reason: t.String(),
  index: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 }),
  logprobs: t.Optional(t.Union([t.Array(t.Number({ format: 'float' })), t.Null()])),
  text: t.String(),
})

export const ChunkSchema = t.Object({
  choices: t.Array(CompletionCompleteSchema),
  created: t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
  id: t.String(),
  model: t.String(),
  system_fingerprint: t.String(),
})

export const GenerateParametersSchema = t.Object({
  adapter_id: t.Optional(
    t.Union([
      t.String({ example: 'null', description: 'Lora adapter id', default: 'null' }),
      t.Null(),
    ]),
  ),
  best_of: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        example: 1,
        description: 'Generate best_of sequences and return the one if the highest token logprobs.',
        default: 'null',
      }),
      t.Null(),
    ]),
  ),
  decoder_input_details: t.Optional(
    t.Boolean({
      description: 'Whether to return decoder input token logprobs and ids.',
      default: 'false',
    }),
  ),
  details: t.Optional(
    t.Boolean({ description: 'Whether to return generation details.', default: 'true' }),
  ),
  do_sample: t.Optional(
    t.Boolean({ example: true, description: 'Activate logits sampling.', default: 'false' }),
  ),
  frequency_penalty: t.Optional(
    t.Union([
      t.Number({
        format: 'float',
        exclusiveMinimum: -2,
        example: 0.1,
        description:
          "The parameter for frequency penalty. 1.0 means no penalty\nPenalize new tokens based on their existing frequency in the text so far,\ndecreasing the model's likelihood to repeat the same line verbatim.",
        default: 'null',
      }),
      t.Null(),
    ]),
  ),
  grammar: t.Optional(t.Union([GrammarTypeSchema, t.Null()])),
  max_new_tokens: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 2147483647,
        example: '20',
        description: 'Maximum number of tokens to generate.',
        default: '1024',
      }),
      t.Null(),
    ]),
  ),
  repetition_penalty: t.Optional(
    t.Union([
      t.Number({
        format: 'float',
        exclusiveMinimum: 0,
        example: 1.03,
        description:
          'The parameter for repetition penalty. 1.0 means no penalty.\nSee [this paper](https://arxiv.org/pdf/1909.05858.pdf) for more details.',
        default: 'null',
      }),
      t.Null(),
    ]),
  ),
  return_full_text: t.Optional(
    t.Union([
      t.Boolean({
        example: false,
        description: 'Whether to prepend the prompt to the generated text',
        default: 'null',
      }),
      t.Null(),
    ]),
  ),
  seed: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        example: 'null',
        description: 'Random sampling seed.',
        default: 'null',
      }),
      t.Null(),
    ]),
  ),
  stop: t.Optional(
    t.Array(t.String(), {
      maxItems: 4,
      example: ['photographer'],
      description: 'Stop generating tokens if a member of `stop` is generated.',
    }),
  ),
  temperature: t.Optional(
    t.Union([
      t.Number({
        format: 'float',
        exclusiveMinimum: 0,
        example: 0.5,
        description: 'The value used to module the logits distribution.',
        default: 'null',
      }),
      t.Null(),
    ]),
  ),
  top_k: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        maximum: 2147483647,
        exclusiveMinimum: 0,
        example: 10,
        description:
          'The number of highest probability vocabulary tokens to keep for top-k-filtering.',
        default: 'null',
      }),
      t.Null(),
    ]),
  ),
  top_n_tokens: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 2147483647,
        exclusiveMinimum: 0,
        example: 5,
        description:
          'The number of highest probability vocabulary tokens to keep for top-n-filtering.',
        default: 'null',
      }),
      t.Null(),
    ]),
  ),
  top_p: t.Optional(
    t.Union([
      t.Number({
        format: 'float',
        maximum: 1,
        exclusiveMinimum: 0,
        example: 0.95,
        description: 'Top-p value for nucleus sampling.',
        default: 'null',
      }),
      t.Null(),
    ]),
  ),
  truncate: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 'null',
        description: 'Truncate inputs tokens to the given size.',
        default: 'null',
      }),
      t.Null(),
    ]),
  ),
  typical_p: t.Optional(
    t.Union([
      t.Number({
        format: 'float',
        maximum: 1,
        exclusiveMinimum: 0,
        example: 0.95,
        description:
          'Typical Decoding mass\nSee [Typical Decoding for Natural Language Generation](https://arxiv.org/abs/2202.00666) for more information.',
        default: 'null',
      }),
      t.Null(),
    ]),
  ),
  watermark: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Watermarking with [A Watermark for Large Language Models](https://arxiv.org/abs/2301.10226).',
      default: 'false',
    }),
  ),
})

export const CompatGenerateRequestSchema = t.Object({
  inputs: t.String({ example: 'My name is Olivier and I' }),
  parameters: t.Optional(GenerateParametersSchema),
  stream: t.Optional(t.Boolean({ default: 'false' })),
})

export const CompletionFinalSchema = t.Object({
  choices: t.Array(CompletionCompleteSchema),
  created: t.Integer({
    format: 'int64',
    minimum: 0,
    maximum: 9007199254740991,
    example: '1706270835',
  }),
  id: t.String(),
  model: t.String({ example: 'mistralai/Mistral-7B-Instruct-v0.2' }),
  system_fingerprint: t.String(),
  usage: UsageSchema,
})

export const CompletionSchema = t.Union([
  t.Intersect([ChunkSchema, t.Object({ object: t.Literal('text_completion') })]),
  t.Intersect([CompletionFinalSchema, t.Object({ object: t.Literal('text_completion') })]),
])

export const PromptSchema = t.Array(t.String())

export const CompletionRequestSchema = t.Object({
  frequency_penalty: t.Optional(
    t.Union([
      t.Number({
        format: 'float',
        example: '1.0',
        description:
          "Number between -2.0 and 2.0. Positive values penalize new tokens based on their existing frequency in the text so far,\ndecreasing the model's likelihood to repeat the same line verbatim.",
      }),
      t.Null(),
    ]),
  ),
  max_tokens: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 2147483647,
        example: '32',
        description: 'The maximum number of tokens that can be generated in the chat completion.',
        default: '1024',
      }),
      t.Null(),
    ]),
  ),
  model: t.Optional(
    t.Union([
      t.String({
        example: 'mistralai/Mistral-7B-Instruct-v0.2',
        description:
          'UNUSED\nID of the model to use. See the model endpoint compatibility table for details on which models work with the Chat API.',
      }),
      t.Null(),
    ]),
  ),
  prompt: PromptSchema,
  repetition_penalty: t.Optional(t.Union([t.Number({ format: 'float' }), t.Null()])),
  seed: t.Optional(
    t.Union([
      t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991, example: 42 }),
      t.Null(),
    ]),
  ),
  stop: t.Optional(
    t.Union([
      t.Array(t.String(), {
        example: 'null',
        description: 'Up to 4 sequences where the API will stop generating further tokens.',
      }),
      t.Null(),
    ]),
  ),
  stream: t.Optional(t.Boolean()),
  suffix: t.Optional(
    t.Union([
      t.String({
        description:
          "The text to append to the prompt. This is useful for completing sentences or generating a paragraph of text.\nplease see the completion_template field in the model's tokenizer_config.json file for completion template.",
      }),
      t.Null(),
    ]),
  ),
  temperature: t.Optional(
    t.Union([
      t.Number({
        format: 'float',
        example: 1,
        description:
          'What sampling temperature to use, between 0 and 2. Higher values like 0.8 will make the output more random, while\nlower values like 0.2 will make it more focused and deterministic. We generally recommend altering this or `top_p` but not both.',
      }),
      t.Null(),
    ]),
  ),
  top_p: t.Optional(
    t.Union([
      t.Number({
        format: 'float',
        example: 0.95,
        description:
          'An alternative to sampling with temperature, called nucleus sampling, where the model considers the results of the\ntokens with top_p probability mass. So 0.1 means only the tokens comprising the top 10% probability mass are considered.',
      }),
      t.Null(),
    ]),
  ),
})

export const DetailsSchema = t.Object({
  best_of_sequences: t.Optional(t.Union([t.Array(BestOfSequenceSchema), t.Null()])),
  finish_reason: FinishReasonSchema,
  generated_tokens: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, example: 1 }),
  prefill: t.Array(PrefillTokenSchema),
  seed: t.Optional(
    t.Union([
      t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991, example: 42 }),
      t.Null(),
    ]),
  ),
  tokens: t.Array(TokenSchema),
  top_tokens: t.Optional(t.Array(t.Array(TokenSchema))),
})

export const ErrorResponseSchema = t.Object({ error: t.String(), error_type: t.String() })

export const GenerateRequestSchema = t.Object({
  inputs: t.String({ example: 'My name is Olivier and I' }),
  parameters: t.Optional(GenerateParametersSchema),
})

export const GenerateResponseSchema = t.Object({
  details: t.Optional(t.Union([DetailsSchema, t.Null()])),
  generated_text: t.String({ example: 'test' }),
})

export const InfoSchema = t.Object({
  docker_label: t.Optional(t.Union([t.String({ example: 'null' }), t.Null()])),
  max_best_of: t.Integer({ minimum: 0, maximum: 9007199254740991, example: '2' }),
  max_client_batch_size: t.Integer({ minimum: 0, maximum: 9007199254740991, example: '32' }),
  max_concurrent_requests: t.Integer({
    minimum: 0,
    maximum: 9007199254740991,
    example: '128',
    description: 'Router Parameters',
  }),
  max_input_tokens: t.Integer({ minimum: 0, maximum: 9007199254740991, example: '1024' }),
  max_stop_sequences: t.Integer({ minimum: 0, maximum: 9007199254740991, example: '4' }),
  max_total_tokens: t.Integer({ minimum: 0, maximum: 9007199254740991, example: '2048' }),
  model_id: t.String({ example: 'bigscience/blomm-560m', description: 'Model info' }),
  model_pipeline_tag: t.Optional(t.Union([t.String({ example: 'text-generation' }), t.Null()])),
  model_sha: t.Optional(
    t.Union([t.String({ example: 'e985a63cdc139290c5f700ff1929f0b5942cced2' }), t.Null()]),
  ),
  router: t.String({ example: 'text-generation-router', description: 'Router Info' }),
  sha: t.Optional(t.Union([t.String({ example: 'null' }), t.Null()])),
  validation_workers: t.Integer({ minimum: 0, maximum: 9007199254740991, example: '2' }),
  version: t.String({ example: '0.5.0' }),
})

export const ModelInfoSchema = t.Object({
  created: t.Integer({
    format: 'int64',
    minimum: 0,
    maximum: 9007199254740991,
    example: 1686935002,
  }),
  id: t.String({ example: 'gpt2' }),
  object: t.String({ example: 'model' }),
  owned_by: t.String({ example: 'openai' }),
})

export const SagemakerRequestSchema = t.Union([
  CompatGenerateRequestSchema,
  ChatRequestSchema,
  CompletionRequestSchema,
])

export const SagemakerResponseSchema = t.Union([
  GenerateResponseSchema,
  ChatCompletionSchema,
  CompletionFinalSchema,
])

export const StreamDetailsSchema = t.Object({
  finish_reason: FinishReasonSchema,
  generated_tokens: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, example: 1 }),
  input_length: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, example: 1 }),
  seed: t.Optional(
    t.Union([
      t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991, example: 42 }),
      t.Null(),
    ]),
  ),
})

export const StreamResponseSchema = t.Object({
  details: t.Optional(t.Union([StreamDetailsSchema, t.Null()])),
  generated_text: t.Optional(t.Union([t.String({ example: 'test', default: 'null' }), t.Null()])),
  index: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 }),
  token: TokenSchema,
  top_tokens: t.Optional(t.Array(TokenSchema)),
})

export const SagemakerStreamResponseSchema = t.Union([
  StreamResponseSchema,
  ChatCompletionChunkSchema,
  ChunkSchema,
])
