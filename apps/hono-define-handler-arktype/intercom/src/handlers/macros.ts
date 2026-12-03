import { Hono } from 'hono'
import { getMacrosIdHandler, getMacrosHandler } from '../routes'

export const macrosHandler = new Hono()
  .get(
    '/macros/:id',
    getMacrosIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/macros',
    getMacrosHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
