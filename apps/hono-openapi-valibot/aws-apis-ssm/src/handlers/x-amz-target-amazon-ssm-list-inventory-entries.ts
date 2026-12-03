import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        content: { 'application/json': { schema: resolver(ListInventoryEntriesResultSchema) } },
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
        description: 'InvalidFilter',
        content: { 'application/json': { schema: resolver(InvalidFilterSchema) } },
      },
      '484': {
        description: 'InvalidNextToken',
        content: { 'application/json': { schema: resolver(InvalidNextTokenSchema) } },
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
      'x-amz-target': v.literal('AmazonSSM.ListInventoryEntries'),
    }),
  ),
  validator('json', ListInventoryEntriesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
