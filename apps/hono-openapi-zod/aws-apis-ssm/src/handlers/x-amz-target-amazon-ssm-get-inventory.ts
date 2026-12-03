import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      'x-amz-target': z.literal('AmazonSSM.GetInventory'),
    }),
  ),
  validator('json', GetInventoryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
