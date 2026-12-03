import { Hono } from 'hono'
import { postDescribeImageGenerationConfigurationHandler } from '../routes'

export const describeImageGenerationConfigurationHandler = new Hono().post(
  '/describeImageGenerationConfiguration',
  postDescribeImageGenerationConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
