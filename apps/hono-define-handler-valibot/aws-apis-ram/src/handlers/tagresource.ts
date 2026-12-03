import { Hono } from 'hono'
import { postTagresourceHandler } from '../routes'

export const tagresourceHandler = new Hono().post(
  '/tagresource',
  postTagresourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
