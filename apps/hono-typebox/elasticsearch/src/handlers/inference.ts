import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  TypesIdSchema,
  TypesDurationSchema,
  InferenceTypesRequestChatCompletionSchema,
  InferenceTypesTaskSettingsSchema,
  InferenceDecisionDecisionInputSchema,
  InferenceDecisionDecisionTaskSettingsSchema,
  InferenceTypesTaskTypeSchema,
  InferenceDocumentExtractionDocumentExtractionInputSchema,
  InferenceDocumentExtractionDocumentExtractionTaskSettingsSchema,
  InferenceTypesRequestEmbeddingSchema,
  InferenceTypesInferenceEndpointSchema,
  InferenceTypesInferenceChunkingSettingsSchema,
  InferenceTypesRegionPolicySchema,
  InferenceTypesAi21TaskTypeSchema,
  InferenceTypesAi21ServiceTypeSchema,
  InferenceTypesAi21ServiceSettingsSchema,
  InferenceTypesAlibabaCloudTaskTypeSchema,
  InferenceTypesAlibabaCloudServiceTypeSchema,
  InferenceTypesAlibabaCloudServiceSettingsSchema,
  InferenceTypesAlibabaCloudTaskSettingsSchema,
  InferenceTypesAmazonBedrockTaskTypeSchema,
  InferenceTypesAmazonBedrockServiceTypeSchema,
  InferenceTypesAmazonBedrockServiceSettingsSchema,
  InferenceTypesAmazonBedrockTaskSettingsSchema,
  InferenceTypesTaskTypeAmazonSageMakerSchema,
  InferenceTypesAmazonSageMakerServiceTypeSchema,
  InferenceTypesAmazonSageMakerServiceSettingsSchema,
  InferenceTypesAmazonSageMakerTaskSettingsSchema,
  InferenceTypesAnthropicTaskTypeSchema,
  InferenceTypesAnthropicServiceTypeSchema,
  InferenceTypesAnthropicServiceSettingsSchema,
  InferenceTypesAnthropicTaskSettingsSchema,
  InferenceTypesAzureAiStudioTaskTypeSchema,
  InferenceTypesAzureAiStudioServiceTypeSchema,
  InferenceTypesAzureAiStudioServiceSettingsSchema,
  InferenceTypesAzureAiStudioTaskSettingsSchema,
  InferenceTypesAzureOpenAITaskTypeSchema,
  InferenceTypesAzureOpenAIServiceTypeSchema,
  InferenceTypesAzureOpenAIServiceSettingsSchema,
  InferenceTypesAzureOpenAITaskSettingsSchema,
  InferenceTypesCohereTaskTypeSchema,
  InferenceTypesCohereServiceTypeSchema,
  InferenceTypesCohereServiceSettingsSchema,
  InferenceTypesCohereTaskSettingsSchema,
  InferenceTypesTaskTypeContextualAISchema,
  InferenceTypesContextualAIServiceTypeSchema,
  InferenceTypesContextualAIServiceSettingsSchema,
  InferenceTypesContextualAITaskSettingsSchema,
  InferenceTypesCustomTaskTypeSchema,
  InferenceTypesCustomServiceTypeSchema,
  InferenceTypesCustomServiceSettingsSchema,
  InferenceTypesCustomTaskSettingsSchema,
  InferenceTypesTaskTypeDeepSeekSchema,
  InferenceTypesDeepSeekServiceTypeSchema,
  InferenceTypesDeepSeekServiceSettingsSchema,
  InferenceTypesElasticsearchTaskTypeSchema,
  InferenceTypesElasticsearchServiceTypeSchema,
  InferenceTypesElasticsearchServiceSettingsSchema,
  InferenceTypesElasticsearchTaskSettingsSchema,
  InferenceTypesElserTaskTypeSchema,
  InferenceTypesElserServiceTypeSchema,
  InferenceTypesElserServiceSettingsSchema,
  InferenceTypesFireworksAITaskTypeSchema,
  InferenceTypesFireworksAIServiceTypeSchema,
  InferenceTypesFireworksAIServiceSettingsSchema,
  InferenceTypesFireworksAITaskSettingsSchema,
  InferenceTypesGoogleAiStudioTaskTypeSchema,
  InferenceTypesGoogleAiServiceTypeSchema,
  InferenceTypesGoogleAiStudioServiceSettingsSchema,
  InferenceTypesGoogleVertexAITaskTypeSchema,
  InferenceTypesGoogleVertexAIServiceTypeSchema,
  InferenceTypesGoogleVertexAIServiceSettingsSchema,
  InferenceTypesGoogleVertexAITaskSettingsSchema,
  InferenceTypesGroqTaskTypeSchema,
  InferenceTypesGroqServiceTypeSchema,
  InferenceTypesGroqServiceSettingsSchema,
  InferenceTypesHuggingFaceTaskTypeSchema,
  InferenceTypesHuggingFaceServiceTypeSchema,
  InferenceTypesHuggingFaceServiceSettingsSchema,
  InferenceTypesHuggingFaceTaskSettingsSchema,
  InferenceTypesJinaAITaskTypeSchema,
  InferenceTypesJinaAIServiceTypeSchema,
  InferenceTypesJinaAIServiceSettingsSchema,
  InferenceTypesJinaAITaskSettingsSchema,
  InferenceTypesLlamaTaskTypeSchema,
  InferenceTypesLlamaServiceTypeSchema,
  InferenceTypesLlamaServiceSettingsSchema,
  InferenceTypesMistralTaskTypeSchema,
  InferenceTypesMistralServiceTypeSchema,
  InferenceTypesMistralServiceSettingsSchema,
  InferenceTypesNvidiaTaskTypeSchema,
  InferenceTypesNvidiaServiceTypeSchema,
  InferenceTypesNvidiaServiceSettingsSchema,
  InferenceTypesNvidiaTaskSettingsSchema,
  InferenceTypesOpenAITaskTypeSchema,
  InferenceTypesOpenAIServiceTypeSchema,
  InferenceTypesOpenAIServiceSettingsSchema,
  InferenceTypesOpenAITaskSettingsSchema,
  InferenceTypesOpenShiftAiTaskTypeSchema,
  InferenceTypesOpenShiftAiServiceTypeSchema,
  InferenceTypesOpenShiftAiServiceSettingsSchema,
  InferenceTypesOpenShiftAiTaskSettingsSchema,
  InferenceTypesVoyageAITaskTypeSchema,
  InferenceTypesVoyageAIServiceTypeSchema,
  InferenceTypesVoyageAIServiceSettingsSchema,
  InferenceTypesVoyageAITaskSettingsSchema,
  InferenceTypesWatsonxTaskTypeSchema,
  InferenceTypesWatsonxServiceTypeSchema,
  InferenceTypesWatsonxServiceSettingsSchema,
  InferenceRerankRerankQuerySchema,
  InferenceRerankRerankInputSchema,
} from '../components'

export const inferenceHandler = new Hono()
  .post(
    '/_inference/chat_completion/:inference_id',
    tbValidator('param', Type.Object({ inference_id: TypesIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '120s' })),
      }),
    ),
    tbValidator('json', InferenceTypesRequestChatCompletionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_inference/chat_completion/:inference_id/_stream',
    tbValidator('param', Type.Object({ inference_id: TypesIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '120s' })),
      }),
    ),
    tbValidator('json', InferenceTypesRequestChatCompletionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_inference/completion/:inference_id',
    tbValidator('param', Type.Object({ inference_id: TypesIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '120s' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        input: Type.Union([Type.String(), Type.Array(Type.String())], {
          description: 'Inference input.\nEither a string or an array of strings.',
        }),
        task_settings: Type.Optional(InferenceTypesTaskSettingsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_inference/decision/:inference_id',
    tbValidator('param', Type.Object({ inference_id: TypesIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        input: InferenceDecisionDecisionInputSchema,
        task_settings: Type.Optional(InferenceDecisionDecisionTaskSettingsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_inference/:inference_id',
    tbValidator('param', Type.Object({ inference_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:inference_id',
    tbValidator('param', Type.Object({ inference_id: TypesIdSchema })),
    tbValidator('query', Type.Object({ timeout: Type.Optional(TypesDurationSchema) })),
    tbValidator('json', InferenceTypesInferenceEndpointSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_inference/:inference_id',
    tbValidator('param', Type.Object({ inference_id: TypesIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        query: Type.Optional(
          Type.String({
            description:
              'The query input, which is required only for the `rerank` task.\nIt is not required for other tasks.',
          }),
        ),
        input: Type.Union([Type.String(), Type.Array(Type.String())], {
          description:
            'The text on which you want to perform the inference task.\nIt can be a single string or an array.\n\n> info\n> Inference endpoints for the `completion` task type currently only support a single string as input.',
        }),
        input_type: Type.Optional(
          Type.String({
            description:
              'Specifies the input data type for the embedding model. The `input_type` parameter only applies to Inference Endpoints with the `embedding` or `text_embedding` task type. Possible values include:\n* `SEARCH`\n* `INGEST`\n* `CLASSIFICATION`\n* `CLUSTERING`\nNot all services support all values. Unsupported values will trigger a validation exception.\nAccepted values depend on the configured inference service, refer to the relevant service-specific documentation for more info.\n\n> info\n> The `input_type` parameter specified on the root level of the request body will take precedence over the `input_type` parameter specified in `task_settings`.',
          }),
        ),
        task_settings: Type.Optional(InferenceTypesTaskSettingsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_inference/:inference_id',
    tbValidator('param', Type.Object({ inference_id: TypesIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        dry_run: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        force: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_inference/:task_type/:inference_id',
    tbValidator(
      'param',
      Type.Object({ task_type: InferenceTypesTaskTypeSchema, inference_id: TypesIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:inference_id',
    tbValidator(
      'param',
      Type.Object({ task_type: InferenceTypesTaskTypeSchema, inference_id: TypesIdSchema }),
    ),
    tbValidator('query', Type.Object({ timeout: Type.Optional(TypesDurationSchema) })),
    tbValidator('json', InferenceTypesInferenceEndpointSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_inference/:task_type/:inference_id',
    tbValidator(
      'param',
      Type.Object({ task_type: InferenceTypesTaskTypeSchema, inference_id: TypesIdSchema }),
    ),
    tbValidator(
      'query',
      Type.Object({
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        query: Type.Optional(
          Type.String({
            description:
              'The query input, which is required only for the `rerank` task.\nIt is not required for other tasks.',
          }),
        ),
        input: Type.Union([Type.String(), Type.Array(Type.String())], {
          description:
            'The text on which you want to perform the inference task.\nIt can be a single string or an array.\n\n> info\n> Inference endpoints for the `completion` task type currently only support a single string as input.',
        }),
        input_type: Type.Optional(
          Type.String({
            description:
              'Specifies the input data type for the embedding model. The `input_type` parameter only applies to Inference Endpoints with the `embedding` or `text_embedding` task type. Possible values include:\n* `SEARCH`\n* `INGEST`\n* `CLASSIFICATION`\n* `CLUSTERING`\nNot all services support all values. Unsupported values will trigger a validation exception.\nAccepted values depend on the configured inference service, refer to the relevant service-specific documentation for more info.\n\n> info\n> The `input_type` parameter specified on the root level of the request body will take precedence over the `input_type` parameter specified in `task_settings`.',
          }),
        ),
        task_settings: Type.Optional(InferenceTypesTaskSettingsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_inference/:task_type/:inference_id',
    tbValidator(
      'param',
      Type.Object({ task_type: InferenceTypesTaskTypeSchema, inference_id: TypesIdSchema }),
    ),
    tbValidator(
      'query',
      Type.Object({
        dry_run: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        force: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_inference/_region_policy', (c) => { throw new Error('Not implemented') })
  .put(
    '/_inference/_region_policy',
    tbValidator(
      'query',
      Type.Object({
        force: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', Type.Object({ region_policy: InferenceTypesRegionPolicySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/_inference/_region_policy', (c) => { throw new Error('Not implemented') })
  .post(
    '/_inference/document_extraction/:inference_id',
    tbValidator('param', Type.Object({ inference_id: TypesIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '120s' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        input: InferenceDocumentExtractionDocumentExtractionInputSchema,
        task_settings: Type.Optional(
          InferenceDocumentExtractionDocumentExtractionTaskSettingsSchema,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_inference/embedding/:inference_id',
    tbValidator('param', Type.Object({ inference_id: TypesIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator('json', InferenceTypesRequestEmbeddingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_inference', (c) => { throw new Error('Not implemented') })
  .get(
    '/_inference/:task_type/_all',
    tbValidator('param', Type.Object({ task_type: InferenceTypesTaskTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:ai21_inference_id',
    tbValidator(
      'param',
      Type.Object({
        task_type: InferenceTypesAi21TaskTypeSchema,
        ai21_inference_id: TypesIdSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        service: InferenceTypesAi21ServiceTypeSchema,
        service_settings: InferenceTypesAi21ServiceSettingsSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:alibabacloud_inference_id',
    tbValidator(
      'param',
      Type.Object({
        task_type: InferenceTypesAlibabaCloudTaskTypeSchema,
        alibabacloud_inference_id: TypesIdSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        chunking_settings: Type.Optional(InferenceTypesInferenceChunkingSettingsSchema),
        service: InferenceTypesAlibabaCloudServiceTypeSchema,
        service_settings: InferenceTypesAlibabaCloudServiceSettingsSchema,
        task_settings: Type.Optional(InferenceTypesAlibabaCloudTaskSettingsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:amazonbedrock_inference_id',
    tbValidator(
      'param',
      Type.Object({
        task_type: InferenceTypesAmazonBedrockTaskTypeSchema,
        amazonbedrock_inference_id: TypesIdSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        chunking_settings: Type.Optional(InferenceTypesInferenceChunkingSettingsSchema),
        service: InferenceTypesAmazonBedrockServiceTypeSchema,
        service_settings: InferenceTypesAmazonBedrockServiceSettingsSchema,
        task_settings: Type.Optional(InferenceTypesAmazonBedrockTaskSettingsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:amazonsagemaker_inference_id',
    tbValidator(
      'param',
      Type.Object({
        task_type: InferenceTypesTaskTypeAmazonSageMakerSchema,
        amazonsagemaker_inference_id: TypesIdSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        chunking_settings: Type.Optional(InferenceTypesInferenceChunkingSettingsSchema),
        service: InferenceTypesAmazonSageMakerServiceTypeSchema,
        service_settings: InferenceTypesAmazonSageMakerServiceSettingsSchema,
        task_settings: Type.Optional(InferenceTypesAmazonSageMakerTaskSettingsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:anthropic_inference_id',
    tbValidator(
      'param',
      Type.Object({
        task_type: InferenceTypesAnthropicTaskTypeSchema,
        anthropic_inference_id: TypesIdSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        service: InferenceTypesAnthropicServiceTypeSchema,
        service_settings: InferenceTypesAnthropicServiceSettingsSchema,
        task_settings: Type.Optional(InferenceTypesAnthropicTaskSettingsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:azureaistudio_inference_id',
    tbValidator(
      'param',
      Type.Object({
        task_type: InferenceTypesAzureAiStudioTaskTypeSchema,
        azureaistudio_inference_id: TypesIdSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        chunking_settings: Type.Optional(InferenceTypesInferenceChunkingSettingsSchema),
        service: InferenceTypesAzureAiStudioServiceTypeSchema,
        service_settings: InferenceTypesAzureAiStudioServiceSettingsSchema,
        task_settings: Type.Optional(InferenceTypesAzureAiStudioTaskSettingsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:azureopenai_inference_id',
    tbValidator(
      'param',
      Type.Object({
        task_type: InferenceTypesAzureOpenAITaskTypeSchema,
        azureopenai_inference_id: TypesIdSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        chunking_settings: Type.Optional(InferenceTypesInferenceChunkingSettingsSchema),
        service: InferenceTypesAzureOpenAIServiceTypeSchema,
        service_settings: InferenceTypesAzureOpenAIServiceSettingsSchema,
        task_settings: Type.Optional(InferenceTypesAzureOpenAITaskSettingsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:cohere_inference_id',
    tbValidator(
      'param',
      Type.Object({
        task_type: InferenceTypesCohereTaskTypeSchema,
        cohere_inference_id: TypesIdSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        chunking_settings: Type.Optional(InferenceTypesInferenceChunkingSettingsSchema),
        service: InferenceTypesCohereServiceTypeSchema,
        service_settings: InferenceTypesCohereServiceSettingsSchema,
        task_settings: Type.Optional(InferenceTypesCohereTaskSettingsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:contextualai_inference_id',
    tbValidator(
      'param',
      Type.Object({
        task_type: InferenceTypesTaskTypeContextualAISchema,
        contextualai_inference_id: TypesIdSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        service: InferenceTypesContextualAIServiceTypeSchema,
        service_settings: InferenceTypesContextualAIServiceSettingsSchema,
        task_settings: Type.Optional(InferenceTypesContextualAITaskSettingsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:custom_inference_id',
    tbValidator(
      'param',
      Type.Object({
        task_type: InferenceTypesCustomTaskTypeSchema,
        custom_inference_id: TypesIdSchema,
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        chunking_settings: Type.Optional(InferenceTypesInferenceChunkingSettingsSchema),
        service: InferenceTypesCustomServiceTypeSchema,
        service_settings: InferenceTypesCustomServiceSettingsSchema,
        task_settings: Type.Optional(InferenceTypesCustomTaskSettingsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:deepseek_inference_id',
    tbValidator(
      'param',
      Type.Object({
        task_type: InferenceTypesTaskTypeDeepSeekSchema,
        deepseek_inference_id: TypesIdSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        service: InferenceTypesDeepSeekServiceTypeSchema,
        service_settings: InferenceTypesDeepSeekServiceSettingsSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:elasticsearch_inference_id',
    tbValidator(
      'param',
      Type.Object({
        task_type: InferenceTypesElasticsearchTaskTypeSchema,
        elasticsearch_inference_id: TypesIdSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        chunking_settings: Type.Optional(InferenceTypesInferenceChunkingSettingsSchema),
        service: InferenceTypesElasticsearchServiceTypeSchema,
        service_settings: InferenceTypesElasticsearchServiceSettingsSchema,
        task_settings: Type.Optional(InferenceTypesElasticsearchTaskSettingsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:elser_inference_id',
    tbValidator(
      'param',
      Type.Object({
        task_type: InferenceTypesElserTaskTypeSchema,
        elser_inference_id: TypesIdSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        chunking_settings: Type.Optional(InferenceTypesInferenceChunkingSettingsSchema),
        service: InferenceTypesElserServiceTypeSchema,
        service_settings: InferenceTypesElserServiceSettingsSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:fireworksai_inference_id',
    tbValidator(
      'param',
      Type.Object({
        task_type: InferenceTypesFireworksAITaskTypeSchema,
        fireworksai_inference_id: TypesIdSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        chunking_settings: Type.Optional(InferenceTypesInferenceChunkingSettingsSchema),
        service: InferenceTypesFireworksAIServiceTypeSchema,
        service_settings: InferenceTypesFireworksAIServiceSettingsSchema,
        task_settings: Type.Optional(InferenceTypesFireworksAITaskSettingsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:googleaistudio_inference_id',
    tbValidator(
      'param',
      Type.Object({
        task_type: InferenceTypesGoogleAiStudioTaskTypeSchema,
        googleaistudio_inference_id: TypesIdSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        chunking_settings: Type.Optional(InferenceTypesInferenceChunkingSettingsSchema),
        service: InferenceTypesGoogleAiServiceTypeSchema,
        service_settings: InferenceTypesGoogleAiStudioServiceSettingsSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:googlevertexai_inference_id',
    tbValidator(
      'param',
      Type.Object({
        task_type: InferenceTypesGoogleVertexAITaskTypeSchema,
        googlevertexai_inference_id: TypesIdSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        chunking_settings: Type.Optional(InferenceTypesInferenceChunkingSettingsSchema),
        service: InferenceTypesGoogleVertexAIServiceTypeSchema,
        service_settings: InferenceTypesGoogleVertexAIServiceSettingsSchema,
        task_settings: Type.Optional(InferenceTypesGoogleVertexAITaskSettingsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:groq_inference_id',
    tbValidator(
      'param',
      Type.Object({
        task_type: InferenceTypesGroqTaskTypeSchema,
        groq_inference_id: TypesIdSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        service: InferenceTypesGroqServiceTypeSchema,
        service_settings: InferenceTypesGroqServiceSettingsSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:huggingface_inference_id',
    tbValidator(
      'param',
      Type.Object({
        task_type: InferenceTypesHuggingFaceTaskTypeSchema,
        huggingface_inference_id: TypesIdSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        chunking_settings: Type.Optional(InferenceTypesInferenceChunkingSettingsSchema),
        service: InferenceTypesHuggingFaceServiceTypeSchema,
        service_settings: InferenceTypesHuggingFaceServiceSettingsSchema,
        task_settings: Type.Optional(InferenceTypesHuggingFaceTaskSettingsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:jinaai_inference_id',
    tbValidator(
      'param',
      Type.Object({
        task_type: InferenceTypesJinaAITaskTypeSchema,
        jinaai_inference_id: TypesIdSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        chunking_settings: Type.Optional(InferenceTypesInferenceChunkingSettingsSchema),
        service: InferenceTypesJinaAIServiceTypeSchema,
        service_settings: InferenceTypesJinaAIServiceSettingsSchema,
        task_settings: Type.Optional(InferenceTypesJinaAITaskSettingsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:llama_inference_id',
    tbValidator(
      'param',
      Type.Object({
        task_type: InferenceTypesLlamaTaskTypeSchema,
        llama_inference_id: TypesIdSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        chunking_settings: Type.Optional(InferenceTypesInferenceChunkingSettingsSchema),
        service: InferenceTypesLlamaServiceTypeSchema,
        service_settings: InferenceTypesLlamaServiceSettingsSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:mistral_inference_id',
    tbValidator(
      'param',
      Type.Object({
        task_type: InferenceTypesMistralTaskTypeSchema,
        mistral_inference_id: TypesIdSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        chunking_settings: Type.Optional(InferenceTypesInferenceChunkingSettingsSchema),
        service: InferenceTypesMistralServiceTypeSchema,
        service_settings: InferenceTypesMistralServiceSettingsSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:nvidia_inference_id',
    tbValidator(
      'param',
      Type.Object({
        task_type: InferenceTypesNvidiaTaskTypeSchema,
        nvidia_inference_id: TypesIdSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        chunking_settings: Type.Optional(InferenceTypesInferenceChunkingSettingsSchema),
        service: InferenceTypesNvidiaServiceTypeSchema,
        service_settings: InferenceTypesNvidiaServiceSettingsSchema,
        task_settings: Type.Optional(InferenceTypesNvidiaTaskSettingsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:openai_inference_id',
    tbValidator(
      'param',
      Type.Object({
        task_type: InferenceTypesOpenAITaskTypeSchema,
        openai_inference_id: TypesIdSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        chunking_settings: Type.Optional(InferenceTypesInferenceChunkingSettingsSchema),
        service: InferenceTypesOpenAIServiceTypeSchema,
        service_settings: InferenceTypesOpenAIServiceSettingsSchema,
        task_settings: Type.Optional(InferenceTypesOpenAITaskSettingsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:openshiftai_inference_id',
    tbValidator(
      'param',
      Type.Object({
        task_type: InferenceTypesOpenShiftAiTaskTypeSchema,
        openshiftai_inference_id: TypesIdSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        chunking_settings: Type.Optional(InferenceTypesInferenceChunkingSettingsSchema),
        service: InferenceTypesOpenShiftAiServiceTypeSchema,
        service_settings: InferenceTypesOpenShiftAiServiceSettingsSchema,
        task_settings: Type.Optional(InferenceTypesOpenShiftAiTaskSettingsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:voyageai_inference_id',
    tbValidator(
      'param',
      Type.Object({
        task_type: InferenceTypesVoyageAITaskTypeSchema,
        voyageai_inference_id: TypesIdSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        chunking_settings: Type.Optional(InferenceTypesInferenceChunkingSettingsSchema),
        service: InferenceTypesVoyageAIServiceTypeSchema,
        service_settings: InferenceTypesVoyageAIServiceSettingsSchema,
        task_settings: Type.Optional(InferenceTypesVoyageAITaskSettingsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:watsonx_inference_id',
    tbValidator(
      'param',
      Type.Object({
        task_type: InferenceTypesWatsonxTaskTypeSchema,
        watsonx_inference_id: TypesIdSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        chunking_settings: Type.Optional(InferenceTypesInferenceChunkingSettingsSchema),
        service: InferenceTypesWatsonxServiceTypeSchema,
        service_settings: InferenceTypesWatsonxServiceSettingsSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_inference/rerank/:inference_id',
    tbValidator('param', Type.Object({ inference_id: TypesIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        query: InferenceRerankRerankQuerySchema,
        input: InferenceRerankRerankInputSchema,
        return_documents: Type.Optional(
          Type.Boolean({ description: 'Include the document text in the response.' }),
        ),
        top_n: Type.Optional(
          Type.Number({ description: 'Limit the response to the top N documents.' }),
        ),
        task_settings: Type.Optional(InferenceTypesTaskSettingsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_inference/sparse_embedding/:inference_id',
    tbValidator('param', Type.Object({ inference_id: TypesIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        input: Type.Union([Type.String(), Type.Array(Type.String())], {
          description: 'Inference input.\nEither a string or an array of strings.',
        }),
        task_settings: Type.Optional(InferenceTypesTaskSettingsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_inference/completion/:inference_id/_stream',
    tbValidator('param', Type.Object({ inference_id: TypesIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        input: Type.Union([Type.String(), Type.Array(Type.String())], {
          description:
            'The text on which you want to perform the inference task.\nIt can be a single string or an array.\n\nNOTE: Inference endpoints for the completion task type currently only support a single string as input.',
        }),
        task_settings: Type.Optional(InferenceTypesTaskSettingsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_inference/text_embedding/:inference_id',
    tbValidator('param', Type.Object({ inference_id: TypesIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        input: Type.Union([Type.String(), Type.Array(Type.String())], {
          description: 'Inference input.\nEither a string or an array of strings.',
        }),
        input_type: Type.Optional(
          Type.String({
            description:
              'The input data type for the text embedding model. Possible values include:\n* `SEARCH`\n* `INGEST`\n* `CLASSIFICATION`\n* `CLUSTERING`\nNot all services support all values. Unsupported values will trigger a validation exception.\nAccepted values depend on the configured inference service, refer to the relevant service-specific documentation for more info.\n\n> info\n> The `input_type` parameter specified on the root level of the request body will take precedence over the `input_type` parameter specified in `task_settings`.',
          }),
        ),
        task_settings: Type.Optional(InferenceTypesTaskSettingsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:inference_id/_update',
    tbValidator('param', Type.Object({ inference_id: TypesIdSchema })),
    tbValidator('query', Type.Object({ timeout: Type.Optional(TypesDurationSchema) })),
    tbValidator('json', InferenceTypesInferenceEndpointSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:inference_id/_update',
    tbValidator(
      'param',
      Type.Object({ task_type: InferenceTypesTaskTypeSchema, inference_id: TypesIdSchema }),
    ),
    tbValidator('query', Type.Object({ timeout: Type.Optional(TypesDurationSchema) })),
    tbValidator('json', InferenceTypesInferenceEndpointSchema),
    (c) => { throw new Error('Not implemented') },
  )
