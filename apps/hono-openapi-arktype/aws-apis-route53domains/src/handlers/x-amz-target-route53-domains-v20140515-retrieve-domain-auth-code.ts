import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Domains_v20140515.RetrieveDomainAuthCode'",
    }),
  ),
  validator('json', RetrieveDomainAuthCodeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
