import { Hono } from 'hono'
import {
  getV1beta2NameHandler,
  patchV1beta2NameHandler,
  getV1beta2NameCalculateHandler,
} from '../routes'

export const v1beta2Handler = new Hono()
  .get(
    '/v1beta2/:name',
    getV1beta2NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1beta2/:name',
    patchV1beta2NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta2/:name:calculate',
    getV1beta2NameCalculateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
