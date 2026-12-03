import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputSchema,
  UnsupportedTLDSchema,
  RetrieveDomainAuthCodeResponseSchema,
  RetrieveDomainAuthCodeRequestSchema,
} from '../components'

export const xAmzTargetRoute53DomainsV20140515RetrieveDomainAuthCodeHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.RetrieveDomainAuthCode',
  describeRoute({
    operationId: 'RetrieveDomainAuthCode',
    description:
      'This operation returns the authorization code for the domain. To transfer a domain to another registrar, you provide this value to the new registrar.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(RetrieveDomainAuthCodeResponseSchema) } },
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
      'x-amz-target': z.literal('Route53Domains_v20140515.RetrieveDomainAuthCode'),
    }),
  ),
  validator('json', RetrieveDomainAuthCodeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
