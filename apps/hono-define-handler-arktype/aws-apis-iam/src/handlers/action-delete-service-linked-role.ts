import { Hono } from 'hono'
import {
  getActionDeleteServiceLinkedRoleHandler,
  postActionDeleteServiceLinkedRoleHandler,
} from '../routes'

export const actionDeleteServiceLinkedRoleHandler = new Hono()
  .get(
    '/#Action=DeleteServiceLinkedRole',
    getActionDeleteServiceLinkedRoleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteServiceLinkedRole',
    postActionDeleteServiceLinkedRoleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
