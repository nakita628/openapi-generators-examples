import { Hono } from 'hono'
import { postCreateLaunchConfigurationTemplateHandler } from '../routes'

export const createLaunchConfigurationTemplateHandler = new Hono().post(
  '/CreateLaunchConfigurationTemplate',
  postCreateLaunchConfigurationTemplateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
