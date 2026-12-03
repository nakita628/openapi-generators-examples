import { Hono } from 'hono'
import {
  getV1beta1NameHandler,
  deleteV1beta1NameHandler,
  patchV1beta1NameHandler,
  getV1beta1NameOperationsHandler,
  getV1beta1NameCancelHandler,
  postV1beta1NameExportDataHandler,
  postV1beta1NameImportDataHandler,
  postV1beta1NamePauseHandler,
  postV1beta1NameResumeHandler,
  getV1beta1ParentAnnotatedDatasetsHandler,
  getV1beta1ParentAnnotationSpecSetsHandler,
  postV1beta1ParentAnnotationSpecSetsHandler,
  getV1beta1ParentDataItemsHandler,
  getV1beta1ParentDatasetsHandler,
  postV1beta1ParentDatasetsHandler,
  getV1beta1ParentEvaluationJobsHandler,
  postV1beta1ParentEvaluationJobsHandler,
  getV1beta1ParentEvaluationsSearchHandler,
  postV1beta1ParentExampleComparisonsSearchHandler,
  getV1beta1ParentExamplesHandler,
  getV1beta1ParentFeedbackMessagesHandler,
  postV1beta1ParentFeedbackMessagesHandler,
  getV1beta1ParentFeedbackThreadsHandler,
  postV1beta1ParentImageLabelHandler,
  getV1beta1ParentInstructionsHandler,
  postV1beta1ParentInstructionsHandler,
  postV1beta1ParentTextLabelHandler,
  postV1beta1ParentVideoLabelHandler,
} from '../routes'

export const v1beta1Handler = new Hono()
  .get(
    '/v1beta1/:name',
    getV1beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1beta1/:name',
    deleteV1beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1beta1/:name',
    patchV1beta1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:name/operations',
    getV1beta1NameOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:name:cancel',
    getV1beta1NameCancelHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:exportData',
    postV1beta1NameExportDataHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:importData',
    postV1beta1NameImportDataHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:pause',
    postV1beta1NamePauseHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:resume',
    postV1beta1NameResumeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/annotatedDatasets',
    getV1beta1ParentAnnotatedDatasetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/annotationSpecSets',
    getV1beta1ParentAnnotationSpecSetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/annotationSpecSets',
    postV1beta1ParentAnnotationSpecSetsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/dataItems',
    getV1beta1ParentDataItemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/datasets',
    getV1beta1ParentDatasetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/datasets',
    postV1beta1ParentDatasetsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/evaluationJobs',
    getV1beta1ParentEvaluationJobsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/evaluationJobs',
    postV1beta1ParentEvaluationJobsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/evaluations:search',
    getV1beta1ParentEvaluationsSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/exampleComparisons:search',
    postV1beta1ParentExampleComparisonsSearchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/examples',
    getV1beta1ParentExamplesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/feedbackMessages',
    getV1beta1ParentFeedbackMessagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/feedbackMessages',
    postV1beta1ParentFeedbackMessagesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/feedbackThreads',
    getV1beta1ParentFeedbackThreadsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/image:label',
    postV1beta1ParentImageLabelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/instructions',
    getV1beta1ParentInstructionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/instructions',
    postV1beta1ParentInstructionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/text:label',
    postV1beta1ParentTextLabelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/video:label',
    postV1beta1ParentVideoLabelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
