import { Hono } from 'hono'
import { postSendAnimationHandler } from '../routes'

export const sendAnimationHandler = new Hono().post(
  '/sendAnimation',
  postSendAnimationHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
