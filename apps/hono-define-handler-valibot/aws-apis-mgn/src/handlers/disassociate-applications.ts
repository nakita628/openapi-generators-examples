import { Hono } from 'hono'
import { postDisassociateApplicationsHandler } from '../routes'

export const disassociateApplicationsHandler = new Hono().post(
  '/DisassociateApplications',
  postDisassociateApplicationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
