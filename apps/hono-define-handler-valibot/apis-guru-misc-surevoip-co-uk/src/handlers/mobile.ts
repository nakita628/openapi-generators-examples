import { Hono } from 'hono'
import { getMobileHandler } from '../routes'

export const mobileHandler = new Hono().get(
  '/mobile',
  getMobileHandler(async (c) => { throw new Error('Not implemented') }),
)
