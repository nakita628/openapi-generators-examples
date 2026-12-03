import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidInputSchema,
  ListServicesResponseSchema,
  ListServicesRequestSchema,
} from '../components'

export const xAmzTargetRoute53AutoNamingV20170314ListServicesHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.ListServices',
  describeRoute({
    operationId: 'ListServices',
    description:
      'Lists summary information for all the services that are associated with one or more specified namespaces.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListServicesResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidInput',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidInputSchema)) },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        MaxResults: Schema.optionalKey(Schema.String),
        NextToken: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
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
        'x-amz-target': Schema.Literal('Route53AutoNaming_v20170314.ListServices'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListServicesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
