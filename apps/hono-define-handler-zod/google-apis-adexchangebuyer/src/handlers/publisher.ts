import { Hono } from 'hono'
import { getPublisherAccountIdProfilesHandler } from '../routes'

export const publisherHandler = new Hono().get(
  '/publisher/:accountId/profiles',
  getPublisherAccountIdProfilesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
