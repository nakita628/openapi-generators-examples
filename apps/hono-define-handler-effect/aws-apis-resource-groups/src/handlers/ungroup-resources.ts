import { Hono } from 'hono'
import { postUngroupResourcesHandler } from '../routes'

export const ungroupResourcesHandler = new Hono().post(
  '/ungroup-resources',
  postUngroupResourcesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
