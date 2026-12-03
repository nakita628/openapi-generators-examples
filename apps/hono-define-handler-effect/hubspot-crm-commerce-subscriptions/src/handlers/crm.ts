import { Hono } from 'hono'
import {
  getCrmObjects202609SubscriptionsHandler,
  postCrmObjects202609SubscriptionsHandler,
  postCrmObjects202609SubscriptionsBatchArchiveHandler,
  postCrmObjects202609SubscriptionsBatchCreateHandler,
  postCrmObjects202609SubscriptionsBatchReadHandler,
  postCrmObjects202609SubscriptionsBatchUpdateHandler,
  postCrmObjects202609SubscriptionsBatchUpsertHandler,
  postCrmObjects202609SubscriptionsGdprDeleteHandler,
  postCrmObjects202609SubscriptionsMergeHandler,
  postCrmObjects202609SubscriptionsSearchHandler,
  getCrmObjects202609SubscriptionsSubscriptionIdHandler,
  deleteCrmObjects202609SubscriptionsSubscriptionIdHandler,
  patchCrmObjects202609SubscriptionsSubscriptionIdHandler,
  getCrmObjects202609SubscriptionsSubscriptionIdAssociationsToObjectTypeHandler,
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler,
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/objects/2026-09/subscriptions',
    getCrmObjects202609SubscriptionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/subscriptions',
    postCrmObjects202609SubscriptionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/subscriptions/batch/archive',
    postCrmObjects202609SubscriptionsBatchArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/subscriptions/batch/create',
    postCrmObjects202609SubscriptionsBatchCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/subscriptions/batch/read',
    postCrmObjects202609SubscriptionsBatchReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/subscriptions/batch/update',
    postCrmObjects202609SubscriptionsBatchUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/subscriptions/batch/upsert',
    postCrmObjects202609SubscriptionsBatchUpsertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/subscriptions/gdpr-delete',
    postCrmObjects202609SubscriptionsGdprDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/subscriptions/merge',
    postCrmObjects202609SubscriptionsMergeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/subscriptions/search',
    postCrmObjects202609SubscriptionsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/subscriptions/:subscriptionId',
    getCrmObjects202609SubscriptionsSubscriptionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/objects/2026-09/subscriptions/:subscriptionId',
    deleteCrmObjects202609SubscriptionsSubscriptionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/objects/2026-09/subscriptions/:subscriptionId',
    patchCrmObjects202609SubscriptionsSubscriptionIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/crm/objects/2026-09/subscriptions/:subscriptionId/associations/:toObjectType',
    getCrmObjects202609SubscriptionsSubscriptionIdAssociationsToObjectTypeHandler(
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
