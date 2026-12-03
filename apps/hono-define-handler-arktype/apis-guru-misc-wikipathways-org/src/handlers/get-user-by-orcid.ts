import { Hono } from 'hono'
import { getGetUserByOrcidHandler } from '../routes'

export const getUserByOrcidHandler = new Hono().get(
  '/getUserByOrcid',
  getGetUserByOrcidHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
