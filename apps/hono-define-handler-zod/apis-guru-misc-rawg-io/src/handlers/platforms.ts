import { Hono } from 'hono'
import {
  getPlatformsHandler,
  getPlatformsListsParentsHandler,
  getPlatformsIdHandler,
} from '../routes'

export const platformsHandler = new Hono()
  .get(
    '/platforms',
    getPlatformsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/platforms/lists/parents',
    getPlatformsListsParentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/platforms/:id',
    getPlatformsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
