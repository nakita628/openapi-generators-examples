import { Hono } from 'hono'
import { postListImageBuildVersionsHandler } from '../routes'

export const listImageBuildVersionsHandler = new Hono().post(
  '/ListImageBuildVersions',
  postListImageBuildVersionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
