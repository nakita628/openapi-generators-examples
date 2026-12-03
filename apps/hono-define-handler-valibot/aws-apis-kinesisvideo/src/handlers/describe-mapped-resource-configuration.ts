import { Hono } from 'hono'
import { postDescribeMappedResourceConfigurationHandler } from '../routes'

export const describeMappedResourceConfigurationHandler = new Hono().post(
  '/describeMappedResourceConfiguration',
  postDescribeMappedResourceConfigurationHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
