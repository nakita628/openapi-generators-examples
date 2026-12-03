import { Hono } from 'hono'
import {
  getActionUpdateAssumeRolePolicyHandler,
  postActionUpdateAssumeRolePolicyHandler,
} from '../routes'

export const actionUpdateAssumeRolePolicyHandler = new Hono()
  .get(
    '/#Action=UpdateAssumeRolePolicy',
    getActionUpdateAssumeRolePolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UpdateAssumeRolePolicy',
    postActionUpdateAssumeRolePolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
