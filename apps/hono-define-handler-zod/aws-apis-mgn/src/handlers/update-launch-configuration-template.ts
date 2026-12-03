import { Hono } from 'hono'
import { postUpdateLaunchConfigurationTemplateHandler } from '../routes'

export const updateLaunchConfigurationTemplateHandler = new Hono().post(
  '/UpdateLaunchConfigurationTemplate',
  postUpdateLaunchConfigurationTemplateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
