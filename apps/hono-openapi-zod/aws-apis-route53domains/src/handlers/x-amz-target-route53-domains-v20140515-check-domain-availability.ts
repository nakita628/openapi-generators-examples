import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Route53Domains_v20140515.CheckDomainAvailability'),
    }),
  ),
  validator('json', CheckDomainAvailabilityRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
