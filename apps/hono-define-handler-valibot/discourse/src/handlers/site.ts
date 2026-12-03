import { Hono } from 'hono'
import { getSiteBasicInfoJsonHandler } from '../routes'

export const siteHandler = new Hono().get(
  '/site/basic-info.json',
  getSiteBasicInfoJsonHandler(async (c) => { throw new Error('Not implemented') }),
)
