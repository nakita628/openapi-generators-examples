import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidRequestExceptionSchema,
  InternalExceptionSchema,
  DescribeLocationFsxLustreResponseSchema,
  DescribeLocationFsxLustreRequestSchema,
} from '../components'

export const xAmzTargetFmrsServiceDescribeLocationFsxLustreHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.DescribeLocationFsxLustre',
  describeRoute({
    operationId: 'DescribeLocationFsxLustre',
    description:
      'Provides details about how an DataSync location for an Amazon FSx for Lustre file system is configured.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeLocationFsxLustreResponseSchema) },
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
      'x-amz-target': z.literal('FmrsService.DescribeLocationFsxLustre'),
    }),
  ),
  validator('json', DescribeLocationFsxLustreRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
