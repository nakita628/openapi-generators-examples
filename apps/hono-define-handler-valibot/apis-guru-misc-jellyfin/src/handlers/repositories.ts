import { Hono } from 'hono'
import { getRepositoriesHandler, postRepositoriesHandler } from '../routes'

export const repositoriesHandler = new Hono()
  .get(
    '/Repositories',
    getRepositoriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Repositories',
    postRepositoriesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
