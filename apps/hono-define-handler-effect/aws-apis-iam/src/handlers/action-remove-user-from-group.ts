import { Hono } from 'hono'
import {
  getActionRemoveUserFromGroupHandler,
  postActionRemoveUserFromGroupHandler,
} from '../routes'

export const actionRemoveUserFromGroupHandler = new Hono()
  .get(
    '/#Action=RemoveUserFromGroup',
    getActionRemoveUserFromGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RemoveUserFromGroup',
    postActionRemoveUserFromGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
