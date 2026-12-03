import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
              schema: resolver(
                Schema.toStandardSchemaV1(AssociateDelegationSignerToDomainResponseSchema),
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
        '485': {
          description: 'DnssecLimitExceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DnssecLimitExceededSchema)),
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
            'Route53Domains_v20140515.AssociateDelegationSignerToDomain',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AssociateDelegationSignerToDomainRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
