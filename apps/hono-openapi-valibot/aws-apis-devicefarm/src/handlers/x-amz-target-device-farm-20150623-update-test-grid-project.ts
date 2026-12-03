import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ArgumentExceptionSchema,
  NotFoundExceptionSchema,
  LimitExceededExceptionSchema,
  InternalServiceExceptionSchema,
  UpdateTestGridProjectResultSchema,
  UpdateTestGridProjectRequestSchema,
} from '../components'

export const xAmzTargetDeviceFarm20150623UpdateTestGridProjectHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.UpdateTestGridProject',
  describeRoute({
    operationId: 'UpdateTestGridProject',
    description: 'Change details of a project.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateTestGridProjectResultSchema) } },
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
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '483': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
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
      'x-amz-target': v.literal('DeviceFarm_20150623.UpdateTestGridProject'),
    }),
  ),
  validator('json', UpdateTestGridProjectRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
