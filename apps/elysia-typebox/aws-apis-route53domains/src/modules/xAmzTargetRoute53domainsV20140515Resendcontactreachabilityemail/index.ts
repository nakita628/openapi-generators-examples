import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DomainNameSchema,
  EmailSchema,
  InvalidInputSchema,
  OperationLimitExceededSchema,
  ResendContactReachabilityEmailRequestSchema,
  ResendContactReachabilityEmailResponseSchema,
  UnsupportedTLDSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53domainsV20140515ResendcontactreachabilityemailModel } from './model'

export const xAmzTargetRoute53domainsV20140515Resendcontactreachabilityemail = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DomainName: DomainNameSchema,
    Email: EmailSchema,
    InvalidInput: InvalidInputSchema,
    OperationLimitExceeded: OperationLimitExceededSchema,
    ResendContactReachabilityEmailRequest: ResendContactReachabilityEmailRequestSchema,
    ResendContactReachabilityEmailResponse: ResendContactReachabilityEmailResponseSchema,
    UnsupportedTLD: UnsupportedTLDSchema,
  })
  .post(
    '/#X-Amz-Target=Route53Domains_v20140515.ResendContactReachabilityEmail',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetRoute53domainsV20140515ResendcontactreachabilityemailModel.ResendContactReachabilityEmailHeaders,
      body: 'ResendContactReachabilityEmailRequest',
      response: {
        200: 'ResendContactReachabilityEmailResponse',
        480: 'InvalidInput',
        481: 'OperationLimitExceeded',
        482: 'UnsupportedTLD',
      },
      detail: {
        tags: [],
        description:
          'For operations that require confirmation that the email address for the registrant contact is valid, such as registering a new domain, this operation resends the confirmation email to the current email address for the registrant contact.',
        operationId: 'ResendContactReachabilityEmail',
      },
    },
  )
