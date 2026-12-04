import { Hono } from 'hono'
import {
  getQuotasUsersScansHandler,
  postQuotasUsersUsernameScanHandler,
  putQuotasUsersUsernameUsageHandler,
  putQuotasUsersUsernameTransferUsageHandler,
  getQuotasFoldersScansHandler,
  postQuotasFoldersNameScanHandler,
  putQuotasFoldersNameUsageHandler,
} from '../routes'

export const quotasHandler = new Hono()
  .get(
    '/quotas/users/scans',
    getQuotasUsersScansHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/quotas/users/:username/scan',
    postQuotasUsersUsernameScanHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/quotas/users/:username/usage',
    putQuotasUsersUsernameUsageHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/quotas/users/:username/transfer-usage',
    putQuotasUsersUsernameTransferUsageHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/quotas/folders/scans',
    getQuotasFoldersScansHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/quotas/folders/:name/scan',
    postQuotasFoldersNameScanHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/quotas/folders/:name/usage',
    putQuotasFoldersNameUsageHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
