import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ArgumentExceptionSchema,
  NotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  ListTestGridSessionActionsResultSchema,
  ListTestGridSessionActionsRequestSchema,
} from '../components'

export const xAmzTargetDeviceFarm20150623ListTestGridSessionActionsHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.ListTestGridSessionActions',
  describeRoute({
    operationId: 'ListTestGridSessionActions',
    description: 'Returns a list of the actions taken in a <a>TestGridSession</a>.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListTestGridSessionActionsResultSchema) },
        },
      },
      '480': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
      },
      '481': {
        description: 'ArgumentException',
        content: { 'application/json': { schema: resolver(ArgumentExceptionSchema) } },
      },
      '482': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ maxResult: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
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
      'x-amz-target': z.literal('DeviceFarm_20150623.ListTestGridSessionActions'),
    }),
  ),
  validator('json', ListTestGridSessionActionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
