import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  InvalidInstanceIdSchema,
  InvalidTypeNameExceptionSchema,
  InvalidItemContentExceptionSchema,
  TotalSizeLimitExceededExceptionSchema,
  ItemSizeLimitExceededExceptionSchema,
  PutInventoryResultSchema,
  PutInventoryRequestSchema,
  ItemContentMismatchExceptionSchema,
  CustomSchemaCountLimitExceededExceptionSchema,
  UnsupportedInventorySchemaVersionExceptionSchema,
  UnsupportedInventoryItemContextExceptionSchema,
  InvalidInventoryItemContextExceptionSchema,
  SubTypeCountLimitExceededExceptionSchema,
} from '../components'

export const xAmzTargetAmazonSsmPutInventoryHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.PutInventory',
  describeRoute({
    operationId: 'PutInventory',
    description:
      "Bulk update custom inventory items on one or more managed nodes. The request adds an inventory item, if it doesn't already exist, or updates an inventory item, if it does exist.",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PutInventoryResultSchema)),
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
        description: 'InvalidItemContentException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidItemContentExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'TotalSizeLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TotalSizeLimitExceededExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'ItemSizeLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ItemSizeLimitExceededExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'ItemContentMismatchException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ItemContentMismatchExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'CustomSchemaCountLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(CustomSchemaCountLimitExceededExceptionSchema),
            ),
          },
        },
      },
      '488': {
        description: 'UnsupportedInventorySchemaVersionException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(UnsupportedInventorySchemaVersionExceptionSchema),
            ),
          },
        },
      },
      '489': {
        description: 'UnsupportedInventoryItemContextException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(UnsupportedInventoryItemContextExceptionSchema),
            ),
          },
        },
      },
      '490': {
        description: 'InvalidInventoryItemContextException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidInventoryItemContextExceptionSchema)),
          },
        },
      },
      '491': {
        description: 'SubTypeCountLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SubTypeCountLimitExceededExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AmazonSSM.PutInventory'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(PutInventoryRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
