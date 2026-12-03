import { Hono } from 'hono'
import {
  getActionStartMessageMoveTaskHandler,
  postActionStartMessageMoveTaskHandler,
} from '../routes'

export const actionStartMessageMoveTaskHandler = new Hono()
  .get(
    '/#Action=StartMessageMoveTask',
    getActionStartMessageMoveTaskHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=StartMessageMoveTask',
    postActionStartMessageMoveTaskHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
