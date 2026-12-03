import { Hono } from 'hono'
import {
  getActionListMessageMoveTasksHandler,
  postActionListMessageMoveTasksHandler,
} from '../routes'

export const actionListMessageMoveTasksHandler = new Hono()
  .get(
    '/#Action=ListMessageMoveTasks',
    getActionListMessageMoveTasksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListMessageMoveTasks',
    postActionListMessageMoveTasksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
