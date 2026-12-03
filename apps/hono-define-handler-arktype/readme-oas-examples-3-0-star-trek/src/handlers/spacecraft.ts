import { Hono } from 'hono'
import {
  getSpacecraftHandler,
  getSpacecraftSearchHandler,
  postSpacecraftSearchHandler,
} from '../routes'

export const spacecraftHandler = new Hono()
  .get(
    '/spacecraft',
    getSpacecraftHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spacecraft/search',
    getSpacecraftSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spacecraft/search',
    postSpacecraftSearchHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
