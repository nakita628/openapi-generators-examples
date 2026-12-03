import { Hono } from 'hono'
import { postValidateJobHandler } from '../routes'

export const validateHandler = new Hono().post(
  '/validate/job',
  postValidateJobHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
