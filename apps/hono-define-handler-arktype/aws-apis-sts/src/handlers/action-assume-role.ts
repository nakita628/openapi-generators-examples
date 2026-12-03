import { Hono } from 'hono'
import { getActionAssumeRoleHandler, postActionAssumeRoleHandler } from '../routes'

export const actionAssumeRoleHandler = new Hono()
  .get(
    '/#Action=AssumeRole',
    getActionAssumeRoleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AssumeRole',
    postActionAssumeRoleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
