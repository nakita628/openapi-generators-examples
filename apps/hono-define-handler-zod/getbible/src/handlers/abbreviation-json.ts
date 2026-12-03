import { Hono } from 'hono'
import { getAbbreviationJsonHandler } from '../routes'

export const abbreviationJsonHandler = new Hono().get(
  '/:abbreviation.json',
  getAbbreviationJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
