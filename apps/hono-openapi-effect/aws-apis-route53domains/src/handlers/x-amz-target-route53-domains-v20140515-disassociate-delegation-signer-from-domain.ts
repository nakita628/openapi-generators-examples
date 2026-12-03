import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
              schema: resolver(
                Schema.toStandardSchemaV1(DisassociateDelegationSignerFromDomainResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'DuplicateRequest',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DuplicateRequestSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidInput',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidInputSchema)) },
          },
        },
        '482': {
          description: 'OperationLimitExceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationLimitExceededSchema)),
            },
          },
        },
        '483': {
          description: 'TLDRulesViolation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TLDRulesViolationSchema)),
            },
          },
        },
        '484': {
          description: 'UnsupportedTLD',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnsupportedTLDSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          'x-amz-target': Schema.Literal(
            'Route53Domains_v20140515.DisassociateDelegationSignerFromDomain',
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(DisassociateDelegationSignerFromDomainRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
