import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  InvalidTypeNameExceptionSchema,
  InvalidNextTokenSchema,
  GetInventorySchemaResultSchema,
  GetInventorySchemaRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmGetInventorySchemaHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetInventorySchema',
  describeRoute({
    operationId: 'GetInventorySchema',
    description:
      'Return a list of inventory type names for the account, or return a list of attribute names for a specific Inventory item type.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetInventorySchemaResultSchema)),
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
        description: 'InvalidTypeNameException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidTypeNameExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidNextToken',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidNextTokenSchema)),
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
        'x-amz-target': Schema.Literal('AmazonSSM.GetInventorySchema'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetInventorySchemaRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
