import { Hono } from 'hono'
import { postUpdateAuditStreamConfigurationHandler } from '../routes'

export const updateAuditStreamConfigurationHandler = new Hono().post(
  '/updateAuditStreamConfiguration',
  postUpdateAuditStreamConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
