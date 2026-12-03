import { Hono } from 'hono'
import {
  getV2ApiusageHandler,
  getV2LanguageDatasetsHandler,
  postV2LanguageDatasetsUploadHandler,
  postV2LanguageDatasetsUploadSyncHandler,
  getV2LanguageDatasetsDatasetIdHandler,
  deleteV2LanguageDatasetsDatasetIdHandler,
  getV2LanguageDatasetsDatasetIdExamplesHandler,
  getV2LanguageDatasetsDatasetIdModelsHandler,
  putV2LanguageDatasetsDatasetIdUploadHandler,
  getV2LanguageDeletionIdHandler,
  getV2LanguageExamplesHandler,
  postV2LanguageFeedbackHandler,
  postV2LanguageIntentHandler,
  getV2LanguageModelsModelIdHandler,
  deleteV2LanguageModelsModelIdHandler,
  getV2LanguageModelsModelIdLcHandler,
  postV2LanguageRetrainHandler,
  postV2LanguageSentimentHandler,
  postV2LanguageTrainHandler,
  getV2LanguageTrainModelIdHandler,
  postV2Oauth2TokenHandler,
  deleteV2Oauth2TokensTokenHandler,
  putV2VisionBulkfeedbackHandler,
  getV2VisionDatasetsHandler,
  postV2VisionDatasetsHandler,
  postV2VisionDatasetsUploadHandler,
  postV2VisionDatasetsUploadSyncHandler,
  getV2VisionDatasetsDatasetIdHandler,
  deleteV2VisionDatasetsDatasetIdHandler,
  getV2VisionDatasetsDatasetIdExamplesHandler,
  postV2VisionDatasetsDatasetIdExamplesHandler,
  getV2VisionDatasetsDatasetIdModelsHandler,
  putV2VisionDatasetsDatasetIdUploadHandler,
  getV2VisionDeletionIdHandler,
  postV2VisionDetectHandler,
  getV2VisionExamplesHandler,
  postV2VisionFeedbackHandler,
  getV2VisionModelsModelIdHandler,
  deleteV2VisionModelsModelIdHandler,
  getV2VisionModelsModelIdLcHandler,
  postV2VisionOcrHandler,
  postV2VisionPredictHandler,
  postV2VisionRetrainHandler,
  postV2VisionTrainHandler,
  getV2VisionTrainModelIdHandler,
} from '../routes'

export const v2Handler = new Hono()
  .get(
    '/v2/apiusage',
    getV2ApiusageHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/language/datasets',
    getV2LanguageDatasetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/language/datasets/upload',
    postV2LanguageDatasetsUploadHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/language/datasets/upload/sync',
    postV2LanguageDatasetsUploadSyncHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/language/datasets/:datasetId',
    getV2LanguageDatasetsDatasetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/language/datasets/:datasetId',
    deleteV2LanguageDatasetsDatasetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/language/datasets/:datasetId/examples',
    getV2LanguageDatasetsDatasetIdExamplesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/language/datasets/:datasetId/models',
    getV2LanguageDatasetsDatasetIdModelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/language/datasets/:datasetId/upload',
    putV2LanguageDatasetsDatasetIdUploadHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/language/deletion/:id',
    getV2LanguageDeletionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/language/examples',
    getV2LanguageExamplesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/language/feedback',
    postV2LanguageFeedbackHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/language/intent',
    postV2LanguageIntentHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/language/models/:modelId',
    getV2LanguageModelsModelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/language/models/:modelId',
    deleteV2LanguageModelsModelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/language/models/:modelId/lc',
    getV2LanguageModelsModelIdLcHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/language/retrain',
    postV2LanguageRetrainHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/language/sentiment',
    postV2LanguageSentimentHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/language/train',
    postV2LanguageTrainHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/language/train/:modelId',
    getV2LanguageTrainModelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/oauth2/token',
    postV2Oauth2TokenHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/oauth2/tokens/:token',
    deleteV2Oauth2TokensTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/vision/bulkfeedback',
    putV2VisionBulkfeedbackHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/vision/datasets',
    getV2VisionDatasetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/vision/datasets',
    postV2VisionDatasetsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/vision/datasets/upload',
    postV2VisionDatasetsUploadHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/vision/datasets/upload/sync',
    postV2VisionDatasetsUploadSyncHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/vision/datasets/:datasetId',
    getV2VisionDatasetsDatasetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/vision/datasets/:datasetId',
    deleteV2VisionDatasetsDatasetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/vision/datasets/:datasetId/examples',
    getV2VisionDatasetsDatasetIdExamplesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/vision/datasets/:datasetId/examples',
    postV2VisionDatasetsDatasetIdExamplesHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/vision/datasets/:datasetId/models',
    getV2VisionDatasetsDatasetIdModelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/vision/datasets/:datasetId/upload',
    putV2VisionDatasetsDatasetIdUploadHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/vision/deletion/:id',
    getV2VisionDeletionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/vision/detect',
    postV2VisionDetectHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/vision/examples',
    getV2VisionExamplesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/vision/feedback',
    postV2VisionFeedbackHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/vision/models/:modelId',
    getV2VisionModelsModelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/vision/models/:modelId',
    deleteV2VisionModelsModelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/vision/models/:modelId/lc',
    getV2VisionModelsModelIdLcHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/vision/ocr',
    postV2VisionOcrHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/vision/predict',
    postV2VisionPredictHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/vision/retrain',
    postV2VisionRetrainHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/vision/train',
    postV2VisionTrainHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/vision/train/:modelId',
    getV2VisionTrainModelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
