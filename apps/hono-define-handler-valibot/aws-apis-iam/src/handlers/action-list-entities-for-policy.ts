import { Hono } from 'hono'
import {
  getActionListEntitiesForPolicyHandler,
  postActionListEntitiesForPolicyHandler,
} from '../routes'

export const actionListEntitiesForPolicyHandler = new Hono()
  .get(
    '/#Action=ListEntitiesForPolicy',
    getActionListEntitiesForPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListEntitiesForPolicy',
    postActionListEntitiesForPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
