import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        content: { 'application/json': { schema: resolver(DeleteInventoryResultSchema) } },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'InvalidTypeNameException',
        content: { 'application/json': { schema: resolver(InvalidTypeNameExceptionSchema) } },
      },
      '482': {
        description: 'InvalidOptionException',
        content: { 'application/json': { schema: resolver(InvalidOptionExceptionSchema) } },
      },
      '483': {
        description: 'InvalidDeleteInventoryParametersException',
        content: {
          'application/json': { schema: resolver(InvalidDeleteInventoryParametersExceptionSchema) },
        },
      },
      '484': {
        description: 'InvalidInventoryRequestException',
        content: {
          'application/json': { schema: resolver(InvalidInventoryRequestExceptionSchema) },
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
      'x-amz-target': v.literal('AmazonSSM.DeleteInventory'),
    }),
  ),
  validator('json', DeleteInventoryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
