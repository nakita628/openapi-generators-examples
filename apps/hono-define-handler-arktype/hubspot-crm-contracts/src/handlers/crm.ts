import { Hono } from 'hono'
import {
  getCrmObjects202609ContractsHandler,
  postCrmObjects202609ContractsHandler,
  postCrmObjects202609ContractsBatchArchiveHandler,
  postCrmObjects202609ContractsBatchCreateHandler,
  postCrmObjects202609ContractsBatchReadHandler,
  postCrmObjects202609ContractsBatchUpdateHandler,
  postCrmObjects202609ContractsBatchUpsertHandler,
  postCrmObjects202609ContractsGdprDeleteHandler,
  postCrmObjects202609ContractsMergeHandler,
  postCrmObjects202609ContractsSearchHandler,
  getCrmObjects202609ContractsContractIdHandler,
  deleteCrmObjects202609ContractsContractIdHandler,
  patchCrmObjects202609ContractsContractIdHandler,
  getCrmObjects202609ContractsContractIdAssociationsToObjectTypeHandler,
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler,
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/objects/2026-09/contracts',
    getCrmObjects202609ContractsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/contracts',
    postCrmObjects202609ContractsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/contracts/batch/archive',
    postCrmObjects202609ContractsBatchArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/contracts/batch/create',
    postCrmObjects202609ContractsBatchCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/contracts/batch/read',
    postCrmObjects202609ContractsBatchReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/contracts/batch/update',
    postCrmObjects202609ContractsBatchUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/contracts/batch/upsert',
    postCrmObjects202609ContractsBatchUpsertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/contracts/gdpr-delete',
    postCrmObjects202609ContractsGdprDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/contracts/merge',
    postCrmObjects202609ContractsMergeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/contracts/search',
    postCrmObjects202609ContractsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/contracts/:contractId',
    getCrmObjects202609ContractsContractIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/objects/2026-09/contracts/:contractId',
    deleteCrmObjects202609ContractsContractIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/objects/2026-09/contracts/:contractId',
    patchCrmObjects202609ContractsContractIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/contracts/:contractId/associations/:toObjectType',
    getCrmObjects202609ContractsContractIdAssociationsToObjectTypeHandler(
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
