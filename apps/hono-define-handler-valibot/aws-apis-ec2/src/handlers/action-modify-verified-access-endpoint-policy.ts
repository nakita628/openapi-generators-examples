import { Hono } from 'hono'
import {
  getActionModifyVerifiedAccessEndpointPolicyHandler,
  postActionModifyVerifiedAccessEndpointPolicyHandler,
} from '../routes'

export const actionModifyVerifiedAccessEndpointPolicyHandler = new Hono()
  .get(
    '/#Action=ModifyVerifiedAccessEndpointPolicy',
    getActionModifyVerifiedAccessEndpointPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyVerifiedAccessEndpointPolicy',
    postActionModifyVerifiedAccessEndpointPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
