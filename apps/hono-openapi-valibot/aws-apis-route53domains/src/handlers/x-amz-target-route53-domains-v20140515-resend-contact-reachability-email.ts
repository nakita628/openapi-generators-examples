import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal('Route53Domains_v20140515.ResendContactReachabilityEmail'),
      }),
    ),
    validator('json', ResendContactReachabilityEmailRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
