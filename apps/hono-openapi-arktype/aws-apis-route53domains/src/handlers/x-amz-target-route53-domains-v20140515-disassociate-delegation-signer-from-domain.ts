import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'Route53Domains_v20140515.DisassociateDelegationSignerFromDomain'",
      }),
    ),
    validator('json', DisassociateDelegationSignerFromDomainRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
