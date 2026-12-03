import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParameterValueExceptionSchema,
  InvalidNextTokenExceptionSchema,
  InvalidTimeRangeExceptionSchema,
  ListResourceEvaluationsResponseSchema,
  ListResourceEvaluationsRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceListResourceEvaluationsHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.ListResourceEvaluations',
  describeRoute({
    operationId: 'ListResourceEvaluations',
    description: 'Returns a list of proactive resource evaluations.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListResourceEvaluationsResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidNextTokenException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidParameterValueException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidTimeRangeException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidTimeRangeExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        Limit: Schema.optionalKey(Schema.String),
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
        'x-amz-target': Schema.Literal('StarlingDoveService.ListResourceEvaluations'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListResourceEvaluationsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
