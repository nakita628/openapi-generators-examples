import { Hono } from 'hono'
import {
  getAliasesV2Handler,
  getAliasesV2HealthHandler,
  getAliasesV2TrackingIdHandler,
  getAliasesV2VersionHandler,
  getAliasesV2TrackingIdHandler2,
  deleteAliasesV2TrackingIdHandler,
  putAliasesV2TrackingIdBatchHandler,
  getAliasesV2TrackingIdTypeHandler,
  deleteAliasesV2TrackingIdTypeHandler,
  putAliasesV2TrackingIdTypeExternalIdHandler,
  deleteAliasesV2TrackingIdTypeExternalIdHandler,
} from '../routes'

export const aliasesHandler = new Hono()
  .get(
    '/aliases/v2',
    getAliasesV2Handler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/aliases/v2/health',
    getAliasesV2HealthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/aliases/v2/trackingId',
    getAliasesV2TrackingIdHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/aliases/v2/version',
    getAliasesV2VersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/aliases/v2/:trackingId',
    getAliasesV2TrackingIdHandler2(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/aliases/v2/:trackingId',
    deleteAliasesV2TrackingIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/aliases/v2/:trackingId/batch',
    putAliasesV2TrackingIdBatchHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/aliases/v2/:trackingId/:type',
    getAliasesV2TrackingIdTypeHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/aliases/v2/:trackingId/:type',
    deleteAliasesV2TrackingIdTypeHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/aliases/v2/:trackingId/:type/:externalId',
    putAliasesV2TrackingIdTypeExternalIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/aliases/v2/:trackingId/:type/:externalId',
    deleteAliasesV2TrackingIdTypeExternalIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
