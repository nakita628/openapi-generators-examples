import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParameterValueExceptionSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  DescribeAggregationAuthorizationsResponseSchema,
  DescribeAggregationAuthorizationsRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDescribeAggregationAuthorizationsHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.DescribeAggregationAuthorizations',
    describeRoute({
      operationId: 'DescribeAggregationAuthorizations',
      description:
        'Returns a list of authorizations granted to various aggregator accounts and regions.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DescribeAggregationAuthorizationsResponseSchema),
              ),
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
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidLimitException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidLimitExceptionSchema)),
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
          'x-amz-target': Schema.Literal('StarlingDoveService.DescribeAggregationAuthorizations'),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DescribeAggregationAuthorizationsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
