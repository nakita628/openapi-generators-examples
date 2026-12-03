import { Hono } from 'hono'
import { postGetGroupConfigurationHandler } from '../routes'

export const getGroupConfigurationHandler = new Hono().post(
  '/get-group-configuration',
  postGetGroupConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
