import { Hono } from 'hono'
import {
  getActionListInstanceProfilesForRoleHandler,
  postActionListInstanceProfilesForRoleHandler,
} from '../routes'

export const actionListInstanceProfilesForRoleHandler = new Hono()
  .get(
    '/#Action=ListInstanceProfilesForRole',
    getActionListInstanceProfilesForRoleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListInstanceProfilesForRole',
    postActionListInstanceProfilesForRoleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
