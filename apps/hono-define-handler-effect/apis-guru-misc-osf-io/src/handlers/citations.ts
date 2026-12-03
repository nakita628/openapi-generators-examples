import { Hono } from 'hono'
import { getCitationsStylesIndexHandler, getCitationsStylesStyleIdIndexHandler } from '../routes'

export const citationsHandler = new Hono()
  .get(
    '/citations/styles/',
    getCitationsStylesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/citations/styles/:style_id/',
    getCitationsStylesStyleIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
