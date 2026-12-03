import { Hono } from 'hono'
import { getReplaceAllObjectsWithTransformationHandler } from '../routes'

export const replaceAllObjectsWithTransformationHandler = new Hono().get(
  '/replaceAllObjectsWithTransformation',
  getReplaceAllObjectsWithTransformationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
