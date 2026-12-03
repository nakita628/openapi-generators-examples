import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputSchema,
  UnsupportedTLDSchema,
  GetDomainSuggestionsResponseSchema,
  GetDomainSuggestionsRequestSchema,
} from '../components'

export const xAmzTargetRoute53DomainsV20140515GetDomainSuggestionsHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.GetDomainSuggestions',
  describeRoute({
    operationId: 'GetDomainSuggestions',
    description: 'The GetDomainSuggestions operation returns a list of suggested domain names.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetDomainSuggestionsResponseSchema) } },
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
      'x-amz-target': v.literal('Route53Domains_v20140515.GetDomainSuggestions'),
    }),
  ),
  validator('json', GetDomainSuggestionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
