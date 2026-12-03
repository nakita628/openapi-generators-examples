import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  GetCapacityAssignmentConfigurationOutputSchema,
  GetCapacityAssignmentConfigurationInputSchema,
} from '../components'

export const xAmzTargetAmazonAthenaGetCapacityAssignmentConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.GetCapacityAssignmentConfiguration',
  describeRoute({
    operationId: 'GetCapacityAssignmentConfiguration',
    description:
      'Gets the capacity assignment configuration for a capacity reservation, if one exists.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(GetCapacityAssignmentConfigurationOutputSchema),
            ),
          },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidRequestExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InternalServerException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AmazonAthena.GetCapacityAssignmentConfiguration'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetCapacityAssignmentConfigurationInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
