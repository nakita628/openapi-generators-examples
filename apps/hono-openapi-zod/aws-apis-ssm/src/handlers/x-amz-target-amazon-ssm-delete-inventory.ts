import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonSSM.DeleteInventory'),
    }),
  ),
  validator('json', DeleteInventoryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
