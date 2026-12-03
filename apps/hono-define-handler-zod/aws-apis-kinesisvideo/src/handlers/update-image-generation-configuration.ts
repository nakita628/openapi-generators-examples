import { Hono } from 'hono'
import { postUpdateImageGenerationConfigurationHandler } from '../routes'

export const updateImageGenerationConfigurationHandler = new Hono().post(
  '/updateImageGenerationConfiguration',
  postUpdateImageGenerationConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
