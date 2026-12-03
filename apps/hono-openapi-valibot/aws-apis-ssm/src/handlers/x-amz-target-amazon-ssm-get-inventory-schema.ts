import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
      'x-amz-target': v.literal('AmazonSSM.GetInventorySchema'),
    }),
  ),
  validator('json', GetInventorySchemaRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
