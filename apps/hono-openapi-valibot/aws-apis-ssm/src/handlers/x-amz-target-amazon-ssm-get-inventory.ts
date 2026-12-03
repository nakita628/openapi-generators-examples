import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerErrorSchema,
  InvalidTypeNameExceptionSchema,
  InvalidFilterSchema,
  InvalidNextTokenSchema,
  GetInventoryResultSchema,
  GetInventoryRequestSchema,
  InvalidInventoryGroupExceptionSchema,
  InvalidAggregatorExceptionSchema,
  InvalidResultAttributeExceptionSchema,
} from '../components'

export const xAmzTargetAmazonSsmGetInventoryHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetInventory',
  describeRoute({
    operationId: 'GetInventory',
    description:
      'Query inventory information. This includes managed node status, such as <code>Stopped</code> or <code>Terminated</code>.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetInventoryResultSchema) } },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'InvalidFilter',
        content: { 'application/json': { schema: resolver(InvalidFilterSchema) } },
      },
      '482': {
        description: 'InvalidInventoryGroupException',
        content: { 'application/json': { schema: resolver(InvalidInventoryGroupExceptionSchema) } },
      },
      '483': {
        description: 'InvalidNextToken',
        content: { 'application/json': { schema: resolver(InvalidNextTokenSchema) } },
      },
      '484': {
        description: 'InvalidTypeNameException',
        content: { 'application/json': { schema: resolver(InvalidTypeNameExceptionSchema) } },
      },
      '485': {
        description: 'InvalidAggregatorException',
        content: { 'application/json': { schema: resolver(InvalidAggregatorExceptionSchema) } },
      },
      '486': {
        description: 'InvalidResultAttributeException',
        content: {
          'application/json': { schema: resolver(InvalidResultAttributeExceptionSchema) },
        },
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
      'x-amz-target': v.literal('AmazonSSM.GetInventory'),
    }),
  ),
  validator('json', GetInventoryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
