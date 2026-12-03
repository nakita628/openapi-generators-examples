import { Hono } from 'hono'
import { getCreatebabelAddressHandler } from '../routes'

export const createbabelHandler = new Hono().get(
  '/createbabel/:address',
  getCreatebabelAddressHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
