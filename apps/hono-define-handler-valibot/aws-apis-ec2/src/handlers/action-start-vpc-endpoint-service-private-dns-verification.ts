import { Hono } from 'hono'
import {
  getActionStartVpcEndpointServicePrivateDnsVerificationHandler,
  postActionStartVpcEndpointServicePrivateDnsVerificationHandler,
} from '../routes'

export const actionStartVpcEndpointServicePrivateDnsVerificationHandler = new Hono()
  .get(
    '/#Action=StartVpcEndpointServicePrivateDnsVerification',
    getActionStartVpcEndpointServicePrivateDnsVerificationHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/#Action=StartVpcEndpointServicePrivateDnsVerification',
    postActionStartVpcEndpointServicePrivateDnsVerificationHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
