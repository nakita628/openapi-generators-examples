import { Hono } from 'hono'
import { getSaveObjectsWithTransformationHandler } from '../routes'

export const saveObjectsWithTransformationHandler = new Hono().get(
  '/saveObjectsWithTransformation',
  getSaveObjectsWithTransformationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
