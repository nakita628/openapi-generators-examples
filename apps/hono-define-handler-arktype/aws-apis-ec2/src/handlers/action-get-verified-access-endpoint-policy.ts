import { Hono } from 'hono'
import {
  getActionGetVerifiedAccessEndpointPolicyHandler,
  postActionGetVerifiedAccessEndpointPolicyHandler,
} from '../routes'

export const actionGetVerifiedAccessEndpointPolicyHandler = new Hono()
  .get(
    '/#Action=GetVerifiedAccessEndpointPolicy',
    getActionGetVerifiedAccessEndpointPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetVerifiedAccessEndpointPolicy',
    postActionGetVerifiedAccessEndpointPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
