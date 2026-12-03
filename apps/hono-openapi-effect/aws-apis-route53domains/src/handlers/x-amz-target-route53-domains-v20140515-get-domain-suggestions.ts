import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidInputSchema,
  UnsupportedTLDSchema,
  GetDomainSuggestionsResponseSchema,
  GetDomainSuggestionsRequestSchema,
} from '../components'

export const xAmzTargetRoute53DomainsV20140515GetDomainSuggestionsHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.GetDomainSuggestions',
  describeRoute({
    operationId: 'GetDomainSuggestions',
    description: 'The GetDomainSuggestions operation returns a list of suggested domain names.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetDomainSuggestionsResponseSchema)),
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
        'x-amz-target': Schema.Literal('Route53Domains_v20140515.GetDomainSuggestions'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetDomainSuggestionsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
