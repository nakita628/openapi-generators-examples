import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ inference_id: TypesIdSchema })),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '120s') })),
    sValidator('json', InferenceTypesRequestChatCompletionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_inference/chat_completion/:inference_id/_stream',
    sValidator('param', v.object({ inference_id: TypesIdSchema })),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '120s') })),
    sValidator('json', InferenceTypesRequestChatCompletionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_inference/completion/:inference_id',
    sValidator('param', v.object({ inference_id: TypesIdSchema })),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '120s') })),
    sValidator(
      'json',
      v.object({
        input: v.pipe(
          v.union([v.string(), v.array(v.string())]),
          v.description('Inference input.\nEither a string or an array of strings.'),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesTaskSettingsSchema,
            v.description(
              'Task settings for the individual inference request. These settings are specific to the <task_type> you specified and override the task settings specified when initializing the service.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_inference/decision/:inference_id',
    sValidator('param', v.object({ inference_id: TypesIdSchema })),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    sValidator(
      'json',
      v.object({
        input: v.pipe(
          InferenceDecisionDecisionInputSchema,
          v.description(
            'The input to answer the questions about.\nIt can be specified as a string, or as an object.\nThe object form additionally allows specifying images.\n\nstring example:\n```\n"input": "I was charged twice for my order and nobody answers my emails."\n```\nobject example:\n```\n"input": {\n  "type": "image",\n  "format": "base64",\n  "value": "data:image/jpeg;base64,..."\n}\n```',
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceDecisionDecisionTaskSettingsSchema,
            v.description(
              'Task settings for the individual inference request.\nThese settings override the task settings specified when creating the inference endpoint.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_inference/:inference_id',
    sValidator('param', v.object({ inference_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:inference_id',
    sValidator('param', v.object({ inference_id: TypesIdSchema })),
    sValidator('query', v.partial(v.object({ timeout: TypesDurationSchema }))),
    sValidator('json', InferenceTypesInferenceEndpointSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_inference/:inference_id',
    sValidator('param', v.object({ inference_id: TypesIdSchema })),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    sValidator(
      'json',
      v.object({
        query: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The query input, which is required only for the `rerank` task.\nIt is not required for other tasks.',
            ),
          ),
        ),
        input: v.pipe(
          v.union([v.string(), v.array(v.string())]),
          v.description(
            'The text on which you want to perform the inference task.\nIt can be a single string or an array.\n\n> info\n> Inference endpoints for the `completion` task type currently only support a single string as input.',
          ),
        ),
        input_type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the input data type for the embedding model. The `input_type` parameter only applies to Inference Endpoints with the `embedding` or `text_embedding` task type. Possible values include:\n* `SEARCH`\n* `INGEST`\n* `CLASSIFICATION`\n* `CLUSTERING`\nNot all services support all values. Unsupported values will trigger a validation exception.\nAccepted values depend on the configured inference service, refer to the relevant service-specific documentation for more info.\n\n> info\n> The `input_type` parameter specified on the root level of the request body will take precedence over the `input_type` parameter specified in `task_settings`.',
            ),
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesTaskSettingsSchema,
            v.description(
              'Task settings for the individual inference request.\nThese settings are specific to the task type you specified and override the task settings specified when initializing the service.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_inference/:inference_id',
    sValidator('param', v.object({ inference_id: TypesIdSchema })),
    sValidator(
      'query',
      v.object({
        dry_run: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_inference/:task_type/:inference_id',
    sValidator(
      'param',
      v.object({ task_type: InferenceTypesTaskTypeSchema, inference_id: TypesIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:inference_id',
    sValidator(
      'param',
      v.object({ task_type: InferenceTypesTaskTypeSchema, inference_id: TypesIdSchema }),
    ),
    sValidator('query', v.partial(v.object({ timeout: TypesDurationSchema }))),
    sValidator('json', InferenceTypesInferenceEndpointSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_inference/:task_type/:inference_id',
    sValidator(
      'param',
      v.object({ task_type: InferenceTypesTaskTypeSchema, inference_id: TypesIdSchema }),
    ),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    sValidator(
      'json',
      v.object({
        query: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The query input, which is required only for the `rerank` task.\nIt is not required for other tasks.',
            ),
          ),
        ),
        input: v.pipe(
          v.union([v.string(), v.array(v.string())]),
          v.description(
            'The text on which you want to perform the inference task.\nIt can be a single string or an array.\n\n> info\n> Inference endpoints for the `completion` task type currently only support a single string as input.',
          ),
        ),
        input_type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the input data type for the embedding model. The `input_type` parameter only applies to Inference Endpoints with the `embedding` or `text_embedding` task type. Possible values include:\n* `SEARCH`\n* `INGEST`\n* `CLASSIFICATION`\n* `CLUSTERING`\nNot all services support all values. Unsupported values will trigger a validation exception.\nAccepted values depend on the configured inference service, refer to the relevant service-specific documentation for more info.\n\n> info\n> The `input_type` parameter specified on the root level of the request body will take precedence over the `input_type` parameter specified in `task_settings`.',
            ),
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesTaskSettingsSchema,
            v.description(
              'Task settings for the individual inference request.\nThese settings are specific to the task type you specified and override the task settings specified when initializing the service.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_inference/:task_type/:inference_id',
    sValidator(
      'param',
      v.object({ task_type: InferenceTypesTaskTypeSchema, inference_id: TypesIdSchema }),
    ),
    sValidator(
      'query',
      v.object({
        dry_run: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_inference/_region_policy', (c) => { throw new Error('Not implemented') })
  .put(
    '/_inference/_region_policy',
    sValidator(
      'query',
      v.object({
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        region_policy: v.pipe(
          InferenceTypesRegionPolicySchema,
          v.description('The region policy configuration.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/_inference/_region_policy', (c) => { throw new Error('Not implemented') })
  .post(
    '/_inference/document_extraction/:inference_id',
    sValidator('param', v.object({ inference_id: TypesIdSchema })),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '120s') })),
    sValidator(
      'json',
      v.object({
        input: v.pipe(
          InferenceDocumentExtractionDocumentExtractionInputSchema,
          v.description(
            'The documents to extract the content from.\nEither a `content` object or an array of `content` objects.\n\n`content` object example:\n```\n"input": {\n  "content": {\n    "type": "pdf",\n    "format": "base64",\n    "value": "data:application/pdf;base64,..."\n  }\n}\n```\n`content` object array example:\n```\n"input": [\n  {\n    "content": {\n      "type": "pdf",\n      "format": "base64",\n      "value": "data:application/pdf;base64,..."\n    }\n  },\n  {\n    "content": {\n      "type": "image",\n      "format": "url",\n      "value": "https://example.com/scanned-page.png"\n    }\n  }\n]\n```',
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceDocumentExtractionDocumentExtractionTaskSettingsSchema,
            v.description(
              'Task settings for the individual inference request.\nThese settings are specific to the task type you specified and override the task settings specified when initializing the service.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_inference/embedding/:inference_id',
    sValidator('param', v.object({ inference_id: TypesIdSchema })),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    sValidator('json', InferenceTypesRequestEmbeddingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_inference', (c) => { throw new Error('Not implemented') })
  .get(
    '/_inference/:task_type/_all',
    sValidator('param', v.object({ task_type: InferenceTypesTaskTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:ai21_inference_id',
    sValidator(
      'param',
      v.object({ task_type: InferenceTypesAi21TaskTypeSchema, ai21_inference_id: TypesIdSchema }),
    ),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    sValidator(
      'json',
      v.object({
        service: v.pipe(
          InferenceTypesAi21ServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `ai21`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesAi21ServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model. These settings are specific to the `ai21` service.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:alibabacloud_inference_id',
    sValidator(
      'param',
      v.object({
        task_type: InferenceTypesAlibabaCloudTaskTypeSchema,
        alibabacloud_inference_id: TypesIdSchema,
      }),
    ),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    sValidator(
      'json',
      v.object({
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nApplies only to the `sparse_embedding` or `text_embedding` task types.\nNot applicable to the `rerank` or `completion` task types.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
        ),
        service: v.pipe(
          InferenceTypesAlibabaCloudServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `alibabacloud-ai-search`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesAlibabaCloudServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model. These settings are specific to the `alibabacloud-ai-search` service.',
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesAlibabaCloudTaskSettingsSchema,
            v.description(
              'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:amazonbedrock_inference_id',
    sValidator(
      'param',
      v.object({
        task_type: InferenceTypesAmazonBedrockTaskTypeSchema,
        amazonbedrock_inference_id: TypesIdSchema,
      }),
    ),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    sValidator(
      'json',
      v.object({
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `chat_completion` and `completion` task types.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
        ),
        service: v.pipe(
          InferenceTypesAmazonBedrockServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `amazonbedrock`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesAmazonBedrockServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model. These settings are specific to the `amazonbedrock` service.',
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesAmazonBedrockTaskSettingsSchema,
            v.description(
              'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:amazonsagemaker_inference_id',
    sValidator(
      'param',
      v.object({
        task_type: InferenceTypesTaskTypeAmazonSageMakerSchema,
        amazonsagemaker_inference_id: TypesIdSchema,
      }),
    ),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    sValidator(
      'json',
      v.object({
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nApplies only to the `sparse_embedding` or `text_embedding` task types.\nNot applicable to the `rerank`, `completion`, or `chat_completion` task types.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
        ),
        service: v.pipe(
          InferenceTypesAmazonSageMakerServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `amazon_sagemaker`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesAmazonSageMakerServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model.\nThese settings are specific to the `amazon_sagemaker` service and `service_settings.api` you specified.',
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesAmazonSageMakerTaskSettingsSchema,
            v.description(
              'Settings to configure the inference task.\nThese settings are specific to the task type and `service_settings.api` you specified.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:anthropic_inference_id',
    sValidator(
      'param',
      v.object({
        task_type: InferenceTypesAnthropicTaskTypeSchema,
        anthropic_inference_id: TypesIdSchema,
      }),
    ),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    sValidator(
      'json',
      v.object({
        service: v.pipe(
          InferenceTypesAnthropicServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `anthropic`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesAnthropicServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model. These settings are specific to the `anthropic` service.',
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesAnthropicTaskSettingsSchema,
            v.description(
              'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:azureaistudio_inference_id',
    sValidator(
      'param',
      v.object({
        task_type: InferenceTypesAzureAiStudioTaskTypeSchema,
        azureaistudio_inference_id: TypesIdSchema,
      }),
    ),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    sValidator(
      'json',
      v.object({
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank` or `completion` task types.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
        ),
        service: v.pipe(
          InferenceTypesAzureAiStudioServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `azureaistudio`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesAzureAiStudioServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model. These settings are specific to the `azureaistudio` service.',
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesAzureAiStudioTaskSettingsSchema,
            v.description(
              'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:azureopenai_inference_id',
    sValidator(
      'param',
      v.object({
        task_type: InferenceTypesAzureOpenAITaskTypeSchema,
        azureopenai_inference_id: TypesIdSchema,
      }),
    ),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    sValidator(
      'json',
      v.object({
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `completion` and `chat_completion` task types.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
        ),
        service: v.pipe(
          InferenceTypesAzureOpenAIServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `azureopenai`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesAzureOpenAIServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model. These settings are specific to the `azureopenai` service.',
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesAzureOpenAITaskSettingsSchema,
            v.description(
              'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:cohere_inference_id',
    sValidator(
      'param',
      v.object({
        task_type: InferenceTypesCohereTaskTypeSchema,
        cohere_inference_id: TypesIdSchema,
      }),
    ),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    sValidator(
      'json',
      v.object({
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank` or `completion` task type.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
        ),
        service: v.pipe(
          InferenceTypesCohereServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `cohere`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesCohereServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model.\nThese settings are specific to the `cohere` service.',
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesCohereTaskSettingsSchema,
            v.description(
              'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:contextualai_inference_id',
    sValidator(
      'param',
      v.object({
        task_type: InferenceTypesTaskTypeContextualAISchema,
        contextualai_inference_id: TypesIdSchema,
      }),
    ),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    sValidator(
      'json',
      v.object({
        service: v.pipe(
          InferenceTypesContextualAIServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `contextualai`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesContextualAIServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model. These settings are specific to the `contextualai` service.',
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesContextualAITaskSettingsSchema,
            v.description(
              'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:custom_inference_id',
    sValidator(
      'param',
      v.object({
        task_type: InferenceTypesCustomTaskTypeSchema,
        custom_inference_id: TypesIdSchema,
      }),
    ),
    sValidator(
      'json',
      v.object({
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nApplies only to the `sparse_embedding` or `text_embedding` task types.\nNot applicable to the `rerank` or `completion` task types.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
        ),
        service: v.pipe(
          InferenceTypesCustomServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `custom`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesCustomServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model.\nThese settings are specific to the `custom` service.',
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesCustomTaskSettingsSchema,
            v.description(
              'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:deepseek_inference_id',
    sValidator(
      'param',
      v.object({
        task_type: InferenceTypesTaskTypeDeepSeekSchema,
        deepseek_inference_id: TypesIdSchema,
      }),
    ),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    sValidator(
      'json',
      v.object({
        service: v.pipe(
          InferenceTypesDeepSeekServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `deepseek`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesDeepSeekServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model.\nThese settings are specific to the `deepseek` service.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:elasticsearch_inference_id',
    sValidator(
      'param',
      v.object({
        task_type: InferenceTypesElasticsearchTaskTypeSchema,
        elasticsearch_inference_id: TypesIdSchema,
      }),
    ),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    sValidator(
      'json',
      v.object({
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nApplies only to the `sparse_embedding` and `text_embedding` task types.\nNot applicable to the `rerank` task type.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
        ),
        service: v.pipe(
          InferenceTypesElasticsearchServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `elasticsearch`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesElasticsearchServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model. These settings are specific to the `elasticsearch` service.',
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesElasticsearchTaskSettingsSchema,
            v.description(
              'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:elser_inference_id',
    sValidator(
      'param',
      v.object({ task_type: InferenceTypesElserTaskTypeSchema, elser_inference_id: TypesIdSchema }),
    ),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    sValidator(
      'json',
      v.object({
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nNote that for ELSER endpoints, the max_chunk_size may not exceed `300`.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
        ),
        service: v.pipe(
          InferenceTypesElserServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `elser`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesElserServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model. These settings are specific to the `elser` service.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:fireworksai_inference_id',
    sValidator(
      'param',
      v.object({
        task_type: InferenceTypesFireworksAITaskTypeSchema,
        fireworksai_inference_id: TypesIdSchema,
      }),
    ),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    sValidator(
      'json',
      v.object({
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `completion` or `chat_completion` task types.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
        ),
        service: v.pipe(
          InferenceTypesFireworksAIServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `fireworksai`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesFireworksAIServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model. These settings are specific to the `fireworksai` service.',
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesFireworksAITaskSettingsSchema,
            v.description(
              'Settings to configure the inference task.\nApplies only to the `completion` or `chat_completion` task types.\nNot applicable to the `text_embedding` task type.\nThese settings are specific to the task type you specified.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:googleaistudio_inference_id',
    sValidator(
      'param',
      v.object({
        task_type: InferenceTypesGoogleAiStudioTaskTypeSchema,
        googleaistudio_inference_id: TypesIdSchema,
      }),
    ),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    sValidator(
      'json',
      v.object({
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `completion` task type.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
        ),
        service: v.pipe(
          InferenceTypesGoogleAiServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `googleaistudio`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesGoogleAiStudioServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model. These settings are specific to the `googleaistudio` service.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:googlevertexai_inference_id',
    sValidator(
      'param',
      v.object({
        task_type: InferenceTypesGoogleVertexAITaskTypeSchema,
        googlevertexai_inference_id: TypesIdSchema,
      }),
    ),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    sValidator(
      'json',
      v.object({
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank`, `completion`, or `chat_completion` task types.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
        ),
        service: v.pipe(
          InferenceTypesGoogleVertexAIServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `googlevertexai`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesGoogleVertexAIServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model. These settings are specific to the `googlevertexai` service.',
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesGoogleVertexAITaskSettingsSchema,
            v.description(
              'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:groq_inference_id',
    sValidator(
      'param',
      v.object({ task_type: InferenceTypesGroqTaskTypeSchema, groq_inference_id: TypesIdSchema }),
    ),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    sValidator(
      'json',
      v.object({
        service: v.pipe(
          InferenceTypesGroqServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `groq`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesGroqServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model. These settings are specific to the `groq` service.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:huggingface_inference_id',
    sValidator(
      'param',
      v.object({
        task_type: InferenceTypesHuggingFaceTaskTypeSchema,
        huggingface_inference_id: TypesIdSchema,
      }),
    ),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    sValidator(
      'json',
      v.object({
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank`, `completion`, or `chat_completion` task types.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
        ),
        service: v.pipe(
          InferenceTypesHuggingFaceServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `hugging_face`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesHuggingFaceServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model. These settings are specific to the `hugging_face` service.',
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesHuggingFaceTaskSettingsSchema,
            v.description(
              'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:jinaai_inference_id',
    sValidator(
      'param',
      v.object({
        task_type: InferenceTypesJinaAITaskTypeSchema,
        jinaai_inference_id: TypesIdSchema,
      }),
    ),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    sValidator(
      'json',
      v.object({
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nApplies only to the `embedding` and text_embedding` task types.\nNot applicable to the `rerank` task type.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
        ),
        service: v.pipe(
          InferenceTypesJinaAIServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `jinaai`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesJinaAIServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model. These settings are specific to the `jinaai` service.',
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesJinaAITaskSettingsSchema,
            v.description(
              'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:llama_inference_id',
    sValidator(
      'param',
      v.object({ task_type: InferenceTypesLlamaTaskTypeSchema, llama_inference_id: TypesIdSchema }),
    ),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    sValidator(
      'json',
      v.object({
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `completion` or `chat_completion` task types.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
        ),
        service: v.pipe(
          InferenceTypesLlamaServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `llama`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesLlamaServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model. These settings are specific to the `llama` service.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:mistral_inference_id',
    sValidator(
      'param',
      v.object({
        task_type: InferenceTypesMistralTaskTypeSchema,
        mistral_inference_id: TypesIdSchema,
      }),
    ),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    sValidator(
      'json',
      v.object({
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `completion` or `chat_completion` task types.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
        ),
        service: v.pipe(
          InferenceTypesMistralServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `mistral`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesMistralServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model. These settings are specific to the `mistral` service.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:nvidia_inference_id',
    sValidator(
      'param',
      v.object({
        task_type: InferenceTypesNvidiaTaskTypeSchema,
        nvidia_inference_id: TypesIdSchema,
      }),
    ),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    sValidator(
      'json',
      v.object({
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank`, `completion`, or `chat_completion` task types.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
        ),
        service: v.pipe(
          InferenceTypesNvidiaServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `nvidia`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesNvidiaServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model. These settings are specific to the `nvidia` service.',
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesNvidiaTaskSettingsSchema,
            v.description(
              'Settings to configure the inference task.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank`, `completion`, or `chat_completion` task types.\nThese settings are specific to the task type you specified.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:openai_inference_id',
    sValidator(
      'param',
      v.object({
        task_type: InferenceTypesOpenAITaskTypeSchema,
        openai_inference_id: TypesIdSchema,
      }),
    ),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    sValidator(
      'json',
      v.object({
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `completion` or `chat_completion` task types.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
        ),
        service: v.pipe(
          InferenceTypesOpenAIServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `openai`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesOpenAIServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model. These settings are specific to the `openai` service.',
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesOpenAITaskSettingsSchema,
            v.description(
              'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:openshiftai_inference_id',
    sValidator(
      'param',
      v.object({
        task_type: InferenceTypesOpenShiftAiTaskTypeSchema,
        openshiftai_inference_id: TypesIdSchema,
      }),
    ),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    sValidator(
      'json',
      v.object({
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank`, `completion`, or `chat_completion` task types.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
        ),
        service: v.pipe(
          InferenceTypesOpenShiftAiServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `openshift_ai`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesOpenShiftAiServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model. These settings are specific to the `openshift_ai` service.',
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesOpenShiftAiTaskSettingsSchema,
            v.description(
              'Settings to configure the inference task.\nApplies only to the `rerank` task type.\nNot applicable to the `text_embedding`, `completion`, or `chat_completion` task types.\nThese settings are specific to the task type you specified.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:voyageai_inference_id',
    sValidator(
      'param',
      v.object({
        task_type: InferenceTypesVoyageAITaskTypeSchema,
        voyageai_inference_id: TypesIdSchema,
      }),
    ),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    sValidator(
      'json',
      v.object({
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank` task type.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
        ),
        service: v.pipe(
          InferenceTypesVoyageAIServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `voyageai`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesVoyageAIServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model. These settings are specific to the `voyageai` service.',
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesVoyageAITaskSettingsSchema,
            v.description(
              'Settings to configure the inference task.\nThese settings are specific to the task type you specified.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:watsonx_inference_id',
    sValidator(
      'param',
      v.object({
        task_type: InferenceTypesWatsonxTaskTypeSchema,
        watsonx_inference_id: TypesIdSchema,
      }),
    ),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    sValidator(
      'json',
      v.object({
        chunking_settings: v.optional(
          v.pipe(
            InferenceTypesInferenceChunkingSettingsSchema,
            v.description(
              'The chunking configuration object.\nApplies only to the `text_embedding` task type.\nNot applicable to the `rerank`, `completion` or `chat_completion` task types.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/elastic-inference/inference-api#infer-chunking-config',
              },
            }),
          ),
        ),
        service: v.pipe(
          InferenceTypesWatsonxServiceTypeSchema,
          v.description(
            'The type of service supported for the specified task type. In this case, `watsonxai`.',
          ),
        ),
        service_settings: v.pipe(
          InferenceTypesWatsonxServiceSettingsSchema,
          v.description(
            'Settings used to install the inference model. These settings are specific to the `watsonxai` service.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_inference/rerank/:inference_id',
    sValidator('param', v.object({ inference_id: TypesIdSchema })),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    sValidator(
      'json',
      v.object({
        query: v.pipe(
          InferenceRerankRerankQuerySchema,
          v.description(
            'Query input.\nThe query can be specified as a single string, or as an object.\nThe object form additionally allows specifying non-text inputs, such as images.\n\n> info\n> Only the `elastic` service currently supports non-text queries for the `rerank` task. For all other services, the query must be a string.\n\nstring example:\n```\n"query": "some query text"\n```\nobject example:\n```\n"query": {\n  "type": "image",\n  "format": "base64",\n  "value": "data:image/jpeg;base64,..."\n}\n```\nobject example using the `url` format (available in Elasticsearch 9.6.0 and later):\n```\n"query": {\n  "type": "image",\n  "format": "url",\n  "value": "https://example.com/image.jpg"\n}\n```',
          ),
        ),
        input: v.pipe(
          InferenceRerankRerankInputSchema,
          v.description(
            'The documents to rank.\nThe input can be specified as a single string or an array of strings, or as an object or an array of objects.\nThe object form additionally allows specifying non-text inputs, such as images.\n\n> info\n> Only the `elastic` service currently supports non-text inputs for the `rerank` task. For all other services, the input must be a string or an array of strings.\n\nstring example:\n```\n"input": "some document text"\n```\nstring array example:\n```\n"input": ["some document text", "some more document text"]\n```\nobject example:\n```\n"input": {\n  "type": "image",\n  "format": "base64",\n  "value": "data:image/jpeg;base64,..."\n}\n```\nobject array example:\n```\n"input": [\n  {\n    "type": "text",\n    "format": "text",\n    "value": "some document text"\n  },\n  {\n    "type": "image",\n    "format": "base64",\n    "value": "data:image/jpeg;base64,..."\n  }\n]\n```\nobject array example using the `url` format (available in Elasticsearch 9.6.0 and later):\n```\n"input": [\n  {\n    "type": "image",\n    "format": "url",\n    "value": "https://example.com/image.jpg"\n  }\n]\n```',
          ),
        ),
        return_documents: v.optional(
          v.pipe(v.boolean(), v.description('Include the document text in the response.')),
        ),
        top_n: v.optional(
          v.pipe(v.number(), v.description('Limit the response to the top N documents.')),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesTaskSettingsSchema,
            v.description(
              'Task settings for the individual inference request.\nThese settings are specific to the task type you specified and override the task settings specified when initializing the service.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_inference/sparse_embedding/:inference_id',
    sValidator('param', v.object({ inference_id: TypesIdSchema })),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    sValidator(
      'json',
      v.object({
        input: v.pipe(
          v.union([v.string(), v.array(v.string())]),
          v.description('Inference input.\nEither a string or an array of strings.'),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesTaskSettingsSchema,
            v.description(
              'Task settings for the individual inference request. These settings are specific to the <task_type> you specified and override the task settings specified when initializing the service.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_inference/completion/:inference_id/_stream',
    sValidator('param', v.object({ inference_id: TypesIdSchema })),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    sValidator(
      'json',
      v.object({
        input: v.pipe(
          v.union([v.string(), v.array(v.string())]),
          v.description(
            'The text on which you want to perform the inference task.\nIt can be a single string or an array.\n\nNOTE: Inference endpoints for the completion task type currently only support a single string as input.',
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesTaskSettingsSchema,
            v.description(
              'Task settings for the individual inference request. These settings are specific to the <task_type> you specified and override the task settings specified when initializing the service.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_inference/text_embedding/:inference_id',
    sValidator('param', v.object({ inference_id: TypesIdSchema })),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    sValidator(
      'json',
      v.object({
        input: v.pipe(
          v.union([v.string(), v.array(v.string())]),
          v.description('Inference input.\nEither a string or an array of strings.'),
        ),
        input_type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The input data type for the text embedding model. Possible values include:\n* `SEARCH`\n* `INGEST`\n* `CLASSIFICATION`\n* `CLUSTERING`\nNot all services support all values. Unsupported values will trigger a validation exception.\nAccepted values depend on the configured inference service, refer to the relevant service-specific documentation for more info.\n\n> info\n> The `input_type` parameter specified on the root level of the request body will take precedence over the `input_type` parameter specified in `task_settings`.',
            ),
          ),
        ),
        task_settings: v.optional(
          v.pipe(
            InferenceTypesTaskSettingsSchema,
            v.description(
              'Task settings for the individual inference request. These settings are specific to the <task_type> you specified and override the task settings specified when initializing the service.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:inference_id/_update',
    sValidator('param', v.object({ inference_id: TypesIdSchema })),
    sValidator('query', v.partial(v.object({ timeout: TypesDurationSchema }))),
    sValidator('json', InferenceTypesInferenceEndpointSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_inference/:task_type/:inference_id/_update',
    sValidator(
      'param',
      v.object({ task_type: InferenceTypesTaskTypeSchema, inference_id: TypesIdSchema }),
    ),
    sValidator('query', v.partial(v.object({ timeout: TypesDurationSchema }))),
    sValidator('json', InferenceTypesInferenceEndpointSchema),
    (c) => { throw new Error('Not implemented') },
  )
