import { Hono } from 'hono'
import {
  getLicenseHandler,
  putLicenseHandler,
  postLicenseHandler,
  deleteLicenseHandler,
  getLicenseBasicStatusHandler,
  getLicenseTrialStatusHandler,
  postLicenseStartBasicHandler,
  postLicenseStartTrialHandler,
} from '../routes'

export const licenseHandler = new Hono()
  .get(
    '/_license',
    getLicenseHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_license',
    putLicenseHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_license',
    postLicenseHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_license',
    deleteLicenseHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_license/basic_status',
    getLicenseBasicStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_license/trial_status',
    getLicenseTrialStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_license/start_basic',
    postLicenseStartBasicHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_license/start_trial',
    postLicenseStartTrialHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
