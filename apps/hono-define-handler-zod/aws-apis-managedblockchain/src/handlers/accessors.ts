import { Hono } from 'hono'
import {
  getAccessorsHandler,
  postAccessorsHandler,
  getAccessorsAccessorIdHandler,
  deleteAccessorsAccessorIdHandler,
} from '../routes'

export const accessorsHandler = new Hono()
  .get(
    '/accessors',
    getAccessorsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accessors',
    postAccessorsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accessors/:AccessorId',
    getAccessorsAccessorIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accessors/:AccessorId',
    deleteAccessorsAccessorIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
