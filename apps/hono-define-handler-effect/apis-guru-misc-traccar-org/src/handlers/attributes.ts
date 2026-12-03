import { Hono } from 'hono'
import {
  getAttributesComputedHandler,
  postAttributesComputedHandler,
  putAttributesComputedIdHandler,
  deleteAttributesComputedIdHandler,
} from '../routes'

export const attributesHandler = new Hono()
  .get(
    '/attributes/computed',
    getAttributesComputedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/attributes/computed',
    postAttributesComputedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/attributes/computed/:id',
    putAttributesComputedIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/attributes/computed/:id',
    deleteAttributesComputedIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
