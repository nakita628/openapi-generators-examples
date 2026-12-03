import { Hono } from 'hono'
import { postDescribeAuditStreamConfigurationHandler } from '../routes'

export const describeAuditStreamConfigurationHandler = new Hono().post(
  '/describeAuditStreamConfiguration',
  postDescribeAuditStreamConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
