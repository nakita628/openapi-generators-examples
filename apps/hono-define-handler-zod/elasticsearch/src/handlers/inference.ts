import { Hono } from 'hono'
import {
  postInferenceChatCompletionInferenceIdHandler,
  postInferenceChatCompletionInferenceIdStreamHandler,
  postInferenceCompletionInferenceIdHandler,
  postInferenceDecisionInferenceIdHandler,
  getInferenceInferenceIdHandler,
  putInferenceInferenceIdHandler,
  postInferenceInferenceIdHandler,
  deleteInferenceInferenceIdHandler,
  getInferenceTaskTypeInferenceIdHandler,
  putInferenceTaskTypeInferenceIdHandler,
  postInferenceTaskTypeInferenceIdHandler,
  deleteInferenceTaskTypeInferenceIdHandler,
  getInferenceRegionPolicyHandler,
  putInferenceRegionPolicyHandler,
  deleteInferenceRegionPolicyHandler,
  postInferenceDocumentExtractionInferenceIdHandler,
  postInferenceEmbeddingInferenceIdHandler,
  getInferenceHandler,
  getInferenceTaskTypeAllHandler,
  putInferenceTaskTypeAi21InferenceIdHandler,
  putInferenceTaskTypeAlibabacloudInferenceIdHandler,
  putInferenceTaskTypeAmazonbedrockInferenceIdHandler,
  putInferenceTaskTypeAmazonsagemakerInferenceIdHandler,
  putInferenceTaskTypeAnthropicInferenceIdHandler,
  putInferenceTaskTypeAzureaistudioInferenceIdHandler,
  putInferenceTaskTypeAzureopenaiInferenceIdHandler,
  putInferenceTaskTypeCohereInferenceIdHandler,
  putInferenceTaskTypeContextualaiInferenceIdHandler,
  putInferenceTaskTypeCustomInferenceIdHandler,
  putInferenceTaskTypeDeepseekInferenceIdHandler,
  putInferenceTaskTypeElasticsearchInferenceIdHandler,
  putInferenceTaskTypeElserInferenceIdHandler,
  putInferenceTaskTypeFireworksaiInferenceIdHandler,
  putInferenceTaskTypeGoogleaistudioInferenceIdHandler,
  putInferenceTaskTypeGooglevertexaiInferenceIdHandler,
  putInferenceTaskTypeGroqInferenceIdHandler,
  putInferenceTaskTypeHuggingfaceInferenceIdHandler,
  putInferenceTaskTypeJinaaiInferenceIdHandler,
  putInferenceTaskTypeLlamaInferenceIdHandler,
  putInferenceTaskTypeMistralInferenceIdHandler,
  putInferenceTaskTypeNvidiaInferenceIdHandler,
  putInferenceTaskTypeOpenaiInferenceIdHandler,
  putInferenceTaskTypeOpenshiftaiInferenceIdHandler,
  putInferenceTaskTypeVoyageaiInferenceIdHandler,
  putInferenceTaskTypeWatsonxInferenceIdHandler,
  postInferenceRerankInferenceIdHandler,
  postInferenceSparseEmbeddingInferenceIdHandler,
  postInferenceCompletionInferenceIdStreamHandler,
  postInferenceTextEmbeddingInferenceIdHandler,
  putInferenceInferenceIdUpdateHandler,
  putInferenceTaskTypeInferenceIdUpdateHandler,
} from '../routes'

export const inferenceHandler = new Hono()
  .post(
    '/_inference/chat_completion/:inference_id',
    postInferenceChatCompletionInferenceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_inference/chat_completion/:inference_id/_stream',
    postInferenceChatCompletionInferenceIdStreamHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_inference/completion/:inference_id',
    postInferenceCompletionInferenceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_inference/decision/:inference_id',
    postInferenceDecisionInferenceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_inference/:inference_id',
    getInferenceInferenceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_inference/:inference_id',
    putInferenceInferenceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_inference/:inference_id',
    postInferenceInferenceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_inference/:inference_id',
    deleteInferenceInferenceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_inference/:task_type/:inference_id',
    getInferenceTaskTypeInferenceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_inference/:task_type/:inference_id',
    putInferenceTaskTypeInferenceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_inference/:task_type/:inference_id',
    postInferenceTaskTypeInferenceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_inference/:task_type/:inference_id',
    deleteInferenceTaskTypeInferenceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_inference/_region_policy',
    getInferenceRegionPolicyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_inference/_region_policy',
    putInferenceRegionPolicyHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_inference/_region_policy',
    deleteInferenceRegionPolicyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_inference/document_extraction/:inference_id',
    postInferenceDocumentExtractionInferenceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_inference/embedding/:inference_id',
    postInferenceEmbeddingInferenceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_inference',
    getInferenceHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_inference/:task_type/_all',
    getInferenceTaskTypeAllHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_inference/:task_type/:ai21_inference_id',
    putInferenceTaskTypeAi21InferenceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_inference/:task_type/:alibabacloud_inference_id',
    putInferenceTaskTypeAlibabacloudInferenceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_inference/:task_type/:amazonbedrock_inference_id',
    putInferenceTaskTypeAmazonbedrockInferenceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_inference/:task_type/:amazonsagemaker_inference_id',
    putInferenceTaskTypeAmazonsagemakerInferenceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_inference/:task_type/:anthropic_inference_id',
    putInferenceTaskTypeAnthropicInferenceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_inference/:task_type/:azureaistudio_inference_id',
    putInferenceTaskTypeAzureaistudioInferenceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_inference/:task_type/:azureopenai_inference_id',
    putInferenceTaskTypeAzureopenaiInferenceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_inference/:task_type/:cohere_inference_id',
    putInferenceTaskTypeCohereInferenceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_inference/:task_type/:contextualai_inference_id',
    putInferenceTaskTypeContextualaiInferenceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_inference/:task_type/:custom_inference_id',
    putInferenceTaskTypeCustomInferenceIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_inference/:task_type/:deepseek_inference_id',
    putInferenceTaskTypeDeepseekInferenceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_inference/:task_type/:elasticsearch_inference_id',
    putInferenceTaskTypeElasticsearchInferenceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_inference/:task_type/:elser_inference_id',
    putInferenceTaskTypeElserInferenceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_inference/:task_type/:fireworksai_inference_id',
    putInferenceTaskTypeFireworksaiInferenceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_inference/:task_type/:googleaistudio_inference_id',
    putInferenceTaskTypeGoogleaistudioInferenceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_inference/:task_type/:googlevertexai_inference_id',
    putInferenceTaskTypeGooglevertexaiInferenceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_inference/:task_type/:groq_inference_id',
    putInferenceTaskTypeGroqInferenceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_inference/:task_type/:huggingface_inference_id',
    putInferenceTaskTypeHuggingfaceInferenceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_inference/:task_type/:jinaai_inference_id',
    putInferenceTaskTypeJinaaiInferenceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_inference/:task_type/:llama_inference_id',
    putInferenceTaskTypeLlamaInferenceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_inference/:task_type/:mistral_inference_id',
    putInferenceTaskTypeMistralInferenceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_inference/:task_type/:nvidia_inference_id',
    putInferenceTaskTypeNvidiaInferenceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_inference/:task_type/:openai_inference_id',
    putInferenceTaskTypeOpenaiInferenceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_inference/:task_type/:openshiftai_inference_id',
    putInferenceTaskTypeOpenshiftaiInferenceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_inference/:task_type/:voyageai_inference_id',
    putInferenceTaskTypeVoyageaiInferenceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_inference/:task_type/:watsonx_inference_id',
    putInferenceTaskTypeWatsonxInferenceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_inference/rerank/:inference_id',
    postInferenceRerankInferenceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_inference/sparse_embedding/:inference_id',
    postInferenceSparseEmbeddingInferenceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_inference/completion/:inference_id/_stream',
    postInferenceCompletionInferenceIdStreamHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_inference/text_embedding/:inference_id',
    postInferenceTextEmbeddingInferenceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_inference/:inference_id/_update',
    putInferenceInferenceIdUpdateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_inference/:task_type/:inference_id/_update',
    putInferenceTaskTypeInferenceIdUpdateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
