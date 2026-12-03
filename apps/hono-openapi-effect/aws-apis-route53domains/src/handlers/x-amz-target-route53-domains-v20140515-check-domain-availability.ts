import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidInputSchema,
  UnsupportedTLDSchema,
  CheckDomainAvailabilityResponseSchema,
  CheckDomainAvailabilityRequestSchema,
} from '../components'

export const xAmzTargetRoute53DomainsV20140515CheckDomainAvailabilityHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.CheckDomainAvailability',
  describeRoute({
    operationId: 'CheckDomainAvailability',
    description:
      'This operation checks the availability of one domain name. Note that if the availability status of a domain is pending, you must submit another request to determine the availability of the domain name.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CheckDomainAvailabilityResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidInput',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidInputSchema)) },
        },
      },
      '481': {
        description: 'UnsupportedTLD',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(UnsupportedTLDSchema)) },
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
        'x-amz-target': Schema.Literal('Route53Domains_v20140515.CheckDomainAvailability'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CheckDomainAvailabilityRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
