import { Hono } from 'hono'
import { postGenerateGuidHandler } from '../routes'

export const generateGuidHandler = new Hono().post(
  '/GenerateGuid',
  postGenerateGuidHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
