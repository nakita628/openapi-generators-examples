import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('FmrsService.DescribeLocationFsxLustre'),
    }),
  ),
  validator('json', DescribeLocationFsxLustreRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
