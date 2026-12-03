import { Hono } from 'hono'
import { postRepositoriesHandler } from '../routes'

export const repositoriesHandler = new Hono().post(
  '/repositories',
  postRepositoriesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
