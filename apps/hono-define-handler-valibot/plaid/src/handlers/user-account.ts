import { Hono } from 'hono'
import { postUserAccountSessionGetHandler, postUserAccountSessionEventSendHandler } from '../routes'

export const userAccountHandler = new Hono()
  .post(
    '/user_account/session/get',
    postUserAccountSessionGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user_account/session/event/send',
    postUserAccountSessionEventSendHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
