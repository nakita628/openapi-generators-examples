import { Hono } from 'hono'
import {
  getSandboxesHandler,
  postSandboxesHandler,
  getSandboxesMetricsHandler,
  getSandboxesSandboxIDLogsHandler,
  getSandboxesSandboxIDHandler,
  deleteSandboxesSandboxIDHandler,
  getSandboxesSandboxIDMetricsHandler,
  postSandboxesSandboxIDPauseHandler,
  postSandboxesSandboxIDResumeHandler,
  postSandboxesSandboxIDForkHandler,
  postSandboxesSandboxIDConnectHandler,
  postSandboxesSandboxIDTimeoutHandler,
  putSandboxesSandboxIDPausedRetentionHandler,
  putSandboxesSandboxIDNetworkHandler,
  postSandboxesSandboxIDRefreshesHandler,
  postSandboxesSandboxIDSnapshotsHandler,
} from '../routes'

export const sandboxesHandler = new Hono()
  .get(
    '/sandboxes',
    getSandboxesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandboxes',
    postSandboxesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sandboxes/metrics',
    getSandboxesMetricsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sandboxes/:sandboxID/logs',
    getSandboxesSandboxIDLogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sandboxes/:sandboxID',
    getSandboxesSandboxIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sandboxes/:sandboxID',
    deleteSandboxesSandboxIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sandboxes/:sandboxID/metrics',
    getSandboxesSandboxIDMetricsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandboxes/:sandboxID/pause',
    postSandboxesSandboxIDPauseHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandboxes/:sandboxID/resume',
    postSandboxesSandboxIDResumeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandboxes/:sandboxID/fork',
    postSandboxesSandboxIDForkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandboxes/:sandboxID/connect',
    postSandboxesSandboxIDConnectHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandboxes/:sandboxID/timeout',
    postSandboxesSandboxIDTimeoutHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sandboxes/:sandboxID/paused-retention',
    putSandboxesSandboxIDPausedRetentionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sandboxes/:sandboxID/network',
    putSandboxesSandboxIDNetworkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandboxes/:sandboxID/refreshes',
    postSandboxesSandboxIDRefreshesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandboxes/:sandboxID/snapshots',
    postSandboxesSandboxIDSnapshotsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
