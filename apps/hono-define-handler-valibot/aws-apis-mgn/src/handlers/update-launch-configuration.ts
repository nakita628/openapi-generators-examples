import { Hono } from 'hono'
import { postUpdateLaunchConfigurationHandler } from '../routes'

export const updateLaunchConfigurationHandler = new Hono().post(
  '/UpdateLaunchConfiguration',
  postUpdateLaunchConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
