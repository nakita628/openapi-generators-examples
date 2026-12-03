import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidResourceTypeSchema,
  InvalidResourceIdSchema,
  InternalServerErrorSchema,
  InvalidFilterSchema,
  InvalidNextTokenSchema,
  ListComplianceItemsResultSchema,
  ListComplianceItemsRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmListComplianceItemsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.ListComplianceItems',
  describeRoute({
    operationId: 'ListComplianceItems',
    description:
      'For a specified resource ID, this API operation returns a list of compliance statuses for different resource types. Currently, you can only specify one resource ID per call. List results depend on the criteria specified in the filter.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListComplianceItemsResultSchema) } },
      },
      '480': {
        description: 'InvalidResourceType',
        content: { 'application/json': { schema: resolver(InvalidResourceTypeSchema) } },
      },
      '481': {
        description: 'InvalidResourceId',
        content: { 'application/json': { schema: resolver(InvalidResourceIdSchema) } },
      },
      '482': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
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
      'x-amz-target': "'AmazonSSM.ListComplianceItems'",
    }),
  ),
  validator('json', ListComplianceItemsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
