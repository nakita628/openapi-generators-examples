import { Hono } from 'hono'
import { postDeleteLaunchConfigurationTemplateHandler } from '../routes'

export const deleteLaunchConfigurationTemplateHandler = new Hono().post(
  '/DeleteLaunchConfigurationTemplate',
  postDeleteLaunchConfigurationTemplateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
