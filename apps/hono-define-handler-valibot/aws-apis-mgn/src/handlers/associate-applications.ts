import { Hono } from 'hono'
import { postAssociateApplicationsHandler } from '../routes'

export const associateApplicationsHandler = new Hono().post(
  '/AssociateApplications',
  postAssociateApplicationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
