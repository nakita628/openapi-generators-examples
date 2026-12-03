import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParameterValueExceptionSchema,
  NoSuchConfigRuleExceptionSchema,
  PutEvaluationsResponseSchema,
  PutEvaluationsRequestSchema,
  InvalidResultTokenExceptionSchema,
} from '../components'

export const xAmzTargetStarlingDoveServicePutEvaluationsHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.PutEvaluations',
  describeRoute({
    operationId: 'PutEvaluations',
    description:
      'Used by an Lambda function to deliver evaluation results to Config. This action is required in every Lambda function that is invoked by an Config rule.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PutEvaluationsResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidParameterValueException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidResultTokenException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidResultTokenExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'NoSuchConfigRuleException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NoSuchConfigRuleExceptionSchema)),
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
        'x-amz-target': Schema.Literal('StarlingDoveService.PutEvaluations'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(PutEvaluationsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
