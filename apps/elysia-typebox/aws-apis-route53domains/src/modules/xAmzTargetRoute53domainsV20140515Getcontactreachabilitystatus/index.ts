import { Elysia } from 'elysia'
import {
  DomainNameSchema,
  GetContactReachabilityStatusRequestSchema,
  GetContactReachabilityStatusResponseSchema,
  InvalidInputSchema,
  OperationLimitExceededSchema,
  ReachabilityStatusSchema,
  UnsupportedTLDSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53domainsV20140515GetcontactreachabilitystatusModel } from './model'

export const xAmzTargetRoute53domainsV20140515Getcontactreachabilitystatus = new Elysia()
  .model({
    DomainName: DomainNameSchema,
    GetContactReachabilityStatusRequest: GetContactReachabilityStatusRequestSchema,
    GetContactReachabilityStatusResponse: GetContactReachabilityStatusResponseSchema,
    InvalidInput: InvalidInputSchema,
    OperationLimitExceeded: OperationLimitExceededSchema,
    ReachabilityStatus: ReachabilityStatusSchema,
    UnsupportedTLD: UnsupportedTLDSchema,
  })
  .post(
    '/#X-Amz-Target=Route53Domains_v20140515.GetContactReachabilityStatus',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetRoute53domainsV20140515GetcontactreachabilitystatusModel.GetContactReachabilityStatusHeaders,
      body: 'GetContactReachabilityStatusRequest',
      response: {
        200: 'GetContactReachabilityStatusResponse',
        480: 'InvalidInput',
        481: 'OperationLimitExceeded',
        482: 'UnsupportedTLD',
      },
      detail: {
        tags: [],
        description:
          '<p>For operations that require confirmation that the email address for the registrant contact is valid, such as registering a new domain, this operation returns information about whether the registrant contact has responded.</p> <p>If you want us to resend the email, use the <code>ResendContactReachabilityEmail</code> operation.</p>',
        operationId: 'GetContactReachabilityStatus',
      },
    },
  )
