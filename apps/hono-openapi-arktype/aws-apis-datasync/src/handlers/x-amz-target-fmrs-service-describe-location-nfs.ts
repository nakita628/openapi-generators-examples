import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  InternalExceptionSchema,
  DescribeLocationNfsResponseSchema,
  DescribeLocationNfsRequestSchema,
} from '../components'

export const xAmzTargetFmrsServiceDescribeLocationNfsHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.DescribeLocationNfs',
  describeRoute({
    operationId: 'DescribeLocationNfs',
    description: 'Returns metadata, such as the path information, about an NFS location.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeLocationNfsResponseSchema) } },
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
      'x-amz-target': "'FmrsService.DescribeLocationNfs'",
    }),
  ),
  validator('json', DescribeLocationNfsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
