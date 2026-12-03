import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputSchema,
  OperationLimitExceededSchema,
  UnsupportedTLDSchema,
  DuplicateRequestSchema,
  TLDRulesViolationSchema,
  UpdateDomainNameserversResponseSchema,
  UpdateDomainNameserversRequestSchema,
} from '../components'

export const xAmzTargetRoute53DomainsV20140515UpdateDomainNameserversHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.UpdateDomainNameservers',
  describeRoute({
    operationId: 'UpdateDomainNameservers',
    description:
      '<p>This operation replaces the current set of name servers for the domain with the specified set of name servers. If you use Amazon Route 53 as your DNS service, specify the four name servers in the delegation set for the hosted zone for the domain.</p> <p>If successful, this operation returns an operation ID that you can use to track the progress and completion of the action. If the request is not completed successfully, the domain registrant will be notified by email.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(UpdateDomainNameserversResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidInput',
        content: { 'application/json': { schema: resolver(InvalidInputSchema) } },
      },
      '481': {
        description: 'DuplicateRequest',
        content: { 'application/json': { schema: resolver(DuplicateRequestSchema) } },
      },
      '482': {
        description: 'TLDRulesViolation',
        content: { 'application/json': { schema: resolver(TLDRulesViolationSchema) } },
      },
      '483': {
        description: 'OperationLimitExceeded',
        content: { 'application/json': { schema: resolver(OperationLimitExceededSchema) } },
      },
      '484': {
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
      'x-amz-target': z.literal('Route53Domains_v20140515.UpdateDomainNameservers'),
    }),
  ),
  validator('json', UpdateDomainNameserversRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
