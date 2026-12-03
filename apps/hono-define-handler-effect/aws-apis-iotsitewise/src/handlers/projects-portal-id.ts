import { Hono } from 'hono'
import { getProjectsPortalIdHandler } from '../routes'

export const projectsPortalIdHandler = new Hono().get(
  '/projects#portalId',
  getProjectsPortalIdHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
