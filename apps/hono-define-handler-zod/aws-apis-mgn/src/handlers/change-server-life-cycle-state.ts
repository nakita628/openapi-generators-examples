import { Hono } from 'hono'
import { postChangeServerLifeCycleStateHandler } from '../routes'

export const changeServerLifeCycleStateHandler = new Hono().post(
  '/ChangeServerLifeCycleState',
  postChangeServerLifeCycleStateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
