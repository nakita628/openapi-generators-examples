import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputSchema,
  OperationLimitExceededSchema,
  UnsupportedTLDSchema,
  UpdateTagsForDomainResponseSchema,
  UpdateTagsForDomainRequestSchema,
} from '../components'

export const xAmzTargetRoute53DomainsV20140515UpdateTagsForDomainHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.UpdateTagsForDomain',
  describeRoute({
    operationId: 'UpdateTagsForDomain',
    description:
      '<p>This operation adds or updates tags for a specified domain.</p> <p>All tag operations are eventually consistent; subsequent operations might not immediately represent all issued operations.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateTagsForDomainResponseSchema) } },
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
      'x-amz-target': z.literal('Route53Domains_v20140515.UpdateTagsForDomain'),
    }),
  ),
  validator('json', UpdateTagsForDomainRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
