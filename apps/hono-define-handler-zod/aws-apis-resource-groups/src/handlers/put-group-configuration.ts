import { Hono } from 'hono'
import { postPutGroupConfigurationHandler } from '../routes'

export const putGroupConfigurationHandler = new Hono().post(
  '/put-group-configuration',
  postPutGroupConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
