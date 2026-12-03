import { Hono } from 'hono'
import {
  postV1ChatHandler,
  postV1GenerateHandler,
  postV1EmbedHandler,
  getV1EmbedJobsHandler,
  postV1EmbedJobsHandler,
  getV1EmbedJobsIdHandler,
  postV1EmbedJobsIdCancelHandler,
  postV1RerankHandler,
  postV1ClassifyHandler,
  getV1DatasetsHandler,
  postV1DatasetsHandler,
  getV1DatasetsUsageHandler,
  getV1DatasetsIdHandler,
  deleteV1DatasetsIdHandler,
  postV1SummarizeHandler,
  postV1TokenizeHandler,
  postV1DetokenizeHandler,
  getV1ConnectorsHandler,
  postV1ConnectorsHandler,
  getV1ConnectorsIdHandler,
  deleteV1ConnectorsIdHandler,
  patchV1ConnectorsIdHandler,
  postV1ConnectorsIdOauthAuthorizeHandler,
  getV1ModelsModelHandler,
  getV1ModelsHandler,
  postV1CheckApiKeyHandler,
  getV1FinetuningFinetunedModelsHandler,
  postV1FinetuningFinetunedModelsHandler,
  getV1FinetuningFinetunedModelsIdHandler,
  deleteV1FinetuningFinetunedModelsIdHandler,
  patchV1FinetuningFinetunedModelsIdHandler,
  getV1FinetuningFinetunedModelsFinetunedModelIdEventsHandler,
  getV1FinetuningFinetunedModelsFinetunedModelIdTrainingStepMetricsHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/chat',
    postV1ChatHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/generate',
    postV1GenerateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/embed',
    postV1EmbedHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/embed-jobs',
    getV1EmbedJobsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/embed-jobs',
    postV1EmbedJobsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/embed-jobs/:id',
    getV1EmbedJobsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/embed-jobs/:id/cancel',
    postV1EmbedJobsIdCancelHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/rerank',
    postV1RerankHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/classify',
    postV1ClassifyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/datasets',
    getV1DatasetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/datasets',
    postV1DatasetsHandler(async (c, { query, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/datasets/usage',
    getV1DatasetsUsageHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/datasets/:id',
    getV1DatasetsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/datasets/:id',
    deleteV1DatasetsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/summarize',
    postV1SummarizeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/tokenize',
    postV1TokenizeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/detokenize',
    postV1DetokenizeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/connectors',
    getV1ConnectorsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connectors',
    postV1ConnectorsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/connectors/:id',
    getV1ConnectorsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/connectors/:id',
    deleteV1ConnectorsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/connectors/:id',
    patchV1ConnectorsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connectors/:id/oauth/authorize',
    postV1ConnectorsIdOauthAuthorizeHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/models/:model',
    getV1ModelsModelHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/models',
    getV1ModelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/check-api-key',
    postV1CheckApiKeyHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/finetuning/finetuned-models',
    getV1FinetuningFinetunedModelsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/finetuning/finetuned-models',
    postV1FinetuningFinetunedModelsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/finetuning/finetuned-models/:id',
    getV1FinetuningFinetunedModelsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/finetuning/finetuned-models/:id',
    deleteV1FinetuningFinetunedModelsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/finetuning/finetuned-models/:id',
    patchV1FinetuningFinetunedModelsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/finetuning/finetuned-models/:finetuned_model_id/events',
    getV1FinetuningFinetunedModelsFinetunedModelIdEventsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/finetuning/finetuned-models/:finetuned_model_id/training-step-metrics',
    getV1FinetuningFinetunedModelsFinetunedModelIdTrainingStepMetricsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
