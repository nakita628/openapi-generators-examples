import { Hono } from 'hono'
import {
  getActionRemoveRoleFromInstanceProfileHandler,
  postActionRemoveRoleFromInstanceProfileHandler,
} from '../routes'

export const actionRemoveRoleFromInstanceProfileHandler = new Hono()
  .get(
    '/#Action=RemoveRoleFromInstanceProfile',
    getActionRemoveRoleFromInstanceProfileHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RemoveRoleFromInstanceProfile',
    postActionRemoveRoleFromInstanceProfileHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
