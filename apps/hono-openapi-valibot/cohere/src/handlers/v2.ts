import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ApiMetaSchema,
  DocumentSchema,
  ChatMessagesSchema,
  ToolV2Schema,
  CitationOptionsSchema,
  ResponseFormatV2Schema,
  ThinkingSchema,
  ChatResponseV2Schema,
  StreamedChatResponseV2Schema,
  ParseDocumentSchema,
  ParseOutputFormatSchema,
  ParseResponseSchema,
  EmbedInputTypeSchema,
  EmbeddingTypeSchema,
  EmbedByTypeResponseSchema,
  EmbedInputSchema,
  BatchSchema,
  ListBatchesResponseSchema,
  BatchErrorSchema,
  CreateBatchResponseSchema,
  GetBatchResponseSchema,
  CancelBatchResponseSchema,
  RerankRelevantSpansSchema,
  RerankRelevantSpanResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  UnprocessableEntityResponse,
  RateLimitResponse,
  InvalidTokenResponse,
  RequestCancelledResponse,
  InternalServerErrorResponse,
  NotImplementedResponse,
  ServiceUnavailableResponse,
  GatewayTimeoutResponse,
} from '../components'

export const v2Handler = new Hono()
  .post(
    '/v2/chat',
    describeRoute({
      summary: 'Chat API (v2)',
      operationId: 'chatv2',
      description:
        'Generates a text response to a user message and streams it down, token by token. To learn how to use the Chat API with streaming follow our [Text Generation guides](https://docs.cohere.com/v2/docs/chat-api).\n\nFollow the [Migration Guide](https://docs.cohere.com/v2/docs/migrating-v1-to-v2) for instructions on moving from API v1 to API v2.\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(v.union([ChatResponseV2Schema, StreamedChatResponseV2Schema])),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
        '429': RateLimitResponse,
        '498': InvalidTokenResponse,
        '499': RequestCancelledResponse,
        '500': InternalServerErrorResponse,
        '501': NotImplementedResponse,
        '503': ServiceUnavailableResponse,
        '504': GatewayTimeoutResponse,
      },
    }),
    validator('header', v.partial(v.object({ 'x-client-name': v.string() }))),
    validator(
      'json',
      v.object({
        stream: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Defaults to `false`.\n\nWhen `true`, the response will be a SSE stream of events.\n\nStreaming is beneficial for user interfaces that render the contents of the response piece by piece, as it gets generated.\n',
            ),
          ),
        ),
        model: v.pipe(
          v.string(),
          v.description(
            'The name of a compatible [Cohere model](https://docs.cohere.com/v2/docs/models).',
          ),
        ),
        messages: ChatMessagesSchema,
        tools: v.optional(
          v.pipe(
            v.array(ToolV2Schema),
            v.description(
              "A list of tools (functions) available to the model. The model response may contain 'tool_calls' to the specified tools.\n\nLearn more in the [Tool Use guide](https://docs.cohere.com/docs/tools).\n",
            ),
          ),
        ),
        strict_tools: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When set to `true`, tool calls in the Assistant message will be forced to follow the tool definition strictly. Learn more in the [Structured Outputs (Tools) guide](https://docs.cohere.com/docs/structured-outputs-json#structured-outputs-tools).\n\n**Note**: The first few requests with a new set of tools will take longer to process.\n',
            ),
          ),
        ),
        documents: v.optional(
          v.pipe(
            v.array(v.union([v.string(), DocumentSchema])),
            v.description(
              'A list of relevant documents that the model can cite to generate a more accurate reply. Each document is either a string or document object with content and metadata.\n',
            ),
          ),
        ),
        citation_options: v.optional(CitationOptionsSchema),
        response_format: v.optional(ResponseFormatV2Schema),
        safety_mode: v.optional(
          v.pipe(
            v.picklist(['CONTEXTUAL', 'STRICT', 'OFF']),
            v.description(
              'Used to select the [safety instruction](https://docs.cohere.com/v2/docs/safety-modes) inserted into the prompt. Defaults to `CONTEXTUAL`.\nWhen `OFF` is specified, the safety instruction will be omitted.\n\nSafety modes are not yet configurable in combination with `tools` and `documents` parameters.\n\n**Note**: This parameter is only compatible newer Cohere models, starting with [Command R 08-2024](https://docs.cohere.com/docs/command-r#august-2024-release) and [Command R+ 08-2024](https://docs.cohere.com/docs/command-r-plus#august-2024-release).\n\n**Note**: [`command-r7b-12-2024`](https://docs.cohere.com/v2/docs/command-r7b) and newer models only support `"CONTEXTUAL"` and `"STRICT"` modes.\n',
            ),
          ),
        ),
        max_tokens: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The maximum number of output tokens the model will generate in the response. If not set, `max_tokens` defaults to the model\'s maximum output token limit. You can find the maximum output token limits for each model in the [model documentation](https://docs.cohere.com/docs/models).\n\n**Note**: Setting a low value may result in incomplete generations. In such cases, the `finish_reason` field in the response will be set to `"MAX_TOKENS"`.\n\n**Note**: If `max_tokens` is set higher than the model\'s maximum output token limit, the generation will be capped at that model-specific maximum limit.\n',
            ),
          ),
        ),
        stop_sequences: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A list of up to 5 strings that the model will use to stop generation. If the model generates a string that matches any of the strings in the list, it will stop generating tokens and return the generated text up to that point not including the stop sequence.\n',
            ),
          ),
        ),
        temperature: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
              v.minValue(0),
              v.maxValue(1),
            ),
            v.description(
              'Defaults to `0.3`.\n\nA non-negative float that tunes the degree of randomness in generation. Lower temperatures mean less random generations, and higher temperatures mean more random generations.\n\nRandomness can be further maximized by increasing the  value of the `p` parameter.\n',
            ),
          ),
        ),
        seed: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
            v.description(
              'If specified, the backend will make a best effort to sample tokens\ndeterministically, such that repeated requests with the same\nseed and parameters should return the same result. However,\ndeterminism cannot be totally guaranteed.\n',
            ),
          ),
        ),
        frequency_penalty: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description(
              'Defaults to `0.0`, min value of `0.0`, max value of `1.0`.\nUsed to reduce repetitiveness of generated tokens. The higher the value, the stronger a penalty is applied to previously present tokens, proportional to how many times they have already appeared in the prompt or prior generation.\n',
            ),
          ),
        ),
        presence_penalty: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description(
              'Defaults to `0.0`, min value of `0.0`, max value of `1.0`.\nUsed to reduce repetitiveness of generated tokens. Similar to `frequency_penalty`, except that this penalty is applied equally to all tokens that have already appeared, regardless of their exact frequencies.\n',
            ),
          ),
        ),
        k: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(500)), 0),
          v.description(
            'Ensures that only the top `k` most likely tokens are considered for generation at each step. When `k` is set to `0`, k-sampling is disabled.\nDefaults to `0`, min value of `0`, max value of `500`.\n',
          ),
        ),
        p: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
              v.minValue(0.01),
              v.maxValue(0.99),
            ),
            0.75,
          ),
          v.description(
            'Ensures that only the most likely tokens, with total probability mass of `p`, are considered for generation at each step. If both `k` and `p` are enabled, `p` acts after `k`.\nDefaults to `0.75`. min value of `0.01`, max value of `0.99`.\n',
          ),
        ),
        logprobs: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Defaults to `false`. When set to `true`, the log probabilities of the generated tokens will be included in the response.\n',
            ),
          ),
        ),
        tool_choice: v.optional(
          v.pipe(
            v.picklist(['REQUIRED', 'NONE']),
            v.description(
              "Used to control whether or not the model will be forced to use a tool when answering. When `REQUIRED` is specified, the model will be forced to use at least one of the user-defined tools, and the `tools` parameter must be passed in the request.\nWhen `NONE` is specified, the model will be forced **not** to use one of the specified tools, and give a direct response.\nIf tool_choice isn't specified, then the model is free to choose whether to use the specified tools or not.\n\n**Note**: This parameter is only compatible with models [Command-r7b](https://docs.cohere.com/v2/docs/command-r7b) and newer.\n",
            ),
          ),
        ),
        thinking: v.optional(ThinkingSchema),
        priority: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(999)), 0),
          v.description(
            'Controls how early the request is handled. Lower numbers indicate higher priority (default: 0, the highest). When the system is under load, higher-priority requests are processed first and are the least likely to be dropped.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/parse',
    describeRoute({
      summary: 'Parse API (v2)',
      operationId: 'parsev2',
      description:
        'Parse a document image into structured output. Use `output_format` to select\nblocks or markdown (default).\n\nCurrently supports `document.type = image_url` only (data URI or remote http(s)\nimage URL). PDF / file URL inputs are not yet supported.\n\nImage limits: 20 MB file size; 50 megapixels or 200 MB decoded (whichever is\nexceeded first).\n',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ParseResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
        '429': RateLimitResponse,
        '498': InvalidTokenResponse,
        '499': RequestCancelledResponse,
        '500': InternalServerErrorResponse,
        '501': NotImplementedResponse,
        '503': ServiceUnavailableResponse,
        '504': GatewayTimeoutResponse,
      },
    }),
    validator('header', v.partial(v.object({ 'x-client-name': v.string() }))),
    validator(
      'json',
      v.object({
        model: v.pipe(
          v.string(),
          v.description(
            'The name of a compatible [Cohere Parse model](https://docs.cohere.com/docs/parse).',
          ),
        ),
        document: ParseDocumentSchema,
        output_format: v.optional(ParseOutputFormatSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/embed',
    describeRoute({
      summary: 'Embed API (v2)',
      operationId: 'embedv2',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(EmbedByTypeResponseSchema) } },
          headers: { 'X-API-Warning': { $ref: '#/components/headers/ApiWarning' } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
        '429': RateLimitResponse,
        '498': InvalidTokenResponse,
        '499': RequestCancelledResponse,
        '500': InternalServerErrorResponse,
        '501': NotImplementedResponse,
        '503': ServiceUnavailableResponse,
        '504': GatewayTimeoutResponse,
      },
      description:
        'This endpoint returns text embeddings. An embedding is a list of floating point numbers that captures semantic information about the text that it represents.\n\nEmbeddings can be used to create text classifiers as well as empower semantic search. To learn more about embeddings, see the embedding page.\n\nIf you want to learn more how to use the embedding model, have a look at the [Semantic Search Guide](https://docs.cohere.com/docs/semantic-search).',
    }),
    validator('header', v.partial(v.object({ 'x-client-name': v.string() }))),
    validator(
      'json',
      v.object({
        texts: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
              v.minLength(1),
              v.maxLength(96),
            ),
            v.description(
              'An array of strings for the model to embed. Maximum number of texts per call is `96`.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        images: v.optional(
          v.pipe(
            v.pipe(v.array(v.pipe(v.string(), v.metadata({ writeOnly: true }))), v.minLength(1)),
            v.description(
              'An array of image data URIs for the model to embed.\n\nThe image must be a valid [data URI](https://developer.mozilla.org/en-US/docs/Web/URI/Schemes/data). The image must be in either `image/jpeg`, `image/png`, `image/webp`, or `image/gif` format.\n\nImage embeddings are supported with Embed v3.0 and newer models.\n\nFor **Embed v3.x** models, the maximum number of images per call is `1`, and each image has a maximum size of `5MB`.\n\nFor **Embed v4.0 and newer** models, there is no limit on the number of images per call. The combined size of all images in the request must be at most `20MB`.',
            ),
          ),
        ),
        model: v.pipe(
          v.string(),
          v.description(
            'ID of one of the available [Embedding models](https://docs.cohere.com/docs/cohere-embed).',
          ),
          v.metadata({ writeOnly: true }),
        ),
        input_type: EmbedInputTypeSchema,
        inputs: v.optional(
          v.pipe(
            v.array(EmbedInputSchema),
            v.description(
              'An array of inputs for the model to embed. Maximum number of inputs per call is `96`. An input can contain a mix of text and image components.',
            ),
          ),
        ),
        max_tokens: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The maximum number of tokens to embed per input. If the input text is longer than this, it will be truncated according to the `truncate` parameter.',
            ),
          ),
        ),
        output_dimension: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The number of dimensions of the output embedding. This is only available for [`embed-v4`](https://docs.cohere.com/docs/cohere-embed) and newer models.\nFor supported dimensions, please refer to the [Embed models](https://docs.cohere.com/docs/cohere-embed) page.',
            ),
          ),
        ),
        embedding_types: v.pipe(
          v.optional(v.array(EmbeddingTypeSchema), ['float']),
          v.description(
            'Specifies the types of embeddings you want to get back. Can be one or more of the following types.\n\n* `"float"`: Use this when you want to get back the default float embeddings. Supported with all Embed models.\n* `"int8"`: Use this when you want to get back signed int8 embeddings. Supported with Embed v3.0 and newer Embed models.\n* `"uint8"`: Use this when you want to get back unsigned int8 embeddings. Supported with Embed v3.0 and newer Embed models.\n* `"binary"`: Use this when you want to get back signed binary embeddings. Supported with Embed v3.0 and newer Embed models.\n* `"ubinary"`: Use this when you want to get back unsigned binary embeddings. Supported with Embed v3.0 and newer Embed models.\n* `"base64"`: Use this when you want to get back base64 embeddings. Supported with Embed v3.0 and newer Embed models.',
          ),
          v.metadata({ writeOnly: true }),
        ),
        truncate: v.pipe(
          v.optional(v.picklist(['NONE', 'START', 'END']), 'END'),
          v.description(
            'One of `NONE|START|END` to specify how the API will handle inputs longer than the maximum token length.\n\nPassing `START` will discard the start of the input. `END` will discard the end of the input. In both cases, input is discarded until the remaining input is exactly the maximum input token length for the model.\n\nIf `NONE` is selected, when the input exceeds the maximum input token length an error will be returned.',
          ),
          v.metadata({ writeOnly: true }),
        ),
        priority: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(999)), 0),
          v.description(
            'Controls how early the request is handled. Lower numbers indicate higher priority (default: 0, the highest). When the system is under load, higher-priority requests are processed first and are the least likely to be dropped.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/audio/transcriptions',
    describeRoute({
      summary: 'Create a transcription',
      operationId: 'create-transcription',
      description: 'Transcribe an audio file.',
      tags: ['/audio/transcriptions'],
      responses: {
        '200': {
          description: 'A successful response.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ text: v.pipe(v.string(), v.description('The transcribed text.')) }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
        '429': RateLimitResponse,
        '498': InvalidTokenResponse,
        '499': RequestCancelledResponse,
        '500': InternalServerErrorResponse,
        '501': NotImplementedResponse,
        '503': ServiceUnavailableResponse,
        '504': GatewayTimeoutResponse,
      },
    }),
    validator(
      'form',
      v.object({
        model: v.pipe(
          v.string(),
          v.description(
            'ID of one of the available [Cohere Transcribe models](https://docs.cohere.com/docs/transcribe).',
          ),
        ),
        language: v.pipe(
          v.string(),
          v.description(
            'The language of the input audio, supplied in [ISO-639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) format.',
          ),
        ),
        temperature: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description(
              'The sampling temperature, between 0 and 1. Higher values like 0.8 make the output more random, while lower values like 0.2 make it more focused and deterministic.',
            ),
          ),
        ),
        file: v.pipe(
          v.file(),
          v.description(
            'The audio file object to transcribe. Supported file extensions are flac, mp3, mpeg, mpga, ogg, and wav.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/batches',
    describeRoute({
      summary: 'List batches',
      description: 'List the batches for the current user',
      operationId: 'ListBatches',
      responses: {
        '200': {
          description: 'A successful response.',
          content: {
            'application/json': {
              schema: resolver(ListBatchesResponseSchema),
              example: {
                batches: [
                  {
                    id: '9439e0e3-49a4-4336-93e3-485fc420bc18',
                    name: 'my-batch',
                    creator_id: 'b5e1ffb9-49a1-4653-9927-94083316309d',
                    org_id: '62603116-1750-4c04-b1b6-9d5046764bc4',
                    status: 'BATCH_STATUS_IN_PROGRESS',
                    model: 'command',
                    input_dataset_id: 'my-requests-dataset',
                    num_records: 5000,
                  },
                ],
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(BatchErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BatchErrorSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(BatchErrorSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(BatchErrorSchema) } },
        },
        '500': {
          description: 'Internal Server Error',
          content: { 'application/json': { schema: resolver(BatchErrorSchema) } },
        },
        '503': {
          description: 'Status Service Unavailable',
          content: { 'application/json': { schema: resolver(BatchErrorSchema) } },
        },
      },
      tags: ['/batches'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          page_token: v.string(),
          order_by: v.string(),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-client-name': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/batches',
    describeRoute({
      summary: 'Create a batch',
      description: 'Creates and executes a batch from an uploaded dataset of requests',
      operationId: 'CreateBatch',
      responses: {
        '200': {
          description: 'A successful response.',
          content: { 'application/json': { schema: resolver(CreateBatchResponseSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(BatchErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BatchErrorSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(BatchErrorSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(BatchErrorSchema) } },
        },
        '500': {
          description: 'Internal Server Error',
          content: { 'application/json': { schema: resolver(BatchErrorSchema) } },
        },
        '503': {
          description: 'Status Service Unavailable',
          content: { 'application/json': { schema: resolver(BatchErrorSchema) } },
        },
      },
      tags: ['/batches'],
    }),
    validator('header', v.partial(v.object({ 'x-client-name': v.string() }))),
    validator('json', BatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/batches/:id',
    describeRoute({
      summary: 'Retrieve a batch',
      description: 'Retrieves a batch',
      operationId: 'GetBatch',
      responses: {
        '200': {
          description: 'A successful response.',
          content: {
            'application/json': {
              schema: resolver(GetBatchResponseSchema),
              example: {
                batch: {
                  id: '9439e0e3-49a4-4336-93e3-485fc420bc18',
                  name: 'my-batch',
                  creator_id: 'b5e1ffb9-49a1-4653-9927-94083316309d',
                  org_id: '62603116-1750-4c04-b1b6-9d5046764bc4',
                  status: 'BATCH_STATUS_IN_PROGRESS',
                  created_at: '2025-03-05T14:59:25.438936Z',
                  updated_at: '2025-03-05T15:00:26.126572Z',
                  input_dataset_id: 'my-requests-dataset',
                  output_dataset_id: 'my-batch-output-c2waz1',
                  input_tokens: '0',
                  output_tokens: '0',
                  model: 'batch-command',
                  num_records: 5000,
                  num_successful_records: 8,
                  num_failed_records: 0,
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(BatchErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BatchErrorSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(BatchErrorSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(BatchErrorSchema) } },
        },
        '500': {
          description: 'Internal Server Error',
          content: { 'application/json': { schema: resolver(BatchErrorSchema) } },
        },
        '503': {
          description: 'Status Service Unavailable',
          content: { 'application/json': { schema: resolver(BatchErrorSchema) } },
        },
      },
      tags: ['/batches'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('header', v.partial(v.object({ 'x-client-name': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/batches/:id:cancel',
    describeRoute({
      summary: 'Cancel a batch',
      description: 'Cancels an in-progress batch',
      operationId: 'CancelBatch',
      responses: {
        '200': {
          description: 'A successful response.',
          content: { 'application/json': { schema: resolver(CancelBatchResponseSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(BatchErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BatchErrorSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(BatchErrorSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(BatchErrorSchema) } },
        },
        '500': {
          description: 'Internal Server Error',
          content: { 'application/json': { schema: resolver(BatchErrorSchema) } },
        },
        '503': {
          description: 'Status Service Unavailable',
          content: { 'application/json': { schema: resolver(BatchErrorSchema) } },
        },
      },
      tags: ['/batches'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('header', v.partial(v.object({ 'x-client-name': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/rerank',
    describeRoute({
      summary: 'Rerank API (v2)',
      operationId: 'rerankv2',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  id: v.optional(v.string()),
                  results: v.pipe(
                    v.array(
                      v.object({
                        index: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'Corresponds to the index in the original list of documents to which the ranked document belongs. (i.e. if the first value in the `results` object has an `index` value of 3, it means in the list of documents passed in, the document at `index=3` had the highest relevance)',
                          ),
                        ),
                        relevance_score: v.pipe(
                          v.pipe(
                            v.number(),
                            v.minValue(-3.4028234663852886e38),
                            v.maxValue(3.4028234663852886e38),
                          ),
                          v.description(
                            'Relevance scores are normalized to be in the range `[0, 1]`. Scores close to `1` indicate a high relevance to the query, and scores closer to `0` indicate low relevance. It is not accurate to assume a score of 0.9 means the document is 2x more relevant than a document with a score of 0.45',
                          ),
                        ),
                        relevant_spans: v.optional(
                          v.pipe(
                            v.array(RerankRelevantSpanResponseSchema),
                            v.description(
                              'The spans of this document that are most relevant to the query, ordered from most to least relevant. Only returned when the request enabled `relevant_spans` and the model found at least one span for the document.',
                            ),
                          ),
                        ),
                      }),
                    ),
                    v.description('An ordered list of ranked documents'),
                  ),
                  meta: v.optional(ApiMetaSchema),
                }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
        '429': RateLimitResponse,
        '498': InvalidTokenResponse,
        '499': RequestCancelledResponse,
        '500': InternalServerErrorResponse,
        '501': NotImplementedResponse,
        '503': ServiceUnavailableResponse,
        '504': GatewayTimeoutResponse,
      },
      description:
        'This endpoint takes in a query and a list of texts and produces an ordered array with each text assigned a relevance score.',
    }),
    validator('header', v.partial(v.object({ 'x-client-name': v.string() }))),
    validator(
      'json',
      v.object({
        model: v.pipe(
          v.string(),
          v.description(
            'The identifier of one of the available [Rerank models](https://docs.cohere.com/docs/rerank).',
          ),
        ),
        query: v.pipe(v.string(), v.description('The search query')),
        documents: v.pipe(
          v.array(v.string()),
          v.description(
            'A list of texts that will be compared to the `query`.\nFor optimal performance we recommend against sending more than 1,000 documents in a single request.\n\n**Note**: long documents will automatically be truncated to the value of `max_tokens_per_doc`.\n\n**Note**: structured data should be formatted as YAML strings for best performance.',
          ),
        ),
        top_n: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description(
              'Limits the number of returned rerank results to the specified value. If not passed, all the rerank results will be returned.',
            ),
          ),
        ),
        max_tokens_per_doc: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Defaults to `4096`. Long documents will be automatically truncated to the specified number of tokens.',
            ),
          ),
        ),
        relevant_spans: v.optional(RerankRelevantSpansSchema),
        priority: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(999)), 0),
          v.description(
            'Controls how early the request is handled. Lower numbers indicate higher priority (default: 0, the highest). When the system is under load, higher-priority requests are processed first and are the least likely to be dropped.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
