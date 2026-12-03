import { Hono } from 'hono'
import { getOrgsHandler } from '../routes'

export const orgsHandler = new Hono().get(
  '/orgs',
  getOrgsHandler(async (c) => { throw new Error('Not implemented') }),
)
