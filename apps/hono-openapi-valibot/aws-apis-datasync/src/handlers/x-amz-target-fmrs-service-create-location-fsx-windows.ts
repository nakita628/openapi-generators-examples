import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  InternalExceptionSchema,
  CreateLocationFsxWindowsResponseSchema,
  CreateLocationFsxWindowsRequestSchema,
} from '../components'

export const xAmzTargetFmrsServiceCreateLocationFsxWindowsHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.CreateLocationFsxWindows',
  describeRoute({
    operationId: 'CreateLocationFsxWindows',
    description: 'Creates an endpoint for an Amazon FSx for Windows File Server file system.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(CreateLocationFsxWindowsResponseSchema) },
        },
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
      'x-amz-target': v.literal('FmrsService.CreateLocationFsxWindows'),
    }),
  ),
  validator('json', CreateLocationFsxWindowsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
