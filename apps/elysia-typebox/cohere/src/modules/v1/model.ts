import { t, type UnwrapSchema } from 'elysia'
import {
  ApiMetaSchema,
  ChatConnectorSchema,
  ChatDocumentSchema,
  ClassifyExampleSchema,
  DatasetSchema,
  EmbedByTypeResponseSchema,
  EmbedFloatsResponseSchema,
  EmbedInputTypeSchema,
  EmbeddingTypeSchema,
  MessageSchema,
  NonStreamedChatResponseSchema,
  RerankDocumentSchema,
  ResponseFormatSchema,
  SettingsSchema,
  StatusSchema,
  StreamedChatResponseSchema,
  ToolSchema,
  ToolResultSchema,
} from '../../components/schemas'

export const V1Model = {
  chatHeaders: t.Object({
    'x-client-name': t.Optional(t.String()),
    accepts: t.Optional(t.Literal('text/event-stream')),
  }),
  chatBody: t.Object({
    message: t.String({
      description:
        'Text input for the model to respond to.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
    }),
    model: t.Optional(
      t.String({
        description:
          'The name of a compatible [Cohere model](https://docs.cohere.com/docs/models) or the ID of a [fine-tuned](https://docs.cohere.com/docs/chat-fine-tuning) model.\n\nCompatible Deployments: Cohere Platform, Private Deployments\n',
      }),
    ),
    stream: t.Optional(
      t.Boolean({
        description:
          'Defaults to `false`.\n\nWhen `true`, the response will be a JSON stream of events. The final event will contain the complete response, and will have an `event_type` of `"stream-end"`.\n\nStreaming is beneficial for user interfaces that render the contents of the response piece by piece, as it gets generated.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
      }),
    ),
    preamble: t.Optional(
      t.String({
        description:
          "When specified, the default Cohere preamble will be replaced with the provided one. Preambles are a part of the prompt used to adjust the model's overall behavior and conversation style, and use the `SYSTEM` role.\n\nThe `SYSTEM` role is also used for the contents of the optional `chat_history=` parameter. When used with the `chat_history=` parameter it adds content throughout a conversation. Conversely, when used with the `preamble=` parameter it adds content at the start of the conversation only.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n",
      }),
    ),
    chat_history: t.Optional(
      t.Array(MessageSchema, {
        minItems: 0,
        description:
          "A list of previous messages between the user and the model, giving the model conversational context for responding to the user's `message`.\n\nEach item represents a single message in the chat history, excluding the current user turn. It has two properties: `role` and `message`. The `role` identifies the sender (`CHATBOT`, `SYSTEM`, or `USER`), while the `message` contains the text content.\n\nThe chat_history parameter should not be used for `SYSTEM` messages in most cases. Instead, to add a `SYSTEM` role message at the beginning of a conversation, the `preamble` parameter should be used.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n",
      }),
    ),
    conversation_id: t.Optional(
      t.String({
        description:
          'An alternative to `chat_history`.\n\nProviding a `conversation_id` creates or resumes a persisted conversation with the specified ID. The ID can be any non empty string.\n\nCompatible Deployments: Cohere Platform\n',
      }),
    ),
    prompt_truncation: t.Optional(
      t.UnionEnum(['OFF', 'AUTO', 'AUTO_PRESERVE_ORDER'], {
        description:
          'Defaults to `AUTO` when `connectors` are specified and `OFF` in all other cases.\n\nDictates how the prompt will be constructed.\n\nWith `prompt_truncation` set to "AUTO", some elements from `chat_history` and `documents` will be dropped in an attempt to construct a prompt that fits within the model\'s context length limit. During this process the order of the documents and chat history will be changed and ranked by relevance.\n\nWith `prompt_truncation` set to "AUTO_PRESERVE_ORDER", some elements from `chat_history` and `documents` will be dropped in an attempt to construct a prompt that fits within the model\'s context length limit. During this process the order of the documents and chat history will be preserved as they are inputted into the API.\n\nWith `prompt_truncation` set to "OFF", no elements will be dropped. If the sum of the inputs exceeds the model\'s context length limit, a `TooManyTokens` error will be returned.\n\nCompatible Deployments:\n - AUTO: Cohere Platform Only\n - AUTO_PRESERVE_ORDER: Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
        default: undefined,
      }),
    ),
    connectors: t.Optional(
      t.Array(ChatConnectorSchema, {
        minItems: 0,
        description:
          'Accepts `{"id": "web-search"}`, and/or the `"id"` for a custom [connector](https://docs.cohere.com/docs/connectors), if you\'ve [created](https://docs.cohere.com/v1/docs/creating-and-deploying-a-connector) one.\n\nWhen specified, the model\'s reply will be enriched with information found by querying each of the connectors (RAG).\n\nCompatible Deployments: Cohere Platform\n',
        deprecated: true,
      }),
    ),
    search_queries_only: t.Optional(
      t.Boolean({
        description:
          "Defaults to `false`.\n\nWhen `true`, the response will only contain a list of generated search queries, but no search will take place, and no reply from the model to the user's `message` will be generated.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n",
        deprecated: true,
      }),
    ),
    documents: t.Optional(
      t.Array(ChatDocumentSchema, {
        description:
          'A list of relevant documents that the model can cite to generate a more accurate reply. Each document is a string-string dictionary.\n\nExample:\n```\n[\n  { "title": "Tall penguins", "text": "Emperor penguins are the tallest." },\n  { "title": "Penguin habitats", "text": "Emperor penguins only live in Antarctica." },\n]\n```\n\nKeys and values from each document will be serialized to a string and passed to the model. The resulting generation will include citations that reference some of these documents.\n\nSome suggested keys are "text", "author", and "date". For better generation quality, it is recommended to keep the total word count of the strings in the dictionary to under 300 words.\n\nAn `id` field (string) can be optionally supplied to identify the document in the citations. This field will not be passed to the model.\n\nAn `_excludes` field (array of strings) can be optionally supplied to omit some key-value pairs from being shown to the model. The omitted fields will still show up in the citation object. The "_excludes" field will not be passed to the model.\n\nSee [\'Document Mode\'](https://docs.cohere.com/docs/retrieval-augmented-generation-rag#document-mode) in the guide for more information.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
      }),
    ),
    citation_quality: t.Optional(
      t.UnionEnum(['ENABLED', 'DISABLED', 'FAST', 'ACCURATE', 'OFF'], {
        description:
          'Defaults to `"enabled"`.\nCitations are enabled by default for models that support it, but can be turned off by setting `"type": "disabled"`.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
        default: undefined,
      }),
    ),
    temperature: t.Optional(
      t.Number({
        format: 'float',
        minimum: 0,
        maximum: 1,
        description:
          'Defaults to `0.3`.\n\nA non-negative float that tunes the degree of randomness in generation. Lower temperatures mean less random generations, and higher temperatures mean more random generations.\n\nRandomness can be further maximized by increasing the  value of the `p` parameter.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
      }),
    ),
    max_tokens: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The maximum number of tokens the model will generate as part of the response. Note: Setting a low value may result in incomplete generations.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
        writeOnly: true,
      }),
    ),
    max_input_tokens: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The maximum number of input tokens to send to the model. If not specified, `max_input_tokens` is the model's context length limit minus a small buffer.\n\nInput will be truncated according to the `prompt_truncation` parameter.\n\nCompatible Deployments: Cohere Platform\n",
        writeOnly: true,
      }),
    ),
    k: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 500,
        description:
          'Ensures only the top `k` most likely tokens are considered for generation at each step.\nDefaults to `0`, min value of `0`, max value of `500`.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
        default: 0,
        writeOnly: true,
      }),
    ),
    p: t.Optional(
      t.Number({
        minimum: 0.01,
        maximum: 0.99,
        description:
          'Ensures that only the most likely tokens, with total probability mass of `p`, are considered for generation at each step. If both `k` and `p` are enabled, `p` acts after `k`.\nDefaults to `0.75`. min value of `0.01`, max value of `0.99`.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
        default: 0.75,
        writeOnly: true,
      }),
    ),
    seed: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 18446744073709552000,
        description:
          'If specified, the backend will make a best effort to sample tokens\ndeterministically, such that repeated requests with the same\nseed and parameters should return the same result. However,\ndeterminism cannot be totally guaranteed.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
      }),
    ),
    stop_sequences: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of up to 5 strings that the model will use to stop generation. If the model generates a string that matches any of the strings in the list, it will stop generating tokens and return the generated text up to that point not including the stop sequence.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
        writeOnly: true,
      }),
    ),
    frequency_penalty: t.Optional(
      t.Number({
        description:
          'Defaults to `0.0`, min value of `0.0`, max value of `1.0`.\n\nUsed to reduce repetitiveness of generated tokens. The higher the value, the stronger a penalty is applied to previously present tokens, proportional to how many times they have already appeared in the prompt or prior generation.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
        writeOnly: true,
      }),
    ),
    presence_penalty: t.Optional(
      t.Number({
        description:
          'Defaults to `0.0`, min value of `0.0`, max value of `1.0`.\n\nUsed to reduce repetitiveness of generated tokens. Similar to `frequency_penalty`, except that this penalty is applied equally to all tokens that have already appeared, regardless of their exact frequencies.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
        writeOnly: true,
      }),
    ),
    raw_prompting: t.Optional(
      t.Boolean({
        description:
          "When enabled, the user's prompt will be sent to the model without\nany pre-processing.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n",
      }),
    ),
    tools: t.Optional(
      t.Array(ToolSchema, {
        minItems: 0,
        description:
          'A list of available tools (functions) that the model may suggest invoking before producing a text response.\n\nWhen `tools` is passed (without `tool_results`), the `text` field in the response will be `""` and the `tool_calls` field in the response will be populated with a list of tool calls that need to be made. If no calls need to be made, the `tool_calls` array will be empty.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
      }),
    ),
    tool_results: t.Optional(
      t.Array(ToolResultSchema, {
        minItems: 0,
        description:
          'A list of results from invoking tools recommended by the model in the previous chat turn. Results are used to produce a text response and will be referenced in citations. When using `tool_results`, `tools` must be passed as well.\nEach tool_result contains information about how it was invoked, as well as a list of outputs in the form of dictionaries.\n\n**Note**: `outputs` must be a list of objects. If your tool returns a single object (eg `{"status": 200}`), make sure to wrap it in a list.\n```\ntool_results = [\n  {\n    "call": {\n      "name": <tool name>,\n      "parameters": {\n        <param name>: <param value>\n      }\n    },\n    "outputs": [{\n      <key>: <value>\n    }]\n  },\n  ...\n]\n```\n**Note**: Chat calls with `tool_results` should not be included in the Chat history to avoid duplication of the message text.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
      }),
    ),
    force_single_step: t.Optional(
      t.Boolean({ description: 'Forces the chat to be single step. Defaults to `false`.' }),
    ),
    response_format: t.Optional(ResponseFormatSchema),
    safety_mode: t.Optional(
      t.UnionEnum(['CONTEXTUAL', 'STRICT', 'NONE'], {
        description:
          'Used to select the [safety instruction](https://docs.cohere.com/docs/safety-modes) inserted into the prompt. Defaults to `CONTEXTUAL`.\nWhen `NONE` is specified, the safety instruction will be omitted.\n\nSafety modes are not yet configurable in combination with `tools`, `tool_results` and `documents` parameters.\n\n**Note**: This parameter is only compatible newer Cohere models, starting with [Command R 08-2024](https://docs.cohere.com/docs/command-r#august-2024-release) and [Command R+ 08-2024](https://docs.cohere.com/docs/command-r-plus#august-2024-release).\n\n**Note**: [`command-r7b-12-2024`](https://docs.cohere.com/v2/docs/command-r7b) and newer models only support `"CONTEXTUAL"` and `"STRICT"` modes.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
        default: undefined,
      }),
    ),
  }),
  chatResponse200: t.Union([NonStreamedChatResponseSchema, StreamedChatResponseSchema]),
  chatResponse400: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  chatResponse401: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  chatResponse403: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  chatResponse404: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  chatResponse422: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  chatResponse429: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  chatResponse498: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  chatResponse499: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  chatResponse500: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  chatResponse501: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  chatResponse503: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  chatResponse504: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  generateHeaders: t.Object({ 'x-client-name': t.Optional(t.String()) }),
  generateBody: t.Object(
    {
      prompt: t.String({
        example: 'Please explain to me how LLMs work',
        description:
          'The input text that serves as the starting point for generating the response.\nNote: The prompt will be pre-processed and modified before reaching the model.\n',
        writeOnly: true,
      }),
      model: t.Optional(
        t.String({
          description:
            'The identifier of the model to generate with. See the available [Cohere models](https://docs.cohere.com/docs/models).\nSmaller, "light" models are faster, while larger models will perform better. [Custom models](https://docs.cohere.com/docs/training-custom-models) can also be supplied with their full ID.',
          writeOnly: true,
        }),
      ),
      num_generations: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The maximum number of generations that will be returned. Defaults to `1`, min value of `1`, max value of `5`.\n',
          writeOnly: true,
        }),
      ),
      stream: t.Optional(
        t.Boolean({
          description:
            'When `true`, the response will be a JSON stream of events. Streaming is beneficial for user interfaces that render the contents of the response piece by piece, as it gets generated.\n\nThe final event will contain the complete response, and will contain an `is_finished` field set to `true`. The event will also contain a `finish_reason`, which can be one of the following:\n- `COMPLETE` - the model sent back a finished reply\n- `MAX_TOKENS` - the reply was cut off because the model reached the maximum number of tokens for its context length\n- `ERROR` - something went wrong when generating the reply\n- `ERROR_TOXIC` - the model generated a reply that was deemed toxic\n',
        }),
      ),
      max_tokens: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            "The maximum number of tokens the model will generate as part of the response. Note: Setting a low value may result in incomplete generations.\n\nThis parameter is off by default, and if it's not specified, the model will continue generating until it emits an EOS completion token. See [BPE Tokens](/bpe-tokens-wiki) for more details.\n\nCan only be set to `0` if `return_likelihoods` is set to `ALL` to get the likelihood of the prompt.\n",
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
      temperature: t.Optional(
        t.Number({
          description:
            'A non-negative float that tunes the degree of randomness in generation. Lower temperatures mean less random generations. See [Temperature](/temperature-wiki) for more details.\nDefaults to `0.75`, min value of `0.0`, max value of `5.0`.\n',
          writeOnly: true,
        }),
      ),
      seed: t.Optional(
        t.Integer({
          minimum: 0,
          maximum: 18446744073709552000,
          description:
            'If specified, the backend will make a best effort to sample tokens\ndeterministically, such that repeated requests with the same\nseed and parameters should return the same result. However,\ndeterminism cannot be totally guaranteed.\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
        }),
      ),
      preset: t.Optional(
        t.String({
          example: 'my-preset-a58sbd',
          description:
            "Identifier of a custom preset. A preset is a combination of parameters, such as prompt, temperature etc. You can create presets in the [playground](https://dashboard.cohere.com/playground/generate).\nWhen a preset is specified, the `prompt` parameter becomes optional, and any included parameters will override the preset's parameters.\n",
          writeOnly: true,
        }),
      ),
      end_sequences: t.Optional(
        t.Array(t.String(), {
          description:
            'The generated text will be cut at the beginning of the earliest occurrence of an end sequence. The sequence will be excluded from the text.',
          writeOnly: true,
        }),
      ),
      stop_sequences: t.Optional(
        t.Array(t.String(), {
          description:
            'The generated text will be cut at the end of the earliest occurrence of a stop sequence. The sequence will be included the text.',
          writeOnly: true,
        }),
      ),
      k: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Ensures only the top `k` most likely tokens are considered for generation at each step.\nDefaults to `0`, min value of `0`, max value of `500`.\n',
          writeOnly: true,
        }),
      ),
      p: t.Optional(
        t.Number({
          description:
            'Ensures that only the most likely tokens, with total probability mass of `p`, are considered for generation at each step. If both `k` and `p` are enabled, `p` acts after `k`.\nDefaults to `0.75`. min value of `0.01`, max value of `0.99`.\n',
          writeOnly: true,
        }),
      ),
      frequency_penalty: t.Optional(
        t.Number({
          description:
            'Used to reduce repetitiveness of generated tokens. The higher the value, the stronger a penalty is applied to previously present tokens, proportional to how many times they have already appeared in the prompt or prior generation.\n\nUsing `frequency_penalty` in combination with `presence_penalty` is not supported on newer models.\n',
          writeOnly: true,
        }),
      ),
      presence_penalty: t.Optional(
        t.Number({
          description:
            'Defaults to `0.0`, min value of `0.0`, max value of `1.0`.\n\nCan be used to reduce repetitiveness of generated tokens. Similar to `frequency_penalty`, except that this penalty is applied equally to all tokens that have already appeared, regardless of their exact frequencies.\n\nUsing `frequency_penalty` in combination with `presence_penalty` is not supported on newer models.\n',
          writeOnly: true,
        }),
      ),
      return_likelihoods: t.Optional(
        t.UnionEnum(['GENERATION', 'ALL', 'NONE'], {
          description:
            'One of `GENERATION|NONE` to specify how and if the token likelihoods are returned with the response. Defaults to `NONE`.\n\nIf `GENERATION` is selected, the token likelihoods will only be provided for generated text.\n\nWARNING: `ALL` is deprecated, and will be removed in a future release.',
          default: 'NONE',
        }),
      ),
      raw_prompting: t.Optional(
        t.Boolean({
          description:
            "When enabled, the user's prompt will be sent to the model without any pre-processing.",
        }),
      ),
    },
    { writeOnly: true },
  ),
  generateResponse400: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  generateResponse401: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  generateResponse403: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  generateResponse404: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  generateResponse422: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  generateResponse429: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  generateResponse498: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  generateResponse499: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  generateResponse500: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  generateResponse501: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  generateResponse503: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  generateResponse504: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  embedHeaders: t.Object({ 'x-client-name': t.Optional(t.String()) }),
  embedBody: t.Object({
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
    model: t.Optional(
      t.String({
        description:
          'ID of one of the available [Embedding models](https://docs.cohere.com/docs/cohere-embed).',
        writeOnly: true,
      }),
    ),
    input_type: t.Optional(EmbedInputTypeSchema),
    embedding_types: t.Optional(
      t.Array(EmbeddingTypeSchema, {
        description:
          'Specifies the types of embeddings you want to get back. Not required and default is None, which returns the Embed Floats response type. Can be one or more of the following types.\n\n* `"float"`: Use this when you want to get back the default float embeddings. Supported with all Embed models.\n* `"int8"`: Use this when you want to get back signed int8 embeddings. Supported with Embed v3.0 and newer Embed models.\n* `"uint8"`: Use this when you want to get back unsigned int8 embeddings. Supported with Embed v3.0 and newer Embed models.\n* `"binary"`: Use this when you want to get back signed binary embeddings. Supported with Embed v3.0 and newer Embed models.\n* `"ubinary"`: Use this when you want to get back unsigned binary embeddings. Supported with Embed v3.0 and newer Embed models.',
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
  }),
  embedResponse200: t.Union([EmbedFloatsResponseSchema, EmbedByTypeResponseSchema]),
  embedResponse400: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  embedResponse401: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  embedResponse403: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  embedResponse404: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  embedResponse422: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  embedResponse429: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  embedResponse498: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  embedResponse499: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  embedResponse500: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  embedResponse501: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  embedResponse503: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  embedResponse504: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  listEmbedJobsHeaders: t.Object({ 'x-client-name': t.Optional(t.String()) }),
  listEmbedJobsResponse400: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  listEmbedJobsResponse401: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  listEmbedJobsResponse403: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  listEmbedJobsResponse404: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  listEmbedJobsResponse422: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  listEmbedJobsResponse429: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  listEmbedJobsResponse498: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  listEmbedJobsResponse499: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  listEmbedJobsResponse500: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  listEmbedJobsResponse501: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  listEmbedJobsResponse503: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  listEmbedJobsResponse504: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createEmbedJobHeaders: t.Object({ 'x-client-name': t.Optional(t.String()) }),
  createEmbedJobResponse400: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createEmbedJobResponse401: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createEmbedJobResponse403: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createEmbedJobResponse404: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createEmbedJobResponse422: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createEmbedJobResponse429: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createEmbedJobResponse498: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createEmbedJobResponse499: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createEmbedJobResponse500: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createEmbedJobResponse501: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createEmbedJobResponse503: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createEmbedJobResponse504: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  getEmbedJobParams: t.Object({ id: t.String() }),
  getEmbedJobHeaders: t.Object({ 'x-client-name': t.Optional(t.String()) }),
  getEmbedJobResponse400: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  getEmbedJobResponse401: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  getEmbedJobResponse403: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  getEmbedJobResponse404: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  getEmbedJobResponse422: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  getEmbedJobResponse429: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  getEmbedJobResponse498: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  getEmbedJobResponse499: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  getEmbedJobResponse500: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  getEmbedJobResponse501: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  getEmbedJobResponse503: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  getEmbedJobResponse504: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  cancelEmbedJobParams: t.Object({ id: t.String() }),
  cancelEmbedJobHeaders: t.Object({ 'x-client-name': t.Optional(t.String()) }),
  cancelEmbedJobResponse400: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  cancelEmbedJobResponse401: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  cancelEmbedJobResponse403: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  cancelEmbedJobResponse404: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  cancelEmbedJobResponse422: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  cancelEmbedJobResponse429: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  cancelEmbedJobResponse498: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  cancelEmbedJobResponse499: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  cancelEmbedJobResponse500: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  cancelEmbedJobResponse501: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  cancelEmbedJobResponse503: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  cancelEmbedJobResponse504: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  rerankHeaders: t.Object({ 'x-client-name': t.Optional(t.String()) }),
  rerankBody: t.Object({
    model: t.Optional(
      t.String({
        description:
          'The identifier of one of the available [Rerank models](https://docs.cohere.com/docs/rerank).',
      }),
    ),
    query: t.String({ description: 'The search query' }),
    documents: t.Array(t.Union([t.String(), RerankDocumentSchema]), {
      description:
        'A list of document objects or strings to rerank.\nIf a document is provided the text fields is required and all other fields will be preserved in the response.\n\nThe total max chunks (length of documents * max_chunks_per_doc) must be less than 10000.\n\nWe recommend a maximum of 1,000 documents for optimal endpoint performance.',
    }),
    top_n: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'The number of most relevant documents or indices to return, defaults to the length of the documents',
      }),
    ),
    rank_fields: t.Optional(
      t.Array(t.String(), {
        description:
          "If a JSON object is provided, you can specify which keys you would like to have considered for reranking. The model will rerank based on order of the fields passed in (i.e. rank_fields=['title','author','text'] will rerank using the values in title, author, text  sequentially. If the length of title, author, and text exceeds the context length of the model, the chunking will not re-consider earlier fields). If not provided, the model will use the default text field for ranking.",
      }),
    ),
    return_documents: t.Optional(
      t.Boolean({
        description:
          '- If false, returns results without the doc text - the api will return a list of {index, relevance score} where index is inferred from the list passed into the request.\n- If true, returns results with the doc text passed in - the api will return an ordered list of {index, text, relevance score} where index + text refers to the list passed into the request.',
        default: false,
      }),
    ),
    max_chunks_per_doc: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The maximum number of chunks to produce internally from a document',
        default: 10,
      }),
    ),
  }),
  rerankResponse200: t.Object({
    id: t.Optional(t.String()),
    results: t.Array(
      t.Object({
        document: t.Optional(
          t.Object(
            { text: t.String({ description: 'The text of the document to rerank' }) },
            {
              description:
                'If `return_documents` is set as `false` this will return none, if `true` it will return the documents passed in',
            },
          ),
        ),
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
      }),
      { description: 'An ordered list of ranked documents' },
    ),
    meta: t.Optional(ApiMetaSchema),
  }),
  rerankResponse400: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  rerankResponse401: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  rerankResponse403: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  rerankResponse404: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  rerankResponse422: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  rerankResponse429: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  rerankResponse498: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  rerankResponse499: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  rerankResponse500: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  rerankResponse501: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  rerankResponse503: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  rerankResponse504: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  classifyHeaders: t.Object({ 'x-client-name': t.Optional(t.String()) }),
  classifyBody: t.Object({
    inputs: t.Array(t.String({ writeOnly: true }), {
      maxItems: 96,
      description:
        'A list of up to 96 texts to be classified. Each one must be a non-empty string.\nThere is, however, no consistent, universal limit to the length a particular input can be. We perform classification on the first `x` tokens of each input, and `x` varies depending on which underlying model is powering classification. The maximum token length for each model is listed in the "max tokens" column [here](https://docs.cohere.com/docs/models).\nNote: by default the `truncate` parameter is set to `END`, so tokens exceeding the limit will be automatically dropped. This behavior can be disabled by setting `truncate` to `NONE`, which will result in validation errors for longer texts.',
      writeOnly: true,
    }),
    examples: t.Optional(
      t.Array(ClassifyExampleSchema, {
        maxItems: 2500,
        description:
          'An array of examples to provide context to the model. Each example is a text string and its associated label/class. Each unique label requires at least 2 examples associated with it; the maximum number of examples is 2500, and each example has a maximum length of 512 tokens. The values should be structured as `{text: "...",label: "..."}`.\nNote: [Fine-tuned Models](https://docs.cohere.com/docs/classify-fine-tuning) trained on classification examples don\'t require the `examples` parameter to be passed in explicitly.',
        writeOnly: true,
      }),
    ),
    model: t.Optional(
      t.String({
        description:
          'ID of a [Fine-tuned](https://docs.cohere.com/v2/docs/classify-starting-the-training) Classify model',
        writeOnly: true,
      }),
    ),
    preset: t.Optional(
      t.String({
        example: 'my-preset-a58sbd',
        description:
          "The ID of a custom playground preset. You can create presets in the [playground](https://dashboard.cohere.com/playground). If you use a preset, all other parameters become optional, and any included parameters will override the preset's parameters.",
        writeOnly: true,
        deprecated: true,
      }),
    ),
    truncate: t.Optional(
      t.UnionEnum(['NONE', 'START', 'END'], {
        description:
          'One of `NONE|START|END` to specify how the API will handle inputs longer than the maximum token length.\nPassing `START` will discard the start of the input. `END` will discard the end of the input. In both cases, input is discarded until the remaining input is exactly the maximum input token length for the model.\nIf `NONE` is selected, when the input exceeds the maximum input token length an error will be returned.',
        default: 'END',
        writeOnly: true,
      }),
    ),
  }),
  classifyResponse200: t.Object({
    id: t.String(),
    classifications: t.Array(
      t.Object({
        id: t.String(),
        input: t.Optional(t.String({ description: 'The input text that was classified' })),
        prediction: t.Optional(
          t.String({
            description:
              'The predicted label for the associated query (only filled for single-label models)',
            deprecated: true,
          }),
        ),
        predictions: t.Array(t.String(), {
          description:
            'An array containing the predicted labels for the associated query (only filled for single-label classification)',
        }),
        confidence: t.Optional(
          t.Number({
            format: 'float',
            description:
              'The confidence score for the top predicted class (only filled for single-label classification)',
            deprecated: true,
          }),
        ),
        confidences: t.Array(t.Number({ format: 'float' }), {
          description:
            'An array containing the confidence scores of all the predictions in the same order',
        }),
        labels: t.Record(
          t.String(),
          t.Object({ confidence: t.Optional(t.Number({ format: 'float' })) }),
          {
            description:
              "A map containing each label and its confidence score according to the classifier. All the confidence scores add up to 1 for single-label classification. For multi-label classification the label confidences are independent of each other, so they don't have to sum up to 1.",
          },
        ),
        classification_type: t.UnionEnum(['single-label', 'multi-label'], {
          description: 'The type of classification performed',
          default: undefined,
        }),
      }),
    ),
    meta: t.Optional(ApiMetaSchema),
  }),
  classifyResponse400: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  classifyResponse401: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  classifyResponse403: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  classifyResponse404: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  classifyResponse422: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  classifyResponse429: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  classifyResponse498: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  classifyResponse499: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  classifyResponse500: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  classifyResponse501: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  classifyResponse503: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  classifyResponse504: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  listDatasetsQuery: t.Object({
    datasetType: t.Optional(t.String()),
    before: t.Optional(t.Date()),
    after: t.Optional(t.Date()),
    limit: t.Optional(t.Number()),
    offset: t.Optional(t.Number()),
    validationStatus: t.Optional(
      t.UnionEnum(['unknown', 'queued', 'processing', 'failed', 'validated', 'skipped'], {
        description: 'The validation status of the dataset',
        default: undefined,
      }),
    ),
  }),
  listDatasetsHeaders: t.Object({ 'x-client-name': t.Optional(t.String()) }),
  listDatasetsResponse200: t.Object({ datasets: t.Optional(t.Array(DatasetSchema)) }),
  listDatasetsResponse400: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  listDatasetsResponse401: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  listDatasetsResponse403: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  listDatasetsResponse404: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  listDatasetsResponse422: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  listDatasetsResponse429: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  listDatasetsResponse498: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  listDatasetsResponse499: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  listDatasetsResponse500: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  listDatasetsResponse501: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  listDatasetsResponse503: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  listDatasetsResponse504: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createDatasetQuery: t.Object({
    name: t.String(),
    type: t.UnionEnum(
      [
        'embed-input',
        'embed-result',
        'cluster-result',
        'cluster-outliers',
        'reranker-finetune-input',
        'single-label-classification-finetune-input',
        'chat-finetune-input',
        'multi-label-classification-finetune-input',
        'batch-chat-input',
        'batch-openai-chat-input',
        'batch-embed-v2-input',
        'batch-chat-v2-input',
      ],
      { description: 'The type of the dataset', default: undefined },
    ),
    keep_original_file: t.Optional(t.Boolean()),
    skip_malformed_input: t.Optional(t.Boolean()),
    keep_fields: t.Optional(t.Array(t.String())),
    optional_fields: t.Optional(t.Array(t.String())),
    text_separator: t.Optional(t.String()),
    csv_delimiter: t.Optional(t.String()),
  }),
  createDatasetHeaders: t.Object({ 'x-client-name': t.Optional(t.String()) }),
  createDatasetBody: t.Form({
    data: t.File({ description: 'The file to upload' }),
    eval_data: t.Optional(t.File({ description: 'An optional evaluation file to upload' })),
  }),
  createDatasetResponse200: t.Object({
    id: t.Optional(t.String({ description: 'The dataset ID' })),
  }),
  createDatasetResponse400: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createDatasetResponse401: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createDatasetResponse403: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createDatasetResponse404: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createDatasetResponse422: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createDatasetResponse429: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createDatasetResponse498: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createDatasetResponse499: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createDatasetResponse500: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createDatasetResponse501: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createDatasetResponse503: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createDatasetResponse504: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  getDatasetUsageHeaders: t.Object({ 'x-client-name': t.Optional(t.String()) }),
  getDatasetUsageResponse200: t.Object({
    organization_usage: t.Optional(
      t.Number({
        format: 'int64',
        description: 'The total number of bytes used by the organization.',
      }),
    ),
  }),
  getDatasetUsageResponse400: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  getDatasetUsageResponse401: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  getDatasetUsageResponse403: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  getDatasetUsageResponse404: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  getDatasetUsageResponse422: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  getDatasetUsageResponse429: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  getDatasetUsageResponse498: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  getDatasetUsageResponse499: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  getDatasetUsageResponse500: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  getDatasetUsageResponse501: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  getDatasetUsageResponse503: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  getDatasetUsageResponse504: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  getDatasetParams: t.Object({ id: t.String({ pattern: '^(?!usage$).*$' }) }),
  getDatasetHeaders: t.Object({ 'x-client-name': t.Optional(t.String()) }),
  getDatasetResponse200: t.Object({ dataset: DatasetSchema }),
  getDatasetResponse400: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  getDatasetResponse401: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  getDatasetResponse403: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  getDatasetResponse404: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  getDatasetResponse422: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  getDatasetResponse429: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  getDatasetResponse498: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  getDatasetResponse499: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  getDatasetResponse500: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  getDatasetResponse501: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  getDatasetResponse503: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  getDatasetResponse504: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  deleteDatasetParams: t.Object({ id: t.String({ pattern: '^(?!usage$).*$' }) }),
  deleteDatasetHeaders: t.Object({ 'x-client-name': t.Optional(t.String()) }),
  deleteDatasetResponse200: t.Object({}),
  deleteDatasetResponse400: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  deleteDatasetResponse401: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  deleteDatasetResponse403: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  deleteDatasetResponse404: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  deleteDatasetResponse422: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  deleteDatasetResponse429: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  deleteDatasetResponse498: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  deleteDatasetResponse499: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  deleteDatasetResponse500: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  deleteDatasetResponse501: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  deleteDatasetResponse503: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  deleteDatasetResponse504: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  summarizeHeaders: t.Object({ 'x-client-name': t.Optional(t.String()) }),
  summarizeBody: t.Object({
    text: t.String({
      minLength: 250,
      maxLength: 50000,
      description:
        'The text to generate a summary for. Can be up to 100,000 characters long. Currently the only supported language is English.',
      writeOnly: true,
    }),
    length: t.Optional(
      t.UnionEnum(['short', 'medium', 'long'], {
        description:
          'One of `short`, `medium`, `long`, or `auto` defaults to `auto`. Indicates the approximate length of the summary. If `auto` is selected, the best option will be picked based on the input text.',
        default: 'medium',
        writeOnly: true,
      }),
    ),
    format: t.Optional(
      t.UnionEnum(['paragraph', 'bullets'], {
        description:
          'One of `paragraph`, `bullets`, or `auto`, defaults to `auto`. Indicates the style in which the summary will be delivered - in a free form paragraph or in bullet points. If `auto` is selected, the best option will be picked based on the input text.',
        default: 'paragraph',
        writeOnly: true,
      }),
    ),
    model: t.Optional(
      t.String({
        description:
          'The identifier of the model to generate the summary with. See the available [Cohere models](https://docs.cohere.com/docs/models). Smaller, "light" models are faster, while larger models will perform better.',
        writeOnly: true,
      }),
    ),
    extractiveness: t.Optional(
      t.UnionEnum(['low', 'medium', 'high'], {
        description:
          'One of `low`, `medium`, `high`, or `auto`, defaults to `auto`. Controls how close to the original text the summary is. `high` extractiveness summaries will lean towards reusing sentences verbatim, while `low` extractiveness summaries will tend to paraphrase more. If `auto` is selected, the best option will be picked based on the input text.',
        default: 'low',
        writeOnly: true,
      }),
    ),
    temperature: t.Optional(
      t.Number({
        minimum: 0,
        maximum: 5,
        description:
          'Ranges from 0 to 5. Controls the randomness of the output. Lower values tend to generate more “predictable” output, while higher values tend to generate more “creative” output. The sweet spot is typically between 0 and 1.',
        default: 0.3,
        writeOnly: true,
      }),
    ),
    additional_command: t.Optional(
      t.String({
        description:
          'A free-form instruction for modifying how the summaries get generated. Should complete the sentence "Generate a summary _". Eg. "focusing on the next steps" or "written by Yoda"',
        writeOnly: true,
      }),
    ),
  }),
  summarizeResponse200: t.Object({
    id: t.Optional(t.String({ description: 'Generated ID for the summary' })),
    summary: t.Optional(t.String({ description: 'Generated summary for the text' })),
    meta: t.Optional(ApiMetaSchema),
  }),
  summarizeResponse400: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  summarizeResponse401: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  summarizeResponse403: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  summarizeResponse404: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  summarizeResponse422: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  summarizeResponse429: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  summarizeResponse498: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  summarizeResponse499: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  summarizeResponse500: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  summarizeResponse501: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  summarizeResponse503: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  summarizeResponse504: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  tokenizeHeaders: t.Object({ 'x-client-name': t.Optional(t.String()) }),
  tokenizeBody: t.Object({
    text: t.String({
      minLength: 1,
      maxLength: 65536,
      description:
        'The string to be tokenized, the minimum text length is 1 character, and the maximum text length is 65536 characters.',
    }),
    model: t.String({
      description: 'The input will be tokenized by the tokenizer that is used by this model.',
    }),
  }),
  tokenizeResponse200: t.Object({
    tokens: t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description: 'An array of tokens, where each token is an integer.',
    }),
    token_strings: t.Array(t.String()),
    meta: t.Optional(ApiMetaSchema),
  }),
  tokenizeResponse400: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  tokenizeResponse401: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  tokenizeResponse403: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  tokenizeResponse404: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  tokenizeResponse422: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  tokenizeResponse429: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  tokenizeResponse498: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  tokenizeResponse499: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  tokenizeResponse500: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  tokenizeResponse501: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  tokenizeResponse503: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  tokenizeResponse504: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  detokenizeHeaders: t.Object({ 'x-client-name': t.Optional(t.String()) }),
  detokenizeBody: t.Object({
    tokens: t.Array(t.Integer({ maximum: 9007199254740991 }), {
      minItems: 1,
      maxItems: 65536,
      description: 'The list of tokens to be detokenized.',
      writeOnly: true,
    }),
    model: t.String({
      description:
        'An optional parameter to provide the model name. This will ensure that the detokenization is done by the tokenizer used by that model.',
    }),
  }),
  detokenizeResponse200: t.Object({
    text: t.String({ description: 'A string representing the list of tokens.' }),
    meta: t.Optional(ApiMetaSchema),
  }),
  detokenizeResponse400: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  detokenizeResponse401: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  detokenizeResponse403: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  detokenizeResponse404: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  detokenizeResponse422: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  detokenizeResponse429: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  detokenizeResponse498: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  detokenizeResponse499: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  detokenizeResponse500: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  detokenizeResponse501: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  detokenizeResponse503: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  detokenizeResponse504: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  listConnectorsQuery: t.Object({
    limit: t.Optional(t.Number({ default: 30 })),
    offset: t.Optional(t.Number({ default: 0 })),
  }),
  listConnectorsHeaders: t.Object({ 'x-client-name': t.Optional(t.String()) }),
  listConnectorsResponse400: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  listConnectorsResponse401: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  listConnectorsResponse403: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  listConnectorsResponse404: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  listConnectorsResponse422: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  listConnectorsResponse429: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  listConnectorsResponse498: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  listConnectorsResponse499: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  listConnectorsResponse500: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  listConnectorsResponse501: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  listConnectorsResponse503: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  listConnectorsResponse504: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createConnectorHeaders: t.Object({ 'x-client-name': t.Optional(t.String()) }),
  createConnectorResponse400: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createConnectorResponse401: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createConnectorResponse403: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createConnectorResponse404: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createConnectorResponse422: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createConnectorResponse429: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createConnectorResponse498: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createConnectorResponse499: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createConnectorResponse500: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createConnectorResponse501: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createConnectorResponse503: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  createConnectorResponse504: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  getConnectorParams: t.Object({ id: t.String() }),
  getConnectorHeaders: t.Object({ 'x-client-name': t.Optional(t.String()) }),
  getConnectorResponse400: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  getConnectorResponse401: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  getConnectorResponse403: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  getConnectorResponse404: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  getConnectorResponse422: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  getConnectorResponse429: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  getConnectorResponse498: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  getConnectorResponse499: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  getConnectorResponse500: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  getConnectorResponse501: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  getConnectorResponse503: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  getConnectorResponse504: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  deleteConnectorParams: t.Object({ id: t.String() }),
  deleteConnectorHeaders: t.Object({ 'x-client-name': t.Optional(t.String()) }),
  deleteConnectorResponse400: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  deleteConnectorResponse401: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  deleteConnectorResponse403: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  deleteConnectorResponse404: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  deleteConnectorResponse422: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  deleteConnectorResponse429: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  deleteConnectorResponse498: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  deleteConnectorResponse499: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  deleteConnectorResponse500: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  deleteConnectorResponse501: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  deleteConnectorResponse503: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  deleteConnectorResponse504: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  updateConnectorParams: t.Object({ id: t.String() }),
  updateConnectorHeaders: t.Object({ 'x-client-name': t.Optional(t.String()) }),
  updateConnectorResponse400: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  updateConnectorResponse401: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  updateConnectorResponse403: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  updateConnectorResponse404: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  updateConnectorResponse422: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  updateConnectorResponse429: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  updateConnectorResponse498: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  updateConnectorResponse499: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  updateConnectorResponse500: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  updateConnectorResponse501: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  updateConnectorResponse503: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  updateConnectorResponse504: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  oAuthAuthorizeConnectorParams: t.Object({ id: t.String() }),
  oAuthAuthorizeConnectorQuery: t.Object({ after_token_redirect: t.Optional(t.String()) }),
  oAuthAuthorizeConnectorHeaders: t.Object({ 'x-client-name': t.Optional(t.String()) }),
  oAuthAuthorizeConnectorResponse400: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  oAuthAuthorizeConnectorResponse401: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  oAuthAuthorizeConnectorResponse403: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  oAuthAuthorizeConnectorResponse404: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  oAuthAuthorizeConnectorResponse422: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  oAuthAuthorizeConnectorResponse429: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  oAuthAuthorizeConnectorResponse498: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  oAuthAuthorizeConnectorResponse499: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  oAuthAuthorizeConnectorResponse500: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  oAuthAuthorizeConnectorResponse501: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  oAuthAuthorizeConnectorResponse503: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  oAuthAuthorizeConnectorResponse504: t.Object({
    message: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  getModelParams: t.Object({ model: t.String({ example: 'command-a-03-2025' }) }),
  getModelHeaders: t.Object({ 'x-client-name': t.Optional(t.String()) }),
  getModelResponse400: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  getModelResponse401: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  getModelResponse403: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  getModelResponse404: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  getModelResponse422: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  getModelResponse429: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  getModelResponse498: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  getModelResponse499: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  getModelResponse500: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  getModelResponse501: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  getModelResponse503: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  getModelResponse504: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  listModelsQuery: t.Object({
    page_size: t.Optional(t.Number()),
    page_token: t.Optional(t.String()),
    endpoint: t.Optional(
      t.UnionEnum(['chat', 'embed', 'classify', 'summarize', 'rerank', 'rate', 'generate'], {
        description: 'One of the Cohere API endpoints that the model can be used with.',
        default: undefined,
      }),
    ),
    default_only: t.Optional(t.Boolean()),
  }),
  listModelsResponse400: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  listModelsResponse401: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  listModelsResponse403: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  listModelsResponse404: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  listModelsResponse422: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  listModelsResponse429: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  listModelsResponse498: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  listModelsResponse499: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  listModelsResponse500: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  listModelsResponse501: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  listModelsResponse503: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  listModelsResponse504: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  checkAPIKeyHeaders: t.Object({ 'x-client-name': t.Optional(t.String()) }),
  checkAPIKeyResponse200: t.Object({
    valid: t.Boolean(),
    organization_id: t.Optional(t.String()),
    owner_id: t.Optional(t.String()),
  }),
  checkAPIKeyResponse400: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  checkAPIKeyResponse401: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  checkAPIKeyResponse403: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  checkAPIKeyResponse404: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  checkAPIKeyResponse422: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  checkAPIKeyResponse429: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  checkAPIKeyResponse498: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  checkAPIKeyResponse499: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  checkAPIKeyResponse500: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  checkAPIKeyResponse501: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  checkAPIKeyResponse503: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  checkAPIKeyResponse504: t.Object({ message: t.Optional(t.String()), id: t.Optional(t.String()) }),
  ListFinetunedModelsQuery: t.Object({
    page_size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    page_token: t.Optional(t.String()),
    order_by: t.Optional(t.String()),
  }),
  ListFinetunedModelsHeaders: t.Object({ 'x-client-name': t.Optional(t.String()) }),
  CreateFinetunedModelHeaders: t.Object({ 'x-client-name': t.Optional(t.String()) }),
  GetFinetunedModelParams: t.Object({ finetuned_model_id: t.String() }),
  GetFinetunedModelHeaders: t.Object({ 'x-client-name': t.Optional(t.String()) }),
  DeleteFinetunedModelParams: t.Object({ finetuned_model_id: t.String() }),
  DeleteFinetunedModelHeaders: t.Object({ 'x-client-name': t.Optional(t.String()) }),
  UpdateFinetunedModelParams: t.Object({ finetuned_model_id: t.String() }),
  UpdateFinetunedModelHeaders: t.Object({ 'x-client-name': t.Optional(t.String()) }),
  UpdateFinetunedModelBody: t.Object(
    {
      name: t.String({ description: 'FinetunedModel name (e.g. `foobar`).' }),
      creator_id: t.ReadonlyOptional(
        t.String({ description: 'User ID of the creator.', readOnly: true }),
      ),
      organization_id: t.ReadonlyOptional(
        t.String({ description: 'Organization ID.', readOnly: true }),
      ),
      settings: SettingsSchema,
      status: t.ReadonlyOptional(StatusSchema),
      created_at: t.ReadonlyOptional(
        t.Date({ description: 'Creation timestamp.', readOnly: true }),
      ),
      updated_at: t.ReadonlyOptional(
        t.Date({ description: 'Latest update timestamp.', readOnly: true }),
      ),
      completed_at: t.ReadonlyOptional(
        t.Date({ description: 'Timestamp for the completed fine-tuning.', readOnly: true }),
      ),
      last_used: t.ReadonlyOptional(
        t.Date({
          description: 'Deprecated: Timestamp for the latest request to this fine-tuned model.',
          readOnly: true,
        }),
      ),
    },
    { title: 'Information about the fine-tuned model. Must contain name and settings.' },
  ),
  ListEventsParams: t.Object({ finetuned_model_id: t.String() }),
  ListEventsQuery: t.Object({
    page_size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    page_token: t.Optional(t.String()),
    order_by: t.Optional(t.String()),
  }),
  ListEventsHeaders: t.Object({ 'x-client-name': t.Optional(t.String()) }),
  ListTrainingStepMetricsParams: t.Object({ finetuned_model_id: t.String() }),
  ListTrainingStepMetricsQuery: t.Object({
    page_size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    page_token: t.Optional(t.String()),
  }),
  ListTrainingStepMetricsHeaders: t.Object({ 'x-client-name': t.Optional(t.String()) }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
