import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  ListApplicationsResponseSchema,
  ListApplicationsRequestSchema,
} from '../components'

export const xAmzTargetEc2WindowsBarleyServiceListApplicationsHandler = new Hono().post(
  '/#X-Amz-Target=EC2WindowsBarleyService.ListApplications',
  describeRoute({
    operationId: 'ListApplications',
    description: 'Lists the IDs of the applications that you are monitoring. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListApplicationsResponseSchema) } },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
      'x-amz-target': z.literal('EC2WindowsBarleyService.ListApplications'),
    }),
  ),
  validator('json', ListApplicationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
