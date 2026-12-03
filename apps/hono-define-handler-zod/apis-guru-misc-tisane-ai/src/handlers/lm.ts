import { Hono } from 'hono'
import { getLmFamilyHandler } from '../routes'

export const lmHandler = new Hono().get(
  '/lm/family',
  getLmFamilyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
