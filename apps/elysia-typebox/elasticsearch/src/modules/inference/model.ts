import { t, type UnwrapSchema } from 'elysia'
import {
  InferenceTypesAi21ServiceSettingsSchema,
  InferenceTypesAi21ServiceTypeSchema,
  InferenceTypesAlibabaCloudServiceSettingsSchema,
  InferenceTypesAlibabaCloudServiceTypeSchema,
  InferenceTypesAlibabaCloudTaskSettingsSchema,
  InferenceTypesAmazonBedrockServiceSettingsSchema,
  InferenceTypesAmazonBedrockServiceTypeSchema,
  InferenceTypesAmazonBedrockTaskSettingsSchema,
  InferenceTypesAmazonSageMakerServiceSettingsSchema,
  InferenceTypesAmazonSageMakerServiceTypeSchema,
  InferenceTypesAmazonSageMakerTaskSettingsSchema,
  InferenceTypesAnthropicServiceSettingsSchema,
  InferenceTypesAnthropicServiceTypeSchema,
  InferenceTypesAnthropicTaskSettingsSchema,
  InferenceTypesAzureAiStudioServiceSettingsSchema,
  InferenceTypesAzureAiStudioServiceTypeSchema,
  InferenceTypesAzureAiStudioTaskSettingsSchema,
  InferenceTypesAzureOpenAIServiceSettingsSchema,
  InferenceTypesAzureOpenAIServiceTypeSchema,
  InferenceTypesAzureOpenAITaskSettingsSchema,
  InferenceTypesCohereServiceSettingsSchema,
  InferenceTypesCohereServiceTypeSchema,
  InferenceTypesCohereTaskSettingsSchema,
  InferenceTypesContextualAIServiceSettingsSchema,
  InferenceTypesContextualAIServiceTypeSchema,
  InferenceTypesContextualAITaskSettingsSchema,
  InferenceTypesCustomServiceSettingsSchema,
  InferenceTypesCustomServiceTypeSchema,
  InferenceTypesCustomTaskSettingsSchema,
  InferenceTypesDeepSeekServiceSettingsSchema,
  InferenceTypesDeepSeekServiceTypeSchema,
  InferenceTypesElasticsearchServiceSettingsSchema,
  InferenceTypesElasticsearchServiceTypeSchema,
  InferenceTypesElasticsearchTaskSettingsSchema,
  InferenceTypesElserServiceSettingsSchema,
  InferenceTypesElserServiceTypeSchema,
  InferenceTypesFireworksAIServiceSettingsSchema,
  InferenceTypesFireworksAIServiceTypeSchema,
  InferenceTypesFireworksAITaskSettingsSchema,
  InferenceTypesGoogleAiServiceTypeSchema,
  InferenceTypesGoogleAiStudioServiceSettingsSchema,
  InferenceTypesGoogleVertexAIServiceSettingsSchema,
  InferenceTypesGoogleVertexAIServiceTypeSchema,
  InferenceTypesGoogleVertexAITaskSettingsSchema,
  InferenceTypesGroqServiceSettingsSchema,
  InferenceTypesGroqServiceTypeSchema,
  InferenceTypesHuggingFaceServiceSettingsSchema,
  InferenceTypesHuggingFaceServiceTypeSchema,
  InferenceTypesHuggingFaceTaskSettingsSchema,
  InferenceTypesInferenceChunkingSettingsSchema,
  InferenceTypesInferenceEndpointInfoSchema,
  InferenceTypesJinaAIServiceSettingsSchema,
  InferenceTypesJinaAIServiceTypeSchema,
  InferenceTypesJinaAITaskSettingsSchema,
  InferenceTypesLlamaServiceSettingsSchema,
  InferenceTypesLlamaServiceTypeSchema,
  InferenceTypesMistralServiceSettingsSchema,
  InferenceTypesMistralServiceTypeSchema,
  InferenceTypesNvidiaServiceSettingsSchema,
  InferenceTypesNvidiaServiceTypeSchema,
  InferenceTypesNvidiaTaskSettingsSchema,
  InferenceTypesOpenAIServiceSettingsSchema,
  InferenceTypesOpenAIServiceTypeSchema,
  InferenceTypesOpenAITaskSettingsSchema,
  InferenceTypesOpenShiftAiServiceSettingsSchema,
  InferenceTypesOpenShiftAiServiceTypeSchema,
  InferenceTypesOpenShiftAiTaskSettingsSchema,
  InferenceTypesRegionPolicySchema,
  InferenceTypesTaskSettingsSchema,
  InferenceTypesVoyageAIServiceSettingsSchema,
  InferenceTypesVoyageAIServiceTypeSchema,
  InferenceTypesVoyageAITaskSettingsSchema,
  InferenceTypesWatsonxServiceSettingsSchema,
  InferenceTypesWatsonxServiceTypeSchema,
  InferenceDecisionDecisionInputSchema,
  InferenceDecisionDecisionTaskSettingsSchema,
  InferenceDocumentExtractionDocumentExtractionInputSchema,
  InferenceDocumentExtractionDocumentExtractionTaskSettingsSchema,
  InferenceRerankRerankInputSchema,
  InferenceRerankRerankQuerySchema,
} from '../../components/schemas'

export const InferenceModel = {
  inferenceChatCompletionParams: t.Object({ inference_id: t.String() }),
  inferenceChatCompletionQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  inferenceChatCompletionStreamingParams: t.Object({ inference_id: t.String() }),
  inferenceChatCompletionStreamingQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  inferenceCompletionParams: t.Object({ inference_id: t.String() }),
  inferenceCompletionQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  inferenceCompletionBody: t.Object({
    input: t.Union([t.String(), t.Array(t.String())], {
      description: 'Inference input.\nEither a string or an array of strings.',
    }),
    task_settings: t.Optional(InferenceTypesTaskSettingsSchema),
  }),
  inferenceDecisionParams: t.Object({ inference_id: t.String() }),
  inferenceDecisionQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  inferenceDecisionBody: t.Object({
    input: InferenceDecisionDecisionInputSchema,
    task_settings: t.Optional(InferenceDecisionDecisionTaskSettingsSchema),
  }),
  inferenceGet1Params: t.Object({ inference_id: t.String() }),
  inferenceGet1Response200: t.Object({
    endpoints: t.Array(InferenceTypesInferenceEndpointInfoSchema),
  }),
  inferencePutParams: t.Object({ inference_id: t.String() }),
  inferencePutQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  inferenceInferenceParams: t.Object({ inference_id: t.String() }),
  inferenceInferenceQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  inferenceInferenceBody: t.Object({
    query: t.Optional(
      t.String({
        description:
          'The query input, which is required only for the `rerank` task.\nIt is not required for other tasks.',
      }),
    ),
    input: t.Union([t.String(), t.Array(t.String())], {
      description:
        'The text on which you want to perform the inference task.\nIt can be a single string or an array.\n\n> info\n> Inference endpoints for the `completion` task type currently only support a single string as input.',
    }),
    input_type: t.Optional(
      t.String({
        description:
          'Specifies the input data type for the embedding model. The `input_type` parameter only applies to Inference Endpoints with the `embedding` or `text_embedding` task type. Possible values include:\n* `SEARCH`\n* `INGEST`\n* `CLASSIFICATION`\n* `CLUSTERING`\nNot all services support all values. Unsupported values will trigger a validation exception.\nAccepted values depend on the configured inference service, refer to the relevant service-specific documentation for more info.\n\n> info\n> The `input_type` parameter specified on the root level of the request body will take precedence over the `input_type` parameter specified in `task_settings`.',
      }),
    ),
    task_settings: t.Optional(InferenceTypesTaskSettingsSchema),
  }),
  inferenceDeleteParams: t.Object({ inference_id: t.String() }),
  inferenceDeleteQuery: t.Object({
    dry_run: t.Optional(t.Boolean({ default: false })),
    force: t.Optional(t.Boolean({ default: false })),
  }),
  inferenceGet2Params: t.Object({
    inference_id: t.UnionEnum(
      [
        'sparse_embedding',
        'text_embedding',
        'rerank',
        'completion',
        'chat_completion',
        'embedding',
        'document_extraction',
        'decision',
      ],
      { default: undefined },
    ),
    amazonsagemaker_inference_id: t.String(),
  }),
  inferenceGet2Response200: t.Object({
    endpoints: t.Array(InferenceTypesInferenceEndpointInfoSchema),
  }),
  inferencePut1Params: t.Object({
    inference_id: t.UnionEnum(
      [
        'sparse_embedding',
        'text_embedding',
        'rerank',
        'completion',
        'chat_completion',
        'embedding',
        'document_extraction',
        'decision',
      ],
      { default: undefined },
    ),
    amazonsagemaker_inference_id: t.String(),
  }),
  inferencePut1Query: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  inferenceInference1Params: t.Object({
    inference_id: t.UnionEnum(
      [
        'sparse_embedding',
        'text_embedding',
        'rerank',
        'completion',
        'chat_completion',
        'embedding',
        'document_extraction',
        'decision',
      ],
      { default: undefined },
    ),
    amazonsagemaker_inference_id: t.String(),
  }),
  inferenceInference1Query: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  inferenceInference1Body: t.Object({
    query: t.Optional(
      t.String({
        description:
          'The query input, which is required only for the `rerank` task.\nIt is not required for other tasks.',
      }),
    ),
    input: t.Union([t.String(), t.Array(t.String())], {
      description:
        'The text on which you want to perform the inference task.\nIt can be a single string or an array.\n\n> info\n> Inference endpoints for the `completion` task type currently only support a single string as input.',
    }),
    input_type: t.Optional(
      t.String({
        description:
          'Specifies the input data type for the embedding model. The `input_type` parameter only applies to Inference Endpoints with the `embedding` or `text_embedding` task type. Possible values include:\n* `SEARCH`\n* `INGEST`\n* `CLASSIFICATION`\n* `CLUSTERING`\nNot all services support all values. Unsupported values will trigger a validation exception.\nAccepted values depend on the configured inference service, refer to the relevant service-specific documentation for more info.\n\n> info\n> The `input_type` parameter specified on the root level of the request body will take precedence over the `input_type` parameter specified in `task_settings`.',
      }),
    ),
    task_settings: t.Optional(InferenceTypesTaskSettingsSchema),
  }),
  inferenceDelete1Params: t.Object({
    inference_id: t.UnionEnum(
      [
        'sparse_embedding',
        'text_embedding',
        'rerank',
        'completion',
        'chat_completion',
        'embedding',
        'document_extraction',
        'decision',
      ],
      { default: undefined },
    ),
    amazonsagemaker_inference_id: t.String(),
  }),
  inferenceDelete1Query: t.Object({
    dry_run: t.Optional(t.Boolean({ default: false })),
    force: t.Optional(t.Boolean({ default: false })),
  }),
  inferencePutRegionPolicyQuery: t.Object({ force: t.Optional(t.Boolean({ default: false })) }),
  inferencePutRegionPolicyBody: t.Object({ region_policy: InferenceTypesRegionPolicySchema }),
  inferenceDocumentExtractionParams: t.Object({ inference_id: t.String() }),
  inferenceDocumentExtractionQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  inferenceDocumentExtractionBody: t.Object({
    input: InferenceDocumentExtractionDocumentExtractionInputSchema,
    task_settings: t.Optional(InferenceDocumentExtractionDocumentExtractionTaskSettingsSchema),
  }),
  inferenceEmbeddingParams: t.Object({ inference_id: t.String() }),
  inferenceEmbeddingQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  inferenceGetResponse200: t.Object({
    endpoints: t.Array(InferenceTypesInferenceEndpointInfoSchema),
  }),
  inferenceGet3Params: t.Object({
    inference_id: t.UnionEnum(
      [
        'sparse_embedding',
        'text_embedding',
        'rerank',
        'completion',
        'chat_completion',
        'embedding',
        'document_extraction',
        'decision',
      ],
      { default: undefined },
    ),
  }),
  inferenceGet3Response200: t.Object({
    endpoints: t.Array(InferenceTypesInferenceEndpointInfoSchema),
  }),
  inferencePutAi21Params: t.Object({
    inference_id: t.UnionEnum(['completion', 'chat_completion'], { default: undefined }),
    amazonsagemaker_inference_id: t.String(),
  }),
  inferencePutAi21Query: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  inferencePutAi21Body: t.Object({
    service: InferenceTypesAi21ServiceTypeSchema,
    service_settings: InferenceTypesAi21ServiceSettingsSchema,
  }),
  inferencePutAlibabacloudParams: t.Object({
    inference_id: t.UnionEnum(['completion', 'rerank', 'sparse_embedding', 'text_embedding'], {
      default: undefined,
    }),
    amazonsagemaker_inference_id: t.String(),
  }),
  inferencePutAlibabacloudQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  inferencePutAlibabacloudBody: t.Object({
    chunking_settings: t.Optional(InferenceTypesInferenceChunkingSettingsSchema),
    service: InferenceTypesAlibabaCloudServiceTypeSchema,
    service_settings: InferenceTypesAlibabaCloudServiceSettingsSchema,
    task_settings: t.Optional(InferenceTypesAlibabaCloudTaskSettingsSchema),
  }),
  inferencePutAmazonbedrockParams: t.Object({
    inference_id: t.UnionEnum(['chat_completion', 'completion', 'text_embedding'], {
      default: undefined,
    }),
    amazonsagemaker_inference_id: t.String(),
  }),
  inferencePutAmazonbedrockQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  inferencePutAmazonbedrockBody: t.Object({
    chunking_settings: t.Optional(InferenceTypesInferenceChunkingSettingsSchema),
    service: InferenceTypesAmazonBedrockServiceTypeSchema,
    service_settings: InferenceTypesAmazonBedrockServiceSettingsSchema,
    task_settings: t.Optional(InferenceTypesAmazonBedrockTaskSettingsSchema),
  }),
  inferencePutAmazonsagemakerParams: t.Object({
    inference_id: t.UnionEnum(
      ['text_embedding', 'completion', 'chat_completion', 'sparse_embedding', 'rerank'],
      { default: undefined },
    ),
    amazonsagemaker_inference_id: t.String(),
  }),
  inferencePutAmazonsagemakerQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  inferencePutAmazonsagemakerBody: t.Object({
    chunking_settings: t.Optional(InferenceTypesInferenceChunkingSettingsSchema),
    service: InferenceTypesAmazonSageMakerServiceTypeSchema,
    service_settings: InferenceTypesAmazonSageMakerServiceSettingsSchema,
    task_settings: t.Optional(InferenceTypesAmazonSageMakerTaskSettingsSchema),
  }),
  inferencePutAnthropicParams: t.Object({
    inference_id: t.UnionEnum(['completion', 'chat_completion'], { default: undefined }),
    amazonsagemaker_inference_id: t.String(),
  }),
  inferencePutAnthropicQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  inferencePutAnthropicBody: t.Object({
    service: InferenceTypesAnthropicServiceTypeSchema,
    service_settings: InferenceTypesAnthropicServiceSettingsSchema,
    task_settings: t.Optional(InferenceTypesAnthropicTaskSettingsSchema),
  }),
  inferencePutAzureaistudioParams: t.Object({
    inference_id: t.UnionEnum(['completion', 'rerank', 'text_embedding'], { default: undefined }),
    amazonsagemaker_inference_id: t.String(),
  }),
  inferencePutAzureaistudioQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  inferencePutAzureaistudioBody: t.Object({
    chunking_settings: t.Optional(InferenceTypesInferenceChunkingSettingsSchema),
    service: InferenceTypesAzureAiStudioServiceTypeSchema,
    service_settings: InferenceTypesAzureAiStudioServiceSettingsSchema,
    task_settings: t.Optional(InferenceTypesAzureAiStudioTaskSettingsSchema),
  }),
  inferencePutAzureopenaiParams: t.Object({
    inference_id: t.UnionEnum(['completion', 'chat_completion', 'text_embedding'], {
      default: undefined,
    }),
    amazonsagemaker_inference_id: t.String(),
  }),
  inferencePutAzureopenaiQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  inferencePutAzureopenaiBody: t.Object({
    chunking_settings: t.Optional(InferenceTypesInferenceChunkingSettingsSchema),
    service: InferenceTypesAzureOpenAIServiceTypeSchema,
    service_settings: InferenceTypesAzureOpenAIServiceSettingsSchema,
    task_settings: t.Optional(InferenceTypesAzureOpenAITaskSettingsSchema),
  }),
  inferencePutCohereParams: t.Object({
    inference_id: t.UnionEnum(['completion', 'rerank', 'text_embedding'], { default: undefined }),
    amazonsagemaker_inference_id: t.String(),
  }),
  inferencePutCohereQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  inferencePutCohereBody: t.Object({
    chunking_settings: t.Optional(InferenceTypesInferenceChunkingSettingsSchema),
    service: InferenceTypesCohereServiceTypeSchema,
    service_settings: InferenceTypesCohereServiceSettingsSchema,
    task_settings: t.Optional(InferenceTypesCohereTaskSettingsSchema),
  }),
  inferencePutContextualaiParams: t.Object({
    inference_id: t.Literal('rerank'),
    amazonsagemaker_inference_id: t.String(),
  }),
  inferencePutContextualaiQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  inferencePutContextualaiBody: t.Object({
    service: InferenceTypesContextualAIServiceTypeSchema,
    service_settings: InferenceTypesContextualAIServiceSettingsSchema,
    task_settings: t.Optional(InferenceTypesContextualAITaskSettingsSchema),
  }),
  inferencePutCustomParams: t.Object({
    inference_id: t.UnionEnum(['text_embedding', 'sparse_embedding', 'rerank', 'completion'], {
      default: undefined,
    }),
    amazonsagemaker_inference_id: t.String(),
  }),
  inferencePutCustomBody: t.Object({
    chunking_settings: t.Optional(InferenceTypesInferenceChunkingSettingsSchema),
    service: InferenceTypesCustomServiceTypeSchema,
    service_settings: InferenceTypesCustomServiceSettingsSchema,
    task_settings: t.Optional(InferenceTypesCustomTaskSettingsSchema),
  }),
  inferencePutDeepseekParams: t.Object({
    inference_id: t.UnionEnum(['completion', 'chat_completion'], { default: undefined }),
    amazonsagemaker_inference_id: t.String(),
  }),
  inferencePutDeepseekQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  inferencePutDeepseekBody: t.Object({
    service: InferenceTypesDeepSeekServiceTypeSchema,
    service_settings: InferenceTypesDeepSeekServiceSettingsSchema,
  }),
  inferencePutElasticsearchParams: t.Object({
    inference_id: t.UnionEnum(['rerank', 'sparse_embedding', 'text_embedding'], {
      default: undefined,
    }),
    amazonsagemaker_inference_id: t.String(),
  }),
  inferencePutElasticsearchQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  inferencePutElasticsearchBody: t.Object({
    chunking_settings: t.Optional(InferenceTypesInferenceChunkingSettingsSchema),
    service: InferenceTypesElasticsearchServiceTypeSchema,
    service_settings: InferenceTypesElasticsearchServiceSettingsSchema,
    task_settings: t.Optional(InferenceTypesElasticsearchTaskSettingsSchema),
  }),
  inferencePutElserParams: t.Object({
    inference_id: t.Literal('sparse_embedding'),
    amazonsagemaker_inference_id: t.String(),
  }),
  inferencePutElserQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  inferencePutElserBody: t.Object({
    chunking_settings: t.Optional(InferenceTypesInferenceChunkingSettingsSchema),
    service: InferenceTypesElserServiceTypeSchema,
    service_settings: InferenceTypesElserServiceSettingsSchema,
  }),
  inferencePutFireworksaiParams: t.Object({
    inference_id: t.UnionEnum(['chat_completion', 'completion', 'text_embedding'], {
      default: undefined,
    }),
    amazonsagemaker_inference_id: t.String(),
  }),
  inferencePutFireworksaiQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  inferencePutFireworksaiBody: t.Object({
    chunking_settings: t.Optional(InferenceTypesInferenceChunkingSettingsSchema),
    service: InferenceTypesFireworksAIServiceTypeSchema,
    service_settings: InferenceTypesFireworksAIServiceSettingsSchema,
    task_settings: t.Optional(InferenceTypesFireworksAITaskSettingsSchema),
  }),
  inferencePutGoogleaistudioParams: t.Object({
    inference_id: t.UnionEnum(['completion', 'text_embedding'], { default: undefined }),
    amazonsagemaker_inference_id: t.String(),
  }),
  inferencePutGoogleaistudioQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  inferencePutGoogleaistudioBody: t.Object({
    chunking_settings: t.Optional(InferenceTypesInferenceChunkingSettingsSchema),
    service: InferenceTypesGoogleAiServiceTypeSchema,
    service_settings: InferenceTypesGoogleAiStudioServiceSettingsSchema,
  }),
  inferencePutGooglevertexaiParams: t.Object({
    inference_id: t.UnionEnum(['rerank', 'text_embedding', 'completion', 'chat_completion'], {
      default: undefined,
    }),
    amazonsagemaker_inference_id: t.String(),
  }),
  inferencePutGooglevertexaiQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  inferencePutGooglevertexaiBody: t.Object({
    chunking_settings: t.Optional(InferenceTypesInferenceChunkingSettingsSchema),
    service: InferenceTypesGoogleVertexAIServiceTypeSchema,
    service_settings: InferenceTypesGoogleVertexAIServiceSettingsSchema,
    task_settings: t.Optional(InferenceTypesGoogleVertexAITaskSettingsSchema),
  }),
  inferencePutGroqParams: t.Object({
    inference_id: t.Literal('chat_completion'),
    amazonsagemaker_inference_id: t.String(),
  }),
  inferencePutGroqQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  inferencePutGroqBody: t.Object({
    service: InferenceTypesGroqServiceTypeSchema,
    service_settings: InferenceTypesGroqServiceSettingsSchema,
  }),
  inferencePutHuggingFaceParams: t.Object({
    inference_id: t.UnionEnum(['chat_completion', 'completion', 'rerank', 'text_embedding'], {
      default: undefined,
    }),
    amazonsagemaker_inference_id: t.String(),
  }),
  inferencePutHuggingFaceQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  inferencePutHuggingFaceBody: t.Object({
    chunking_settings: t.Optional(InferenceTypesInferenceChunkingSettingsSchema),
    service: InferenceTypesHuggingFaceServiceTypeSchema,
    service_settings: InferenceTypesHuggingFaceServiceSettingsSchema,
    task_settings: t.Optional(InferenceTypesHuggingFaceTaskSettingsSchema),
  }),
  inferencePutJinaaiParams: t.Object({
    inference_id: t.UnionEnum(['embedding', 'rerank', 'text_embedding'], { default: undefined }),
    amazonsagemaker_inference_id: t.String(),
  }),
  inferencePutJinaaiQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  inferencePutJinaaiBody: t.Object({
    chunking_settings: t.Optional(InferenceTypesInferenceChunkingSettingsSchema),
    service: InferenceTypesJinaAIServiceTypeSchema,
    service_settings: InferenceTypesJinaAIServiceSettingsSchema,
    task_settings: t.Optional(InferenceTypesJinaAITaskSettingsSchema),
  }),
  inferencePutLlamaParams: t.Object({
    inference_id: t.UnionEnum(['text_embedding', 'completion', 'chat_completion'], {
      default: undefined,
    }),
    amazonsagemaker_inference_id: t.String(),
  }),
  inferencePutLlamaQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  inferencePutLlamaBody: t.Object({
    chunking_settings: t.Optional(InferenceTypesInferenceChunkingSettingsSchema),
    service: InferenceTypesLlamaServiceTypeSchema,
    service_settings: InferenceTypesLlamaServiceSettingsSchema,
  }),
  inferencePutMistralParams: t.Object({
    inference_id: t.UnionEnum(['text_embedding', 'completion', 'chat_completion'], {
      default: undefined,
    }),
    amazonsagemaker_inference_id: t.String(),
  }),
  inferencePutMistralQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  inferencePutMistralBody: t.Object({
    chunking_settings: t.Optional(InferenceTypesInferenceChunkingSettingsSchema),
    service: InferenceTypesMistralServiceTypeSchema,
    service_settings: InferenceTypesMistralServiceSettingsSchema,
  }),
  inferencePutNvidiaParams: t.Object({
    inference_id: t.UnionEnum(['chat_completion', 'completion', 'rerank', 'text_embedding'], {
      default: undefined,
    }),
    amazonsagemaker_inference_id: t.String(),
  }),
  inferencePutNvidiaQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  inferencePutNvidiaBody: t.Object({
    chunking_settings: t.Optional(InferenceTypesInferenceChunkingSettingsSchema),
    service: InferenceTypesNvidiaServiceTypeSchema,
    service_settings: InferenceTypesNvidiaServiceSettingsSchema,
    task_settings: t.Optional(InferenceTypesNvidiaTaskSettingsSchema),
  }),
  inferencePutOpenaiParams: t.Object({
    inference_id: t.UnionEnum(['chat_completion', 'completion', 'text_embedding', 'embedding'], {
      default: undefined,
    }),
    amazonsagemaker_inference_id: t.String(),
  }),
  inferencePutOpenaiQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  inferencePutOpenaiBody: t.Object({
    chunking_settings: t.Optional(InferenceTypesInferenceChunkingSettingsSchema),
    service: InferenceTypesOpenAIServiceTypeSchema,
    service_settings: InferenceTypesOpenAIServiceSettingsSchema,
    task_settings: t.Optional(InferenceTypesOpenAITaskSettingsSchema),
  }),
  inferencePutOpenshiftAiParams: t.Object({
    inference_id: t.UnionEnum(['text_embedding', 'completion', 'chat_completion', 'rerank'], {
      default: undefined,
    }),
    amazonsagemaker_inference_id: t.String(),
  }),
  inferencePutOpenshiftAiQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  inferencePutOpenshiftAiBody: t.Object({
    chunking_settings: t.Optional(InferenceTypesInferenceChunkingSettingsSchema),
    service: InferenceTypesOpenShiftAiServiceTypeSchema,
    service_settings: InferenceTypesOpenShiftAiServiceSettingsSchema,
    task_settings: t.Optional(InferenceTypesOpenShiftAiTaskSettingsSchema),
  }),
  inferencePutVoyageaiParams: t.Object({
    inference_id: t.UnionEnum(['text_embedding', 'rerank'], { default: undefined }),
    amazonsagemaker_inference_id: t.String(),
  }),
  inferencePutVoyageaiQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  inferencePutVoyageaiBody: t.Object({
    chunking_settings: t.Optional(InferenceTypesInferenceChunkingSettingsSchema),
    service: InferenceTypesVoyageAIServiceTypeSchema,
    service_settings: InferenceTypesVoyageAIServiceSettingsSchema,
    task_settings: t.Optional(InferenceTypesVoyageAITaskSettingsSchema),
  }),
  inferencePutWatsonxParams: t.Object({
    inference_id: t.UnionEnum(['text_embedding', 'rerank', 'chat_completion', 'completion'], {
      default: undefined,
    }),
    amazonsagemaker_inference_id: t.String(),
  }),
  inferencePutWatsonxQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  inferencePutWatsonxBody: t.Object({
    chunking_settings: t.Optional(InferenceTypesInferenceChunkingSettingsSchema),
    service: InferenceTypesWatsonxServiceTypeSchema,
    service_settings: InferenceTypesWatsonxServiceSettingsSchema,
  }),
  inferenceRerankParams: t.Object({ inference_id: t.String() }),
  inferenceRerankQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  inferenceRerankBody: t.Object({
    query: InferenceRerankRerankQuerySchema,
    input: InferenceRerankRerankInputSchema,
    return_documents: t.Optional(
      t.Boolean({ description: 'Include the document text in the response.' }),
    ),
    top_n: t.Optional(t.Number({ description: 'Limit the response to the top N documents.' })),
    task_settings: t.Optional(InferenceTypesTaskSettingsSchema),
  }),
  inferenceSparseEmbeddingParams: t.Object({ inference_id: t.String() }),
  inferenceSparseEmbeddingQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  inferenceSparseEmbeddingBody: t.Object({
    input: t.Union([t.String(), t.Array(t.String())], {
      description: 'Inference input.\nEither a string or an array of strings.',
    }),
    task_settings: t.Optional(InferenceTypesTaskSettingsSchema),
  }),
  inferenceStreamCompletionParams: t.Object({ inference_id: t.String() }),
  inferenceStreamCompletionQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  inferenceStreamCompletionBody: t.Object({
    input: t.Union([t.String(), t.Array(t.String())], {
      description:
        'The text on which you want to perform the inference task.\nIt can be a single string or an array.\n\nNOTE: Inference endpoints for the completion task type currently only support a single string as input.',
    }),
    task_settings: t.Optional(InferenceTypesTaskSettingsSchema),
  }),
  inferenceTextEmbeddingParams: t.Object({ inference_id: t.String() }),
  inferenceTextEmbeddingQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  inferenceTextEmbeddingBody: t.Object({
    input: t.Union([t.String(), t.Array(t.String())], {
      description: 'Inference input.\nEither a string or an array of strings.',
    }),
    input_type: t.Optional(
      t.String({
        description:
          'The input data type for the text embedding model. Possible values include:\n* `SEARCH`\n* `INGEST`\n* `CLASSIFICATION`\n* `CLUSTERING`\nNot all services support all values. Unsupported values will trigger a validation exception.\nAccepted values depend on the configured inference service, refer to the relevant service-specific documentation for more info.\n\n> info\n> The `input_type` parameter specified on the root level of the request body will take precedence over the `input_type` parameter specified in `task_settings`.',
      }),
    ),
    task_settings: t.Optional(InferenceTypesTaskSettingsSchema),
  }),
  inferenceUpdateParams: t.Object({ inference_id: t.String() }),
  inferenceUpdateQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  inferenceUpdate1Params: t.Object({
    inference_id: t.UnionEnum(
      [
        'sparse_embedding',
        'text_embedding',
        'rerank',
        'completion',
        'chat_completion',
        'embedding',
        'document_extraction',
        'decision',
      ],
      { default: undefined },
    ),
    amazonsagemaker_inference_id: t.String(),
  }),
  inferenceUpdate1Query: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
} as const

export type InferenceModel = {
  [k in keyof typeof InferenceModel]: UnwrapSchema<(typeof InferenceModel)[k]>
}
