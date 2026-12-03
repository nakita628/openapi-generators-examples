import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.DescribeLocationFsxLustre'",
    }),
  ),
  validator('json', DescribeLocationFsxLustreRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
