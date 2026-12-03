import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  InvalidInstanceIdSchema,
  InvalidTypeNameExceptionSchema,
  InvalidFilterSchema,
  InvalidNextTokenSchema,
  ListInventoryEntriesResultSchema,
  ListInventoryEntriesRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmListInventoryEntriesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.ListInventoryEntries',
  describeRoute({
    operationId: 'ListInventoryEntries',
    description: 'A list of inventory items returned by the request.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListInventoryEntriesResultSchema)),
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
        description: 'InvalidInstanceId',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidInstanceIdSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidTypeNameException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidTypeNameExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidFilter',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidFilterSchema)) },
        },
      },
      '484': {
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
        'x-amz-target': Schema.Literal('AmazonSSM.ListInventoryEntries'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListInventoryEntriesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
