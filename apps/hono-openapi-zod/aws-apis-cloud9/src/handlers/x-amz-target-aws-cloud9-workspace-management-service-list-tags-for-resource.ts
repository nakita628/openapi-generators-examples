import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BadRequestExceptionSchema,
  NotFoundExceptionSchema,
  InternalServerErrorExceptionSchema,
  ListTagsForResourceResponseSchema,
  ListTagsForResourceRequestSchema,
} from '../components'

export const xAmzTargetAwsCloud9WorkspaceManagementServiceListTagsForResourceHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListTagsForResource',
    describeRoute({
      operationId: 'ListTagsForResource',
      description: 'Gets a list of the tags associated with an Cloud9 development environment.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListTagsForResourceResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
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
        'x-amz-target': z.literal('AWSCloud9WorkspaceManagementService.ListTagsForResource'),
      }),
    ),
    validator('json', ListTagsForResourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
