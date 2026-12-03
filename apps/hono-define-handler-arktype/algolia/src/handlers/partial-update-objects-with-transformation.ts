import { Hono } from 'hono'
import { postPartialUpdateObjectsWithTransformationHandler } from '../routes'

export const partialUpdateObjectsWithTransformationHandler = new Hono().post(
  '/partialUpdateObjectsWithTransformation',
  postPartialUpdateObjectsWithTransformationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
