import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidRequestExceptionSchema,
  InternalFailureExceptionSchema,
  ThrottlingExceptionSchema,
  SearchSystemTemplatesResponseSchema,
  SearchSystemTemplatesRequestSchema,
} from '../components'

export const xAmzTargetIotThingsGraphFrontEndServiceSearchSystemTemplatesHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemTemplates',
  describeRoute({
    deprecated: true,
    operationId: 'SearchSystemTemplates',
    description:
      "Searches for summary information about systems in the user's account. You can filter by the ID of a workflow to return only systems that use the specified workflow.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(SearchSystemTemplatesResponseSchema) } },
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
  validator(
    'query',
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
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
      'x-amz-target': z.literal('IotThingsGraphFrontEndService.SearchSystemTemplates'),
    }),
  ),
  validator('json', SearchSystemTemplatesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
