import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
        content: { 'application/json': { schema: resolver(GetInventorySchemaResultSchema) } },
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
        description: 'InvalidNextToken',
        content: { 'application/json': { schema: resolver(InvalidNextTokenSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('AmazonSSM.GetInventorySchema'),
    }),
  ),
  validator('json', GetInventorySchemaRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
