import { Hono } from 'hono'
import { postListComponentBuildVersionsHandler } from '../routes'

export const listComponentBuildVersionsHandler = new Hono().post(
  '/ListComponentBuildVersions',
  postListComponentBuildVersionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
