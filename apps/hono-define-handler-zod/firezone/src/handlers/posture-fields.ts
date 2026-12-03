import { Hono } from 'hono'
import { getPostureFieldsHandler } from '../routes'

export const postureFieldsHandler = new Hono().get(
  '/posture_fields',
  getPostureFieldsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
