import { Hono } from 'hono'
import {
  getTeamCreditUsageHandler,
  getTeamCreditUsageHistoricalHandler,
  getTeamTokenUsageHandler,
  getTeamTokenUsageHistoricalHandler,
  getTeamQueueStatusHandler,
  getTeamActivityHandler,
  getTeamThreatProtectionHandler,
  putTeamThreatProtectionHandler,
} from '../routes'

export const teamHandler = new Hono()
  .get(
    '/team/credit-usage',
    getTeamCreditUsageHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/team/credit-usage/historical',
    getTeamCreditUsageHistoricalHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/team/token-usage',
    getTeamTokenUsageHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/team/token-usage/historical',
    getTeamTokenUsageHistoricalHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/team/queue-status',
    getTeamQueueStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/team/activity',
    getTeamActivityHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/team/threat-protection',
    getTeamThreatProtectionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/team/threat-protection',
    putTeamThreatProtectionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
