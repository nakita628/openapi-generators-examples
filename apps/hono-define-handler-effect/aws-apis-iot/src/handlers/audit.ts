import { Hono } from 'hono'
import {
  putAuditMitigationactionsTasksTaskIdCancelHandler,
  putAuditTasksTaskIdCancelHandler,
  postAuditSuppressionsCreateHandler,
  getAuditScheduledauditsScheduledAuditNameHandler,
  postAuditScheduledauditsScheduledAuditNameHandler,
  deleteAuditScheduledauditsScheduledAuditNameHandler,
  patchAuditScheduledauditsScheduledAuditNameHandler,
  getAuditConfigurationHandler,
  deleteAuditConfigurationHandler,
  patchAuditConfigurationHandler,
  postAuditSuppressionsDeleteHandler,
  getAuditFindingsFindingIdHandler,
  getAuditMitigationactionsTasksTaskIdHandler,
  postAuditMitigationactionsTasksTaskIdHandler,
  postAuditSuppressionsDescribeHandler,
  getAuditTasksTaskIdHandler,
  postAuditFindingsHandler,
  getAuditMitigationactionsExecutionsTaskIdFindingIdHandler,
  getAuditMitigationactionsTasksStartTimeEndTimeHandler,
  postAuditSuppressionsListHandler,
  getAuditTasksStartTimeEndTimeHandler,
  getAuditRelatedResourcesFindingIdHandler,
  getAuditScheduledauditsHandler,
  postAuditTasksHandler,
  patchAuditSuppressionsUpdateHandler,
} from '../routes'

export const auditHandler = new Hono()
  .put(
    '/audit/mitigationactions/tasks/:taskId/cancel',
    putAuditMitigationactionsTasksTaskIdCancelHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/audit/tasks/:taskId/cancel',
    putAuditTasksTaskIdCancelHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/audit/suppressions/create',
    postAuditSuppressionsCreateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/audit/scheduledaudits/:scheduledAuditName',
    getAuditScheduledauditsScheduledAuditNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/audit/scheduledaudits/:scheduledAuditName',
    postAuditScheduledauditsScheduledAuditNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/audit/scheduledaudits/:scheduledAuditName',
    deleteAuditScheduledauditsScheduledAuditNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/audit/scheduledaudits/:scheduledAuditName',
    patchAuditScheduledauditsScheduledAuditNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/audit/configuration',
    getAuditConfigurationHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/audit/configuration',
    deleteAuditConfigurationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/audit/configuration',
    patchAuditConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/audit/suppressions/delete',
    postAuditSuppressionsDeleteHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/audit/findings/:findingId',
    getAuditFindingsFindingIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/audit/mitigationactions/tasks/:taskId',
    getAuditMitigationactionsTasksTaskIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/audit/mitigationactions/tasks/:taskId',
    postAuditMitigationactionsTasksTaskIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/audit/suppressions/describe',
    postAuditSuppressionsDescribeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/audit/tasks/:taskId',
    getAuditTasksTaskIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/audit/findings',
    postAuditFindingsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/audit/mitigationactions/executions#taskId&findingId',
    getAuditMitigationactionsExecutionsTaskIdFindingIdHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/audit/mitigationactions/tasks#startTime&endTime',
    getAuditMitigationactionsTasksStartTimeEndTimeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/audit/suppressions/list',
    postAuditSuppressionsListHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/audit/tasks#startTime&endTime',
    getAuditTasksStartTimeEndTimeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/audit/relatedResources#findingId',
    getAuditRelatedResourcesFindingIdHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/audit/scheduledaudits',
    getAuditScheduledauditsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/audit/tasks',
    postAuditTasksHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/audit/suppressions/update',
    patchAuditSuppressionsUpdateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
