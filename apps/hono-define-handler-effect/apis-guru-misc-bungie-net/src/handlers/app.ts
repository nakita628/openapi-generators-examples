import { Hono } from 'hono'
import { getAppApiUsageApplicationIdIndexHandler, getAppFirstPartyIndexHandler } from '../routes'

export const appHandler = new Hono()
  .get(
    '/App/ApiUsage/:applicationId/',
    getAppApiUsageApplicationIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/App/FirstParty/',
    getAppFirstPartyIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
