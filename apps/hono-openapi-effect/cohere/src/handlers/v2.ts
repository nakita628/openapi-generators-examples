import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([ChatResponseV2Schema, StreamedChatResponseV2Schema]),
                ),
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
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-client-name': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stream: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Defaults to `false`.\n\nWhen `true`, the response will be a SSE stream of events.\n\nStreaming is beneficial for user interfaces that render the contents of the response piece by piece, as it gets generated.\n',
            }),
          ),
          model: Schema.String.annotate({
            description:
              'The name of a compatible [Cohere model](https://docs.cohere.com/v2/docs/models).',
          }),
          messages: ChatMessagesSchema,
          tools: Schema.optionalKey(
            Schema.Array(ToolV2Schema).annotate({
              description:
                "A list of tools (functions) available to the model. The model response may contain 'tool_calls' to the specified tools.\n\nLearn more in the [Tool Use guide](https://docs.cohere.com/docs/tools).\n",
            }),
          ),
          strict_tools: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When set to `true`, tool calls in the Assistant message will be forced to follow the tool definition strictly. Learn more in the [Structured Outputs (Tools) guide](https://docs.cohere.com/docs/structured-outputs-json#structured-outputs-tools).\n\n**Note**: The first few requests with a new set of tools will take longer to process.\n',
            }),
          ),
          documents: Schema.optionalKey(
            Schema.Array(Schema.Union([Schema.String, DocumentSchema])).annotate({
              description:
                'A list of relevant documents that the model can cite to generate a more accurate reply. Each document is either a string or document object with content and metadata.\n',
            }),
          ),
          citation_options: Schema.optionalKey(CitationOptionsSchema),
          response_format: Schema.optionalKey(ResponseFormatV2Schema),
          safety_mode: Schema.optionalKey(
            Schema.Literals(['CONTEXTUAL', 'STRICT', 'OFF']).annotate({
              description:
                'Used to select the [safety instruction](https://docs.cohere.com/v2/docs/safety-modes) inserted into the prompt. Defaults to `CONTEXTUAL`.\nWhen `OFF` is specified, the safety instruction will be omitted.\n\nSafety modes are not yet configurable in combination with `tools` and `documents` parameters.\n\n**Note**: This parameter is only compatible newer Cohere models, starting with [Command R 08-2024](https://docs.cohere.com/docs/command-r#august-2024-release) and [Command R+ 08-2024](https://docs.cohere.com/docs/command-r-plus#august-2024-release).\n\n**Note**: [`command-r7b-12-2024`](https://docs.cohere.com/v2/docs/command-r7b) and newer models only support `"CONTEXTUAL"` and `"STRICT"` modes.\n',
            }),
          ),
          max_tokens: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The maximum number of output tokens the model will generate in the response. If not set, `max_tokens` defaults to the model\'s maximum output token limit. You can find the maximum output token limits for each model in the [model documentation](https://docs.cohere.com/docs/models).\n\n**Note**: Setting a low value may result in incomplete generations. In such cases, the `finish_reason` field in the response will be set to `"MAX_TOKENS"`.\n\n**Note**: If `max_tokens` is set higher than the model\'s maximum output token limit, the generation will be capped at that model-specific maximum limit.\n',
            }),
          ),
          stop_sequences: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A list of up to 5 strings that the model will use to stop generation. If the model generates a string that matches any of the strings in the list, it will stop generating tokens and return the generated text up to that point not including the stop sequence.\n',
            }),
          ),
          temperature: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            ).annotate({
              description:
                'Defaults to `0.3`.\n\nA non-negative float that tunes the degree of randomness in generation. Lower temperatures mean less random generations, and higher temperatures mean more random generations.\n\nRandomness can be further maximized by increasing the  value of the `p` parameter.\n',
            }),
          ),
          seed: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(18446744073709552000),
            ).annotate({
              description:
                'If specified, the backend will make a best effort to sample tokens\ndeterministically, such that repeated requests with the same\nseed and parameters should return the same result. However,\ndeterminism cannot be totally guaranteed.\n',
            }),
          ),
          frequency_penalty: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description:
                'Defaults to `0.0`, min value of `0.0`, max value of `1.0`.\nUsed to reduce repetitiveness of generated tokens. The higher the value, the stronger a penalty is applied to previously present tokens, proportional to how many times they have already appeared in the prompt or prior generation.\n',
            }),
          ),
          presence_penalty: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description:
                'Defaults to `0.0`, min value of `0.0`, max value of `1.0`.\nUsed to reduce repetitiveness of generated tokens. Similar to `frequency_penalty`, except that this penalty is applied equally to all tokens that have already appeared, regardless of their exact frequencies.\n',
            }),
          ),
          k: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(500),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({
              description:
                'Ensures that only the top `k` most likely tokens are considered for generation at each step. When `k` is set to `0`, k-sampling is disabled.\nDefaults to `0`, min value of `0`, max value of `500`.\n',
            }),
          p: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            Schema.isGreaterThanOrEqualTo(0.01),
            Schema.isLessThanOrEqualTo(0.99),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0.75)))
            .annotate({
              description:
                'Ensures that only the most likely tokens, with total probability mass of `p`, are considered for generation at each step. If both `k` and `p` are enabled, `p` acts after `k`.\nDefaults to `0.75`. min value of `0.01`, max value of `0.99`.\n',
            }),
          logprobs: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Defaults to `false`. When set to `true`, the log probabilities of the generated tokens will be included in the response.\n',
            }),
          ),
          tool_choice: Schema.optionalKey(
            Schema.Literals(['REQUIRED', 'NONE']).annotate({
              description:
                "Used to control whether or not the model will be forced to use a tool when answering. When `REQUIRED` is specified, the model will be forced to use at least one of the user-defined tools, and the `tools` parameter must be passed in the request.\nWhen `NONE` is specified, the model will be forced **not** to use one of the specified tools, and give a direct response.\nIf tool_choice isn't specified, then the model is free to choose whether to use the specified tools or not.\n\n**Note**: This parameter is only compatible with models [Command-r7b](https://docs.cohere.com/v2/docs/command-r7b) and newer.\n",
            }),
          ),
          thinking: Schema.optionalKey(ThinkingSchema),
          priority: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(999),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({
              description:
                'Controls how early the request is handled. Lower numbers indicate higher priority (default: 0, the highest). When the system is under load, higher-priority requests are processed first and are the least likely to be dropped.',
            }),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ParseResponseSchema)),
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
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-client-name': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model: Schema.String.annotate({
            description:
              'The name of a compatible [Cohere Parse model](https://docs.cohere.com/docs/parse).',
          }),
          document: ParseDocumentSchema,
          output_format: Schema.optionalKey(ParseOutputFormatSchema),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmbedByTypeResponseSchema)),
            },
          },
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-client-name': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          texts: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ writeOnly: true }))
              .check(Schema.isMinLength(1), Schema.isMaxLength(96))
              .annotate({
                description:
                  'An array of strings for the model to embed. Maximum number of texts per call is `96`.',
                writeOnly: true,
              }),
          ),
          images: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ writeOnly: true }))
              .check(Schema.isMinLength(1))
              .annotate({
                description:
                  'An array of image data URIs for the model to embed.\n\nThe image must be a valid [data URI](https://developer.mozilla.org/en-US/docs/Web/URI/Schemes/data). The image must be in either `image/jpeg`, `image/png`, `image/webp`, or `image/gif` format.\n\nImage embeddings are supported with Embed v3.0 and newer models.\n\nFor **Embed v3.x** models, the maximum number of images per call is `1`, and each image has a maximum size of `5MB`.\n\nFor **Embed v4.0 and newer** models, there is no limit on the number of images per call. The combined size of all images in the request must be at most `20MB`.',
              }),
          ),
          model: Schema.String.annotate({
            description:
              'ID of one of the available [Embedding models](https://docs.cohere.com/docs/cohere-embed).',
            writeOnly: true,
          }),
          input_type: EmbedInputTypeSchema,
          inputs: Schema.optionalKey(
            Schema.Array(EmbedInputSchema).annotate({
              description:
                'An array of inputs for the model to embed. Maximum number of inputs per call is `96`. An input can contain a mix of text and image components.',
            }),
          ),
          max_tokens: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The maximum number of tokens to embed per input. If the input text is longer than this, it will be truncated according to the `truncate` parameter.',
            }),
          ),
          output_dimension: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The number of dimensions of the output embedding. This is only available for [`embed-v4`](https://docs.cohere.com/docs/cohere-embed) and newer models.\nFor supported dimensions, please refer to the [Embed models](https://docs.cohere.com/docs/cohere-embed) page.',
            }),
          ),
          embedding_types: Schema.Array(EmbeddingTypeSchema)
            .pipe(Schema.withDecodingDefault(Effect.succeed(['float'])))
            .annotate({
              description:
                'Specifies the types of embeddings you want to get back. Can be one or more of the following types.\n\n* `"float"`: Use this when you want to get back the default float embeddings. Supported with all Embed models.\n* `"int8"`: Use this when you want to get back signed int8 embeddings. Supported with Embed v3.0 and newer Embed models.\n* `"uint8"`: Use this when you want to get back unsigned int8 embeddings. Supported with Embed v3.0 and newer Embed models.\n* `"binary"`: Use this when you want to get back signed binary embeddings. Supported with Embed v3.0 and newer Embed models.\n* `"ubinary"`: Use this when you want to get back unsigned binary embeddings. Supported with Embed v3.0 and newer Embed models.\n* `"base64"`: Use this when you want to get back base64 embeddings. Supported with Embed v3.0 and newer Embed models.',
              writeOnly: true,
            }),
          truncate: Schema.Literals(['NONE', 'START', 'END'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('END')))
            .annotate({
              description:
                'One of `NONE|START|END` to specify how the API will handle inputs longer than the maximum token length.\n\nPassing `START` will discard the start of the input. `END` will discard the end of the input. In both cases, input is discarded until the remaining input is exactly the maximum input token length for the model.\n\nIf `NONE` is selected, when the input exceeds the maximum input token length an error will be returned.',
              writeOnly: true,
            }),
          priority: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(999),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({
              description:
                'Controls how early the request is handled. Lower numbers indicate higher priority (default: 0, the highest). When the system is under load, higher-priority requests are processed first and are the least likely to be dropped.',
            }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    text: Schema.String.annotate({ description: 'The transcribed text.' }),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model: Schema.String.annotate({
            description:
              'ID of one of the available [Cohere Transcribe models](https://docs.cohere.com/docs/transcribe).',
          }),
          language: Schema.String.annotate({
            description:
              'The language of the input audio, supplied in [ISO-639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) format.',
          }),
          temperature: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description:
                  'The sampling temperature, between 0 and 1. Higher values like 0.8 make the output more random, while lower values like 0.2 make it more focused and deterministic.',
              }),
          ),
          file: Schema.instanceOf(File).annotate({
            description:
              'The audio file object to transcribe. Supported file extensions are flac, mp3, mpeg, mpga, ogg, and wav.',
          }),
        }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(ListBatchesResponseSchema)),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BatchErrorSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BatchErrorSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BatchErrorSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BatchErrorSchema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BatchErrorSchema)) },
          },
        },
        '503': {
          description: 'Status Service Unavailable',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BatchErrorSchema)) },
          },
        },
      },
      tags: ['/batches'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          page_token: Schema.optionalKey(Schema.String),
          order_by: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-client-name': Schema.optionalKey(Schema.String) }),
      ),
    ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateBatchResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BatchErrorSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BatchErrorSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BatchErrorSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BatchErrorSchema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BatchErrorSchema)) },
          },
        },
        '503': {
          description: 'Status Service Unavailable',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BatchErrorSchema)) },
          },
        },
      },
      tags: ['/batches'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-client-name': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BatchSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(GetBatchResponseSchema)),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BatchErrorSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BatchErrorSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BatchErrorSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BatchErrorSchema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BatchErrorSchema)) },
          },
        },
        '503': {
          description: 'Status Service Unavailable',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BatchErrorSchema)) },
          },
        },
      },
      tags: ['/batches'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-client-name': Schema.optionalKey(Schema.String) }),
      ),
    ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CancelBatchResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BatchErrorSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BatchErrorSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BatchErrorSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BatchErrorSchema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BatchErrorSchema)) },
          },
        },
        '503': {
          description: 'Status Service Unavailable',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BatchErrorSchema)) },
          },
        },
      },
      tags: ['/batches'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-client-name': Schema.optionalKey(Schema.String) }),
      ),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    results: Schema.Array(
                      Schema.Struct({
                        index: Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'Corresponds to the index in the original list of documents to which the ranked document belongs. (i.e. if the first value in the `results` object has an `index` value of 3, it means in the list of documents passed in, the document at `index=3` had the highest relevance)',
                        }),
                        relevance_score: Schema.Number.check(
                          Schema.isBetween({
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                        ).annotate({
                          description:
                            'Relevance scores are normalized to be in the range `[0, 1]`. Scores close to `1` indicate a high relevance to the query, and scores closer to `0` indicate low relevance. It is not accurate to assume a score of 0.9 means the document is 2x more relevant than a document with a score of 0.45',
                        }),
                        relevant_spans: Schema.optionalKey(
                          Schema.Array(RerankRelevantSpanResponseSchema).annotate({
                            description:
                              'The spans of this document that are most relevant to the query, ordered from most to least relevant. Only returned when the request enabled `relevant_spans` and the model found at least one span for the document.',
                          }),
                        ),
                      }),
                    ).annotate({ description: 'An ordered list of ranked documents' }),
                    meta: Schema.optionalKey(ApiMetaSchema),
                  }),
                ),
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-client-name': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model: Schema.String.annotate({
            description:
              'The identifier of one of the available [Rerank models](https://docs.cohere.com/docs/rerank).',
          }),
          query: Schema.String.annotate({ description: 'The search query' }),
          documents: Schema.Array(Schema.String).annotate({
            description:
              'A list of texts that will be compared to the `query`.\nFor optimal performance we recommend against sending more than 1,000 documents in a single request.\n\n**Note**: long documents will automatically be truncated to the value of `max_tokens_per_doc`.\n\n**Note**: structured data should be formatted as YAML strings for best performance.',
          }),
          top_n: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description:
                'Limits the number of returned rerank results to the specified value. If not passed, all the rerank results will be returned.',
            }),
          ),
          max_tokens_per_doc: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Defaults to `4096`. Long documents will be automatically truncated to the specified number of tokens.',
            }),
          ),
          relevant_spans: Schema.optionalKey(RerankRelevantSpansSchema),
          priority: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(999),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({
              description:
                'Controls how early the request is handled. Lower numbers indicate higher priority (default: 0, the highest). When the system is under load, higher-priority requests are processed first and are the least likely to be dropped.',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
