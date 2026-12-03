import { Hono } from 'hono'
import { postCreateReplicationConfigurationTemplateHandler } from '../routes'

export const createReplicationConfigurationTemplateHandler = new Hono().post(
  '/CreateReplicationConfigurationTemplate',
  postCreateReplicationConfigurationTemplateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
