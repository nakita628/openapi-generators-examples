import { Hono } from 'hono'
import { postDeleteReplicationConfigurationTemplateHandler } from '../routes'

export const deleteReplicationConfigurationTemplateHandler = new Hono().post(
  '/DeleteReplicationConfigurationTemplate',
  postDeleteReplicationConfigurationTemplateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
