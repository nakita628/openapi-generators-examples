import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputSchema,
  UnsupportedTLDSchema,
  CheckDomainTransferabilityResponseSchema,
  CheckDomainTransferabilityRequestSchema,
} from '../components'

export const xAmzTargetRoute53DomainsV20140515CheckDomainTransferabilityHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.CheckDomainTransferability',
  describeRoute({
    operationId: 'CheckDomainTransferability',
    description: 'Checks whether a domain name can be transferred to Amazon Route 53. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(CheckDomainTransferabilityResponseSchema) },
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
      'x-amz-target': z.literal('Route53Domains_v20140515.CheckDomainTransferability'),
    }),
  ),
  validator('json', CheckDomainTransferabilityRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
