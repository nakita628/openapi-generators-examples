import { Hono } from 'hono'
import { postAnalyzedResourceHandler } from '../routes'

export const analyzedResourceHandler = new Hono().post(
  '/analyzed-resource',
  postAnalyzedResourceHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
