import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ServiceUnavailableExceptionSchema,
  GetSupportedResourceTypesOutputSchema,
} from '../components'

export const supportedResourceTypesHandler = new Hono().get(
  '/supported-resource-types',
  describeRoute({
    operationId: 'GetSupportedResourceTypes',
    description: 'Returns the Amazon Web Services resource types supported by Backup.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetSupportedResourceTypesOutputSchema)),
          },
        },
      },
      '480': {
        description: 'ServiceUnavailableException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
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
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
