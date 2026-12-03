import { Hono } from 'hono'
import { getGoogleDirectoriesHandler, getGoogleDirectoriesIdHandler } from '../routes'

export const googleDirectoriesHandler = new Hono()
  .get(
    '/google_directories',
    getGoogleDirectoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/google_directories/:id',
    getGoogleDirectoriesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
