import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputSchema,
  OperationLimitExceededSchema,
  UnsupportedTLDSchema,
  DuplicateRequestSchema,
  TLDRulesViolationSchema,
  DisassociateDelegationSignerFromDomainResponseSchema,
  DisassociateDelegationSignerFromDomainRequestSchema,
} from '../components'

export const xAmzTargetRoute53DomainsV20140515DisassociateDelegationSignerFromDomainHandler =
  new Hono().post(
    '/#X-Amz-Target=Route53Domains_v20140515.DisassociateDelegationSignerFromDomain',
    describeRoute({
      operationId: 'DisassociateDelegationSignerFromDomain',
      description:
        'Deletes a delegation signer (DS) record in the registry zone for this domain name.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DisassociateDelegationSignerFromDomainResponseSchema),
            },
          },
        },
        '480': {
          description: 'DuplicateRequest',
          content: { 'application/json': { schema: resolver(DuplicateRequestSchema) } },
        },
        '481': {
          description: 'InvalidInput',
          content: { 'application/json': { schema: resolver(InvalidInputSchema) } },
        },
        '482': {
          description: 'OperationLimitExceeded',
          content: { 'application/json': { schema: resolver(OperationLimitExceededSchema) } },
        },
        '483': {
          description: 'TLDRulesViolation',
          content: { 'application/json': { schema: resolver(TLDRulesViolationSchema) } },
        },
        '484': {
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
        'x-amz-target': v.literal(
          'Route53Domains_v20140515.DisassociateDelegationSignerFromDomain',
        ),
      }),
    ),
    validator('json', DisassociateDelegationSignerFromDomainRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
