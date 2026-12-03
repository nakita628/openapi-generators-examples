import { Hono } from 'hono'
import {
  getCrmObjects202609GoalTargetsHandler,
  postCrmObjects202609GoalTargetsHandler,
  postCrmObjects202609GoalTargetsBatchArchiveHandler,
  postCrmObjects202609GoalTargetsBatchCreateHandler,
  postCrmObjects202609GoalTargetsBatchReadHandler,
  postCrmObjects202609GoalTargetsBatchUpdateHandler,
  postCrmObjects202609GoalTargetsBatchUpsertHandler,
  postCrmObjects202609GoalTargetsGdprDeleteHandler,
  postCrmObjects202609GoalTargetsMergeHandler,
  postCrmObjects202609GoalTargetsSearchHandler,
  getCrmObjects202609GoalTargetsGoalTargetIdHandler,
  deleteCrmObjects202609GoalTargetsGoalTargetIdHandler,
  patchCrmObjects202609GoalTargetsGoalTargetIdHandler,
  getCrmObjects202609GoalTargetsGoalTargetIdAssociationsToObjectTypeHandler,
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler,
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/objects/2026-09/goal_targets',
    getCrmObjects202609GoalTargetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/goal_targets',
    postCrmObjects202609GoalTargetsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/goal_targets/batch/archive',
    postCrmObjects202609GoalTargetsBatchArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/goal_targets/batch/create',
    postCrmObjects202609GoalTargetsBatchCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/goal_targets/batch/read',
    postCrmObjects202609GoalTargetsBatchReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/goal_targets/batch/update',
    postCrmObjects202609GoalTargetsBatchUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/goal_targets/batch/upsert',
    postCrmObjects202609GoalTargetsBatchUpsertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/goal_targets/gdpr-delete',
    postCrmObjects202609GoalTargetsGdprDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/goal_targets/merge',
    postCrmObjects202609GoalTargetsMergeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/goal_targets/search',
    postCrmObjects202609GoalTargetsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/goal_targets/:goalTargetId',
    getCrmObjects202609GoalTargetsGoalTargetIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/objects/2026-09/goal_targets/:goalTargetId',
    deleteCrmObjects202609GoalTargetsGoalTargetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/objects/2026-09/goal_targets/:goalTargetId',
    patchCrmObjects202609GoalTargetsGoalTargetIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/goal_targets/:goalTargetId/associations/:toObjectType',
    getCrmObjects202609GoalTargetsGoalTargetIdAssociationsToObjectTypeHandler(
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
