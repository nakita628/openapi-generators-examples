import { Hono } from 'hono'
import {
  getStatsUsageHandler,
  getStatsInboxIdHandler,
  getStatsInboxIdAutomationBlockersHandler,
  postStatsInboxIdBlueDotsHandler,
  getStatsInboxIdEvaluatedVersionsHandler,
  getStatsInboxIdProcessingHandler,
  getStatsInboxIdVolumeHandler,
  getStatsScopeAccuracyHandler,
  getStatsScopeStpHandler,
} from '../routes'

export const statsHandler = new Hono()
  .get(
    '/stats/usage',
    getStatsUsageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stats/:inbox_id',
    getStatsInboxIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stats/:inbox_id/automation_blockers',
    getStatsInboxIdAutomationBlockersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stats/:inbox_id/blue_dots',
    postStatsInboxIdBlueDotsHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stats/:inbox_id/evaluated_versions',
    getStatsInboxIdEvaluatedVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stats/:inbox_id/processing',
    getStatsInboxIdProcessingHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stats/:inbox_id/volume',
    getStatsInboxIdVolumeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stats/:scope/accuracy',
    getStatsScopeAccuracyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stats/:scope/stp',
    getStatsScopeStpHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
