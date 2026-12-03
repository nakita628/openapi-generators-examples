import { Hono } from 'hono'
import {
  getLogsLokiLabelsHandler,
  getLogsLokiValuesHandler,
  postLogsLokiQueryHandler,
} from '../routes'

export const logsHandler = new Hono()
  .get(
    '/logs/loki/labels',
    getLogsLokiLabelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/logs/loki/values',
    getLogsLokiValuesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/logs/loki/query',
    postLogsLokiQueryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
