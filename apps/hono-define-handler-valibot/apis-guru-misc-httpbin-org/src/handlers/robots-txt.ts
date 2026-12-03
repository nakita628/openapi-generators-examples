import { Hono } from 'hono'
import { getRobotsTxtHandler } from '../routes'

export const robotsTxtHandler = new Hono().get(
  '/robots.txt',
  getRobotsTxtHandler(async (c) => { throw new Error('Not implemented') }),
)
