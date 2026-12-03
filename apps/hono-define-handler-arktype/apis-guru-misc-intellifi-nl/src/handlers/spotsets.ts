import { Hono } from 'hono'
import {
  getSpotsetsHandler,
  postSpotsetsHandler,
  getSpotsetsIdHandler,
  putSpotsetsIdHandler,
} from '../routes'

export const spotsetsHandler = new Hono()
  .get(
    '/spotsets',
    getSpotsetsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spotsets',
    postSpotsetsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spotsets/:id',
    getSpotsetsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/spotsets/:id',
    putSpotsetsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
