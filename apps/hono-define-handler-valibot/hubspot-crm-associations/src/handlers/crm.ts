import { Hono } from 'hono'
import {
  getCrmAssociations202609DefinitionsConfigurationsAllHandler,
  getCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeHandler,
  postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchCreateHandler,
  postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchPurgeHandler,
  postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchUpdateHandler,
  postCrmAssociations202609UsageHighUsageReportUserIdHandler,
  postCrmAssociations202609FromObjectTypeToObjectTypeBatchArchiveHandler,
  postCrmAssociations202609FromObjectTypeToObjectTypeBatchAssociateDefaultHandler,
  postCrmAssociations202609FromObjectTypeToObjectTypeBatchCreateHandler,
  postCrmAssociations202609FromObjectTypeToObjectTypeBatchLabelsArchiveHandler,
  postCrmAssociations202609FromObjectTypeToObjectTypeBatchReadHandler,
  getCrmAssociations202609FromObjectTypeToObjectTypeLabelsHandler,
  putCrmAssociations202609FromObjectTypeToObjectTypeLabelsHandler,
  postCrmAssociations202609FromObjectTypeToObjectTypeLabelsHandler,
  deleteCrmAssociations202609FromObjectTypeToObjectTypeLabelsAssociationTypeIdHandler,
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler,
  getCrmObjects202609ObjectTypeHandler,
  postCrmObjects202609ObjectTypeHandler,
  postCrmObjects202609ObjectTypeBatchArchiveHandler,
  postCrmObjects202609ObjectTypeBatchCreateHandler,
  postCrmObjects202609ObjectTypeBatchReadHandler,
  postCrmObjects202609ObjectTypeBatchUpdateHandler,
  postCrmObjects202609ObjectTypeBatchUpsertHandler,
  postCrmObjects202609ObjectTypeGdprDeleteHandler,
  postCrmObjects202609ObjectTypeMergeHandler,
  postCrmObjects202609ObjectTypeSearchHandler,
  getCrmObjects202609ObjectTypeObjectIdHandler,
  deleteCrmObjects202609ObjectTypeObjectIdHandler,
  patchCrmObjects202609ObjectTypeObjectIdHandler,
  getCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeHandler,
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/associations/2026-09/definitions/configurations/all',
    getCrmAssociations202609DefinitionsConfigurationsAllHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/associations/2026-09/definitions/configurations/:fromObjectType/:toObjectType',
    getCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/crm/associations/2026-09/definitions/configurations/:fromObjectType/:toObjectType/batch/create',
    postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchCreateHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/crm/associations/2026-09/definitions/configurations/:fromObjectType/:toObjectType/batch/purge',
    postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchPurgeHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/crm/associations/2026-09/definitions/configurations/:fromObjectType/:toObjectType/batch/update',
    postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchUpdateHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/crm/associations/2026-09/usage/high-usage-report/:userId',
    postCrmAssociations202609UsageHighUsageReportUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/batch/archive',
    postCrmAssociations202609FromObjectTypeToObjectTypeBatchArchiveHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/batch/associate/default',
    postCrmAssociations202609FromObjectTypeToObjectTypeBatchAssociateDefaultHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/batch/create',
    postCrmAssociations202609FromObjectTypeToObjectTypeBatchCreateHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/batch/labels/archive',
    postCrmAssociations202609FromObjectTypeToObjectTypeBatchLabelsArchiveHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/batch/read',
    postCrmAssociations202609FromObjectTypeToObjectTypeBatchReadHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/labels',
    getCrmAssociations202609FromObjectTypeToObjectTypeLabelsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/labels',
    putCrmAssociations202609FromObjectTypeToObjectTypeLabelsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/labels',
    postCrmAssociations202609FromObjectTypeToObjectTypeLabelsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/crm/associations/2026-09/:fromObjectType/:toObjectType/labels/:associationTypeId',
    deleteCrmAssociations202609FromObjectTypeToObjectTypeLabelsAssociationTypeIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/crm/objects/2026-09/:fromObjectType/:fromObjectId/associations/default/:toObjectType/:toObjectId',
    putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/crm/objects/2026-09/:objectType',
    getCrmObjects202609ObjectTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/:objectType',
    postCrmObjects202609ObjectTypeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/:objectType/batch/archive',
    postCrmObjects202609ObjectTypeBatchArchiveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/:objectType/batch/create',
    postCrmObjects202609ObjectTypeBatchCreateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/:objectType/batch/read',
    postCrmObjects202609ObjectTypeBatchReadHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/:objectType/batch/update',
    postCrmObjects202609ObjectTypeBatchUpdateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/:objectType/batch/upsert',
    postCrmObjects202609ObjectTypeBatchUpsertHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/:objectType/gdpr-delete',
    postCrmObjects202609ObjectTypeGdprDeleteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/:objectType/merge',
    postCrmObjects202609ObjectTypeMergeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/:objectType/search',
    postCrmObjects202609ObjectTypeSearchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/:objectType/:objectId',
    getCrmObjects202609ObjectTypeObjectIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/objects/2026-09/:objectType/:objectId',
    deleteCrmObjects202609ObjectTypeObjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/objects/2026-09/:objectType/:objectId',
    patchCrmObjects202609ObjectTypeObjectIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/:objectType/:objectId/associations/:toObjectType',
    getCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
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
