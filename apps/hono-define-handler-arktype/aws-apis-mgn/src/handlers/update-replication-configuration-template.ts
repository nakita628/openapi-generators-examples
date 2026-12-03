import { Hono } from 'hono'
import { postUpdateReplicationConfigurationTemplateHandler } from '../routes'

export const updateReplicationConfigurationTemplateHandler = new Hono().post(
  '/UpdateReplicationConfigurationTemplate',
  postUpdateReplicationConfigurationTemplateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
