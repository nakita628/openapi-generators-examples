import { Hono } from 'hono'
import {
  getAddonsHandler,
  postAddonsHandler,
  getAddonsIdHandler,
  putAddonsIdHandler,
  deleteAddonsIdHandler,
} from '../routes'

export const addonsHandler = new Hono()
  .get(
    '/addons',
    getAddonsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/addons',
    postAddonsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/addons/:id',
    getAddonsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/addons/:id',
    putAddonsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/addons/:id',
    deleteAddonsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
