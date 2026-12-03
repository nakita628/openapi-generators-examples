import { Hono } from 'hono'
import { postSettingsBatchRequestsHandler, getSettingsListingHandler } from '../routes'

export const settingsHandler = new Hono()
  .post(
    '/settings/batch-requests',
    postSettingsBatchRequestsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/listing',
    getSettingsListingHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
