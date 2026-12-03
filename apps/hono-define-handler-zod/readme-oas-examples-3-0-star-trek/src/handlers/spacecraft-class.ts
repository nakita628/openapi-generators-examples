import { Hono } from 'hono'
import {
  getSpacecraftClassHandler,
  getSpacecraftClassSearchHandler,
  postSpacecraftClassSearchHandler,
} from '../routes'

export const spacecraftClassHandler = new Hono()
  .get(
    '/spacecraftClass',
    getSpacecraftClassHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spacecraftClass/search',
    getSpacecraftClassSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spacecraftClass/search',
    postSpacecraftClassSearchHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
