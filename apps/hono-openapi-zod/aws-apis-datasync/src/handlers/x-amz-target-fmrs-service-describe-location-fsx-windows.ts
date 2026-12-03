import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('FmrsService.DescribeLocationFsxWindows'),
    }),
  ),
  validator('json', DescribeLocationFsxWindowsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
