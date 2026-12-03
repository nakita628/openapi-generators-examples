import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputSchema,
  OperationLimitExceededSchema,
  UnsupportedTLDSchema,
  AssociateDelegationSignerToDomainResponseSchema,
  AssociateDelegationSignerToDomainRequestSchema,
  DuplicateRequestSchema,
  TLDRulesViolationSchema,
  DnssecLimitExceededSchema,
} from '../components'

export const xAmzTargetRoute53DomainsV20140515AssociateDelegationSignerToDomainHandler =
  new Hono().post(
    '/#X-Amz-Target=Route53Domains_v20140515.AssociateDelegationSignerToDomain',
    describeRoute({
      operationId: 'AssociateDelegationSignerToDomain',
      description:
        '<p> Creates a delegation signer (DS) record in the registry zone for this domain name.</p> <p>Note that creating DS record at the registry impacts DNSSEC validation of your DNS records. This action may render your domain name unavailable on the internet if the steps are completed in the wrong order, or with incorrect timing. For more information about DNSSEC signing, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-configuring-dnssec.html">Configuring DNSSEC signing</a> in the <i>Route 53 developer guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(AssociateDelegationSignerToDomainResponseSchema),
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
        '485': {
          description: 'DnssecLimitExceeded',
          content: { 'application/json': { schema: resolver(DnssecLimitExceededSchema) } },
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
        'x-amz-target': z.literal('Route53Domains_v20140515.AssociateDelegationSignerToDomain'),
      }),
    ),
    validator('json', AssociateDelegationSignerToDomainRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
