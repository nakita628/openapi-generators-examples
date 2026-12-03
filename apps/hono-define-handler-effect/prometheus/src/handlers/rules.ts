import { Hono } from 'hono'
import { getRulesHandler } from '../routes'

export const rulesHandler = new Hono().get(
  '/rules',
  getRulesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
