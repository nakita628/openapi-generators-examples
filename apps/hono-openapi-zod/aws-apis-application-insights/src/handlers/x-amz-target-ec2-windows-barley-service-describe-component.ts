import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  DescribeComponentResponseSchema,
  DescribeComponentRequestSchema,
} from '../components'

export const xAmzTargetEc2WindowsBarleyServiceDescribeComponentHandler = new Hono().post(
  '/#X-Amz-Target=EC2WindowsBarleyService.DescribeComponent',
  describeRoute({
    operationId: 'DescribeComponent',
    description:
      'Describes a component and lists the resources that are grouped together in a component.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeComponentResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '482': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
      'x-amz-target': z.literal('EC2WindowsBarleyService.DescribeComponent'),
    }),
  ),
  validator('json', DescribeComponentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
