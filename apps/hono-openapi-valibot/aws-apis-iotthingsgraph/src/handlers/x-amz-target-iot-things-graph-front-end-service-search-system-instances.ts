import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  InternalFailureExceptionSchema,
  ThrottlingExceptionSchema,
  SearchSystemInstancesResponseSchema,
  SearchSystemInstancesRequestSchema,
} from '../components'

export const xAmzTargetIotThingsGraphFrontEndServiceSearchSystemInstancesHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemInstances',
  describeRoute({
    deprecated: true,
    operationId: 'SearchSystemInstances',
    description: "Searches for system instances in the user's account.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(SearchSystemInstancesResponseSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '482': {
        description: 'InternalFailureException',
        content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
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
      'x-amz-target': v.literal('IotThingsGraphFrontEndService.SearchSystemInstances'),
    }),
  ),
  validator('json', SearchSystemInstancesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
