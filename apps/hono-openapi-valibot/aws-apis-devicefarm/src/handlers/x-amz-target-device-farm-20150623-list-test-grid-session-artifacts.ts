import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ArgumentExceptionSchema,
  NotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  ListTestGridSessionArtifactsResultSchema,
  ListTestGridSessionArtifactsRequestSchema,
} from '../components'

export const xAmzTargetDeviceFarm20150623ListTestGridSessionArtifactsHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.ListTestGridSessionArtifacts',
  describeRoute({
    operationId: 'ListTestGridSessionArtifacts',
    description: 'Retrieves a list of artifacts created during the session.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListTestGridSessionArtifactsResultSchema) },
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
  validator('query', v.partial(v.object({ maxResult: v.string(), nextToken: v.string() }))),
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
      'x-amz-target': v.literal('DeviceFarm_20150623.ListTestGridSessionArtifacts'),
    }),
  ),
  validator('json', ListTestGridSessionArtifactsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
