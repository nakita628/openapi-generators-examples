import { Hono } from 'hono'
import { getProjectProjectIdHandler } from '../routes'

export const projectProjectIdHandler = new Hono().get(
  '/project#projectId',
  getProjectProjectIdHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
