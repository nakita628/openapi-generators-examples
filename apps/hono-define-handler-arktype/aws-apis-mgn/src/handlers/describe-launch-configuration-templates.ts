import { Hono } from 'hono'
import { postDescribeLaunchConfigurationTemplatesHandler } from '../routes'

export const describeLaunchConfigurationTemplatesHandler = new Hono().post(
  '/DescribeLaunchConfigurationTemplates',
  postDescribeLaunchConfigurationTemplatesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
