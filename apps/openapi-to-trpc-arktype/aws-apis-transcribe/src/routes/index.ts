import { initTRPC } from '@trpc/server'
import { XAmzTargetTranscribeCreateCallAnalyticsCategoryRouter } from './x-amz-target-transcribe-create-call-analytics-category'
import { XAmzTargetTranscribeCreateLanguageModelRouter } from './x-amz-target-transcribe-create-language-model'
import { XAmzTargetTranscribeCreateMedicalVocabularyRouter } from './x-amz-target-transcribe-create-medical-vocabulary'
import { XAmzTargetTranscribeCreateVocabularyRouter } from './x-amz-target-transcribe-create-vocabulary'
import { XAmzTargetTranscribeCreateVocabularyFilterRouter } from './x-amz-target-transcribe-create-vocabulary-filter'
import { XAmzTargetTranscribeDeleteCallAnalyticsCategoryRouter } from './x-amz-target-transcribe-delete-call-analytics-category'
import { XAmzTargetTranscribeDeleteCallAnalyticsJobRouter } from './x-amz-target-transcribe-delete-call-analytics-job'
import { XAmzTargetTranscribeDeleteLanguageModelRouter } from './x-amz-target-transcribe-delete-language-model'
import { XAmzTargetTranscribeDeleteMedicalTranscriptionJobRouter } from './x-amz-target-transcribe-delete-medical-transcription-job'
import { XAmzTargetTranscribeDeleteMedicalVocabularyRouter } from './x-amz-target-transcribe-delete-medical-vocabulary'
import { XAmzTargetTranscribeDeleteTranscriptionJobRouter } from './x-amz-target-transcribe-delete-transcription-job'
import { XAmzTargetTranscribeDeleteVocabularyRouter } from './x-amz-target-transcribe-delete-vocabulary'
import { XAmzTargetTranscribeDeleteVocabularyFilterRouter } from './x-amz-target-transcribe-delete-vocabulary-filter'
import { XAmzTargetTranscribeDescribeLanguageModelRouter } from './x-amz-target-transcribe-describe-language-model'
import { XAmzTargetTranscribeGetCallAnalyticsCategoryRouter } from './x-amz-target-transcribe-get-call-analytics-category'
import { XAmzTargetTranscribeGetCallAnalyticsJobRouter } from './x-amz-target-transcribe-get-call-analytics-job'
import { XAmzTargetTranscribeGetMedicalTranscriptionJobRouter } from './x-amz-target-transcribe-get-medical-transcription-job'
import { XAmzTargetTranscribeGetMedicalVocabularyRouter } from './x-amz-target-transcribe-get-medical-vocabulary'
import { XAmzTargetTranscribeGetTranscriptionJobRouter } from './x-amz-target-transcribe-get-transcription-job'
import { XAmzTargetTranscribeGetVocabularyRouter } from './x-amz-target-transcribe-get-vocabulary'
import { XAmzTargetTranscribeGetVocabularyFilterRouter } from './x-amz-target-transcribe-get-vocabulary-filter'
import { XAmzTargetTranscribeListCallAnalyticsCategoriesRouter } from './x-amz-target-transcribe-list-call-analytics-categories'
import { XAmzTargetTranscribeListCallAnalyticsJobsRouter } from './x-amz-target-transcribe-list-call-analytics-jobs'
import { XAmzTargetTranscribeListLanguageModelsRouter } from './x-amz-target-transcribe-list-language-models'
import { XAmzTargetTranscribeListMedicalTranscriptionJobsRouter } from './x-amz-target-transcribe-list-medical-transcription-jobs'
import { XAmzTargetTranscribeListMedicalVocabulariesRouter } from './x-amz-target-transcribe-list-medical-vocabularies'
import { XAmzTargetTranscribeListTagsForResourceRouter } from './x-amz-target-transcribe-list-tags-for-resource'
import { XAmzTargetTranscribeListTranscriptionJobsRouter } from './x-amz-target-transcribe-list-transcription-jobs'
import { XAmzTargetTranscribeListVocabulariesRouter } from './x-amz-target-transcribe-list-vocabularies'
import { XAmzTargetTranscribeListVocabularyFiltersRouter } from './x-amz-target-transcribe-list-vocabulary-filters'
import { XAmzTargetTranscribeStartCallAnalyticsJobRouter } from './x-amz-target-transcribe-start-call-analytics-job'
import { XAmzTargetTranscribeStartMedicalTranscriptionJobRouter } from './x-amz-target-transcribe-start-medical-transcription-job'
import { XAmzTargetTranscribeStartTranscriptionJobRouter } from './x-amz-target-transcribe-start-transcription-job'
import { XAmzTargetTranscribeTagResourceRouter } from './x-amz-target-transcribe-tag-resource'
import { XAmzTargetTranscribeUntagResourceRouter } from './x-amz-target-transcribe-untag-resource'
import { XAmzTargetTranscribeUpdateCallAnalyticsCategoryRouter } from './x-amz-target-transcribe-update-call-analytics-category'
import { XAmzTargetTranscribeUpdateMedicalVocabularyRouter } from './x-amz-target-transcribe-update-medical-vocabulary'
import { XAmzTargetTranscribeUpdateVocabularyRouter } from './x-amz-target-transcribe-update-vocabulary'
import { XAmzTargetTranscribeUpdateVocabularyFilterRouter } from './x-amz-target-transcribe-update-vocabulary-filter'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetTranscribeCreateCallAnalyticsCategory:
    XAmzTargetTranscribeCreateCallAnalyticsCategoryRouter,
  XAmzTargetTranscribeCreateLanguageModel: XAmzTargetTranscribeCreateLanguageModelRouter,
  XAmzTargetTranscribeCreateMedicalVocabulary: XAmzTargetTranscribeCreateMedicalVocabularyRouter,
  XAmzTargetTranscribeCreateVocabulary: XAmzTargetTranscribeCreateVocabularyRouter,
  XAmzTargetTranscribeCreateVocabularyFilter: XAmzTargetTranscribeCreateVocabularyFilterRouter,
  XAmzTargetTranscribeDeleteCallAnalyticsCategory:
    XAmzTargetTranscribeDeleteCallAnalyticsCategoryRouter,
  XAmzTargetTranscribeDeleteCallAnalyticsJob: XAmzTargetTranscribeDeleteCallAnalyticsJobRouter,
  XAmzTargetTranscribeDeleteLanguageModel: XAmzTargetTranscribeDeleteLanguageModelRouter,
  XAmzTargetTranscribeDeleteMedicalTranscriptionJob:
    XAmzTargetTranscribeDeleteMedicalTranscriptionJobRouter,
  XAmzTargetTranscribeDeleteMedicalVocabulary: XAmzTargetTranscribeDeleteMedicalVocabularyRouter,
  XAmzTargetTranscribeDeleteTranscriptionJob: XAmzTargetTranscribeDeleteTranscriptionJobRouter,
  XAmzTargetTranscribeDeleteVocabulary: XAmzTargetTranscribeDeleteVocabularyRouter,
  XAmzTargetTranscribeDeleteVocabularyFilter: XAmzTargetTranscribeDeleteVocabularyFilterRouter,
  XAmzTargetTranscribeDescribeLanguageModel: XAmzTargetTranscribeDescribeLanguageModelRouter,
  XAmzTargetTranscribeGetCallAnalyticsCategory: XAmzTargetTranscribeGetCallAnalyticsCategoryRouter,
  XAmzTargetTranscribeGetCallAnalyticsJob: XAmzTargetTranscribeGetCallAnalyticsJobRouter,
  XAmzTargetTranscribeGetMedicalTranscriptionJob:
    XAmzTargetTranscribeGetMedicalTranscriptionJobRouter,
  XAmzTargetTranscribeGetMedicalVocabulary: XAmzTargetTranscribeGetMedicalVocabularyRouter,
  XAmzTargetTranscribeGetTranscriptionJob: XAmzTargetTranscribeGetTranscriptionJobRouter,
  XAmzTargetTranscribeGetVocabulary: XAmzTargetTranscribeGetVocabularyRouter,
  XAmzTargetTranscribeGetVocabularyFilter: XAmzTargetTranscribeGetVocabularyFilterRouter,
  XAmzTargetTranscribeListCallAnalyticsCategories:
    XAmzTargetTranscribeListCallAnalyticsCategoriesRouter,
  XAmzTargetTranscribeListCallAnalyticsJobs: XAmzTargetTranscribeListCallAnalyticsJobsRouter,
  XAmzTargetTranscribeListLanguageModels: XAmzTargetTranscribeListLanguageModelsRouter,
  XAmzTargetTranscribeListMedicalTranscriptionJobs:
    XAmzTargetTranscribeListMedicalTranscriptionJobsRouter,
  XAmzTargetTranscribeListMedicalVocabularies: XAmzTargetTranscribeListMedicalVocabulariesRouter,
  XAmzTargetTranscribeListTagsForResource: XAmzTargetTranscribeListTagsForResourceRouter,
  XAmzTargetTranscribeListTranscriptionJobs: XAmzTargetTranscribeListTranscriptionJobsRouter,
  XAmzTargetTranscribeListVocabularies: XAmzTargetTranscribeListVocabulariesRouter,
  XAmzTargetTranscribeListVocabularyFilters: XAmzTargetTranscribeListVocabularyFiltersRouter,
  XAmzTargetTranscribeStartCallAnalyticsJob: XAmzTargetTranscribeStartCallAnalyticsJobRouter,
  XAmzTargetTranscribeStartMedicalTranscriptionJob:
    XAmzTargetTranscribeStartMedicalTranscriptionJobRouter,
  XAmzTargetTranscribeStartTranscriptionJob: XAmzTargetTranscribeStartTranscriptionJobRouter,
  XAmzTargetTranscribeTagResource: XAmzTargetTranscribeTagResourceRouter,
  XAmzTargetTranscribeUntagResource: XAmzTargetTranscribeUntagResourceRouter,
  XAmzTargetTranscribeUpdateCallAnalyticsCategory:
    XAmzTargetTranscribeUpdateCallAnalyticsCategoryRouter,
  XAmzTargetTranscribeUpdateMedicalVocabulary: XAmzTargetTranscribeUpdateMedicalVocabularyRouter,
  XAmzTargetTranscribeUpdateVocabulary: XAmzTargetTranscribeUpdateVocabularyRouter,
  XAmzTargetTranscribeUpdateVocabularyFilter: XAmzTargetTranscribeUpdateVocabularyFilterRouter,
})
