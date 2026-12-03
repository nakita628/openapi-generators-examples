import { Hono } from 'hono'
import {
  getCrmAssociations202609DefinitionsConfigurationsAllHandler,
  getCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeHandler,
  postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchCreateHandler,
  postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchPurgeHandler,
  postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchUpdateHandler,
  getCrmAssociations202609FromObjectTypeToObjectTypeLabelsHandler,
  putCrmAssociations202609FromObjectTypeToObjectTypeLabelsHandler,
  postCrmAssociations202609FromObjectTypeToObjectTypeLabelsHandler,
  deleteCrmAssociations202609FromObjectTypeToObjectTypeLabelsAssociationTypeIdHandler,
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
