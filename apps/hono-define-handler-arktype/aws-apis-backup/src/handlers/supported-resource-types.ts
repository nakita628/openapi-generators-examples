import { Hono } from 'hono'
import { getSupportedResourceTypesHandler } from '../routes'

export const supportedResourceTypesHandler = new Hono().get(
  '/supported-resource-types',
  getSupportedResourceTypesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
