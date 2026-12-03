import { Hono } from 'hono'
import { postValidationsEmailHandler } from '../routes'

export const validationsHandler = new Hono().post(
  '/validations/email',
  postValidationsEmailHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
