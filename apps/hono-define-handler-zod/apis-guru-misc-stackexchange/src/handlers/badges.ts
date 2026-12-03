import { Hono } from 'hono'
import {
  getBadgesHandler,
  getBadgesNameHandler,
  getBadgesRecipientsHandler,
  getBadgesTagsHandler,
  getBadgesIdsHandler,
  getBadgesIdsRecipientsHandler,
} from '../routes'

export const badgesHandler = new Hono()
  .get(
    '/badges',
    getBadgesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/badges/name',
    getBadgesNameHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/badges/recipients',
    getBadgesRecipientsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/badges/tags',
    getBadgesTagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/badges/:ids',
    getBadgesIdsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/badges/:ids/recipients',
    getBadgesIdsRecipientsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
