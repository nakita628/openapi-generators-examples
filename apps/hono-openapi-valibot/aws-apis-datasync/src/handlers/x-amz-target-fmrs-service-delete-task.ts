import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  InternalExceptionSchema,
  DeleteTaskResponseSchema,
  DeleteTaskRequestSchema,
} from '../components'

export const xAmzTargetFmrsServiceDeleteTaskHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.DeleteTask',
  describeRoute({
    operationId: 'DeleteTask',
    description: 'Deletes an DataSync task.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteTaskResponseSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'InternalException',
        content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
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
      'x-amz-target': v.literal('FmrsService.DeleteTask'),
    }),
  ),
  validator('json', DeleteTaskRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
