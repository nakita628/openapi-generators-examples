import { Hono } from 'hono'
import {
  getActionAddRoleToInstanceProfileHandler,
  postActionAddRoleToInstanceProfileHandler,
} from '../routes'

export const actionAddRoleToInstanceProfileHandler = new Hono()
  .get(
    '/#Action=AddRoleToInstanceProfile',
    getActionAddRoleToInstanceProfileHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AddRoleToInstanceProfile',
    postActionAddRoleToInstanceProfileHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
