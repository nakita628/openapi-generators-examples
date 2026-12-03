import { Hono } from 'hono'
import {
  getActionListAttachedRolePoliciesHandler,
  postActionListAttachedRolePoliciesHandler,
} from '../routes'

export const actionListAttachedRolePoliciesHandler = new Hono()
  .get(
    '/#Action=ListAttachedRolePolicies',
    getActionListAttachedRolePoliciesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListAttachedRolePolicies',
    postActionListAttachedRolePoliciesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
