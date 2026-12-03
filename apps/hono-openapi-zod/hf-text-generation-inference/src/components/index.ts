import * as z from 'zod'

export const FinishReasonSchema = z
  .enum(['length', 'eos_token', 'stop_sequence'])
  .meta({ examples: ['Length'] })
  .meta({ ref: 'FinishReason' })

export type FinishReason = z.infer<typeof FinishReasonSchema>

export const PrefillTokenSchema = z
  .object({
    id: z
      .int32()
      .min(0)
      .meta({ examples: [0] }),
    logprob: z
      .float32()
      .nullable()
      .meta({ examples: [-0.34] }),
    text: z.string().meta({ examples: ['test'] }),
  })
  .meta({ ref: 'PrefillToken' })

export type PrefillToken = z.infer<typeof PrefillTokenSchema>

export const TokenSchema = z
  .object({
    id: z
      .int32()
      .min(0)
      .meta({ examples: [0] }),
    logprob: z
      .float32()
      .nullable()
      .meta({ examples: [-0.34] }),
    special: z.boolean().meta({ examples: ['false'] }),
    text: z.string().meta({ examples: ['test'] }),
  })
  .meta({ ref: 'Token' })

export type Token = z.infer<typeof TokenSchema>

export const BestOfSequenceSchema = z
  .object({
    finish_reason: FinishReasonSchema,
    generated_text: z.string().meta({ examples: ['test'] }),
    generated_tokens: z
      .int32()
      .min(0)
      .meta({ examples: [1] }),
    prefill: z.array(PrefillTokenSchema),
    seed: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .nullable()
      .meta({ examples: [42] })
      .exactOptional(),
    tokens: z.array(TokenSchema),
    top_tokens: z.array(z.array(TokenSchema)).exactOptional(),
  })
  .meta({ ref: 'BestOfSequence' })

export type BestOfSequence = z.infer<typeof BestOfSequenceSchema>

export const ChatCompletionTopLogprobSchema = z
  .object({ logprob: z.float32(), token: z.string() })
  .meta({ ref: 'ChatCompletionTopLogprob' })

export type ChatCompletionTopLogprob = z.infer<typeof ChatCompletionTopLogprobSchema>

export const ChatCompletionLogprobSchema = z
  .object({
    logprob: z.float32(),
    token: z.string(),
    top_logprobs: z.array(ChatCompletionTopLogprobSchema),
  })
  .meta({ ref: 'ChatCompletionLogprob' })

export type ChatCompletionLogprob = z.infer<typeof ChatCompletionLogprobSchema>

export const ChatCompletionLogprobsSchema = z
  .object({ content: z.array(ChatCompletionLogprobSchema) })
  .meta({ ref: 'ChatCompletionLogprobs' })

export type ChatCompletionLogprobs = z.infer<typeof ChatCompletionLogprobsSchema>

export const TextMessageSchema = z
  .object({
    content: z.string().meta({ examples: ['My name is David and I'] }),
    role: z.string().meta({ examples: ['user'] }),
    tool_call_id: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'TextMessage' })

export type TextMessage = z.infer<typeof TextMessageSchema>

export const FunctionDefinitionSchema = z
  .object({
    arguments: z.any(),
    description: z.string().nullable().exactOptional(),
    name: z.string(),
  })
  .meta({ ref: 'FunctionDefinition' })

export type FunctionDefinition = z.infer<typeof FunctionDefinitionSchema>

export const ToolCallSchema = z
  .object({ function: FunctionDefinitionSchema, id: z.string(), type: z.string() })
  .meta({ ref: 'ToolCall' })

export type ToolCall = z.infer<typeof ToolCallSchema>

export const ToolCallMessageSchema = z
  .object({
    role: z.string().meta({ examples: ['assistant'] }),
    tool_calls: z.array(ToolCallSchema),
  })
  .meta({ ref: 'ToolCallMessage' })

export type ToolCallMessage = z.infer<typeof ToolCallMessageSchema>

export const OutputMessageSchema = z
  .xor([TextMessageSchema, ToolCallMessageSchema])
  .meta({ ref: 'OutputMessage' })

export type OutputMessage = z.infer<typeof OutputMessageSchema>

export const ChatCompletionCompleteSchema = z
  .object({
    finish_reason: z.string(),
    index: z.int32().min(0),
    logprobs: ChatCompletionLogprobsSchema.nullable().exactOptional(),
    message: OutputMessageSchema,
  })
  .meta({ ref: 'ChatCompletionComplete' })

export type ChatCompletionComplete = z.infer<typeof ChatCompletionCompleteSchema>

export const UsageSchema = z
  .object({
    completion_tokens: z.int32().min(0),
    prompt_tokens: z.int32().min(0),
    total_tokens: z.int32().min(0),
  })
  .meta({ ref: 'Usage' })

export type Usage = z.infer<typeof UsageSchema>

export const ChatCompletionSchema = z
  .object({
    choices: z.array(ChatCompletionCompleteSchema),
    created: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({ examples: ['1706270835'] }),
    id: z.string(),
    model: z.string().meta({ examples: ['mistralai/Mistral-7B-Instruct-v0.2'] }),
    system_fingerprint: z.string(),
    usage: UsageSchema,
  })
  .meta({ ref: 'ChatCompletion' })

export type ChatCompletion = z.infer<typeof ChatCompletionSchema>

export const FunctionSchema = z
  .object({ arguments: z.string(), name: z.string().nullable().exactOptional() })
  .meta({ ref: 'Function' })

export type Function = z.infer<typeof FunctionSchema>

export const DeltaToolCallSchema = z
  .object({ function: FunctionSchema, id: z.string(), index: z.int32().min(0), type: z.string() })
  .meta({ ref: 'DeltaToolCall' })

export type DeltaToolCall = z.infer<typeof DeltaToolCallSchema>

export const ToolCallDeltaSchema = z
  .object({
    role: z.string().meta({ examples: ['assistant'] }),
    tool_calls: z.array(DeltaToolCallSchema),
  })
  .meta({ ref: 'ToolCallDelta' })

export type ToolCallDelta = z.infer<typeof ToolCallDeltaSchema>

export const ChatCompletionDeltaSchema = z
  .xor([TextMessageSchema, ToolCallDeltaSchema])
  .meta({ ref: 'ChatCompletionDelta' })

export type ChatCompletionDelta = z.infer<typeof ChatCompletionDeltaSchema>

export const ChatCompletionChoiceSchema = z
  .object({
    delta: ChatCompletionDeltaSchema,
    finish_reason: z.string().nullable().exactOptional(),
    index: z.int32().min(0),
    logprobs: ChatCompletionLogprobsSchema.nullable().exactOptional(),
  })
  .meta({ ref: 'ChatCompletionChoice' })

export type ChatCompletionChoice = z.infer<typeof ChatCompletionChoiceSchema>

export const ChatCompletionChunkSchema = z
  .object({
    choices: z.array(ChatCompletionChoiceSchema),
    created: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({ examples: ['1706270978'] }),
    id: z.string(),
    model: z.string().meta({ examples: ['mistralai/Mistral-7B-Instruct-v0.2'] }),
    system_fingerprint: z.string(),
    usage: UsageSchema.nullable().exactOptional(),
  })
  .meta({ ref: 'ChatCompletionChunk' })

export type ChatCompletionChunk = z.infer<typeof ChatCompletionChunkSchema>

export const UrlSchema = z.object({ url: z.string() }).meta({ ref: 'Url' })

export type Url = z.infer<typeof UrlSchema>

export const MessageChunkSchema = z
  .discriminatedUnion('type', [
    z.object({ text: z.string(), type: z.literal('text') }),
    z.object({ image_url: UrlSchema, type: z.literal('image_url') }),
  ])
  .meta({ ref: 'MessageChunk' })

export type MessageChunk = z.infer<typeof MessageChunkSchema>

export const MessageContentSchema = z
  .xor([z.string(), z.array(MessageChunkSchema)])
  .meta({ ref: 'MessageContent' })

export type MessageContent = z.infer<typeof MessageContentSchema>

export const MessageBodySchema = z
  .xor([
    z.object({ content: MessageContentSchema }),
    z.object({ tool_calls: z.array(ToolCallSchema) }),
  ])
  .meta({ ref: 'MessageBody' })

export type MessageBody = z.infer<typeof MessageBodySchema>

export const MessageSchema = z
  .intersection(
    MessageBodySchema,
    z.object({
      name: z
        .string()
        .nullable()
        .meta({ examples: ['"David"'] })
        .exactOptional(),
      role: z.string().meta({ examples: ['user'] }),
    }),
  )
  .meta({ ref: 'Message' })

export type Message = z.infer<typeof MessageSchema>

export const JsonSchemaConfigSchema = z
  .object({
    name: z
      .string()
      .nullable()
      .meta({ description: 'Optional name identifier for the schema' })
      .exactOptional(),
    schema: z.any().meta({ description: 'The actual JSON schema definition' }),
  })
  .meta({ ref: 'JsonSchemaConfig' })

export type JsonSchemaConfig = z.infer<typeof JsonSchemaConfigSchema>

export const GrammarTypeSchema = z
  .discriminatedUnion('type', [
    z.object({
      type: z.literal('json'),
      value: z
        .any()
        .meta({
          description:
            'A string that represents a [JSON Schema](https://json-schema.org/).\n\nJSON Schema is a declarative language that allows to annotate JSON documents\nwith types and descriptions.',
        }),
    }),
    z.object({ type: z.literal('regex'), value: z.string() }),
    z.object({ type: z.literal('json_schema'), value: JsonSchemaConfigSchema }),
  ])
  .meta({ ref: 'GrammarType' })

export type GrammarType = z.infer<typeof GrammarTypeSchema>

export const StreamOptionsSchema = z
  .object({
    include_usage: z
      .boolean()
      .meta({
        description:
          'If set, an additional chunk will be streamed before the data: [DONE] message. The usage field on this chunk shows the token usage statistics for the entire request, and the choices field will always be an empty array. All other chunks will also include a usage field, but with a null value.',
        examples: ['true'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'StreamOptions' })

export type StreamOptions = z.infer<typeof StreamOptionsSchema>

export const FunctionNameSchema = z.object({ name: z.string() }).meta({ ref: 'FunctionName' })

export type FunctionName = z.infer<typeof FunctionNameSchema>

export const ToolChoiceSchema = z
  .xor([
    z
      .literal('auto')
      .meta({
        description:
          'Means the model can pick between generating a message or calling one or more tools.',
      }),
    z
      .literal('none')
      .meta({
        description: 'Means the model will not call any tool and instead generates a message.',
      }),
    z.literal('required').meta({ description: 'Means the model must call one or more tools.' }),
    z.object({ function: FunctionNameSchema }),
  ])
  .meta({
    description:
      '<https://platform.openai.com/docs/guides/function-calling/configuring-function-calling-behavior-using-the-tool_choice-parameter>',
  })
  .meta({ ref: 'ToolChoice' })

export type ToolChoice = z.infer<typeof ToolChoiceSchema>

export const ToolSchema = z
  .object({ function: FunctionDefinitionSchema, type: z.string().meta({ examples: ['function'] }) })
  .meta({ ref: 'Tool' })

export type Tool = z.infer<typeof ToolSchema>

export const ChatRequestSchema = z
  .object({
    frequency_penalty: z
      .float32()
      .nullable()
      .meta({
        description:
          "Number between -2.0 and 2.0. Positive values penalize new tokens based on their existing frequency in the text so far,\ndecreasing the model's likelihood to repeat the same line verbatim.",
        examples: ['1.0'],
      })
      .exactOptional(),
    logit_bias: z
      .array(z.float32())
      .nullable()
      .meta({
        description:
          'UNUSED\nModify the likelihood of specified tokens appearing in the completion. Accepts a JSON object that maps tokens\n(specified by their token ID in the tokenizer) to an associated bias value from -100 to 100. Mathematically,\nthe bias is added to the logits generated by the model prior to sampling. The exact effect will vary per model,\nbut values between -1 and 1 should decrease or increase likelihood of selection; values like -100 or 100 should\nresult in a ban or exclusive selection of the relevant token.',
      })
      .exactOptional(),
    logprobs: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether to return log probabilities of the output tokens or not. If true, returns the log probabilities of each\noutput token returned in the content of message.',
        examples: ['false'],
      })
      .exactOptional(),
    max_tokens: z
      .int32()
      .min(0)
      .nullable()
      .default(1024)
      .meta({
        description: 'The maximum number of tokens that can be generated in the chat completion.',
        examples: ['32'],
      })
      .exactOptional(),
    messages: z
      .array(MessageSchema)
      .meta({
        description: 'A list of messages comprising the conversation so far.',
        examples: ['[{"role": "user", "content": "What is Deep Learning?"}]'],
      }),
    model: z
      .string()
      .nullable()
      .meta({
        description:
          '[UNUSED] ID of the model to use. See the model endpoint compatibility table for details on which models work with the Chat API.',
        examples: ['mistralai/Mistral-7B-Instruct-v0.2'],
      })
      .exactOptional(),
    n: z
      .int32()
      .min(0)
      .nullable()
      .meta({
        description:
          'UNUSED\nHow many chat completion choices to generate for each input message. Note that you will be charged based on the\nnumber of generated tokens across all of the choices. Keep n as 1 to minimize costs.',
        examples: ['2'],
      })
      .exactOptional(),
    presence_penalty: z
      .float32()
      .nullable()
      .meta({
        description:
          "Number between -2.0 and 2.0. Positive values penalize new tokens based on whether they appear in the text so far,\nincreasing the model's likelihood to talk about new topics",
        examples: [0.1],
      })
      .exactOptional(),
    response_format: GrammarTypeSchema.nullable().default('null').exactOptional(),
    seed: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .nullable()
      .meta({ examples: [42] })
      .exactOptional(),
    stop: z
      .array(z.string())
      .nullable()
      .meta({
        description: 'Up to 4 sequences where the API will stop generating further tokens.',
        examples: ['null'],
      })
      .exactOptional(),
    stream: z.boolean().exactOptional(),
    stream_options: StreamOptionsSchema.nullable().exactOptional(),
    temperature: z
      .float32()
      .nullable()
      .meta({
        description:
          'What sampling temperature to use, between 0 and 2. Higher values like 0.8 will make the output more random, while\nlower values like 0.2 will make it more focused and deterministic.\n\nWe generally recommend altering this or `top_p` but not both.',
        examples: [1],
      })
      .exactOptional(),
    tool_choice: ToolChoiceSchema.nullable().default('auto').exactOptional(),
    tool_prompt: z
      .string()
      .nullable()
      .meta({
        description: 'A prompt to be appended before the tools',
        examples: [
          'Given the functions available, please respond with a JSON for a function call with its proper arguments that best answers the given prompt. Respond in the format {name: function name, parameters: dictionary of argument name and its value}.Do not use variables.',
        ],
      })
      .exactOptional(),
    tools: z
      .array(ToolSchema)
      .nullable()
      .meta({
        description:
          'A list of tools the model may call. Currently, only functions are supported as a tool. Use this to provide a list of\nfunctions the model may generate JSON inputs for.',
        examples: ['null'],
      })
      .exactOptional(),
    top_logprobs: z
      .int32()
      .min(0)
      .nullable()
      .meta({
        description:
          'An integer between 0 and 5 specifying the number of most likely tokens to return at each token position, each with\nan associated log probability. logprobs must be set to true if this parameter is used.',
        examples: ['5'],
      })
      .exactOptional(),
    top_p: z
      .float32()
      .nullable()
      .meta({
        description:
          'An alternative to sampling with temperature, called nucleus sampling, where the model considers the results of the\ntokens with top_p probability mass. So 0.1 means only the tokens comprising the top 10% probability mass are considered.',
        examples: [0.95],
      })
      .exactOptional(),
  })
  .meta({ ref: 'ChatRequest' })

export type ChatRequest = z.infer<typeof ChatRequestSchema>

export const SimpleTokenSchema = z
  .object({
    id: z
      .int32()
      .min(0)
      .meta({ examples: [0] }),
    start: z
      .int()
      .min(0)
      .meta({ examples: [0] }),
    stop: z
      .int()
      .min(0)
      .meta({ examples: [2] }),
    text: z.string().meta({ examples: ['test'] }),
  })
  .meta({ ref: 'SimpleToken' })

export type SimpleToken = z.infer<typeof SimpleTokenSchema>

export const TokenizeResponseSchema = z.array(SimpleTokenSchema).meta({ ref: 'TokenizeResponse' })

export type TokenizeResponse = z.infer<typeof TokenizeResponseSchema>

export const ChatTokenizeResponseSchema = z
  .object({ templated_text: z.string(), tokenize_response: TokenizeResponseSchema })
  .meta({ ref: 'ChatTokenizeResponse' })

export type ChatTokenizeResponse = z.infer<typeof ChatTokenizeResponseSchema>

export const CompletionCompleteSchema = z
  .object({
    finish_reason: z.string(),
    index: z.int32().min(0),
    logprobs: z.array(z.float32()).nullable().exactOptional(),
    text: z.string(),
  })
  .meta({ ref: 'CompletionComplete' })

export type CompletionComplete = z.infer<typeof CompletionCompleteSchema>

export const ChunkSchema = z
  .object({
    choices: z.array(CompletionCompleteSchema),
    created: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n)),
    id: z.string(),
    model: z.string(),
    system_fingerprint: z.string(),
  })
  .meta({ ref: 'Chunk' })

export type Chunk = z.infer<typeof ChunkSchema>

export const GenerateParametersSchema = z
  .object({
    adapter_id: z
      .string()
      .nullable()
      .default('null')
      .meta({ description: 'Lora adapter id', examples: ['null'] })
      .exactOptional(),
    best_of: z
      .int()
      .min(0)
      .gt(0)
      .nullable()
      .meta({
        description: 'Generate best_of sequences and return the one if the highest token logprobs.',
        examples: [1],
      })
      .exactOptional(),
    decoder_input_details: z
      .boolean()
      .default(false)
      .meta({ description: 'Whether to return decoder input token logprobs and ids.' })
      .exactOptional(),
    details: z
      .boolean()
      .default(true)
      .meta({ description: 'Whether to return generation details.' })
      .exactOptional(),
    do_sample: z
      .boolean()
      .default(false)
      .meta({ description: 'Activate logits sampling.', examples: [true] })
      .exactOptional(),
    frequency_penalty: z
      .float32()
      .gt(-2)
      .nullable()
      .meta({
        description:
          "The parameter for frequency penalty. 1.0 means no penalty\nPenalize new tokens based on their existing frequency in the text so far,\ndecreasing the model's likelihood to repeat the same line verbatim.",
        examples: [0.1],
      })
      .exactOptional(),
    grammar: GrammarTypeSchema.nullable().default('null').exactOptional(),
    max_new_tokens: z
      .int32()
      .min(0)
      .nullable()
      .default(1024)
      .meta({ description: 'Maximum number of tokens to generate.', examples: ['20'] })
      .exactOptional(),
    repetition_penalty: z
      .float32()
      .gt(0)
      .nullable()
      .meta({
        description:
          'The parameter for repetition penalty. 1.0 means no penalty.\nSee [this paper](https://arxiv.org/pdf/1909.05858.pdf) for more details.',
        examples: [1.03],
      })
      .exactOptional(),
    return_full_text: z
      .boolean()
      .nullable()
      .meta({
        description: 'Whether to prepend the prompt to the generated text',
        examples: [false],
      })
      .exactOptional(),
    seed: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n).gt(0n))
      .nullable()
      .meta({ description: 'Random sampling seed.', examples: ['null'] })
      .exactOptional(),
    stop: z
      .array(z.string())
      .max(4)
      .meta({
        description: 'Stop generating tokens if a member of `stop` is generated.',
        examples: [['photographer']],
      })
      .exactOptional(),
    temperature: z
      .float32()
      .gt(0)
      .nullable()
      .meta({ description: 'The value used to module the logits distribution.', examples: [0.5] })
      .exactOptional(),
    top_k: z
      .int32()
      .gt(0)
      .nullable()
      .meta({
        description:
          'The number of highest probability vocabulary tokens to keep for top-k-filtering.',
        examples: [10],
      })
      .exactOptional(),
    top_n_tokens: z
      .int32()
      .min(0)
      .gt(0)
      .nullable()
      .meta({
        description:
          'The number of highest probability vocabulary tokens to keep for top-n-filtering.',
        examples: [5],
      })
      .exactOptional(),
    top_p: z
      .float32()
      .gt(0)
      .max(1)
      .nullable()
      .meta({ description: 'Top-p value for nucleus sampling.', examples: [0.95] })
      .exactOptional(),
    truncate: z
      .int()
      .min(0)
      .nullable()
      .meta({ description: 'Truncate inputs tokens to the given size.', examples: ['null'] })
      .exactOptional(),
    typical_p: z
      .float32()
      .gt(0)
      .max(1)
      .nullable()
      .meta({
        description:
          'Typical Decoding mass\nSee [Typical Decoding for Natural Language Generation](https://arxiv.org/abs/2202.00666) for more information.',
        examples: [0.95],
      })
      .exactOptional(),
    watermark: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Watermarking with [A Watermark for Large Language Models](https://arxiv.org/abs/2301.10226).',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({ ref: 'GenerateParameters' })

export type GenerateParameters = z.infer<typeof GenerateParametersSchema>

export const CompatGenerateRequestSchema = z
  .object({
    inputs: z.string().meta({ examples: ['My name is Olivier and I'] }),
    parameters: GenerateParametersSchema.exactOptional(),
    stream: z.boolean().default(false).exactOptional(),
  })
  .meta({ ref: 'CompatGenerateRequest' })

export type CompatGenerateRequest = z.infer<typeof CompatGenerateRequestSchema>

export const CompletionFinalSchema = z
  .object({
    choices: z.array(CompletionCompleteSchema),
    created: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({ examples: ['1706270835'] }),
    id: z.string(),
    model: z.string().meta({ examples: ['mistralai/Mistral-7B-Instruct-v0.2'] }),
    system_fingerprint: z.string(),
    usage: UsageSchema,
  })
  .meta({ ref: 'CompletionFinal' })

export type CompletionFinal = z.infer<typeof CompletionFinalSchema>

export const CompletionSchema = z
  .xor([
    z.intersection(ChunkSchema, z.object({ object: z.literal('text_completion') })),
    z.intersection(CompletionFinalSchema, z.object({ object: z.literal('text_completion') })),
  ])
  .meta({ ref: 'Completion' })

export type Completion = z.infer<typeof CompletionSchema>

export const PromptSchema = z.array(z.string()).meta({ ref: 'Prompt' })

export type Prompt = z.infer<typeof PromptSchema>

export const CompletionRequestSchema = z
  .object({
    frequency_penalty: z
      .float32()
      .nullable()
      .meta({
        description:
          "Number between -2.0 and 2.0. Positive values penalize new tokens based on their existing frequency in the text so far,\ndecreasing the model's likelihood to repeat the same line verbatim.",
        examples: ['1.0'],
      })
      .exactOptional(),
    max_tokens: z
      .int32()
      .min(0)
      .nullable()
      .default(1024)
      .meta({
        description: 'The maximum number of tokens that can be generated in the chat completion.',
        examples: ['32'],
      })
      .exactOptional(),
    model: z
      .string()
      .nullable()
      .meta({
        description:
          'UNUSED\nID of the model to use. See the model endpoint compatibility table for details on which models work with the Chat API.',
        examples: ['mistralai/Mistral-7B-Instruct-v0.2'],
      })
      .exactOptional(),
    prompt: PromptSchema,
    repetition_penalty: z.float32().nullable().exactOptional(),
    seed: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .nullable()
      .meta({ examples: [42] })
      .exactOptional(),
    stop: z
      .array(z.string())
      .nullable()
      .meta({
        description: 'Up to 4 sequences where the API will stop generating further tokens.',
        examples: ['null'],
      })
      .exactOptional(),
    stream: z.boolean().exactOptional(),
    suffix: z
      .string()
      .nullable()
      .meta({
        description:
          "The text to append to the prompt. This is useful for completing sentences or generating a paragraph of text.\nplease see the completion_template field in the model's tokenizer_config.json file for completion template.",
      })
      .exactOptional(),
    temperature: z
      .float32()
      .nullable()
      .meta({
        description:
          'What sampling temperature to use, between 0 and 2. Higher values like 0.8 will make the output more random, while\nlower values like 0.2 will make it more focused and deterministic. We generally recommend altering this or `top_p` but not both.',
        examples: [1],
      })
      .exactOptional(),
    top_p: z
      .float32()
      .nullable()
      .meta({
        description:
          'An alternative to sampling with temperature, called nucleus sampling, where the model considers the results of the\ntokens with top_p probability mass. So 0.1 means only the tokens comprising the top 10% probability mass are considered.',
        examples: [0.95],
      })
      .exactOptional(),
  })
  .meta({ ref: 'CompletionRequest' })

export type CompletionRequest = z.infer<typeof CompletionRequestSchema>

export const DetailsSchema = z
  .object({
    best_of_sequences: z.array(BestOfSequenceSchema).nullable().exactOptional(),
    finish_reason: FinishReasonSchema,
    generated_tokens: z
      .int32()
      .min(0)
      .meta({ examples: [1] }),
    prefill: z.array(PrefillTokenSchema),
    seed: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .nullable()
      .meta({ examples: [42] })
      .exactOptional(),
    tokens: z.array(TokenSchema),
    top_tokens: z.array(z.array(TokenSchema)).exactOptional(),
  })
  .meta({ ref: 'Details' })

export type Details = z.infer<typeof DetailsSchema>

export const ErrorResponseSchema = z
  .object({ error: z.string(), error_type: z.string() })
  .meta({ ref: 'ErrorResponse' })

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const GenerateRequestSchema = z
  .object({
    inputs: z.string().meta({ examples: ['My name is Olivier and I'] }),
    parameters: GenerateParametersSchema.exactOptional(),
  })
  .meta({ ref: 'GenerateRequest' })

export type GenerateRequest = z.infer<typeof GenerateRequestSchema>

export const GenerateResponseSchema = z
  .object({
    details: DetailsSchema.nullable().exactOptional(),
    generated_text: z.string().meta({ examples: ['test'] }),
  })
  .meta({ ref: 'GenerateResponse' })

export type GenerateResponse = z.infer<typeof GenerateResponseSchema>

export const InfoSchema = z
  .object({
    docker_label: z
      .string()
      .nullable()
      .meta({ examples: ['null'] })
      .exactOptional(),
    max_best_of: z
      .int()
      .min(0)
      .meta({ examples: ['2'] }),
    max_client_batch_size: z
      .int()
      .min(0)
      .meta({ examples: ['32'] }),
    max_concurrent_requests: z
      .int()
      .min(0)
      .meta({ description: 'Router Parameters', examples: ['128'] }),
    max_input_tokens: z
      .int()
      .min(0)
      .meta({ examples: ['1024'] }),
    max_stop_sequences: z
      .int()
      .min(0)
      .meta({ examples: ['4'] }),
    max_total_tokens: z
      .int()
      .min(0)
      .meta({ examples: ['2048'] }),
    model_id: z.string().meta({ description: 'Model info', examples: ['bigscience/blomm-560m'] }),
    model_pipeline_tag: z
      .string()
      .nullable()
      .meta({ examples: ['text-generation'] })
      .exactOptional(),
    model_sha: z
      .string()
      .nullable()
      .meta({ examples: ['e985a63cdc139290c5f700ff1929f0b5942cced2'] })
      .exactOptional(),
    router: z.string().meta({ description: 'Router Info', examples: ['text-generation-router'] }),
    sha: z
      .string()
      .nullable()
      .meta({ examples: ['null'] })
      .exactOptional(),
    validation_workers: z
      .int()
      .min(0)
      .meta({ examples: ['2'] }),
    version: z.string().meta({ examples: ['0.5.0'] }),
  })
  .meta({ ref: 'Info' })

export type Info = z.infer<typeof InfoSchema>

export const ModelInfoSchema = z
  .object({
    created: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({ examples: [1686935002] }),
    id: z.string().meta({ examples: ['gpt2'] }),
    object: z.string().meta({ examples: ['model'] }),
    owned_by: z.string().meta({ examples: ['openai'] }),
  })
  .meta({ ref: 'ModelInfo' })

export type ModelInfo = z.infer<typeof ModelInfoSchema>

export const SagemakerRequestSchema = z
  .xor([CompatGenerateRequestSchema, ChatRequestSchema, CompletionRequestSchema])
  .meta({ ref: 'SagemakerRequest' })

export type SagemakerRequest = z.infer<typeof SagemakerRequestSchema>

export const SagemakerResponseSchema = z
  .xor([GenerateResponseSchema, ChatCompletionSchema, CompletionFinalSchema])
  .meta({ ref: 'SagemakerResponse' })

export type SagemakerResponse = z.infer<typeof SagemakerResponseSchema>

export const StreamDetailsSchema = z
  .object({
    finish_reason: FinishReasonSchema,
    generated_tokens: z
      .int32()
      .min(0)
      .meta({ examples: [1] }),
    input_length: z
      .int32()
      .min(0)
      .meta({ examples: [1] }),
    seed: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .nullable()
      .meta({ examples: [42] })
      .exactOptional(),
  })
  .meta({ ref: 'StreamDetails' })

export type StreamDetails = z.infer<typeof StreamDetailsSchema>

export const StreamResponseSchema = z
  .object({
    details: StreamDetailsSchema.nullable().default('null').exactOptional(),
    generated_text: z
      .string()
      .nullable()
      .default('null')
      .meta({ examples: ['test'] })
      .exactOptional(),
    index: z.int32().min(0),
    token: TokenSchema,
    top_tokens: z.array(TokenSchema).exactOptional(),
  })
  .meta({ ref: 'StreamResponse' })

export type StreamResponse = z.infer<typeof StreamResponseSchema>

export const SagemakerStreamResponseSchema = z
  .xor([StreamResponseSchema, ChatCompletionChunkSchema, ChunkSchema])
  .meta({ ref: 'SagemakerStreamResponse' })

export type SagemakerStreamResponse = z.infer<typeof SagemakerStreamResponseSchema>
