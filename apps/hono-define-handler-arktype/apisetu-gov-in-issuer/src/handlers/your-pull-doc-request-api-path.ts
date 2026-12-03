import { Hono } from 'hono'
import { postYourPullDOCRequestAPIPathHandler } from '../routes'

export const yourPullDocRequestApiPathHandler = new Hono().post(
  '/Your Pull DOC Request API Path',
  postYourPullDOCRequestAPIPathHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
