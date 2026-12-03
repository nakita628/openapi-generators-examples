import { Hono } from 'hono'
import { getAbbreviationShaHandler } from '../routes'

export const abbreviationShaHandler = new Hono().get(
  '/:abbreviation.sha',
  getAbbreviationShaHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
