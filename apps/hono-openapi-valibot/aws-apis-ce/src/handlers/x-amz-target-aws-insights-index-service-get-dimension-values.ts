import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  LimitExceededExceptionSchema,
  InvalidNextTokenExceptionSchema,
  BillExpirationExceptionSchema,
  DataUnavailableExceptionSchema,
  RequestChangedExceptionSchema,
  GetDimensionValuesResponseSchema,
  GetDimensionValuesRequestSchema,
} from '../components'

export const xAmzTargetAwsInsightsIndexServiceGetDimensionValuesHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.GetDimensionValues',
  describeRoute({
    operationId: 'GetDimensionValues',
    description:
      'Retrieves all available filter values for a specified filter over a period of time. You can search the dimension values for an arbitrary string. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetDimensionValuesResponseSchema) } },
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSInsightsIndexService.GetDimensionValues'),
    }),
  ),
  validator('json', GetDimensionValuesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
