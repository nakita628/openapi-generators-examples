import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputSchema,
  UnsupportedTLDSchema,
  CheckDomainAvailabilityResponseSchema,
  CheckDomainAvailabilityRequestSchema,
} from '../components'

export const xAmzTargetRoute53DomainsV20140515CheckDomainAvailabilityHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.CheckDomainAvailability',
  describeRoute({
    operationId: 'CheckDomainAvailability',
    description:
      'This operation checks the availability of one domain name. Note that if the availability status of a domain is pending, you must submit another request to determine the availability of the domain name.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(CheckDomainAvailabilityResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidInput',
        content: { 'application/json': { schema: resolver(InvalidInputSchema) } },
      },
      '481': {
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
      'x-amz-target': v.literal('Route53Domains_v20140515.CheckDomainAvailability'),
    }),
  ),
  validator('json', CheckDomainAvailabilityRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
