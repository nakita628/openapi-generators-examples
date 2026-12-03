import { Hono } from 'hono'
import { getOktaDirectoriesIdHandler, getOktaDirectoriesHandler } from '../routes'

export const oktaDirectoriesHandler = new Hono()
  .get(
    '/okta_directories/:id',
    getOktaDirectoriesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/okta_directories',
    getOktaDirectoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
