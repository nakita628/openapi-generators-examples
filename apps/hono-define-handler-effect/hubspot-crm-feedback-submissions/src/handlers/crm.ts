import { Hono } from 'hono'
import {
  getCrmObjects202609FeedbackSubmissionsHandler,
  postCrmObjects202609FeedbackSubmissionsHandler,
  postCrmObjects202609FeedbackSubmissionsBatchArchiveHandler,
  postCrmObjects202609FeedbackSubmissionsBatchCreateHandler,
  postCrmObjects202609FeedbackSubmissionsBatchReadHandler,
  postCrmObjects202609FeedbackSubmissionsBatchUpdateHandler,
  postCrmObjects202609FeedbackSubmissionsBatchUpsertHandler,
  postCrmObjects202609FeedbackSubmissionsGdprDeleteHandler,
  postCrmObjects202609FeedbackSubmissionsMergeHandler,
  postCrmObjects202609FeedbackSubmissionsSearchHandler,
  getCrmObjects202609FeedbackSubmissionsFeedbackSubmissionIdHandler,
  deleteCrmObjects202609FeedbackSubmissionsFeedbackSubmissionIdHandler,
  patchCrmObjects202609FeedbackSubmissionsFeedbackSubmissionIdHandler,
  getCrmObjects202609FeedbackSubmissionsFeedbackSubmissionIdAssociationsToObjectTypeHandler,
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler,
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/objects/2026-09/feedback_submissions',
    getCrmObjects202609FeedbackSubmissionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/feedback_submissions',
    postCrmObjects202609FeedbackSubmissionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/feedback_submissions/batch/archive',
    postCrmObjects202609FeedbackSubmissionsBatchArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/feedback_submissions/batch/create',
    postCrmObjects202609FeedbackSubmissionsBatchCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/feedback_submissions/batch/read',
    postCrmObjects202609FeedbackSubmissionsBatchReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/feedback_submissions/batch/update',
    postCrmObjects202609FeedbackSubmissionsBatchUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/feedback_submissions/batch/upsert',
    postCrmObjects202609FeedbackSubmissionsBatchUpsertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/feedback_submissions/gdpr-delete',
    postCrmObjects202609FeedbackSubmissionsGdprDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/feedback_submissions/merge',
    postCrmObjects202609FeedbackSubmissionsMergeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/feedback_submissions/search',
    postCrmObjects202609FeedbackSubmissionsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/feedback_submissions/:feedbackSubmissionId',
    getCrmObjects202609FeedbackSubmissionsFeedbackSubmissionIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/crm/objects/2026-09/feedback_submissions/:feedbackSubmissionId',
    deleteCrmObjects202609FeedbackSubmissionsFeedbackSubmissionIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/crm/objects/2026-09/feedback_submissions/:feedbackSubmissionId',
    patchCrmObjects202609FeedbackSubmissionsFeedbackSubmissionIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/crm/objects/2026-09/feedback_submissions/:feedbackSubmissionId/associations/:toObjectType',
    getCrmObjects202609FeedbackSubmissionsFeedbackSubmissionIdAssociationsToObjectTypeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/crm/objects/2026-09/:fromObjectType/:fromObjectId/associations/default/:toObjectType/:toObjectId',
    putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/crm/objects/2026-09/:objectType/:objectId/associations/:toObjectType/:toObjectId',
    putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/crm/objects/2026-09/:objectType/:objectId/associations/:toObjectType/:toObjectId',
    deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
