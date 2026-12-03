import { Hono } from 'hono'
import {
  getActionSimulatePrincipalPolicyHandler,
  postActionSimulatePrincipalPolicyHandler,
} from '../routes'

export const actionSimulatePrincipalPolicyHandler = new Hono()
  .get(
    '/#Action=SimulatePrincipalPolicy',
    getActionSimulatePrincipalPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SimulatePrincipalPolicy',
    postActionSimulatePrincipalPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
