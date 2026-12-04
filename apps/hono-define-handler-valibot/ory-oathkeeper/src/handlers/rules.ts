import { Hono } from 'hono'
import { getRulesHandler, getRulesIdHandler } from '../routes'

export const rulesHandler = new Hono()
  .get(
    '/rules',
    getRulesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rules/:id',
    getRulesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
