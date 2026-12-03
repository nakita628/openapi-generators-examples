import { t } from 'elysia'
import {
  ChatMessagesSchema,
  CitationOptionsSchema,
  DocumentSchema,
  ResponseFormatV2Schema,
  ThinkingSchema,
  ToolV2Schema,
} from './schemas'

export const RequestBodyRequestBodySchema = t.Object({
  stream: t.Optional(
    t.Boolean({
      description:
        'Defaults to `false`.\n\nWhen `true`, the response will be a SSE stream of events.\n\nStreaming is beneficial for user interfaces that render the contents of the response piece by piece, as it gets generated.\n',
    }),
  ),
  model: t.String({
    description: 'The name of a compatible [Cohere model](https://docs.cohere.com/v2/docs/models).',
  }),
  messages: ChatMessagesSchema,
  tools: t.Optional(
    t.Array(ToolV2Schema, {
      description:
        "A list of tools (functions) available to the model. The model response may contain 'tool_calls' to the specified tools.\n\nLearn more in the [Tool Use guide](https://docs.cohere.com/docs/tools).\n",
    }),
  ),
  strict_tools: t.Optional(
    t.Boolean({
      description:
        'When set to `true`, tool calls in the Assistant message will be forced to follow the tool definition strictly. Learn more in the [Structured Outputs (Tools) guide](https://docs.cohere.com/docs/structured-outputs-json#structured-outputs-tools).\n\n**Note**: The first few requests with a new set of tools will take longer to process.\n',
    }),
  ),
  documents: t.Optional(
    t.Array(t.Union([t.String(), DocumentSchema]), {
      description:
        'A list of relevant documents that the model can cite to generate a more accurate reply. Each document is either a string or document object with content and metadata.\n',
    }),
  ),
  citation_options: t.Optional(CitationOptionsSchema),
  response_format: t.Optional(ResponseFormatV2Schema),
  safety_mode: t.Optional(
    t.UnionEnum(['CONTEXTUAL', 'STRICT', 'OFF'], {
      description:
        'Used to select the [safety instruction](https://docs.cohere.com/v2/docs/safety-modes) inserted into the prompt. Defaults to `CONTEXTUAL`.\nWhen `OFF` is specified, the safety instruction will be omitted.\n\nSafety modes are not yet configurable in combination with `tools` and `documents` parameters.\n\n**Note**: This parameter is only compatible newer Cohere models, starting with [Command R 08-2024](https://docs.cohere.com/docs/command-r#august-2024-release) and [Command R+ 08-2024](https://docs.cohere.com/docs/command-r-plus#august-2024-release).\n\n**Note**: [`command-r7b-12-2024`](https://docs.cohere.com/v2/docs/command-r7b) and newer models only support `"CONTEXTUAL"` and `"STRICT"` modes.\n',
      default: undefined,
    }),
  ),
  max_tokens: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The maximum number of output tokens the model will generate in the response. If not set, `max_tokens` defaults to the model\'s maximum output token limit. You can find the maximum output token limits for each model in the [model documentation](https://docs.cohere.com/docs/models).\n\n**Note**: Setting a low value may result in incomplete generations. In such cases, the `finish_reason` field in the response will be set to `"MAX_TOKENS"`.\n\n**Note**: If `max_tokens` is set higher than the model\'s maximum output token limit, the generation will be capped at that model-specific maximum limit.\n',
    }),
  ),
  stop_sequences: t.Optional(
    t.Array(t.String(), {
      description:
        'A list of up to 5 strings that the model will use to stop generation. If the model generates a string that matches any of the strings in the list, it will stop generating tokens and return the generated text up to that point not including the stop sequence.\n',
    }),
  ),
  temperature: t.Optional(
    t.Number({
      format: 'float',
      minimum: 0,
      maximum: 1,
      description:
        'Defaults to `0.3`.\n\nA non-negative float that tunes the degree of randomness in generation. Lower temperatures mean less random generations, and higher temperatures mean more random generations.\n\nRandomness can be further maximized by increasing the  value of the `p` parameter.\n',
    }),
  ),
  seed: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 18446744073709552000,
      description:
        'If specified, the backend will make a best effort to sample tokens\ndeterministically, such that repeated requests with the same\nseed and parameters should return the same result. However,\ndeterminism cannot be totally guaranteed.\n',
    }),
  ),
  frequency_penalty: t.Optional(
    t.Number({
      format: 'float',
      description:
        'Defaults to `0.0`, min value of `0.0`, max value of `1.0`.\nUsed to reduce repetitiveness of generated tokens. The higher the value, the stronger a penalty is applied to previously present tokens, proportional to how many times they have already appeared in the prompt or prior generation.\n',
    }),
  ),
  presence_penalty: t.Optional(
    t.Number({
      format: 'float',
      description:
        'Defaults to `0.0`, min value of `0.0`, max value of `1.0`.\nUsed to reduce repetitiveness of generated tokens. Similar to `frequency_penalty`, except that this penalty is applied equally to all tokens that have already appeared, regardless of their exact frequencies.\n',
    }),
  ),
  k: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 500,
      description:
        'Ensures that only the top `k` most likely tokens are considered for generation at each step. When `k` is set to `0`, k-sampling is disabled.\nDefaults to `0`, min value of `0`, max value of `500`.\n',
      default: 0,
    }),
  ),
  p: t.Optional(
    t.Number({
      format: 'float',
      minimum: 0.01,
      maximum: 0.99,
      description:
        'Ensures that only the most likely tokens, with total probability mass of `p`, are considered for generation at each step. If both `k` and `p` are enabled, `p` acts after `k`.\nDefaults to `0.75`. min value of `0.01`, max value of `0.99`.\n',
      default: 0.75,
    }),
  ),
  logprobs: t.Optional(
    t.Boolean({
      description:
        'Defaults to `false`. When set to `true`, the log probabilities of the generated tokens will be included in the response.\n',
    }),
  ),
  tool_choice: t.Optional(
    t.UnionEnum(['REQUIRED', 'NONE'], {
      description:
        "Used to control whether or not the model will be forced to use a tool when answering. When `REQUIRED` is specified, the model will be forced to use at least one of the user-defined tools, and the `tools` parameter must be passed in the request.\nWhen `NONE` is specified, the model will be forced **not** to use one of the specified tools, and give a direct response.\nIf tool_choice isn't specified, then the model is free to choose whether to use the specified tools or not.\n\n**Note**: This parameter is only compatible with models [Command-r7b](https://docs.cohere.com/v2/docs/command-r7b) and newer.\n",
      default: undefined,
    }),
  ),
  thinking: t.Optional(ThinkingSchema),
  priority: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 999,
      description:
        'Controls how early the request is handled. Lower numbers indicate higher priority (default: 0, the highest). When the system is under load, higher-priority requests are processed first and are the least likely to be dropped.',
      default: 0,
    }),
  ),
})
