import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.DescribeLocationFsxWindows'",
    }),
  ),
  validator('json', DescribeLocationFsxWindowsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
