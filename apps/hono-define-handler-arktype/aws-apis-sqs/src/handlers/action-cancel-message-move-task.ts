import { Hono } from 'hono'
import {
  getActionCancelMessageMoveTaskHandler,
  postActionCancelMessageMoveTaskHandler,
} from '../routes'

export const actionCancelMessageMoveTaskHandler = new Hono()
  .get(
    '/#Action=CancelMessageMoveTask',
    getActionCancelMessageMoveTaskHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CancelMessageMoveTask',
    postActionCancelMessageMoveTaskHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
