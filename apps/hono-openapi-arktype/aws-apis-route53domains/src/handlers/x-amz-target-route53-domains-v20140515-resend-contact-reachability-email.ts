import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputSchema,
  OperationLimitExceededSchema,
  UnsupportedTLDSchema,
  ResendContactReachabilityEmailResponseSchema,
  ResendContactReachabilityEmailRequestSchema,
} from '../components'

export const xAmzTargetRoute53DomainsV20140515ResendContactReachabilityEmailHandler =
  new Hono().post(
    '/#X-Amz-Target=Route53Domains_v20140515.ResendContactReachabilityEmail',
    describeRoute({
      operationId: 'ResendContactReachabilityEmail',
      description:
        'For operations that require confirmation that the email address for the registrant contact is valid, such as registering a new domain, this operation resends the confirmation email to the current email address for the registrant contact.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ResendContactReachabilityEmailResponseSchema) },
          },
        },
        '480': {
          description: 'InvalidInput',
          content: { 'application/json': { schema: resolver(InvalidInputSchema) } },
        },
        '481': {
          description: 'OperationLimitExceeded',
          content: { 'application/json': { schema: resolver(OperationLimitExceededSchema) } },
        },
        '482': {
          description: 'UnsupportedTLD',
          content: { 'application/json': { schema: resolver(UnsupportedTLDSchema) } },
        },
      },
    }),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'Route53Domains_v20140515.ResendContactReachabilityEmail'",
      }),
    ),
    validator('json', ResendContactReachabilityEmailRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
