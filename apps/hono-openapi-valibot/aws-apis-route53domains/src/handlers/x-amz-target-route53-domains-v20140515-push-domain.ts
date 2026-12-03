import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputSchema,
  OperationLimitExceededSchema,
  UnsupportedTLDSchema,
  PushDomainRequestSchema,
} from '../components'

export const xAmzTargetRoute53DomainsV20140515PushDomainHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.PushDomain',
  describeRoute({
    operationId: 'PushDomain',
    description:
      '<p> Moves a domain from Amazon Web Services to another registrar. </p> <p>Supported actions:</p> <ul> <li> <p>Changes the IPS tags of a .uk domain, and pushes it to transit. Transit means that the domain is ready to be transferred to another registrar.</p> </li> </ul>',
    responses: {
      '200': { description: 'Success' },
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
      'x-amz-target': v.literal('Route53Domains_v20140515.PushDomain'),
    }),
  ),
  validator('json', PushDomainRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
