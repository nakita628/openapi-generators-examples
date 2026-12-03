import { Hono } from 'hono'
import { postGetLaunchConfigurationHandler } from '../routes'

export const getLaunchConfigurationHandler = new Hono().post(
  '/GetLaunchConfiguration',
  postGetLaunchConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
