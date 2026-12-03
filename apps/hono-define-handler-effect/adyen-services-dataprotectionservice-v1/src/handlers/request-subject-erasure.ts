import { Hono } from 'hono'
import { postRequestSubjectErasureHandler } from '../routes'

export const requestSubjectErasureHandler = new Hono().post(
  '/requestSubjectErasure',
  postRequestSubjectErasureHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
