import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        content: { 'application/json': { schema: resolver(PutInventoryResultSchema) } },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'InvalidInstanceId',
        content: { 'application/json': { schema: resolver(InvalidInstanceIdSchema) } },
      },
      '482': {
        description: 'InvalidTypeNameException',
        content: { 'application/json': { schema: resolver(InvalidTypeNameExceptionSchema) } },
      },
      '483': {
        description: 'InvalidItemContentException',
        content: { 'application/json': { schema: resolver(InvalidItemContentExceptionSchema) } },
      },
      '484': {
        description: 'TotalSizeLimitExceededException',
        content: {
          'application/json': { schema: resolver(TotalSizeLimitExceededExceptionSchema) },
        },
      },
      '485': {
        description: 'ItemSizeLimitExceededException',
        content: { 'application/json': { schema: resolver(ItemSizeLimitExceededExceptionSchema) } },
      },
      '486': {
        description: 'ItemContentMismatchException',
        content: { 'application/json': { schema: resolver(ItemContentMismatchExceptionSchema) } },
      },
      '487': {
        description: 'CustomSchemaCountLimitExceededException',
        content: {
          'application/json': { schema: resolver(CustomSchemaCountLimitExceededExceptionSchema) },
        },
      },
      '488': {
        description: 'UnsupportedInventorySchemaVersionException',
        content: {
          'application/json': {
            schema: resolver(UnsupportedInventorySchemaVersionExceptionSchema),
          },
        },
      },
      '489': {
        description: 'UnsupportedInventoryItemContextException',
        content: {
          'application/json': { schema: resolver(UnsupportedInventoryItemContextExceptionSchema) },
        },
      },
      '490': {
        description: 'InvalidInventoryItemContextException',
        content: {
          'application/json': { schema: resolver(InvalidInventoryItemContextExceptionSchema) },
        },
      },
      '491': {
        description: 'SubTypeCountLimitExceededException',
        content: {
          'application/json': { schema: resolver(SubTypeCountLimitExceededExceptionSchema) },
        },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonSSM.PutInventory'),
    }),
  ),
  validator('json', PutInventoryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
