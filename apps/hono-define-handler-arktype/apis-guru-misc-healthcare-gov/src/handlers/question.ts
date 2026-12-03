import { Hono } from 'hono'
import { getQuestionPageNameMediaTypeExtensionHandler } from '../routes'

export const questionHandler = new Hono().get(
  '/question/:pageName:mediaTypeExtension',
  getQuestionPageNameMediaTypeExtensionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
