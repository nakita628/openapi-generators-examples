import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ToolResultSchema,
  MessageSchema,
  ChatConnectorSchema,
  ChatDocumentSchema,
  ToolSchema,
  ResponseFormatSchema,
  ApiMetaSchema,
  NonStreamedChatResponseSchema,
  StreamedChatResponseSchema,
  GenerationSchema,
  GenerateStreamedResponseSchema,
  EmbedInputTypeSchema,
  EmbeddingTypeSchema,
  EmbedFloatsResponseSchema,
  EmbedByTypeResponseSchema,
  EmbedJobSchema,
  ListEmbedJobResponseSchema,
  CreateEmbedJobRequestSchema,
  CreateEmbedJobResponseSchema,
  RerankDocumentSchema,
  ClassifyExampleSchema,
  DatasetValidationStatusSchema,
  DatasetTypeSchema,
  DatasetSchema,
  ListConnectorsResponseSchema,
  CreateConnectorRequestSchema,
  CreateConnectorResponseSchema,
  GetConnectorResponseSchema,
  DeleteConnectorResponseSchema,
  UpdateConnectorRequestSchema,
  UpdateConnectorResponseSchema,
  OAuthAuthorizeResponseSchema,
  CompatibleEndpointSchema,
  GetModelResponseSchema,
  ListModelsResponseSchema,
  SettingsSchema,
  StatusSchema,
  FinetunedModelSchema,
  ListFinetunedModelsResponseSchema,
  ErrorSchema,
  CreateFinetunedModelResponseSchema,
  GetFinetunedModelResponseSchema,
  DeleteFinetunedModelResponseSchema,
  UpdateFinetunedModelResponseSchema,
  ListEventsResponseSchema,
  ListTrainingStepMetricsResponseSchema,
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const v1Handler = new Hono()
  .post(
    '/v1/chat',
    describeRoute({
      summary: 'Chat API (v1)',
      operationId: 'chat',
      description:
        'Generates a text response to a user message.\nTo learn how to use the Chat API and RAG follow our [Text Generation guides](https://docs.cohere.com/docs/chat-api).\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([NonStreamedChatResponseSchema, StreamedChatResponseSchema]),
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
      toStandardSchemaV1(
        Type.Object({
          'x-client-name': Type.Optional(Type.String()),
          accepts: Type.Optional(Type.Literal('text/event-stream')),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          message: Type.String({
            description:
              'Text input for the model to respond to.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
          }),
          model: Type.Optional(
            Type.String({
              description:
                'The name of a compatible [Cohere model](https://docs.cohere.com/docs/models) or the ID of a [fine-tuned](https://docs.cohere.com/docs/chat-fine-tuning) model.\n\nCompatible Deployments: Cohere Platform, Private Deployments\n',
            }),
          ),
          stream: Type.Optional(
            Type.Boolean({
              description:
                'Defaults to `false`.\n\nWhen `true`, the response will be a JSON stream of events. The final event will contain the complete response, and will have an `event_type` of `"stream-end"`.\n\nStreaming is beneficial for user interfaces that render the contents of the response piece by piece, as it gets generated.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
            }),
          ),
          preamble: Type.Optional(
            Type.String({
              description:
                "When specified, the default Cohere preamble will be replaced with the provided one. Preambles are a part of the prompt used to adjust the model's overall behavior and conversation style, and use the `SYSTEM` role.\n\nThe `SYSTEM` role is also used for the contents of the optional `chat_history=` parameter. When used with the `chat_history=` parameter it adds content throughout a conversation. Conversely, when used with the `preamble=` parameter it adds content at the start of the conversation only.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n",
            }),
          ),
          chat_history: Type.Optional(
            Type.Array(MessageSchema, {
              minItems: 0,
              description:
                "A list of previous messages between the user and the model, giving the model conversational context for responding to the user's `message`.\n\nEach item represents a single message in the chat history, excluding the current user turn. It has two properties: `role` and `message`. The `role` identifies the sender (`CHATBOT`, `SYSTEM`, or `USER`), while the `message` contains the text content.\n\nThe chat_history parameter should not be used for `SYSTEM` messages in most cases. Instead, to add a `SYSTEM` role message at the beginning of a conversation, the `preamble` parameter should be used.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n",
            }),
          ),
          conversation_id: Type.Optional(
            Type.String({
              description:
                'An alternative to `chat_history`.\n\nProviding a `conversation_id` creates or resumes a persisted conversation with the specified ID. The ID can be any non empty string.\n\nCompatible Deployments: Cohere Platform\n',
            }),
          ),
          prompt_truncation: Type.Optional(
            Type.Union(
              [Type.Literal('OFF'), Type.Literal('AUTO'), Type.Literal('AUTO_PRESERVE_ORDER')],
              {
                description:
                  'Defaults to `AUTO` when `connectors` are specified and `OFF` in all other cases.\n\nDictates how the prompt will be constructed.\n\nWith `prompt_truncation` set to "AUTO", some elements from `chat_history` and `documents` will be dropped in an attempt to construct a prompt that fits within the model\'s context length limit. During this process the order of the documents and chat history will be changed and ranked by relevance.\n\nWith `prompt_truncation` set to "AUTO_PRESERVE_ORDER", some elements from `chat_history` and `documents` will be dropped in an attempt to construct a prompt that fits within the model\'s context length limit. During this process the order of the documents and chat history will be preserved as they are inputted into the API.\n\nWith `prompt_truncation` set to "OFF", no elements will be dropped. If the sum of the inputs exceeds the model\'s context length limit, a `TooManyTokens` error will be returned.\n\nCompatible Deployments:\n - AUTO: Cohere Platform Only\n - AUTO_PRESERVE_ORDER: Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
              },
            ),
          ),
          connectors: Type.Optional(
            Type.Array(ChatConnectorSchema, {
              minItems: 0,
              description:
                'Accepts `{"id": "web-search"}`, and/or the `"id"` for a custom [connector](https://docs.cohere.com/docs/connectors), if you\'ve [created](https://docs.cohere.com/v1/docs/creating-and-deploying-a-connector) one.\n\nWhen specified, the model\'s reply will be enriched with information found by querying each of the connectors (RAG).\n\nCompatible Deployments: Cohere Platform\n',
              deprecated: true,
            }),
          ),
          search_queries_only: Type.Optional(
            Type.Boolean({
              description:
                "Defaults to `false`.\n\nWhen `true`, the response will only contain a list of generated search queries, but no search will take place, and no reply from the model to the user's `message` will be generated.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n",
              deprecated: true,
            }),
          ),
          documents: Type.Optional(
            Type.Array(ChatDocumentSchema, {
              description:
                'A list of relevant documents that the model can cite to generate a more accurate reply. Each document is a string-string dictionary.\n\nExample:\n```\n[\n  { "title": "Tall penguins", "text": "Emperor penguins are the tallest." },\n  { "title": "Penguin habitats", "text": "Emperor penguins only live in Antarctica." },\n]\n```\n\nKeys and values from each document will be serialized to a string and passed to the model. The resulting generation will include citations that reference some of these documents.\n\nSome suggested keys are "text", "author", and "date". For better generation quality, it is recommended to keep the total word count of the strings in the dictionary to under 300 words.\n\nAn `id` field (string) can be optionally supplied to identify the document in the citations. This field will not be passed to the model.\n\nAn `_excludes` field (array of strings) can be optionally supplied to omit some key-value pairs from being shown to the model. The omitted fields will still show up in the citation object. The "_excludes" field will not be passed to the model.\n\nSee [\'Document Mode\'](https://docs.cohere.com/docs/retrieval-augmented-generation-rag#document-mode) in the guide for more information.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
            }),
          ),
          citation_quality: Type.Optional(
            Type.Union(
              [
                Type.Literal('ENABLED'),
                Type.Literal('DISABLED'),
                Type.Literal('FAST'),
                Type.Literal('ACCURATE'),
                Type.Literal('OFF'),
              ],
              {
                description:
                  'Defaults to `"enabled"`.\nCitations are enabled by default for models that support it, but can be turned off by setting `"type": "disabled"`.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
              },
            ),
          ),
          temperature: Type.Optional(
            Type.Number({
              minimum: 0,
              maximum: 1,
              description:
                'Defaults to `0.3`.\n\nA non-negative float that tunes the degree of randomness in generation. Lower temperatures mean less random generations, and higher temperatures mean more random generations.\n\nRandomness can be further maximized by increasing the  value of the `p` parameter.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
            }),
          ),
          max_tokens: Type.Optional(
            Type.Integer({
              description:
                'The maximum number of tokens the model will generate as part of the response. Note: Setting a low value may result in incomplete generations.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
              writeOnly: true,
            }),
          ),
          max_input_tokens: Type.Optional(
            Type.Integer({
              description:
                "The maximum number of input tokens to send to the model. If not specified, `max_input_tokens` is the model's context length limit minus a small buffer.\n\nInput will be truncated according to the `prompt_truncation` parameter.\n\nCompatible Deployments: Cohere Platform\n",
              writeOnly: true,
            }),
          ),
          k: Type.Optional(
            Type.Integer({
              minimum: 0,
              maximum: 500,
              description:
                'Ensures only the top `k` most likely tokens are considered for generation at each step.\nDefaults to `0`, min value of `0`, max value of `500`.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
              writeOnly: true,
              default: 0,
            }),
          ),
          p: Type.Optional(
            Type.Number({
              minimum: 0.01,
              maximum: 0.99,
              description:
                'Ensures that only the most likely tokens, with total probability mass of `p`, are considered for generation at each step. If both `k` and `p` are enabled, `p` acts after `k`.\nDefaults to `0.75`. min value of `0.01`, max value of `0.99`.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
              writeOnly: true,
              default: 0.75,
            }),
          ),
          seed: Type.Optional(
            Type.Integer({
              minimum: 0,
              maximum: 18446744073709552000,
              description:
                'If specified, the backend will make a best effort to sample tokens\ndeterministically, such that repeated requests with the same\nseed and parameters should return the same result. However,\ndeterminism cannot be totally guaranteed.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
            }),
          ),
          stop_sequences: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'A list of up to 5 strings that the model will use to stop generation. If the model generates a string that matches any of the strings in the list, it will stop generating tokens and return the generated text up to that point not including the stop sequence.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
              writeOnly: true,
            }),
          ),
          frequency_penalty: Type.Optional(
            Type.Number({
              description:
                'Defaults to `0.0`, min value of `0.0`, max value of `1.0`.\n\nUsed to reduce repetitiveness of generated tokens. The higher the value, the stronger a penalty is applied to previously present tokens, proportional to how many times they have already appeared in the prompt or prior generation.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
              writeOnly: true,
            }),
          ),
          presence_penalty: Type.Optional(
            Type.Number({
              description:
                'Defaults to `0.0`, min value of `0.0`, max value of `1.0`.\n\nUsed to reduce repetitiveness of generated tokens. Similar to `frequency_penalty`, except that this penalty is applied equally to all tokens that have already appeared, regardless of their exact frequencies.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
              writeOnly: true,
            }),
          ),
          raw_prompting: Type.Optional(
            Type.Boolean({
              description:
                "When enabled, the user's prompt will be sent to the model without\nany pre-processing.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n",
            }),
          ),
          tools: Type.Optional(
            Type.Array(ToolSchema, {
              minItems: 0,
              description:
                'A list of available tools (functions) that the model may suggest invoking before producing a text response.\n\nWhen `tools` is passed (without `tool_results`), the `text` field in the response will be `""` and the `tool_calls` field in the response will be populated with a list of tool calls that need to be made. If no calls need to be made, the `tool_calls` array will be empty.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
            }),
          ),
          tool_results: Type.Optional(
            Type.Array(ToolResultSchema, {
              minItems: 0,
              description:
                'A list of results from invoking tools recommended by the model in the previous chat turn. Results are used to produce a text response and will be referenced in citations. When using `tool_results`, `tools` must be passed as well.\nEach tool_result contains information about how it was invoked, as well as a list of outputs in the form of dictionaries.\n\n**Note**: `outputs` must be a list of objects. If your tool returns a single object (eg `{"status": 200}`), make sure to wrap it in a list.\n```\ntool_results = [\n  {\n    "call": {\n      "name": <tool name>,\n      "parameters": {\n        <param name>: <param value>\n      }\n    },\n    "outputs": [{\n      <key>: <value>\n    }]\n  },\n  ...\n]\n```\n**Note**: Chat calls with `tool_results` should not be included in the Chat history to avoid duplication of the message text.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
            }),
          ),
          force_single_step: Type.Optional(
            Type.Boolean({
              description: 'Forces the chat to be single step. Defaults to `false`.',
            }),
          ),
          response_format: Type.Optional(ResponseFormatSchema),
          safety_mode: Type.Optional(
            Type.Union([Type.Literal('CONTEXTUAL'), Type.Literal('STRICT'), Type.Literal('NONE')], {
              description:
                'Used to select the [safety instruction](https://docs.cohere.com/docs/safety-modes) inserted into the prompt. Defaults to `CONTEXTUAL`.\nWhen `NONE` is specified, the safety instruction will be omitted.\n\nSafety modes are not yet configurable in combination with `tools`, `tool_results` and `documents` parameters.\n\n**Note**: This parameter is only compatible newer Cohere models, starting with [Command R 08-2024](https://docs.cohere.com/docs/command-r#august-2024-release) and [Command R+ 08-2024](https://docs.cohere.com/docs/command-r-plus#august-2024-release).\n\n**Note**: [`command-r7b-12-2024`](https://docs.cohere.com/v2/docs/command-r7b) and newer models only support `"CONTEXTUAL"` and `"STRICT"` modes.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/generate',
    describeRoute({
      deprecated: true,
      summary: 'Generate',
      operationId: 'generate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenerationSchema)) },
            'application/stream+json': {
              schema: resolver(toStandardSchemaV1(GenerateStreamedResponseSchema)),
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
        '<Warning>\nThis API is marked as "Legacy" and is no longer maintained. Follow the [migration guide](https://docs.cohere.com/docs/migrating-from-cogenerate-to-cochat) to start using the Chat API.\n</Warning>\nGenerates realistic text conditioned on a given input.\n',
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-client-name': Type.Optional(Type.String()) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            prompt: Type.String({
              description:
                'The input text that serves as the starting point for generating the response.\nNote: The prompt will be pre-processed and modified before reaching the model.\n',
              examples: ['Please explain to me how LLMs work'],
              writeOnly: true,
            }),
            model: Type.Optional(
              Type.String({
                description:
                  'The identifier of the model to generate with. See the available [Cohere models](https://docs.cohere.com/docs/models).\nSmaller, "light" models are faster, while larger models will perform better. [Custom models](https://docs.cohere.com/docs/training-custom-models) can also be supplied with their full ID.',
                writeOnly: true,
              }),
            ),
            num_generations: Type.Optional(
              Type.Integer({
                description:
                  'The maximum number of generations that will be returned. Defaults to `1`, min value of `1`, max value of `5`.\n',
                writeOnly: true,
              }),
            ),
            stream: Type.Optional(
              Type.Boolean({
                description:
                  'When `true`, the response will be a JSON stream of events. Streaming is beneficial for user interfaces that render the contents of the response piece by piece, as it gets generated.\n\nThe final event will contain the complete response, and will contain an `is_finished` field set to `true`. The event will also contain a `finish_reason`, which can be one of the following:\n- `COMPLETE` - the model sent back a finished reply\n- `MAX_TOKENS` - the reply was cut off because the model reached the maximum number of tokens for its context length\n- `ERROR` - something went wrong when generating the reply\n- `ERROR_TOXIC` - the model generated a reply that was deemed toxic\n',
              }),
            ),
            max_tokens: Type.Optional(
              Type.Integer({
                description:
                  "The maximum number of tokens the model will generate as part of the response. Note: Setting a low value may result in incomplete generations.\n\nThis parameter is off by default, and if it's not specified, the model will continue generating until it emits an EOS completion token. See [BPE Tokens](/bpe-tokens-wiki) for more details.\n\nCan only be set to `0` if `return_likelihoods` is set to `ALL` to get the likelihood of the prompt.\n",
                writeOnly: true,
              }),
            ),
            truncate: Type.Optional(
              Type.Union([Type.Literal('NONE'), Type.Literal('START'), Type.Literal('END')], {
                description:
                  'One of `NONE|START|END` to specify how the API will handle inputs longer than the maximum token length.\n\nPassing `START` will discard the start of the input. `END` will discard the end of the input. In both cases, input is discarded until the remaining input is exactly the maximum input token length for the model.\n\nIf `NONE` is selected, when the input exceeds the maximum input token length an error will be returned.',
                writeOnly: true,
                default: 'END',
              }),
            ),
            temperature: Type.Optional(
              Type.Number({
                description:
                  'A non-negative float that tunes the degree of randomness in generation. Lower temperatures mean less random generations. See [Temperature](/temperature-wiki) for more details.\nDefaults to `0.75`, min value of `0.0`, max value of `5.0`.\n',
                writeOnly: true,
              }),
            ),
            seed: Type.Optional(
              Type.Integer({
                minimum: 0,
                maximum: 18446744073709552000,
                description:
                  'If specified, the backend will make a best effort to sample tokens\ndeterministically, such that repeated requests with the same\nseed and parameters should return the same result. However,\ndeterminism cannot be totally guaranteed.\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
              }),
            ),
            preset: Type.Optional(
              Type.String({
                description:
                  "Identifier of a custom preset. A preset is a combination of parameters, such as prompt, temperature etc. You can create presets in the [playground](https://dashboard.cohere.com/playground/generate).\nWhen a preset is specified, the `prompt` parameter becomes optional, and any included parameters will override the preset's parameters.\n",
                examples: ['my-preset-a58sbd'],
                writeOnly: true,
              }),
            ),
            end_sequences: Type.Optional(
              Type.Array(Type.String(), {
                description:
                  'The generated text will be cut at the beginning of the earliest occurrence of an end sequence. The sequence will be excluded from the text.',
                writeOnly: true,
              }),
            ),
            stop_sequences: Type.Optional(
              Type.Array(Type.String(), {
                description:
                  'The generated text will be cut at the end of the earliest occurrence of a stop sequence. The sequence will be included the text.',
                writeOnly: true,
              }),
            ),
            k: Type.Optional(
              Type.Integer({
                description:
                  'Ensures only the top `k` most likely tokens are considered for generation at each step.\nDefaults to `0`, min value of `0`, max value of `500`.\n',
                writeOnly: true,
              }),
            ),
            p: Type.Optional(
              Type.Number({
                description:
                  'Ensures that only the most likely tokens, with total probability mass of `p`, are considered for generation at each step. If both `k` and `p` are enabled, `p` acts after `k`.\nDefaults to `0.75`. min value of `0.01`, max value of `0.99`.\n',
                writeOnly: true,
              }),
            ),
            frequency_penalty: Type.Optional(
              Type.Number({
                description:
                  'Used to reduce repetitiveness of generated tokens. The higher the value, the stronger a penalty is applied to previously present tokens, proportional to how many times they have already appeared in the prompt or prior generation.\n\nUsing `frequency_penalty` in combination with `presence_penalty` is not supported on newer models.\n',
                writeOnly: true,
              }),
            ),
            presence_penalty: Type.Optional(
              Type.Number({
                description:
                  'Defaults to `0.0`, min value of `0.0`, max value of `1.0`.\n\nCan be used to reduce repetitiveness of generated tokens. Similar to `frequency_penalty`, except that this penalty is applied equally to all tokens that have already appeared, regardless of their exact frequencies.\n\nUsing `frequency_penalty` in combination with `presence_penalty` is not supported on newer models.\n',
                writeOnly: true,
              }),
            ),
            return_likelihoods: Type.Optional(
              Type.Union([Type.Literal('GENERATION'), Type.Literal('ALL'), Type.Literal('NONE')], {
                description:
                  'One of `GENERATION|NONE` to specify how and if the token likelihoods are returned with the response. Defaults to `NONE`.\n\nIf `GENERATION` is selected, the token likelihoods will only be provided for generated text.\n\nWARNING: `ALL` is deprecated, and will be removed in a future release.',
                default: 'NONE',
              }),
            ),
            raw_prompting: Type.Optional(
              Type.Boolean({
                description:
                  "When enabled, the user's prompt will be sent to the model without any pre-processing.",
              }),
            ),
          },
          { writeOnly: true },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/embed',
    describeRoute({
      summary: 'Embed API (v1)',
      operationId: 'embed',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Intersect([
                      EmbedFloatsResponseSchema,
                      Type.Object({ response_type: Type.Literal('embeddings_floats') }),
                    ]),
                    Type.Intersect([
                      EmbedByTypeResponseSchema,
                      Type.Object({ response_type: Type.Literal('embeddings_by_type') }),
                    ]),
                  ]),
                ),
              ),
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
        'This endpoint returns text and image embeddings. An embedding is a list of floating point numbers that captures semantic information about the content that it represents.\n\nEmbeddings can be used to create classifiers as well as empower semantic search. To learn more about embeddings, see the embedding page.\n\nIf you want to learn more how to use the embedding model, have a look at the [Semantic Search Guide](https://docs.cohere.com/docs/semantic-search).',
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-client-name': Type.Optional(Type.String()) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          texts: Type.Optional(
            Type.Array(Type.String({ writeOnly: true }), {
              minItems: 1,
              maxItems: 96,
              description:
                'An array of strings for the model to embed. Maximum number of texts per call is `96`.',
              writeOnly: true,
            }),
          ),
          images: Type.Optional(
            Type.Array(Type.String({ writeOnly: true }), {
              minItems: 1,
              description:
                'An array of image data URIs for the model to embed.\n\nThe image must be a valid [data URI](https://developer.mozilla.org/en-US/docs/Web/URI/Schemes/data). The image must be in either `image/jpeg`, `image/png`, `image/webp`, or `image/gif` format.\n\nImage embeddings are supported with Embed v3.0 and newer models.\n\nFor **Embed v3.x** models, the maximum number of images per call is `1`, and each image has a maximum size of `5MB`.\n\nFor **Embed v4.0 and newer** models, there is no limit on the number of images per call. The combined size of all images in the request must be at most `20MB`.',
            }),
          ),
          model: Type.Optional(
            Type.String({
              description:
                'ID of one of the available [Embedding models](https://docs.cohere.com/docs/cohere-embed).',
              writeOnly: true,
            }),
          ),
          input_type: Type.Optional(EmbedInputTypeSchema),
          embedding_types: Type.Optional(
            Type.Array(EmbeddingTypeSchema, {
              description:
                'Specifies the types of embeddings you want to get back. Not required and default is None, which returns the Embed Floats response type. Can be one or more of the following types.\n\n* `"float"`: Use this when you want to get back the default float embeddings. Supported with all Embed models.\n* `"int8"`: Use this when you want to get back signed int8 embeddings. Supported with Embed v3.0 and newer Embed models.\n* `"uint8"`: Use this when you want to get back unsigned int8 embeddings. Supported with Embed v3.0 and newer Embed models.\n* `"binary"`: Use this when you want to get back signed binary embeddings. Supported with Embed v3.0 and newer Embed models.\n* `"ubinary"`: Use this when you want to get back unsigned binary embeddings. Supported with Embed v3.0 and newer Embed models.',
              writeOnly: true,
            }),
          ),
          truncate: Type.Optional(
            Type.Union([Type.Literal('NONE'), Type.Literal('START'), Type.Literal('END')], {
              description:
                'One of `NONE|START|END` to specify how the API will handle inputs longer than the maximum token length.\n\nPassing `START` will discard the start of the input. `END` will discard the end of the input. In both cases, input is discarded until the remaining input is exactly the maximum input token length for the model.\n\nIf `NONE` is selected, when the input exceeds the maximum input token length an error will be returned.',
              writeOnly: true,
              default: 'END',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/embed-jobs',
    describeRoute({
      summary: 'List Embed Jobs',
      operationId: 'list-embed-jobs',
      tags: ['/embed-jobs'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListEmbedJobResponseSchema)),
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
        'The list embed job endpoint allows users to view all embed jobs history for that specific user.',
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-client-name': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/embed-jobs',
    describeRoute({
      summary: 'Create an Embed Job',
      operationId: 'create-embed-job',
      tags: ['/embed-jobs'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateEmbedJobResponseSchema)),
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
        'This API launches an async Embed job for a [Dataset](https://docs.cohere.com/docs/datasets) of type `embed-input`. The result of a completed embed job is new Dataset of type `embed-output`, which contains the original text entries and the corresponding embeddings.',
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-client-name': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(CreateEmbedJobRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/embed-jobs/:id',
    describeRoute({
      summary: 'Fetch an Embed Job',
      operationId: 'get-embed-job',
      tags: ['/embed-jobs'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EmbedJobSchema)) } },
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
      description: 'This API retrieves the details about an embed job started by the same user.',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-client-name': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/embed-jobs/:id/cancel',
    describeRoute({
      summary: 'Cancel an Embed Job',
      operationId: 'cancel-embed-job',
      tags: ['/embed-jobs'],
      responses: {
        '200': {
          description: 'OK',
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
        "This API allows users to cancel an active embed job. Once invoked, the embedding process will be terminated, and users will be charged for the embeddings processed up to the cancellation point. It's important to note that partial results will not be available to users after cancellation.",
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-client-name': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/rerank',
    describeRoute({
      summary: 'Rerank API (v1)',
      operationId: 'rerank',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(Type.String()),
                    results: Type.Array(
                      Type.Object({
                        document: Type.Optional(
                          Type.Object(
                            {
                              text: Type.String({
                                description: 'The text of the document to rerank',
                              }),
                            },
                            {
                              description:
                                'If `return_documents` is set as `false` this will return none, if `true` it will return the documents passed in',
                            },
                          ),
                        ),
                        index: Type.Integer({
                          description:
                            'Corresponds to the index in the original list of documents to which the ranked document belongs. (i.e. if the first value in the `results` object has an `index` value of 3, it means in the list of documents passed in, the document at `index=3` had the highest relevance)',
                        }),
                        relevance_score: Type.Number({
                          description:
                            'Relevance scores are normalized to be in the range `[0, 1]`. Scores close to `1` indicate a high relevance to the query, and scores closer to `0` indicate low relevance. It is not accurate to assume a score of 0.9 means the document is 2x more relevant than a document with a score of 0.45',
                        }),
                      }),
                      { description: 'An ordered list of ranked documents' },
                    ),
                    meta: Type.Optional(ApiMetaSchema),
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
      toStandardSchemaV1(Type.Object({ 'x-client-name': Type.Optional(Type.String()) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          model: Type.Optional(
            Type.String({
              description:
                'The identifier of one of the available [Rerank models](https://docs.cohere.com/docs/rerank).',
            }),
          ),
          query: Type.String({ description: 'The search query' }),
          documents: Type.Array(Type.Union([Type.String(), RerankDocumentSchema]), {
            description:
              'A list of document objects or strings to rerank.\nIf a document is provided the text fields is required and all other fields will be preserved in the response.\n\nThe total max chunks (length of documents * max_chunks_per_doc) must be less than 10000.\n\nWe recommend a maximum of 1,000 documents for optimal endpoint performance.',
          }),
          top_n: Type.Optional(
            Type.Integer({
              minimum: 1,
              description:
                'The number of most relevant documents or indices to return, defaults to the length of the documents',
            }),
          ),
          rank_fields: Type.Optional(
            Type.Array(Type.String(), {
              description:
                "If a JSON object is provided, you can specify which keys you would like to have considered for reranking. The model will rerank based on order of the fields passed in (i.e. rank_fields=['title','author','text'] will rerank using the values in title, author, text  sequentially. If the length of title, author, and text exceeds the context length of the model, the chunking will not re-consider earlier fields). If not provided, the model will use the default text field for ranking.",
            }),
          ),
          return_documents: Type.Optional(
            Type.Boolean({
              description:
                '- If false, returns results without the doc text - the api will return a list of {index, relevance score} where index is inferred from the list passed into the request.\n- If true, returns results with the doc text passed in - the api will return an ordered list of {index, text, relevance score} where index + text refers to the list passed into the request.',
              default: false,
            }),
          ),
          max_chunks_per_doc: Type.Optional(
            Type.Integer({
              description: 'The maximum number of chunks to produce internally from a document',
              default: 10,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/classify',
    describeRoute({
      deprecated: true,
      summary: 'Classify',
      operationId: 'classify',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.String(),
                    classifications: Type.Array(
                      Type.Object({
                        id: Type.String(),
                        input: Type.Optional(
                          Type.String({ description: 'The input text that was classified' }),
                        ),
                        prediction: Type.Optional(
                          Type.String({
                            description:
                              'The predicted label for the associated query (only filled for single-label models)',
                            deprecated: true,
                          }),
                        ),
                        predictions: Type.Array(Type.String(), {
                          description:
                            'An array containing the predicted labels for the associated query (only filled for single-label classification)',
                        }),
                        confidence: Type.Optional(
                          Type.Number({
                            description:
                              'The confidence score for the top predicted class (only filled for single-label classification)',
                            deprecated: true,
                          }),
                        ),
                        confidences: Type.Array(Type.Number(), {
                          description:
                            'An array containing the confidence scores of all the predictions in the same order',
                        }),
                        labels: Type.Record(
                          Type.String(),
                          Type.Object({ confidence: Type.Optional(Type.Number()) }),
                          {
                            description:
                              "A map containing each label and its confidence score according to the classifier. All the confidence scores add up to 1 for single-label classification. For multi-label classification the label confidences are independent of each other, so they don't have to sum up to 1.",
                          },
                        ),
                        classification_type: Type.Union(
                          [Type.Literal('single-label'), Type.Literal('multi-label')],
                          { description: 'The type of classification performed' },
                        ),
                      }),
                    ),
                    meta: Type.Optional(ApiMetaSchema),
                  }),
                ),
              ),
            },
          },
          headers: {
            'X-API-Warning': {
              schema: { type: 'string', 'x-fern-audiences': ['public'] },
              description: 'Warning description for incorrect usage of the API',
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
        "This endpoint makes a prediction about which label fits the specified text inputs best. To make a prediction, Classify uses the provided `examples` of text + label pairs as a reference.\nNote: [Fine-tuned models](https://docs.cohere.com/docs/classify-fine-tuning) trained on classification examples don't require the `examples` parameter to be passed in explicitly.",
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-client-name': Type.Optional(Type.String()) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          inputs: Type.Array(Type.String({ writeOnly: true }), {
            maxItems: 96,
            description:
              'A list of up to 96 texts to be classified. Each one must be a non-empty string.\nThere is, however, no consistent, universal limit to the length a particular input can be. We perform classification on the first `x` tokens of each input, and `x` varies depending on which underlying model is powering classification. The maximum token length for each model is listed in the "max tokens" column [here](https://docs.cohere.com/docs/models).\nNote: by default the `truncate` parameter is set to `END`, so tokens exceeding the limit will be automatically dropped. This behavior can be disabled by setting `truncate` to `NONE`, which will result in validation errors for longer texts.',
            writeOnly: true,
          }),
          examples: Type.Optional(
            Type.Array(ClassifyExampleSchema, {
              maxItems: 2500,
              description:
                'An array of examples to provide context to the model. Each example is a text string and its associated label/class. Each unique label requires at least 2 examples associated with it; the maximum number of examples is 2500, and each example has a maximum length of 512 tokens. The values should be structured as `{text: "...",label: "..."}`.\nNote: [Fine-tuned Models](https://docs.cohere.com/docs/classify-fine-tuning) trained on classification examples don\'t require the `examples` parameter to be passed in explicitly.',
              writeOnly: true,
            }),
          ),
          model: Type.Optional(
            Type.String({
              description:
                'ID of a [Fine-tuned](https://docs.cohere.com/v2/docs/classify-starting-the-training) Classify model',
              writeOnly: true,
            }),
          ),
          preset: Type.Optional(
            Type.String({
              description:
                "The ID of a custom playground preset. You can create presets in the [playground](https://dashboard.cohere.com/playground). If you use a preset, all other parameters become optional, and any included parameters will override the preset's parameters.",
              examples: ['my-preset-a58sbd'],
              deprecated: true,
              writeOnly: true,
            }),
          ),
          truncate: Type.Optional(
            Type.Union([Type.Literal('NONE'), Type.Literal('START'), Type.Literal('END')], {
              description:
                'One of `NONE|START|END` to specify how the API will handle inputs longer than the maximum token length.\nPassing `START` will discard the start of the input. `END` will discard the end of the input. In both cases, input is discarded until the remaining input is exactly the maximum input token length for the model.\nIf `NONE` is selected, when the input exceeds the maximum input token length an error will be returned.',
              writeOnly: true,
              default: 'END',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets',
    describeRoute({
      summary: 'List Datasets',
      operationId: 'list-datasets',
      description: 'List datasets that have been created.',
      tags: ['/datasets'],
      responses: {
        '200': {
          description: 'A successful response.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ datasets: Type.Optional(Type.Array(DatasetSchema)) }),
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
      'query',
      toStandardSchemaV1(
        Type.Object({
          datasetType: Type.Optional(Type.String()),
          before: Type.Optional(Type.String({ format: 'date-time' })),
          after: Type.Optional(Type.String({ format: 'date-time' })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          validationStatus: Type.Optional(DatasetValidationStatusSchema),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-client-name': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/datasets',
    describeRoute({
      summary: 'Create a Dataset',
      operationId: 'create-dataset',
      description:
        "Create a dataset by uploading a file. See ['Dataset Creation'](https://docs.cohere.com/docs/datasets#dataset-creation) for more information.",
      tags: ['/datasets'],
      responses: {
        '200': {
          description: 'A successful response.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(Type.String({ description: 'The dataset ID' })),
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
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String(),
          type: DatasetTypeSchema,
          keep_original_file: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          skip_malformed_input: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          keep_fields: Type.Optional(Type.Array(Type.String())),
          optional_fields: Type.Optional(Type.Array(Type.String())),
          text_separator: Type.Optional(Type.String()),
          csv_delimiter: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-client-name': Type.Optional(Type.String()) })),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          data: Type.String({ description: 'The file to upload' }),
          eval_data: Type.Optional(
            Type.String({ description: 'An optional evaluation file to upload' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets/usage',
    describeRoute({
      summary: 'Get Dataset Usage',
      operationId: 'get-dataset-usage',
      description:
        'View the dataset storage usage for your Organization. Each Organization can have up to 10GB of storage across all their users.',
      tags: ['/datasets'],
      responses: {
        '200': {
          description: 'A successful response.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    organization_usage: Type.Optional(
                      Type.Number({
                        description: 'The total number of bytes used by the organization.',
                      }),
                    ),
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
      'header',
      toStandardSchemaV1(Type.Object({ 'x-client-name': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets/:id',
    describeRoute({
      summary: 'Get a Dataset',
      operationId: 'get-dataset',
      description:
        "Retrieve a dataset by ID. See ['Datasets'](https://docs.cohere.com/docs/datasets) for more information.",
      tags: ['/datasets'],
      responses: {
        '200': {
          description: 'A successful response.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ dataset: DatasetSchema }))),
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
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^(?!usage$).*$' }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-client-name': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/datasets/:id',
    describeRoute({
      summary: 'Delete a Dataset',
      operationId: 'delete-dataset',
      description:
        'Delete a dataset by ID. Datasets are automatically deleted after 30 days, but they can also be deleted manually.',
      tags: ['/datasets'],
      responses: {
        '200': {
          description: 'A successful response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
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
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^(?!usage$).*$' }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-client-name': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/summarize',
    describeRoute({
      deprecated: true,
      summary: 'Summarize',
      operationId: 'summarize',
      responses: {
        '200': {
          description: 'OK',
          headers: { 'X-API-Warning': { $ref: '#/components/headers/ApiWarning' } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(Type.String({ description: 'Generated ID for the summary' })),
                    summary: Type.Optional(
                      Type.String({ description: 'Generated summary for the text' }),
                    ),
                    meta: Type.Optional(ApiMetaSchema),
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
        '<Warning>\nThis API is marked as "Legacy" and is no longer maintained. Follow the [migration guide](https://docs.cohere.com/docs/migrating-from-cogenerate-to-cochat) to start using the Chat API.\n</Warning>\nGenerates a summary in English for a given text.\n',
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-client-name': Type.Optional(Type.String()) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          text: Type.String({
            minLength: 250,
            maxLength: 50000,
            description:
              'The text to generate a summary for. Can be up to 100,000 characters long. Currently the only supported language is English.',
            writeOnly: true,
          }),
          length: Type.Optional(
            Type.Union([Type.Literal('short'), Type.Literal('medium'), Type.Literal('long')], {
              description:
                'One of `short`, `medium`, `long`, or `auto` defaults to `auto`. Indicates the approximate length of the summary. If `auto` is selected, the best option will be picked based on the input text.',
              writeOnly: true,
              default: 'medium',
            }),
          ),
          format: Type.Optional(
            Type.Union([Type.Literal('paragraph'), Type.Literal('bullets')], {
              description:
                'One of `paragraph`, `bullets`, or `auto`, defaults to `auto`. Indicates the style in which the summary will be delivered - in a free form paragraph or in bullet points. If `auto` is selected, the best option will be picked based on the input text.',
              writeOnly: true,
              default: 'paragraph',
            }),
          ),
          model: Type.Optional(
            Type.String({
              description:
                'The identifier of the model to generate the summary with. See the available [Cohere models](https://docs.cohere.com/docs/models). Smaller, "light" models are faster, while larger models will perform better.',
              writeOnly: true,
            }),
          ),
          extractiveness: Type.Optional(
            Type.Union([Type.Literal('low'), Type.Literal('medium'), Type.Literal('high')], {
              description:
                'One of `low`, `medium`, `high`, or `auto`, defaults to `auto`. Controls how close to the original text the summary is. `high` extractiveness summaries will lean towards reusing sentences verbatim, while `low` extractiveness summaries will tend to paraphrase more. If `auto` is selected, the best option will be picked based on the input text.',
              writeOnly: true,
              default: 'low',
            }),
          ),
          temperature: Type.Optional(
            Type.Number({
              minimum: 0,
              maximum: 5,
              description:
                'Ranges from 0 to 5. Controls the randomness of the output. Lower values tend to generate more “predictable” output, while higher values tend to generate more “creative” output. The sweet spot is typically between 0 and 1.',
              writeOnly: true,
              default: 0.3,
            }),
          ),
          additional_command: Type.Optional(
            Type.String({
              description:
                'A free-form instruction for modifying how the summaries get generated. Should complete the sentence "Generate a summary _". Eg. "focusing on the next steps" or "written by Yoda"',
              writeOnly: true,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tokenize',
    describeRoute({
      summary: 'Tokenize',
      operationId: 'tokenize',
      responses: {
        '200': {
          description: 'OK',
          headers: { 'X-API-Warning': { $ref: '#/components/headers/ApiWarning' } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    tokens: Type.Array(Type.Integer(), {
                      description: 'An array of tokens, where each token is an integer.',
                    }),
                    token_strings: Type.Array(Type.String()),
                    meta: Type.Optional(ApiMetaSchema),
                  }),
                ),
              ),
              examples: {
                Example: {
                  value: {
                    tokens: [34160, 974, 514, 34, 1420, 69],
                    token_strings: ['token', "ize'", ' me', '!', ' :', 'D'],
                    meta: { api_version: { version: '1' } },
                  },
                },
              },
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
        'This endpoint splits input text into smaller units called tokens using byte-pair encoding (BPE). To learn more about tokenization and byte pair encoding, see the tokens page.',
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-client-name': Type.Optional(Type.String()) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          text: Type.String({
            minLength: 1,
            maxLength: 65536,
            description:
              'The string to be tokenized, the minimum text length is 1 character, and the maximum text length is 65536 characters.',
          }),
          model: Type.String({
            description: 'The input will be tokenized by the tokenizer that is used by this model.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/detokenize',
    describeRoute({
      summary: 'Detokenize',
      operationId: 'detokenize',
      responses: {
        '200': {
          description: 'OK',
          headers: { 'X-API-Warning': { $ref: '#/components/headers/ApiWarning' } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    text: Type.String({ description: 'A string representing the list of tokens.' }),
                    meta: Type.Optional(ApiMetaSchema),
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
        'This endpoint takes tokens using byte-pair encoding and returns their text representation. To learn more about tokenization and byte pair encoding, see the tokens page.',
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-client-name': Type.Optional(Type.String()) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          tokens: Type.Array(Type.Integer(), {
            minItems: 1,
            maxItems: 65536,
            description: 'The list of tokens to be detokenized.',
            writeOnly: true,
          }),
          model: Type.String({
            description:
              'An optional parameter to provide the model name. This will ensure that the detokenization is done by the tokenizer used by that model.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/connectors',
    describeRoute({
      deprecated: true,
      summary: 'List Connectors',
      tags: ['/connectors'],
      operationId: 'list-connectors',
      description:
        "Returns a list of connectors ordered by descending creation date (newer first). See ['Managing your Connector'](https://docs.cohere.com/docs/managing-your-connector) for more information.",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListConnectorsResponseSchema)),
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
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '30',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-client-name': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connectors',
    describeRoute({
      deprecated: true,
      summary: 'Create a Connector',
      tags: ['/connectors'],
      operationId: 'create-connector',
      description:
        "Creates a new connector. The connector is tested during registration and will cancel registration when the test is unsuccessful. See ['Creating and Deploying a Connector'](https://docs.cohere.com/v1/docs/creating-and-deploying-a-connector) for more information.",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateConnectorResponseSchema)),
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
      toStandardSchemaV1(Type.Object({ 'x-client-name': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(CreateConnectorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/connectors/:id',
    describeRoute({
      deprecated: true,
      summary: 'Get a Connector',
      tags: ['/connectors'],
      description:
        "Retrieve a connector by ID. See ['Connectors'](https://docs.cohere.com/docs/connectors) for more information.",
      operationId: 'get-connector',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetConnectorResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-client-name': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/connectors/:id',
    describeRoute({
      deprecated: true,
      summary: 'Delete a Connector',
      tags: ['/connectors'],
      description:
        "Delete a connector by ID. See ['Connectors'](https://docs.cohere.com/docs/connectors) for more information.",
      operationId: 'delete-connector',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteConnectorResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-client-name': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/connectors/:id',
    describeRoute({
      deprecated: true,
      summary: 'Update a Connector',
      tags: ['/connectors'],
      operationId: 'update-connector',
      description:
        "Update a connector by ID. Omitted fields will not be updated. See ['Managing your Connector'](https://docs.cohere.com/docs/managing-your-connector) for more information.",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateConnectorResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-client-name': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(UpdateConnectorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connectors/:id/oauth/authorize',
    describeRoute({
      deprecated: true,
      summary: 'Authorize with oAuth',
      tags: ['/connectors'],
      description:
        "Authorize the connector with the given ID for the connector oauth app.  See ['Connector Authentication'](https://docs.cohere.com/docs/connector-authentication) for more information.",
      operationId: 'oAuthAuthorize-connector',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OAuthAuthorizeResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ after_token_redirect: Type.Optional(Type.String()) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-client-name': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/models/:model',
    describeRoute({
      summary: 'Get a Model',
      tags: ['/models'],
      operationId: 'get-model',
      description: 'Returns the details of a model, provided its name.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetModelResponseSchema)) },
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
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ model: Type.String({ examples: ['command-a-03-2025'] }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-client-name': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/models',
    describeRoute({
      summary: 'List Models',
      tags: ['/models'],
      operationId: 'list-models',
      description: 'Returns a list of models available for use.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListModelsResponseSchema)) },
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
      'query',
      toStandardSchemaV1(
        Type.Object({
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_token: Type.Optional(Type.String()),
          endpoint: Type.Optional(CompatibleEndpointSchema),
          default_only: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/check-api-key',
    describeRoute({
      summary: 'Check API key',
      operationId: 'checkAPIKey',
      description: 'Checks that the api key in the Authorization header is valid and active\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    valid: Type.Boolean(),
                    organization_id: Type.Optional(Type.String()),
                    owner_id: Type.Optional(Type.String()),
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
      'header',
      toStandardSchemaV1(Type.Object({ 'x-client-name': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/finetuning/finetuned-models',
    describeRoute({
      deprecated: true,
      summary: 'Lists fine-tuned models.',
      description: 'Returns a list of fine-tuned models that the user has access to.',
      operationId: 'ListFinetunedModels',
      responses: {
        '200': {
          description: 'A successful response.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListFinetunedModelsResponseSchema)),
              example: {
                finetuned_models: [
                  {
                    id: 'fee37446-7fc7-42f9-a026-c6ba2fcc422d',
                    name: 'chat-ft',
                    creator_id: '7a317d97-4d05-427d-9396-f31b9fb92c55',
                    organization_id: '6bdca3d5-3eae-4de0-ac34-786d8063b7ee',
                    settings: {
                      base_model: {
                        name: 'medium',
                        version: '14.2.0',
                        base_type: 'BASE_TYPE_CHAT',
                        strategy: 'STRATEGY_TFEW',
                      },
                      dataset_id: 'my-dataset-d701tr',
                      hyperparameters: {
                        early_stopping_patience: 6,
                        early_stopping_threshold: 0.01,
                        train_batch_size: 16,
                        train_epochs: 1,
                        learning_rate: 0.01,
                      },
                    },
                    status: 'STATUS_READY',
                    created_at: '2024-01-17T20:11:42.907112Z',
                    updated_at: '2024-01-17T20:31:06.464015Z',
                    completed_at: '2024-01-17T20:31:05.047066Z',
                  },
                  {
                    id: '9d927c5e-7598-4772-98b7-cdf2014e8874',
                    name: 'rerank-ft',
                    creator_id: '7a317d97-4d05-427d-9396-f31b9fb92c55',
                    organization_id: '6bdca3d5-3eae-4de0-ac34-786d8063b7ee',
                    settings: {
                      base_model: {
                        name: 'english',
                        version: '2.0.0',
                        base_type: 'BASE_TYPE_RERANK',
                        strategy: 'STRATEGY_VANILLA',
                      },
                      dataset_id: 'rerank-dataset-d820xf',
                    },
                    status: 'STATUS_READY',
                    created_at: '2024-01-17T20:17:16.997608Z',
                    updated_at: '2024-01-17T20:50:11.148769Z',
                    completed_at: '2024-01-17T20:42:55.821051Z',
                  },
                ],
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '500': {
          description: 'Internal Server Error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '503': {
          description: 'Status Service Unavailable',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      tags: ['/finetuning'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_token: Type.Optional(Type.String()),
          order_by: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-client-name': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/finetuning/finetuned-models',
    describeRoute({
      deprecated: true,
      summary: 'Trains and deploys a fine-tuned model.',
      description:
        'Creates a new fine-tuned model. The model will be trained on the dataset specified in the request body. The training process may take some time, and the model will be available once the training is complete.',
      operationId: 'CreateFinetunedModel',
      responses: {
        '200': {
          description: 'A successful response.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateFinetunedModelResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '500': {
          description: 'Internal Server Error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '503': {
          description: 'Status Service Unavailable',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      tags: ['/finetuning'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-client-name': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(FinetunedModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/finetuning/finetuned-models/:id',
    describeRoute({
      deprecated: true,
      summary: 'Returns a fine-tuned model by ID.',
      description: 'Retrieve a fine-tuned model by its ID.',
      operationId: 'GetFinetunedModel',
      responses: {
        '200': {
          description: 'A successful response.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetFinetunedModelResponseSchema)),
              example: {
                finetuned_model: {
                  id: 'fee37446-7fc7-42f9-a026-c6ba2fcc422d',
                  name: 'chat-ft',
                  creator_id: '7a317d97-4d05-427d-9396-f31b9fb92c55',
                  organization_id: '6bdca3d5-3eae-4de0-ac34-786d8063b7ee',
                  settings: {
                    base_model: {
                      name: 'medium',
                      version: '14.2.0',
                      base_type: 'BASE_TYPE_CHAT',
                      strategy: 'STRATEGY_TFEW',
                    },
                    dataset_id: 'my-dataset-d701tr',
                    hyperparameters: {
                      early_stopping_patience: 6,
                      early_stopping_threshold: 0.01,
                      train_batch_size: 16,
                      train_epochs: 1,
                      learning_rate: 0.01,
                    },
                  },
                  status: 'STATUS_READY',
                  created_at: '2024-01-17T20:11:42.907112Z',
                  updated_at: '2024-01-17T20:31:06.464015Z',
                  completed_at: '2024-01-17T20:31:05.047066Z',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '500': {
          description: 'Internal Server Error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '503': {
          description: 'Status Service Unavailable',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      tags: ['/finetuning'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-client-name': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/finetuning/finetuned-models/:id',
    describeRoute({
      deprecated: true,
      summary: 'Deletes a fine-tuned model.',
      description:
        'Deletes a fine-tuned model. The model will be removed from the system and will no longer be available for use.\nThis operation is irreversible.',
      operationId: 'DeleteFinetunedModel',
      responses: {
        '200': {
          description: 'A successful response.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteFinetunedModelResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '500': {
          description: 'Internal Server Error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '503': {
          description: 'Status Service Unavailable',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      tags: ['/finetuning'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-client-name': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/finetuning/finetuned-models/:id',
    describeRoute({
      deprecated: true,
      summary: 'Updates a fine-tuned model.',
      description:
        'Updates the fine-tuned model with the given ID. The model will be updated with the new settings and name provided in the request body.',
      operationId: 'UpdateFinetunedModel',
      responses: {
        '200': {
          description: 'A successful response.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateFinetunedModelResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '500': {
          description: 'Internal Server Error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '503': {
          description: 'Status Service Unavailable',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      tags: ['/finetuning'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-client-name': Type.Optional(Type.String()) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({ description: 'FinetunedModel name (e.g. `foobar`).' }),
          creator_id: Type.Optional(
            Type.String({ description: 'User ID of the creator.', readOnly: true }),
          ),
          organization_id: Type.Optional(
            Type.String({ description: 'Organization ID.', readOnly: true }),
          ),
          settings: SettingsSchema,
          status: Type.Optional(StatusSchema),
          created_at: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'Creation timestamp.',
              readOnly: true,
            }),
          ),
          updated_at: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'Latest update timestamp.',
              readOnly: true,
            }),
          ),
          completed_at: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'Timestamp for the completed fine-tuning.',
              readOnly: true,
            }),
          ),
          last_used: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'Deprecated: Timestamp for the latest request to this fine-tuned model.',
              readOnly: true,
            }),
          ),
          finetuned_model: Type.Unknown(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/finetuning/finetuned-models/:finetuned_model_id/events',
    describeRoute({
      deprecated: true,
      summary: 'Fetch history of statuses for a fine-tuned model.',
      description:
        'Returns a list of events that occurred during the life-cycle of the fine-tuned model.\nThe events are ordered by creation time, with the most recent event first.\nThe list can be paginated using `page_size` and `page_token` parameters.',
      operationId: 'ListEvents',
      responses: {
        '200': {
          description: 'A successful response.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListEventsResponseSchema)),
              example: {
                events: [
                  {
                    user_id: '7a317d97-4d05-427d-9396-f31b9fb92c55',
                    status: 'STATUS_QUEUED',
                    created_at: '2024-01-17T20:11:45.267960Z',
                  },
                  {
                    user_id: '7a317d97-4d05-427d-9396-f31b9fb92c55',
                    status: 'STATUS_FINETUNING',
                    created_at: '2024-01-17T20:11:46.000862Z',
                  },
                  {
                    user_id: '7a317d97-4d05-427d-9396-f31b9fb92c55',
                    status: 'STATUS_DEPLOYING_API',
                    created_at: '2024-01-17T20:31:05.047066Z',
                  },
                  { status: 'STATUS_READY', created_at: '2024-01-17T20:31:06.988655Z' },
                ],
                total_size: 5,
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '500': {
          description: 'Internal Server Error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '503': {
          description: 'Status Service Unavailable',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      tags: ['/finetuning'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ finetuned_model_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_token: Type.Optional(Type.String()),
          order_by: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-client-name': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/finetuning/finetuned-models/:finetuned_model_id/training-step-metrics',
    describeRoute({
      deprecated: true,
      summary: 'Retrieve training metrics for fine-tuned models.',
      description:
        'Returns a list of metrics measured during the training of a fine-tuned model.\nThe metrics are ordered by step number, with the most recent step first.\nThe list can be paginated using `page_size` and `page_token` parameters.',
      operationId: 'ListTrainingStepMetrics',
      responses: {
        '200': {
          description: 'A successful response.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListTrainingStepMetricsResponseSchema)),
              example: {
                step_metrics: [
                  {
                    created_at: '2024-01-17T20:24:26.952802658Z',
                    metrics: {
                      accuracy: 0.4557601809501648,
                      cross_entropy: 4.264331340789795,
                      generation_accuracy: 0.4557601809501648,
                      generation_cross_entropy: 4.264331340789795,
                      step: 0,
                    },
                  },
                  {
                    created_at: '2024-01-17T20:25:19.331940174Z',
                    step_number: 9,
                    metrics: {
                      accuracy: 0.7393720149993896,
                      cross_entropy: 0.7702581286430359,
                      generation_accuracy: 0.7393720149993896,
                      generation_cross_entropy: 0.7702581286430359,
                      step: 9,
                    },
                  },
                ],
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '500': {
          description: 'Internal Server Error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '503': {
          description: 'Status Service Unavailable',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      tags: ['/finetuning'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ finetuned_model_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-client-name': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
