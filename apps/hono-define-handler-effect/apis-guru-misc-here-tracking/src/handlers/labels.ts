import { Hono } from 'hono'
import {
  getLabelsV4HealthHandler,
  getLabelsV4VersionHandler,
  getLabelsV4ResourceTypeHandler,
  getLabelsV4ResourceTypeKeysHandler,
  getLabelsV4ResourceTypeKeysKeyValuesHandler,
  getLabelsV4ResourceTypeResourceIdHandler,
  deleteLabelsV4ResourceTypeResourceIdHandler,
  putLabelsV4ResourceTypeResourceIdBatchHandler,
  deleteLabelsV4ResourceTypeResourceIdKeyHandler,
  putLabelsV4ResourceTypeResourceIdKeyValueHandler,
  deleteLabelsV4ResourceTypeResourceIdKeyValueHandler,
} from '../routes'

export const labelsHandler = new Hono()
  .get(
    '/labels/v4/health',
    getLabelsV4HealthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/labels/v4/version',
    getLabelsV4VersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/labels/v4/:resourceType',
    getLabelsV4ResourceTypeHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/labels/v4/:resourceType/keys',
    getLabelsV4ResourceTypeKeysHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/labels/v4/:resourceType/keys/:key/values',
    getLabelsV4ResourceTypeKeysKeyValuesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/labels/v4/:resourceType/:resourceId',
    getLabelsV4ResourceTypeResourceIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/labels/v4/:resourceType/:resourceId',
    deleteLabelsV4ResourceTypeResourceIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/labels/v4/:resourceType/:resourceId/batch',
    putLabelsV4ResourceTypeResourceIdBatchHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/labels/v4/:resourceType/:resourceId/:key',
    deleteLabelsV4ResourceTypeResourceIdKeyHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/labels/v4/:resourceType/:resourceId/:key/:value',
    putLabelsV4ResourceTypeResourceIdKeyValueHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/labels/v4/:resourceType/:resourceId/:key/:value',
    deleteLabelsV4ResourceTypeResourceIdKeyValueHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
