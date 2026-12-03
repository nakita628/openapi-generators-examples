import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.ListInventoryEntries'",
    }),
  ),
  validator('json', ListInventoryEntriesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
