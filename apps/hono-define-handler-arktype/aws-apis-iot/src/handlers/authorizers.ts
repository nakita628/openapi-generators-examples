import { Hono } from 'hono'
import { getAuthorizersIndexHandler } from '../routes'

export const authorizersHandler = new Hono().get(
  '/authorizers/',
  getAuthorizersIndexHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
