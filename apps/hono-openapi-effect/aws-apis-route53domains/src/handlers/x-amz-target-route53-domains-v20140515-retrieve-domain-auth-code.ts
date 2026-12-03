import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RetrieveDomainAuthCodeResponseSchema)),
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
        'x-amz-target': Schema.Literal('Route53Domains_v20140515.RetrieveDomainAuthCode'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(RetrieveDomainAuthCodeRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
