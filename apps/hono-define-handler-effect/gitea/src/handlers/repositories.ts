import { Hono } from 'hono'
import { getRepositoriesIdHandler } from '../routes'

export const repositoriesHandler = new Hono().get(
  '/repositories/:id',
  getRepositoriesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
