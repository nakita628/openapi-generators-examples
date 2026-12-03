import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DeleteAggregationAuthorizationRequestSchema,
  InvalidParameterValueExceptionSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDeleteAggregationAuthorizationHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DeleteAggregationAuthorization',
  describeRoute({
    operationId: 'DeleteAggregationAuthorization',
    description:
      'Deletes the authorization granted to the specified configuration aggregator account in a specified region.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'InvalidParameterValueException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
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
        'x-amz-target': Schema.Literal('StarlingDoveService.DeleteAggregationAuthorization'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteAggregationAuthorizationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
