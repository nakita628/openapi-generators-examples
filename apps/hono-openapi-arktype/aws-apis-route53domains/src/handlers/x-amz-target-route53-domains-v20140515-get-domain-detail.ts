import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputSchema,
  UnsupportedTLDSchema,
  GetDomainDetailResponseSchema,
  GetDomainDetailRequestSchema,
} from '../components'

export const xAmzTargetRoute53DomainsV20140515GetDomainDetailHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.GetDomainDetail',
  describeRoute({
    operationId: 'GetDomainDetail',
    description:
      'This operation returns detailed information about a specified domain that is associated with the current Amazon Web Services account. Contact information for the domain is also returned as part of the output.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetDomainDetailResponseSchema) } },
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Domains_v20140515.GetDomainDetail'",
    }),
  ),
  validator('json', GetDomainDetailRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
