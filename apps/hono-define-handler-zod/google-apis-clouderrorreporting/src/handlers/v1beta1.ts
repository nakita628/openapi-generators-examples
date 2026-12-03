import { Hono } from 'hono'
import {
  getV1beta1GroupNameHandler,
  putV1beta1NameHandler,
  getV1beta1ProjectNameEventsHandler,
  deleteV1beta1ProjectNameEventsHandler,
  postV1beta1ProjectNameEventsReportHandler,
  getV1beta1ProjectNameGroupStatsHandler,
} from '../routes'

export const v1beta1Handler = new Hono()
  .get(
    '/v1beta1/:groupName',
    getV1beta1GroupNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1beta1/:name',
    putV1beta1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:projectName/events',
    getV1beta1ProjectNameEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1beta1/:projectName/events',
    deleteV1beta1ProjectNameEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:projectName/events:report',
    postV1beta1ProjectNameEventsReportHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:projectName/groupStats',
    getV1beta1ProjectNameGroupStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
