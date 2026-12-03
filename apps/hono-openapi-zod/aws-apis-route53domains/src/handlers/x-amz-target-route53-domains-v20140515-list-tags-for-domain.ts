import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputSchema,
  OperationLimitExceededSchema,
  UnsupportedTLDSchema,
  ListTagsForDomainResponseSchema,
  ListTagsForDomainRequestSchema,
} from '../components'

export const xAmzTargetRoute53DomainsV20140515ListTagsForDomainHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.ListTagsForDomain',
  describeRoute({
    operationId: 'ListTagsForDomain',
    description:
      '<p>This operation returns all of the tags that are associated with the specified domain.</p> <p>All tag operations are eventually consistent; subsequent operations might not immediately represent all issued operations.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListTagsForDomainResponseSchema) } },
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Route53Domains_v20140515.ListTagsForDomain'),
    }),
  ),
  validator('json', ListTagsForDomainRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
