import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  LimitExceededExceptionSchema,
  InvalidNextTokenExceptionSchema,
  BillExpirationExceptionSchema,
  DataUnavailableExceptionSchema,
  RequestChangedExceptionSchema,
  GetCostCategoriesResponseSchema,
  GetCostCategoriesRequestSchema,
} from '../components'

export const xAmzTargetAwsInsightsIndexServiceGetCostCategoriesHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.GetCostCategories',
  describeRoute({
    operationId: 'GetCostCategories',
    description:
      '<p>Retrieves an array of Cost Category names and values incurred cost.</p> <note> <p>If some Cost Category names and values are not associated with any cost, they will not be returned by this API.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetCostCategoriesResponseSchema) } },
      },
      '480': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '481': {
        description: 'BillExpirationException',
        content: { 'application/json': { schema: resolver(BillExpirationExceptionSchema) } },
      },
      '482': {
        description: 'DataUnavailableException',
        content: { 'application/json': { schema: resolver(DataUnavailableExceptionSchema) } },
      },
      '483': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
      '484': {
        description: 'RequestChangedException',
        content: { 'application/json': { schema: resolver(RequestChangedExceptionSchema) } },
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
      'x-amz-target': "'AWSInsightsIndexService.GetCostCategories'",
    }),
  ),
  validator('json', GetCostCategoriesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
