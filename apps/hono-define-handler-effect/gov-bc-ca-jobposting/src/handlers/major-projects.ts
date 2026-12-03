import { Hono } from 'hono'
import { getMajorProjectsHandler } from '../routes'

export const majorProjectsHandler = new Hono().get(
  '/majorProjects',
  getMajorProjectsHandler(async (c) => { throw new Error('Not implemented') }),
)
