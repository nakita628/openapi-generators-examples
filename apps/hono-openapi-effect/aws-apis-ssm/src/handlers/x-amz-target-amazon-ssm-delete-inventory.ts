import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  DeleteInventoryResultSchema,
  DeleteInventoryRequestSchema,
  InvalidTypeNameExceptionSchema,
  InvalidOptionExceptionSchema,
  InvalidDeleteInventoryParametersExceptionSchema,
  InvalidInventoryRequestExceptionSchema,
} from '../components'

export const xAmzTargetAmazonSsmDeleteInventoryHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeleteInventory',
  describeRoute({
    operationId: 'DeleteInventory',
    description:
      'Delete a custom inventory type or the data associated with a custom Inventory type. Deleting a custom inventory type is also referred to as deleting a custom inventory schema.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeleteInventoryResultSchema)),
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
        description: 'InvalidOptionException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidOptionExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidDeleteInventoryParametersException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(InvalidDeleteInventoryParametersExceptionSchema),
            ),
          },
        },
      },
      '484': {
        description: 'InvalidInventoryRequestException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidInventoryRequestExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AmazonSSM.DeleteInventory'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteInventoryRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
