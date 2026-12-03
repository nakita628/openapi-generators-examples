import { Hono } from 'hono'
import { getEntraDirectoriesHandler, getEntraDirectoriesIdHandler } from '../routes'

export const entraDirectoriesHandler = new Hono()
  .get(
    '/entra_directories',
    getEntraDirectoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entra_directories/:id',
    getEntraDirectoriesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
