import { Hono } from 'hono'
import { postStartEdgeConfigurationUpdateHandler } from '../routes'

export const startEdgeConfigurationUpdateHandler = new Hono().post(
  '/startEdgeConfigurationUpdate',
  postStartEdgeConfigurationUpdateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
