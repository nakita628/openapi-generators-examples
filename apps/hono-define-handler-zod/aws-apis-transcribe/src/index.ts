import { Hono } from 'hono'
import {
  xAmzTargetTranscribeCreateCallAnalyticsCategoryHandler,
  xAmzTargetTranscribeCreateLanguageModelHandler,
  xAmzTargetTranscribeCreateMedicalVocabularyHandler,
  xAmzTargetTranscribeCreateVocabularyHandler,
  xAmzTargetTranscribeCreateVocabularyFilterHandler,
  xAmzTargetTranscribeDeleteCallAnalyticsCategoryHandler,
  xAmzTargetTranscribeDeleteCallAnalyticsJobHandler,
  xAmzTargetTranscribeDeleteLanguageModelHandler,
  xAmzTargetTranscribeDeleteMedicalTranscriptionJobHandler,
  xAmzTargetTranscribeDeleteMedicalVocabularyHandler,
  xAmzTargetTranscribeDeleteTranscriptionJobHandler,
  xAmzTargetTranscribeDeleteVocabularyHandler,
  xAmzTargetTranscribeDeleteVocabularyFilterHandler,
  xAmzTargetTranscribeDescribeLanguageModelHandler,
  xAmzTargetTranscribeGetCallAnalyticsCategoryHandler,
  xAmzTargetTranscribeGetCallAnalyticsJobHandler,
  xAmzTargetTranscribeGetMedicalTranscriptionJobHandler,
  xAmzTargetTranscribeGetMedicalVocabularyHandler,
  xAmzTargetTranscribeGetTranscriptionJobHandler,
  xAmzTargetTranscribeGetVocabularyHandler,
  xAmzTargetTranscribeGetVocabularyFilterHandler,
  xAmzTargetTranscribeListCallAnalyticsCategoriesHandler,
  xAmzTargetTranscribeListCallAnalyticsJobsHandler,
  xAmzTargetTranscribeListLanguageModelsHandler,
  xAmzTargetTranscribeListMedicalTranscriptionJobsHandler,
  xAmzTargetTranscribeListMedicalVocabulariesHandler,
  xAmzTargetTranscribeListTagsForResourceHandler,
  xAmzTargetTranscribeListTranscriptionJobsHandler,
  xAmzTargetTranscribeListVocabulariesHandler,
  xAmzTargetTranscribeListVocabularyFiltersHandler,
  xAmzTargetTranscribeStartCallAnalyticsJobHandler,
  xAmzTargetTranscribeStartMedicalTranscriptionJobHandler,
  xAmzTargetTranscribeStartTranscriptionJobHandler,
  xAmzTargetTranscribeTagResourceHandler,
  xAmzTargetTranscribeUntagResourceHandler,
  xAmzTargetTranscribeUpdateCallAnalyticsCategoryHandler,
  xAmzTargetTranscribeUpdateMedicalVocabularyHandler,
  xAmzTargetTranscribeUpdateVocabularyHandler,
  xAmzTargetTranscribeUpdateVocabularyFilterHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', xAmzTargetTranscribeCreateCallAnalyticsCategoryHandler)
  .route('/', xAmzTargetTranscribeCreateLanguageModelHandler)
  .route('/', xAmzTargetTranscribeCreateMedicalVocabularyHandler)
  .route('/', xAmzTargetTranscribeCreateVocabularyHandler)
  .route('/', xAmzTargetTranscribeCreateVocabularyFilterHandler)
  .route('/', xAmzTargetTranscribeDeleteCallAnalyticsCategoryHandler)
  .route('/', xAmzTargetTranscribeDeleteCallAnalyticsJobHandler)
  .route('/', xAmzTargetTranscribeDeleteLanguageModelHandler)
  .route('/', xAmzTargetTranscribeDeleteMedicalTranscriptionJobHandler)
  .route('/', xAmzTargetTranscribeDeleteMedicalVocabularyHandler)
  .route('/', xAmzTargetTranscribeDeleteTranscriptionJobHandler)
  .route('/', xAmzTargetTranscribeDeleteVocabularyHandler)
  .route('/', xAmzTargetTranscribeDeleteVocabularyFilterHandler)
  .route('/', xAmzTargetTranscribeDescribeLanguageModelHandler)
  .route('/', xAmzTargetTranscribeGetCallAnalyticsCategoryHandler)
  .route('/', xAmzTargetTranscribeGetCallAnalyticsJobHandler)
  .route('/', xAmzTargetTranscribeGetMedicalTranscriptionJobHandler)
  .route('/', xAmzTargetTranscribeGetMedicalVocabularyHandler)
  .route('/', xAmzTargetTranscribeGetTranscriptionJobHandler)
  .route('/', xAmzTargetTranscribeGetVocabularyHandler)
  .route('/', xAmzTargetTranscribeGetVocabularyFilterHandler)
  .route('/', xAmzTargetTranscribeListCallAnalyticsCategoriesHandler)
  .route('/', xAmzTargetTranscribeListCallAnalyticsJobsHandler)
  .route('/', xAmzTargetTranscribeListLanguageModelsHandler)
  .route('/', xAmzTargetTranscribeListMedicalTranscriptionJobsHandler)
  .route('/', xAmzTargetTranscribeListMedicalVocabulariesHandler)
  .route('/', xAmzTargetTranscribeListTagsForResourceHandler)
  .route('/', xAmzTargetTranscribeListTranscriptionJobsHandler)
  .route('/', xAmzTargetTranscribeListVocabulariesHandler)
  .route('/', xAmzTargetTranscribeListVocabularyFiltersHandler)
  .route('/', xAmzTargetTranscribeStartCallAnalyticsJobHandler)
  .route('/', xAmzTargetTranscribeStartMedicalTranscriptionJobHandler)
  .route('/', xAmzTargetTranscribeStartTranscriptionJobHandler)
  .route('/', xAmzTargetTranscribeTagResourceHandler)
  .route('/', xAmzTargetTranscribeUntagResourceHandler)
  .route('/', xAmzTargetTranscribeUpdateCallAnalyticsCategoryHandler)
  .route('/', xAmzTargetTranscribeUpdateMedicalVocabularyHandler)
  .route('/', xAmzTargetTranscribeUpdateVocabularyHandler)
  .route('/', xAmzTargetTranscribeUpdateVocabularyFilterHandler)

export default app
