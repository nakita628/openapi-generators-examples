import { t, type UnwrapSchema } from 'elysia'
import {
  ApiMetaSchema,
  ChatMessagesSchema,
  ChatResponseV2Schema,
  CitationOptionsSchema,
  DocumentSchema,
  EmbedInputSchema,
  EmbedInputTypeSchema,
  EmbeddingTypeSchema,
  ParseDocumentSchema,
  ParseOutputFormatSchema,
  RerankRelevantSpanResponseSchema,
  RerankRelevantSpansSchema,
  ResponseFormatV2Schema,
  StreamedChatResponseV2Schema,
  ThinkingSchema,
  ToolV2Schema,
} from '../../components/schemas'

export const V2Model = {
  chatv2Headers: t.Object({ 'x-client-name': t.Optional(t.String()) }),
  chatv2Body: t.Object({
    stream: t.Optional(
      t.Boolean({
        description:
          'Defaults to `false`.\n\nWhen `true`, the response will be a SSE stream of events.\n\nStreaming is beneficial for user interfaces that render the contents of the response piece by piece, as it gets generated.\n',
      }),
    ),
    model: t.String({
      description:
        'The name of a compatible [Cohere model](https://docs.cohere.com/v2/docs/models).',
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
  }),
  chatv2Response200: t.Union([ChatResponseV2Schema, StreamedChatResponseV2Schema]),
  chatv2Response400: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  chatv2Response401: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  chatv2Response403: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  chatv2Response404: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  chatv2Response422: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  chatv2Response429: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  chatv2Response498: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  chatv2Response499: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  chatv2Response500: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  chatv2Response501: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  chatv2Response503: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  chatv2Response504: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  parsev2Headers: t.Object({ 'x-client-name': t.Optional(t.String()) }),
  parsev2Body: t.Object({
    model: t.String({
      description:
        'The name of a compatible [Cohere Parse model](https://docs.cohere.com/docs/parse).',
    }),
    document: ParseDocumentSchema,
    output_format: t.Optional(ParseOutputFormatSchema),
  }),
  parsev2Response400: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  parsev2Response401: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  parsev2Response403: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  parsev2Response404: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  parsev2Response422: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  parsev2Response429: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  parsev2Response498: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  parsev2Response499: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  parsev2Response500: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  parsev2Response501: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  parsev2Response503: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  parsev2Response504: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  embedv2Headers: t.Object({ 'x-client-name': t.Optional(t.String()) }),
  embedv2Body: t.Object({
    texts: t.Optional(
      t.Array(t.String({ writeOnly: true }), {
        minItems: 1,
        maxItems: 96,
        description:
          'An array of strings for the model to embed. Maximum number of texts per call is `96`.',
        writeOnly: true,
      }),
    ),
    images: t.Optional(
      t.Array(t.String({ writeOnly: true }), {
        minItems: 1,
        description:
          'An array of image data URIs for the model to embed.\n\nThe image must be a valid [data URI](https://developer.mozilla.org/en-US/docs/Web/URI/Schemes/data). The image must be in either `image/jpeg`, `image/png`, `image/webp`, or `image/gif` format.\n\nImage embeddings are supported with Embed v3.0 and newer models.\n\nFor **Embed v3.x** models, the maximum number of images per call is `1`, and each image has a maximum size of `5MB`.\n\nFor **Embed v4.0 and newer** models, there is no limit on the number of images per call. The combined size of all images in the request must be at most `20MB`.',
      }),
    ),
    model: t.String({
      description:
        'ID of one of the available [Embedding models](https://docs.cohere.com/docs/cohere-embed).',
      writeOnly: true,
    }),
    input_type: EmbedInputTypeSchema,
    inputs: t.Optional(
      t.Array(EmbedInputSchema, {
        description:
          'An array of inputs for the model to embed. Maximum number of inputs per call is `96`. An input can contain a mix of text and image components.',
      }),
    ),
    max_tokens: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The maximum number of tokens to embed per input. If the input text is longer than this, it will be truncated according to the `truncate` parameter.',
      }),
    ),
    output_dimension: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The number of dimensions of the output embedding. This is only available for [`embed-v4`](https://docs.cohere.com/docs/cohere-embed) and newer models.\nFor supported dimensions, please refer to the [Embed models](https://docs.cohere.com/docs/cohere-embed) page.',
      }),
    ),
    embedding_types: t.Optional(
      t.Array(EmbeddingTypeSchema, {
        description:
          'Specifies the types of embeddings you want to get back. Can be one or more of the following types.\n\n* `"float"`: Use this when you want to get back the default float embeddings. Supported with all Embed models.\n* `"int8"`: Use this when you want to get back signed int8 embeddings. Supported with Embed v3.0 and newer Embed models.\n* `"uint8"`: Use this when you want to get back unsigned int8 embeddings. Supported with Embed v3.0 and newer Embed models.\n* `"binary"`: Use this when you want to get back signed binary embeddings. Supported with Embed v3.0 and newer Embed models.\n* `"ubinary"`: Use this when you want to get back unsigned binary embeddings. Supported with Embed v3.0 and newer Embed models.\n* `"base64"`: Use this when you want to get back base64 embeddings. Supported with Embed v3.0 and newer Embed models.',
        default: ['float'],
        writeOnly: true,
      }),
    ),
    truncate: t.Optional(
      t.UnionEnum(['NONE', 'START', 'END'], {
        description:
          'One of `NONE|START|END` to specify how the API will handle inputs longer than the maximum token length.\n\nPassing `START` will discard the start of the input. `END` will discard the end of the input. In both cases, input is discarded until the remaining input is exactly the maximum input token length for the model.\n\nIf `NONE` is selected, when the input exceeds the maximum input token length an error will be returned.',
        default: 'END',
        writeOnly: true,
      }),
    ),
    priority: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 999,
        description:
          'Controls how early the request is handled. Lower numbers indicate higher priority (default: 0, the highest). When the system is under load, higher-priority requests are processed first and are the least likely to be dropped.',
        default: 0,
      }),
    ),
  }),
  embedv2Response400: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  embedv2Response401: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  embedv2Response403: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  embedv2Response404: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  embedv2Response422: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  embedv2Response429: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  embedv2Response498: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  embedv2Response499: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  embedv2Response500: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  embedv2Response501: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  embedv2Response503: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  embedv2Response504: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  createTranscriptionBody: t.Form({
    model: t.String({
      description:
        'ID of one of the available [Cohere Transcribe models](https://docs.cohere.com/docs/transcribe).',
    }),
    language: t.String({
      description:
        'The language of the input audio, supplied in [ISO-639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) format.',
    }),
    temperature: t.Optional(
      t.Numeric({
        description:
          'The sampling temperature, between 0 and 1. Higher values like 0.8 make the output more random, while lower values like 0.2 make it more focused and deterministic.',
      }),
    ),
    file: t.File({
      description:
        'The audio file object to transcribe. Supported file extensions are flac, mp3, mpeg, mpga, ogg, and wav.',
    }),
  }),
  createTranscriptionResponse200: t.Object({
    text: t.String({ description: 'The transcribed text.' }),
  }),
  createTranscriptionResponse400: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createTranscriptionResponse401: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createTranscriptionResponse403: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createTranscriptionResponse404: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createTranscriptionResponse422: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createTranscriptionResponse429: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createTranscriptionResponse498: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createTranscriptionResponse499: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createTranscriptionResponse500: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createTranscriptionResponse501: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createTranscriptionResponse503: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createTranscriptionResponse504: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  ListBatchesQuery: t.Object({
    page_size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    page_token: t.Optional(t.String()),
    order_by: t.Optional(t.String()),
  }),
  ListBatchesHeaders: t.Object({ 'x-client-name': t.Optional(t.String()) }),
  CreateBatchHeaders: t.Object({ 'x-client-name': t.Optional(t.String()) }),
  GetBatchParams: t.Object({ id: t.String() }),
  GetBatchHeaders: t.Object({ 'x-client-name': t.Optional(t.String()) }),
  rerankv2Headers: t.Object({ 'x-client-name': t.Optional(t.String()) }),
  rerankv2Body: t.Object({
    model: t.String({
      description:
        'The identifier of one of the available [Rerank models](https://docs.cohere.com/docs/rerank).',
    }),
    query: t.String({ description: 'The search query' }),
    documents: t.Array(t.String(), {
      description:
        'A list of texts that will be compared to the `query`.\nFor optimal performance we recommend against sending more than 1,000 documents in a single request.\n\n**Note**: long documents will automatically be truncated to the value of `max_tokens_per_doc`.\n\n**Note**: structured data should be formatted as YAML strings for best performance.',
    }),
    top_n: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Limits the number of returned rerank results to the specified value. If not passed, all the rerank results will be returned.',
      }),
    ),
    max_tokens_per_doc: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Defaults to `4096`. Long documents will be automatically truncated to the specified number of tokens.',
      }),
    ),
    relevant_spans: t.Optional(RerankRelevantSpansSchema),
    priority: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 999,
        description:
          'Controls how early the request is handled. Lower numbers indicate higher priority (default: 0, the highest). When the system is under load, higher-priority requests are processed first and are the least likely to be dropped.',
        default: 0,
      }),
    ),
  }),
  rerankv2Response200: t.Object({
    id: t.Optional(t.String()),
    results: t.Array(
      t.Object({
        index: t.Integer({
          maximum: 9007199254740991,
          description:
            'Corresponds to the index in the original list of documents to which the ranked document belongs. (i.e. if the first value in the `results` object has an `index` value of 3, it means in the list of documents passed in, the document at `index=3` had the highest relevance)',
        }),
        relevance_score: t.Number({
          format: 'float',
          description:
            'Relevance scores are normalized to be in the range `[0, 1]`. Scores close to `1` indicate a high relevance to the query, and scores closer to `0` indicate low relevance. It is not accurate to assume a score of 0.9 means the document is 2x more relevant than a document with a score of 0.45',
        }),
        relevant_spans: t.Optional(
          t.Array(RerankRelevantSpanResponseSchema, {
            description:
              'The spans of this document that are most relevant to the query, ordered from most to least relevant. Only returned when the request enabled `relevant_spans` and the model found at least one span for the document.',
          }),
        ),
      }),
      { description: 'An ordered list of ranked documents' },
    ),
    meta: t.Optional(ApiMetaSchema),
  }),
  rerankv2Response400: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  rerankv2Response401: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  rerankv2Response403: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  rerankv2Response404: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  rerankv2Response422: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  rerankv2Response429: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  rerankv2Response498: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  rerankv2Response499: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  rerankv2Response500: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  rerankv2Response501: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  rerankv2Response503: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  rerankv2Response504: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
} as const

export type V2Model = { [k in keyof typeof V2Model]: UnwrapSchema<(typeof V2Model)[k]> }
