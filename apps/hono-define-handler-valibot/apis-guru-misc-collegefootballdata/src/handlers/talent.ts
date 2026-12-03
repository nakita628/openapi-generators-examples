import { Hono } from 'hono'
import { getTalentHandler } from '../routes'

export const talentHandler = new Hono().get(
  '/talent',
  getTalentHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
