import { Hono } from 'hono'
import {
  getActionCreateServiceLinkedRoleHandler,
  postActionCreateServiceLinkedRoleHandler,
} from '../routes'

export const actionCreateServiceLinkedRoleHandler = new Hono()
  .get(
    '/#Action=CreateServiceLinkedRole',
    getActionCreateServiceLinkedRoleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateServiceLinkedRole',
    postActionCreateServiceLinkedRoleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
