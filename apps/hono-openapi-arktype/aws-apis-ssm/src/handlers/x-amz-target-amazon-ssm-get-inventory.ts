import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'AmazonSSM.GetInventory'",
    }),
  ),
  validator('json', GetInventoryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
