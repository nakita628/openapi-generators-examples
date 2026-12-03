import { Hono } from 'hono'
import {
  getEnterpriseLicenseIndexHandler,
  postEnterpriseLicenseIndexHandler,
  getEnterpriseLicenseLicenseUuidIndexHandler,
  putEnterpriseLicenseLicenseUuidIndexHandler,
  deleteEnterpriseLicenseLicenseUuidIndexHandler,
  patchEnterpriseLicenseLicenseUuidIndexHandler,
  getEnterpriseLicenseLicenseUuidUsedByIndexHandler,
  getEnterpriseLicenseInstallIdIndexHandler,
  getEnterpriseLicenseSummaryIndexHandler,
  getEnterpriseLicenseUserCountsIndexHandler,
} from '../routes'

export const enterpriseHandler = new Hono()
  .get(
    '/enterprise/license/',
    getEnterpriseLicenseIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/enterprise/license/',
    postEnterpriseLicenseIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/enterprise/license/:license_uuid/',
    getEnterpriseLicenseLicenseUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/enterprise/license/:license_uuid/',
    putEnterpriseLicenseLicenseUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/enterprise/license/:license_uuid/',
    deleteEnterpriseLicenseLicenseUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/enterprise/license/:license_uuid/',
    patchEnterpriseLicenseLicenseUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/enterprise/license/:license_uuid/used_by/',
    getEnterpriseLicenseLicenseUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/enterprise/license/install_id/',
    getEnterpriseLicenseInstallIdIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/enterprise/license/summary/',
    getEnterpriseLicenseSummaryIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/enterprise/license/user_counts/',
    getEnterpriseLicenseUserCountsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
