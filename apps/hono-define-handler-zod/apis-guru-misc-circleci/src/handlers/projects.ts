import { Hono } from 'hono'
import { getProjectsHandler } from '../routes'

export const projectsHandler = new Hono().get(
  '/projects',
  getProjectsHandler(async (c) => { throw new Error('Not implemented') }),
)
