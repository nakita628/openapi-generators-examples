import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  InvalidTypeNameExceptionSchema,
  InvalidFilterSchema,
  InvalidNextTokenSchema,
  GetInventoryResultSchema,
  GetInventoryRequestSchema,
  InvalidInventoryGroupExceptionSchema,
  InvalidAggregatorExceptionSchema,
  InvalidResultAttributeExceptionSchema,
} from '../components'

export const xAmzTargetAmazonSsmGetInventoryHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetInventory',
  describeRoute({
    operationId: 'GetInventory',
    description:
      'Query inventory information. This includes managed node status, such as <code>Stopped</code> or <code>Terminated</code>.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetInventoryResultSchema)),
          },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidFilter',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidFilterSchema)) },
        },
      },
      '482': {
        description: 'InvalidInventoryGroupException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidInventoryGroupExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidNextToken',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidNextTokenSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidTypeNameException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidTypeNameExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidAggregatorException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidAggregatorExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'InvalidResultAttributeException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidResultAttributeExceptionSchema)),
          },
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
        'x-amz-target': Schema.Literal('AmazonSSM.GetInventory'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetInventoryRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
