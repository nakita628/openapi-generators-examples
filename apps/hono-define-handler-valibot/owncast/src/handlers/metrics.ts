import { Hono } from 'hono'
import {
  getMetricsCmcdHandler,
  postMetricsCmcdHandler,
  optionsMetricsCmcdHandler,
  postMetricsPlaybackHandler,
} from '../routes'

export const metricsHandler = new Hono()
  .get(
    '/metrics/cmcd',
    getMetricsCmcdHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/metrics/cmcd',
    postMetricsCmcdHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/metrics/cmcd',
    optionsMetricsCmcdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/metrics/playback',
    postMetricsPlaybackHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
