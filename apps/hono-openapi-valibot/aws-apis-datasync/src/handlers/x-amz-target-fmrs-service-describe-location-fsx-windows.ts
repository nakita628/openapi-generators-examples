import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  InternalExceptionSchema,
  DescribeLocationFsxWindowsResponseSchema,
  DescribeLocationFsxWindowsRequestSchema,
} from '../components'

export const xAmzTargetFmrsServiceDescribeLocationFsxWindowsHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.DescribeLocationFsxWindows',
  describeRoute({
    operationId: 'DescribeLocationFsxWindows',
    description:
      'Returns metadata about an Amazon FSx for Windows File Server location, such as information about its path.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeLocationFsxWindowsResponseSchema) },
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
      'x-amz-target': v.literal('FmrsService.DescribeLocationFsxWindows'),
    }),
  ),
  validator('json', DescribeLocationFsxWindowsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
