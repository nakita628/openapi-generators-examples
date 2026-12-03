import { Hono } from 'hono'
import {
  getUsageplansHandler,
  postUsageplansHandler,
  getUsageplansUsageplanIdKeysHandler,
  postUsageplansUsageplanIdKeysHandler,
  getUsageplansUsageplanIdHandler,
  deleteUsageplansUsageplanIdHandler,
  patchUsageplansUsageplanIdHandler,
  getUsageplansUsageplanIdKeysKeyIdHandler,
  deleteUsageplansUsageplanIdKeysKeyIdHandler,
  getUsageplansUsageplanIdUsageStartDateEndDateHandler,
  patchUsageplansUsageplanIdKeysKeyIdUsageHandler,
} from '../routes'

export const usageplansHandler = new Hono()
  .get(
    '/usageplans',
    getUsageplansHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/usageplans',
    postUsageplansHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/usageplans/:usageplanId/keys',
    getUsageplansUsageplanIdKeysHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/usageplans/:usageplanId/keys',
    postUsageplansUsageplanIdKeysHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/usageplans/:usageplanId',
    getUsageplansUsageplanIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/usageplans/:usageplanId',
    deleteUsageplansUsageplanIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/usageplans/:usageplanId',
    patchUsageplansUsageplanIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/usageplans/:usageplanId/keys/:keyId',
    getUsageplansUsageplanIdKeysKeyIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/usageplans/:usageplanId/keys/:keyId',
    deleteUsageplansUsageplanIdKeysKeyIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/usageplans/:usageplanId/usage#startDate&endDate',
    getUsageplansUsageplanIdUsageStartDateEndDateHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/usageplans/:usageplanId/keys/:keyId/usage',
    patchUsageplansUsageplanIdKeysKeyIdUsageHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
