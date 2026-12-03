import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputSchema,
  UnsupportedTLDSchema,
  DisableDomainAutoRenewResponseSchema,
  DisableDomainAutoRenewRequestSchema,
} from '../components'

export const xAmzTargetRoute53DomainsV20140515DisableDomainAutoRenewHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.DisableDomainAutoRenew',
  describeRoute({
    operationId: 'DisableDomainAutoRenew',
    description:
      'This operation disables automatic renewal of domain registration for the specified domain.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DisableDomainAutoRenewResponseSchema) } },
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
      'x-amz-target': "'Route53Domains_v20140515.DisableDomainAutoRenew'",
    }),
  ),
  validator('json', DisableDomainAutoRenewRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
