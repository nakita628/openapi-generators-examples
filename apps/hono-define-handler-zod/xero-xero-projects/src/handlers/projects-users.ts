import { Hono } from 'hono'
import { getProjectsUsersHandler } from '../routes'

export const projectsUsersHandler = new Hono().get(
  '/ProjectsUsers',
  getProjectsUsersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
