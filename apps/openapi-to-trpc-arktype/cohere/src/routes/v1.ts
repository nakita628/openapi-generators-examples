import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApiMetaSchema,
  ChatConnectorSchema,
  ChatDocumentSchema,
  ClassifyExampleSchema,
  CompatibleEndpointSchema,
  CreateConnectorOAuthSchema,
  CreateConnectorRequestSchema,
  CreateConnectorResponseSchema,
  CreateConnectorServiceAuthSchema,
  CreateEmbedJobRequestSchema,
  CreateEmbedJobResponseSchema,
  CreateFinetunedModelResponseSchema,
  DatasetSchema,
  DatasetTypeSchema,
  DatasetValidationStatusSchema,
  DeleteConnectorResponseSchema,
  DeleteFinetunedModelResponseSchema,
  EmbedByTypeResponseSchema,
  EmbedFloatsResponseSchema,
  EmbedInputTypeSchema,
  EmbedJobSchema,
  EmbeddingTypeSchema,
  FinetunedModelSchema,
  GenerationSchema,
  GetConnectorResponseSchema,
  GetFinetunedModelResponseSchema,
  GetModelResponseSchema,
  ListConnectorsResponseSchema,
  ListEmbedJobResponseSchema,
  ListEventsResponseSchema,
  ListFinetunedModelsResponseSchema,
  ListModelsResponseSchema,
  ListTrainingStepMetricsResponseSchema,
  MessageSchema,
  NonStreamedChatResponseSchema,
  OAuthAuthorizeResponseSchema,
  RerankDocumentSchema,
  ResponseFormatSchema,
  SettingsSchema,
  StatusSchema,
  StreamedChatResponseSchema,
  ToolResultSchema,
  ToolSchema,
  UpdateConnectorResponseSchema,
  UpdateFinetunedModelResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1Chat: t.procedure
    .input(
      type({
        message: type('string').describe(
          'Text input for the model to respond to.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
        ),
        'model?': type('string').describe(
          'The name of a compatible [Cohere model](https://docs.cohere.com/docs/models) or the ID of a [fine-tuned](https://docs.cohere.com/docs/chat-fine-tuning) model.\n\nCompatible Deployments: Cohere Platform, Private Deployments\n',
        ),
        'stream?': type('boolean').describe(
          'Defaults to `false`.\n\nWhen `true`, the response will be a JSON stream of events. The final event will contain the complete response, and will have an `event_type` of `"stream-end"`.\n\nStreaming is beneficial for user interfaces that render the contents of the response piece by piece, as it gets generated.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
        ),
        'preamble?': type('string').describe(
          "When specified, the default Cohere preamble will be replaced with the provided one. Preambles are a part of the prompt used to adjust the model's overall behavior and conversation style, and use the `SYSTEM` role.\n\nThe `SYSTEM` role is also used for the contents of the optional `chat_history=` parameter. When used with the `chat_history=` parameter it adds content throughout a conversation. Conversely, when used with the `preamble=` parameter it adds content at the start of the conversation only.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n",
        ),
        'chat_history?': type(type(MessageSchema).array())
          .and(type('unknown[] >= 0'))
          .describe(
            "A list of previous messages between the user and the model, giving the model conversational context for responding to the user's `message`.\n\nEach item represents a single message in the chat history, excluding the current user turn. It has two properties: `role` and `message`. The `role` identifies the sender (`CHATBOT`, `SYSTEM`, or `USER`), while the `message` contains the text content.\n\nThe chat_history parameter should not be used for `SYSTEM` messages in most cases. Instead, to add a `SYSTEM` role message at the beginning of a conversation, the `preamble` parameter should be used.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n",
          ),
        'conversation_id?': type('string').describe(
          'An alternative to `chat_history`.\n\nProviding a `conversation_id` creates or resumes a persisted conversation with the specified ID. The ID can be any non empty string.\n\nCompatible Deployments: Cohere Platform\n',
        ),
        'prompt_truncation?': type("'OFF' | 'AUTO' | 'AUTO_PRESERVE_ORDER'").describe(
          'Defaults to `AUTO` when `connectors` are specified and `OFF` in all other cases.\n\nDictates how the prompt will be constructed.\n\nWith `prompt_truncation` set to "AUTO", some elements from `chat_history` and `documents` will be dropped in an attempt to construct a prompt that fits within the model\'s context length limit. During this process the order of the documents and chat history will be changed and ranked by relevance.\n\nWith `prompt_truncation` set to "AUTO_PRESERVE_ORDER", some elements from `chat_history` and `documents` will be dropped in an attempt to construct a prompt that fits within the model\'s context length limit. During this process the order of the documents and chat history will be preserved as they are inputted into the API.\n\nWith `prompt_truncation` set to "OFF", no elements will be dropped. If the sum of the inputs exceeds the model\'s context length limit, a `TooManyTokens` error will be returned.\n\nCompatible Deployments:\n - AUTO: Cohere Platform Only\n - AUTO_PRESERVE_ORDER: Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
        ),
        'connectors?': type(type(ChatConnectorSchema).array())
          .and(type('unknown[] >= 0'))
          .describe(
            'Accepts `{"id": "web-search"}`, and/or the `"id"` for a custom [connector](https://docs.cohere.com/docs/connectors), if you\'ve [created](https://docs.cohere.com/v1/docs/creating-and-deploying-a-connector) one.\n\nWhen specified, the model\'s reply will be enriched with information found by querying each of the connectors (RAG).\n\nCompatible Deployments: Cohere Platform\n',
          ),
        'search_queries_only?': type('boolean').describe(
          "Defaults to `false`.\n\nWhen `true`, the response will only contain a list of generated search queries, but no search will take place, and no reply from the model to the user's `message` will be generated.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n",
        ),
        'documents?': type(ChatDocumentSchema)
          .array()
          .describe(
            'A list of relevant documents that the model can cite to generate a more accurate reply. Each document is a string-string dictionary.\n\nExample:\n```\n[\n  { "title": "Tall penguins", "text": "Emperor penguins are the tallest." },\n  { "title": "Penguin habitats", "text": "Emperor penguins only live in Antarctica." },\n]\n```\n\nKeys and values from each document will be serialized to a string and passed to the model. The resulting generation will include citations that reference some of these documents.\n\nSome suggested keys are "text", "author", and "date". For better generation quality, it is recommended to keep the total word count of the strings in the dictionary to under 300 words.\n\nAn `id` field (string) can be optionally supplied to identify the document in the citations. This field will not be passed to the model.\n\nAn `_excludes` field (array of strings) can be optionally supplied to omit some key-value pairs from being shown to the model. The omitted fields will still show up in the citation object. The "_excludes" field will not be passed to the model.\n\nSee [\'Document Mode\'](https://docs.cohere.com/docs/retrieval-augmented-generation-rag#document-mode) in the guide for more information.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
          ),
        'citation_quality?': type("'ENABLED' | 'DISABLED' | 'FAST' | 'ACCURATE' | 'OFF'").describe(
          'Defaults to `"enabled"`.\nCitations are enabled by default for models that support it, but can be turned off by setting `"type": "disabled"`.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
        ),
        'temperature?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .atLeast(0)
          .atMost(1)
          .describe(
            'Defaults to `0.3`.\n\nA non-negative float that tunes the degree of randomness in generation. Lower temperatures mean less random generations, and higher temperatures mean more random generations.\n\nRandomness can be further maximized by increasing the  value of the `p` parameter.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
          ),
        'max_tokens?': type('number.integer').describe(
          'The maximum number of tokens the model will generate as part of the response. Note: Setting a low value may result in incomplete generations.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
        ),
        'max_input_tokens?': type('number.integer').describe(
          "The maximum number of input tokens to send to the model. If not specified, `max_input_tokens` is the model's context length limit minus a small buffer.\n\nInput will be truncated according to the `prompt_truncation` parameter.\n\nCompatible Deployments: Cohere Platform\n",
        ),
        'k?': type('number.integer >= 0 & number.integer <= 500').describe(
          'Ensures only the top `k` most likely tokens are considered for generation at each step.\nDefaults to `0`, min value of `0`, max value of `500`.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
        ),
        'p?': type('number >= 0.01 & number <= 0.99').describe(
          'Ensures that only the most likely tokens, with total probability mass of `p`, are considered for generation at each step. If both `k` and `p` are enabled, `p` acts after `k`.\nDefaults to `0.75`. min value of `0.01`, max value of `0.99`.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
        ),
        'seed?': type('number.integer >= 0 & number.integer <= 18446744073709552000').describe(
          'If specified, the backend will make a best effort to sample tokens\ndeterministically, such that repeated requests with the same\nseed and parameters should return the same result. However,\ndeterminism cannot be totally guaranteed.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
        ),
        'stop_sequences?': type('string[]').describe(
          'A list of up to 5 strings that the model will use to stop generation. If the model generates a string that matches any of the strings in the list, it will stop generating tokens and return the generated text up to that point not including the stop sequence.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
        ),
        'frequency_penalty?': type('number').describe(
          'Defaults to `0.0`, min value of `0.0`, max value of `1.0`.\n\nUsed to reduce repetitiveness of generated tokens. The higher the value, the stronger a penalty is applied to previously present tokens, proportional to how many times they have already appeared in the prompt or prior generation.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
        ),
        'presence_penalty?': type('number').describe(
          'Defaults to `0.0`, min value of `0.0`, max value of `1.0`.\n\nUsed to reduce repetitiveness of generated tokens. Similar to `frequency_penalty`, except that this penalty is applied equally to all tokens that have already appeared, regardless of their exact frequencies.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
        ),
        'raw_prompting?': type('boolean').describe(
          "When enabled, the user's prompt will be sent to the model without\nany pre-processing.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n",
        ),
        'tools?': type(type(ToolSchema).array())
          .and(type('unknown[] >= 0'))
          .describe(
            'A list of available tools (functions) that the model may suggest invoking before producing a text response.\n\nWhen `tools` is passed (without `tool_results`), the `text` field in the response will be `""` and the `tool_calls` field in the response will be populated with a list of tool calls that need to be made. If no calls need to be made, the `tool_calls` array will be empty.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
          ),
        'tool_results?': type(type(ToolResultSchema).array())
          .and(type('unknown[] >= 0'))
          .describe(
            'A list of results from invoking tools recommended by the model in the previous chat turn. Results are used to produce a text response and will be referenced in citations. When using `tool_results`, `tools` must be passed as well.\nEach tool_result contains information about how it was invoked, as well as a list of outputs in the form of dictionaries.\n\n**Note**: `outputs` must be a list of objects. If your tool returns a single object (eg `{"status": 200}`), make sure to wrap it in a list.\n```\ntool_results = [\n  {\n    "call": {\n      "name": <tool name>,\n      "parameters": {\n        <param name>: <param value>\n      }\n    },\n    "outputs": [{\n      <key>: <value>\n    }]\n  },\n  ...\n]\n```\n**Note**: Chat calls with `tool_results` should not be included in the Chat history to avoid duplication of the message text.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
          ),
        'force_single_step?': type('boolean').describe(
          'Forces the chat to be single step. Defaults to `false`.',
        ),
        'response_format?': ResponseFormatSchema,
        'safety_mode?': type("'CONTEXTUAL' | 'STRICT' | 'NONE'").describe(
          'Used to select the [safety instruction](https://docs.cohere.com/docs/safety-modes) inserted into the prompt. Defaults to `CONTEXTUAL`.\nWhen `NONE` is specified, the safety instruction will be omitted.\n\nSafety modes are not yet configurable in combination with `tools`, `tool_results` and `documents` parameters.\n\n**Note**: This parameter is only compatible newer Cohere models, starting with [Command R 08-2024](https://docs.cohere.com/docs/command-r#august-2024-release) and [Command R+ 08-2024](https://docs.cohere.com/docs/command-r-plus#august-2024-release).\n\n**Note**: [`command-r7b-12-2024`](https://docs.cohere.com/v2/docs/command-r7b) and newer models only support `"CONTEXTUAL"` and `"STRICT"` modes.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
        ),
      }),
    )
    .output(type(NonStreamedChatResponseSchema).or(StreamedChatResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Generate: t.procedure
    .input(
      type({
        prompt: type('string').describe(
          'The input text that serves as the starting point for generating the response.\nNote: The prompt will be pre-processed and modified before reaching the model.\n',
        ),
        'model?': type('string').describe(
          'The identifier of the model to generate with. See the available [Cohere models](https://docs.cohere.com/docs/models).\nSmaller, "light" models are faster, while larger models will perform better. [Custom models](https://docs.cohere.com/docs/training-custom-models) can also be supplied with their full ID.',
        ),
        'num_generations?': type('number.integer').describe(
          'The maximum number of generations that will be returned. Defaults to `1`, min value of `1`, max value of `5`.\n',
        ),
        'stream?': type('boolean').describe(
          'When `true`, the response will be a JSON stream of events. Streaming is beneficial for user interfaces that render the contents of the response piece by piece, as it gets generated.\n\nThe final event will contain the complete response, and will contain an `is_finished` field set to `true`. The event will also contain a `finish_reason`, which can be one of the following:\n- `COMPLETE` - the model sent back a finished reply\n- `MAX_TOKENS` - the reply was cut off because the model reached the maximum number of tokens for its context length\n- `ERROR` - something went wrong when generating the reply\n- `ERROR_TOXIC` - the model generated a reply that was deemed toxic\n',
        ),
        'max_tokens?': type('number.integer').describe(
          "The maximum number of tokens the model will generate as part of the response. Note: Setting a low value may result in incomplete generations.\n\nThis parameter is off by default, and if it's not specified, the model will continue generating until it emits an EOS completion token. See [BPE Tokens](/bpe-tokens-wiki) for more details.\n\nCan only be set to `0` if `return_likelihoods` is set to `ALL` to get the likelihood of the prompt.\n",
        ),
        'truncate?': type("'NONE' | 'START' | 'END'").describe(
          'One of `NONE|START|END` to specify how the API will handle inputs longer than the maximum token length.\n\nPassing `START` will discard the start of the input. `END` will discard the end of the input. In both cases, input is discarded until the remaining input is exactly the maximum input token length for the model.\n\nIf `NONE` is selected, when the input exceeds the maximum input token length an error will be returned.',
        ),
        'temperature?': type('number').describe(
          'A non-negative float that tunes the degree of randomness in generation. Lower temperatures mean less random generations. See [Temperature](/temperature-wiki) for more details.\nDefaults to `0.75`, min value of `0.0`, max value of `5.0`.\n',
        ),
        'seed?': type('number.integer >= 0 & number.integer <= 18446744073709552000').describe(
          'If specified, the backend will make a best effort to sample tokens\ndeterministically, such that repeated requests with the same\nseed and parameters should return the same result. However,\ndeterminism cannot be totally guaranteed.\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
        ),
        'preset?': type('string').describe(
          "Identifier of a custom preset. A preset is a combination of parameters, such as prompt, temperature etc. You can create presets in the [playground](https://dashboard.cohere.com/playground/generate).\nWhen a preset is specified, the `prompt` parameter becomes optional, and any included parameters will override the preset's parameters.\n",
        ),
        'end_sequences?': type('string[]').describe(
          'The generated text will be cut at the beginning of the earliest occurrence of an end sequence. The sequence will be excluded from the text.',
        ),
        'stop_sequences?': type('string[]').describe(
          'The generated text will be cut at the end of the earliest occurrence of a stop sequence. The sequence will be included the text.',
        ),
        'k?': type('number.integer').describe(
          'Ensures only the top `k` most likely tokens are considered for generation at each step.\nDefaults to `0`, min value of `0`, max value of `500`.\n',
        ),
        'p?': type('number').describe(
          'Ensures that only the most likely tokens, with total probability mass of `p`, are considered for generation at each step. If both `k` and `p` are enabled, `p` acts after `k`.\nDefaults to `0.75`. min value of `0.01`, max value of `0.99`.\n',
        ),
        'frequency_penalty?': type('number').describe(
          'Used to reduce repetitiveness of generated tokens. The higher the value, the stronger a penalty is applied to previously present tokens, proportional to how many times they have already appeared in the prompt or prior generation.\n\nUsing `frequency_penalty` in combination with `presence_penalty` is not supported on newer models.\n',
        ),
        'presence_penalty?': type('number').describe(
          'Defaults to `0.0`, min value of `0.0`, max value of `1.0`.\n\nCan be used to reduce repetitiveness of generated tokens. Similar to `frequency_penalty`, except that this penalty is applied equally to all tokens that have already appeared, regardless of their exact frequencies.\n\nUsing `frequency_penalty` in combination with `presence_penalty` is not supported on newer models.\n',
        ),
        'return_likelihoods?': type("'GENERATION' | 'ALL' | 'NONE'").describe(
          'One of `GENERATION|NONE` to specify how and if the token likelihoods are returned with the response. Defaults to `NONE`.\n\nIf `GENERATION` is selected, the token likelihoods will only be provided for generated text.\n\nWARNING: `ALL` is deprecated, and will be removed in a future release.',
        ),
        'raw_prompting?': type('boolean').describe(
          "When enabled, the user's prompt will be sent to the model without any pre-processing.",
        ),
      }),
    )
    .output(GenerationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Embed: t.procedure
    .input(
      type({
        'texts?': type('string[]')
          .and(type('1 <= unknown[] <= 96'))
          .describe(
            'An array of strings for the model to embed. Maximum number of texts per call is `96`.',
          ),
        'images?': type('string[]')
          .and(type('unknown[] >= 1'))
          .describe(
            'An array of image data URIs for the model to embed.\n\nThe image must be a valid [data URI](https://developer.mozilla.org/en-US/docs/Web/URI/Schemes/data). The image must be in either `image/jpeg`, `image/png`, `image/webp`, or `image/gif` format.\n\nImage embeddings are supported with Embed v3.0 and newer models.\n\nFor **Embed v3.x** models, the maximum number of images per call is `1`, and each image has a maximum size of `5MB`.\n\nFor **Embed v4.0 and newer** models, there is no limit on the number of images per call. The combined size of all images in the request must be at most `20MB`.',
          ),
        'model?': type('string').describe(
          'ID of one of the available [Embedding models](https://docs.cohere.com/docs/cohere-embed).',
        ),
        'input_type?': EmbedInputTypeSchema,
        'embedding_types?': type(EmbeddingTypeSchema)
          .array()
          .describe(
            'Specifies the types of embeddings you want to get back. Not required and default is None, which returns the Embed Floats response type. Can be one or more of the following types.\n\n* `"float"`: Use this when you want to get back the default float embeddings. Supported with all Embed models.\n* `"int8"`: Use this when you want to get back signed int8 embeddings. Supported with Embed v3.0 and newer Embed models.\n* `"uint8"`: Use this when you want to get back unsigned int8 embeddings. Supported with Embed v3.0 and newer Embed models.\n* `"binary"`: Use this when you want to get back signed binary embeddings. Supported with Embed v3.0 and newer Embed models.\n* `"ubinary"`: Use this when you want to get back unsigned binary embeddings. Supported with Embed v3.0 and newer Embed models.',
          ),
        'truncate?': type("'NONE' | 'START' | 'END'").describe(
          'One of `NONE|START|END` to specify how the API will handle inputs longer than the maximum token length.\n\nPassing `START` will discard the start of the input. `END` will discard the end of the input. In both cases, input is discarded until the remaining input is exactly the maximum input token length for the model.\n\nIf `NONE` is selected, when the input exceeds the maximum input token length an error will be returned.',
        ),
      }),
    )
    .output(
      type(type(EmbedFloatsResponseSchema).and({ response_type: "'embeddings_floats'" })).or(
        type(EmbedByTypeResponseSchema).and({ response_type: "'embeddings_by_type'" }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EmbedJobs: t.procedure.output(ListEmbedJobResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1EmbedJobs: t.procedure
    .input(CreateEmbedJobRequestSchema)
    .output(CreateEmbedJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EmbedJobsId: t.procedure
    .input(type({ id: 'string' }))
    .output(EmbedJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EmbedJobsIdCancel: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Rerank: t.procedure
    .input(
      type({
        'model?': type('string').describe(
          'The identifier of one of the available [Rerank models](https://docs.cohere.com/docs/rerank).',
        ),
        query: type('string').describe('The search query'),
        documents: type(type('string').or(RerankDocumentSchema))
          .array()
          .describe(
            'A list of document objects or strings to rerank.\nIf a document is provided the text fields is required and all other fields will be preserved in the response.\n\nThe total max chunks (length of documents * max_chunks_per_doc) must be less than 10000.\n\nWe recommend a maximum of 1,000 documents for optimal endpoint performance.',
          ),
        'top_n?': type('number.integer >= 1').describe(
          'The number of most relevant documents or indices to return, defaults to the length of the documents',
        ),
        'rank_fields?': type('string[]').describe(
          "If a JSON object is provided, you can specify which keys you would like to have considered for reranking. The model will rerank based on order of the fields passed in (i.e. rank_fields=['title','author','text'] will rerank using the values in title, author, text  sequentially. If the length of title, author, and text exceeds the context length of the model, the chunking will not re-consider earlier fields). If not provided, the model will use the default text field for ranking.",
        ),
        'return_documents?': type('boolean').describe(
          '- If false, returns results without the doc text - the api will return a list of {index, relevance score} where index is inferred from the list passed into the request.\n- If true, returns results with the doc text passed in - the api will return an ordered list of {index, text, relevance score} where index + text refers to the list passed into the request.',
        ),
        'max_chunks_per_doc?': type('number.integer').describe(
          'The maximum number of chunks to produce internally from a document',
        ),
      }),
    )
    .output(
      type({
        'id?': 'string',
        results: type(
          type({
            'document?': type({
              text: type('string').describe('The text of the document to rerank'),
            }).describe(
              'If `return_documents` is set as `false` this will return none, if `true` it will return the documents passed in',
            ),
            index: type('number.integer').describe(
              'Corresponds to the index in the original list of documents to which the ranked document belongs. (i.e. if the first value in the `results` object has an `index` value of 3, it means in the list of documents passed in, the document at `index=3` had the highest relevance)',
            ),
            relevance_score: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'Relevance scores are normalized to be in the range `[0, 1]`. Scores close to `1` indicate a high relevance to the query, and scores closer to `0` indicate low relevance. It is not accurate to assume a score of 0.9 means the document is 2x more relevant than a document with a score of 0.45',
              ),
          }),
        )
          .array()
          .describe('An ordered list of ranked documents'),
        'meta?': ApiMetaSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Classify: t.procedure
    .input(
      type({
        inputs: type('string[]')
          .and(type('unknown[] <= 96'))
          .describe(
            'A list of up to 96 texts to be classified. Each one must be a non-empty string.\nThere is, however, no consistent, universal limit to the length a particular input can be. We perform classification on the first `x` tokens of each input, and `x` varies depending on which underlying model is powering classification. The maximum token length for each model is listed in the "max tokens" column [here](https://docs.cohere.com/docs/models).\nNote: by default the `truncate` parameter is set to `END`, so tokens exceeding the limit will be automatically dropped. This behavior can be disabled by setting `truncate` to `NONE`, which will result in validation errors for longer texts.',
          ),
        'examples?': type(type(ClassifyExampleSchema).array())
          .and(type('unknown[] <= 2500'))
          .describe(
            'An array of examples to provide context to the model. Each example is a text string and its associated label/class. Each unique label requires at least 2 examples associated with it; the maximum number of examples is 2500, and each example has a maximum length of 512 tokens. The values should be structured as `{text: "...",label: "..."}`.\nNote: [Fine-tuned Models](https://docs.cohere.com/docs/classify-fine-tuning) trained on classification examples don\'t require the `examples` parameter to be passed in explicitly.',
          ),
        'model?': type('string').describe(
          'ID of a [Fine-tuned](https://docs.cohere.com/v2/docs/classify-starting-the-training) Classify model',
        ),
        'preset?': type('string').describe(
          "The ID of a custom playground preset. You can create presets in the [playground](https://dashboard.cohere.com/playground). If you use a preset, all other parameters become optional, and any included parameters will override the preset's parameters.",
        ),
        'truncate?': type("'NONE' | 'START' | 'END'").describe(
          'One of `NONE|START|END` to specify how the API will handle inputs longer than the maximum token length.\nPassing `START` will discard the start of the input. `END` will discard the end of the input. In both cases, input is discarded until the remaining input is exactly the maximum input token length for the model.\nIf `NONE` is selected, when the input exceeds the maximum input token length an error will be returned.',
        ),
      }),
    )
    .output(
      type({
        id: 'string',
        classifications: type(
          type({
            id: 'string',
            'input?': type('string').describe('The input text that was classified'),
            'prediction?': type('string').describe(
              'The predicted label for the associated query (only filled for single-label models)',
            ),
            predictions: type('string[]').describe(
              'An array containing the predicted labels for the associated query (only filled for single-label classification)',
            ),
            'confidence?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The confidence score for the top predicted class (only filled for single-label classification)',
              ),
            confidences: type(
              type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
            )
              .array()
              .describe(
                'An array containing the confidence scores of all the predictions in the same order',
              ),
            labels: type({
              '[string]': type({
                'confidence?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
              }),
            }).describe(
              "A map containing each label and its confidence score according to the classifier. All the confidence scores add up to 1 for single-label classification. For multi-label classification the label confidences are independent of each other, so they don't have to sum up to 1.",
            ),
            classification_type: type("'single-label' | 'multi-label'").describe(
              'The type of classification performed',
            ),
          }),
        ).array(),
        'meta?': ApiMetaSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Datasets: t.procedure
    .input(
      type({
        'datasetType?': 'string',
        'before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'limit?': 'number',
        'offset?': 'number',
        'validationStatus?': DatasetValidationStatusSchema,
      }),
    )
    .output(type({ 'datasets?': type(DatasetSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Datasets: t.procedure
    .input(
      type({
        name: 'string',
        type: DatasetTypeSchema,
        'keep_original_file?': 'boolean',
        'skip_malformed_input?': 'boolean',
        'keep_fields?': 'string[]',
        'optional_fields?': 'string[]',
        'text_separator?': 'string',
        'csv_delimiter?': 'string',
      }),
    )
    .output(type({ 'id?': type('string').describe('The dataset ID') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetsUsage: t.procedure
    .output(
      type({
        'organization_usage?': type('number').describe(
          'The total number of bytes used by the organization.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetsId: t.procedure
    .input(type({ id: type('string').and(/^(?!usage$).*$/) }))
    .output(type({ dataset: DatasetSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DatasetsId: t.procedure
    .input(type({ id: type('string').and(/^(?!usage$).*$/) }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Summarize: t.procedure
    .input(
      type({
        text: type('string')
          .narrow((data, ctx) => [...data].length >= 250 || ctx.mustBe('at least 250 characters'))
          .narrow(
            (data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'),
          )
          .describe(
            'The text to generate a summary for. Can be up to 100,000 characters long. Currently the only supported language is English.',
          ),
        'length?': type("'short' | 'medium' | 'long'").describe(
          'One of `short`, `medium`, `long`, or `auto` defaults to `auto`. Indicates the approximate length of the summary. If `auto` is selected, the best option will be picked based on the input text.',
        ),
        'format?': type("'paragraph' | 'bullets'").describe(
          'One of `paragraph`, `bullets`, or `auto`, defaults to `auto`. Indicates the style in which the summary will be delivered - in a free form paragraph or in bullet points. If `auto` is selected, the best option will be picked based on the input text.',
        ),
        'model?': type('string').describe(
          'The identifier of the model to generate the summary with. See the available [Cohere models](https://docs.cohere.com/docs/models). Smaller, "light" models are faster, while larger models will perform better.',
        ),
        'extractiveness?': type("'low' | 'medium' | 'high'").describe(
          'One of `low`, `medium`, `high`, or `auto`, defaults to `auto`. Controls how close to the original text the summary is. `high` extractiveness summaries will lean towards reusing sentences verbatim, while `low` extractiveness summaries will tend to paraphrase more. If `auto` is selected, the best option will be picked based on the input text.',
        ),
        'temperature?': type('number >= 0 & number <= 5').describe(
          'Ranges from 0 to 5. Controls the randomness of the output. Lower values tend to generate more “predictable” output, while higher values tend to generate more “creative” output. The sweet spot is typically between 0 and 1.',
        ),
        'additional_command?': type('string').describe(
          'A free-form instruction for modifying how the summaries get generated. Should complete the sentence "Generate a summary _". Eg. "focusing on the next steps" or "written by Yoda"',
        ),
      }),
    )
    .output(
      type({
        'id?': type('string').describe('Generated ID for the summary'),
        'summary?': type('string').describe('Generated summary for the text'),
        'meta?': ApiMetaSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Tokenize: t.procedure
    .input(
      type({
        text: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
          )
          .describe(
            'The string to be tokenized, the minimum text length is 1 character, and the maximum text length is 65536 characters.',
          ),
        model: type('string').describe(
          'The input will be tokenized by the tokenizer that is used by this model.',
        ),
      }),
    )
    .output(
      type({
        tokens: type('number.integer[]').describe(
          'An array of tokens, where each token is an integer.',
        ),
        token_strings: 'string[]',
        'meta?': ApiMetaSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Detokenize: t.procedure
    .input(
      type({
        tokens: type('number.integer[]')
          .and(type('1 <= unknown[] <= 65536'))
          .describe('The list of tokens to be detokenized.'),
        model: type('string').describe(
          'An optional parameter to provide the model name. This will ensure that the detokenization is done by the tokenizer used by that model.',
        ),
      }),
    )
    .output(
      type({
        text: type('string').describe('A string representing the list of tokens.'),
        'meta?': ApiMetaSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Connectors: t.procedure
    .input(type({ 'limit?': 'number', 'offset?': 'number' }))
    .output(ListConnectorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Connectors: t.procedure
    .input(CreateConnectorRequestSchema)
    .output(CreateConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectorsId: t.procedure
    .input(type({ id: 'string' }))
    .output(GetConnectorResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConnectorsId: t.procedure
    .input(type({ id: 'string' }))
    .output(DeleteConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConnectorsId: t.procedure
    .input(
      type({
        id: 'string',
        'name?': type('string').describe('A human-readable name for the connector.'),
        'url?': type('string').describe(
          'The URL of the connector that will be used to search for documents.',
        ),
        'excludes?': type('string[]').describe(
          'A list of fields to exclude from the prompt (fields remain in the document).',
        ),
        'oauth?': CreateConnectorOAuthSchema.describe(
          'The OAuth 2.0 configuration for the connector. Cannot be specified if service_auth is specified.',
        ),
        'active?': 'boolean',
        'continue_on_failure?': 'boolean',
        'service_auth?': CreateConnectorServiceAuthSchema.describe(
          'The service to service authentication configuration for the connector. Cannot be specified if oauth is specified.',
        ),
      }),
    )
    .output(UpdateConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorsIdOauthAuthorize: t.procedure
    .input(type({ id: 'string', 'after_token_redirect?': 'string' }))
    .output(OAuthAuthorizeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ModelsModel: t.procedure
    .input(type({ model: 'string' }))
    .output(GetModelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Models: t.procedure
    .input(
      type({
        'page_size?': 'number',
        'page_token?': 'string',
        'endpoint?': CompatibleEndpointSchema,
        'default_only?': 'boolean',
      }),
    )
    .output(ListModelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CheckApiKey: t.procedure
    .output(type({ valid: 'boolean', 'organization_id?': 'string', 'owner_id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FinetuningFinetunedModels: t.procedure
    .input(
      type({
        'page_size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'page_token?': 'string',
        'order_by?': 'string',
      }),
    )
    .output(ListFinetunedModelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FinetuningFinetunedModels: t.procedure
    .input(FinetunedModelSchema)
    .output(CreateFinetunedModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FinetuningFinetunedModelsId: t.procedure
    .input(type({ id: 'string' }))
    .output(GetFinetunedModelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1FinetuningFinetunedModelsId: t.procedure
    .input(type({ id: 'string' }))
    .output(DeleteFinetunedModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1FinetuningFinetunedModelsId: t.procedure
    .input(
      type({
        id: 'string',
        name: type('string').describe('FinetunedModel name (e.g. `foobar`).'),
        'creator_id?': type('string').describe('User ID of the creator.'),
        'organization_id?': type('string').describe('Organization ID.'),
        settings: SettingsSchema.describe(
          'FinetunedModel settings such as dataset, hyperparameters...',
        ),
        'status?': StatusSchema.describe(
          'Current stage in the life-cycle of the fine-tuned model.',
        ),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Creation timestamp.'),
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Latest update timestamp.'),
        'completed_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Timestamp for the completed fine-tuning.'),
        'last_used?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Deprecated: Timestamp for the latest request to this fine-tuned model.'),
        finetuned_model: 'unknown',
      }),
    )
    .output(UpdateFinetunedModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FinetuningFinetunedModelsFinetunedModelIdEvents: t.procedure
    .input(
      type({
        finetuned_model_id: 'string',
        'page_size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'page_token?': 'string',
        'order_by?': 'string',
      }),
    )
    .output(ListEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FinetuningFinetunedModelsFinetunedModelIdTrainingStepMetrics: t.procedure
    .input(
      type({
        finetuned_model_id: 'string',
        'page_size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'page_token?': 'string',
      }),
    )
    .output(ListTrainingStepMetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
