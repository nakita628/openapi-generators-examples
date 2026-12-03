import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParameterValueExceptionSchema,
  NoSuchConformancePackExceptionSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  DescribeConformancePacksResponseSchema,
  DescribeConformancePacksRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDescribeConformancePacksHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DescribeConformancePacks',
  describeRoute({
    operationId: 'DescribeConformancePacks',
    description: 'Returns a list of one or more conformance packs.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeConformancePacksResponseSchema)),
          },
        },
      },
      '480': {
        description: 'NoSuchConformancePackException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NoSuchConformancePackExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidLimitException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidLimitExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidNextTokenException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
          },
        },
      },
      '483': {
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
        'x-amz-target': Schema.Literal('StarlingDoveService.DescribeConformancePacks'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeConformancePacksRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
