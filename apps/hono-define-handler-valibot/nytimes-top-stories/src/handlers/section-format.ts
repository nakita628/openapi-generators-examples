import { Hono } from 'hono'
import { getSectionFormatHandler } from '../routes'

export const sectionFormatHandler = new Hono().get(
  '/:section.:format',
  getSectionFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
