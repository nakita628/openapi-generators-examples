import { Hono } from 'hono'
import {
  postV2alpha1PipelinesRunHandler,
  postV2alpha1WorkersIdCheckInHandler,
  postV2alpha1IdCheckInHandler,
  getV2alpha1NameHandler,
  postV2alpha1NameCancelHandler,
} from '../routes'

export const v2alpha1Handler = new Hono()
  .post(
    '/v2alpha1/pipelines:run',
    postV2alpha1PipelinesRunHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2alpha1/workers/:id:checkIn',
    postV2alpha1WorkersIdCheckInHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2alpha1/:id:checkIn',
    postV2alpha1IdCheckInHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2alpha1/:name',
    getV2alpha1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2alpha1/:name:cancel',
    postV2alpha1NameCancelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
