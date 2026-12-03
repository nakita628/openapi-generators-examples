import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  DescribeExclusionsResponseSchema,
  DescribeExclusionsRequestSchema,
} from '../components'

export const xAmzTargetInspectorServiceDescribeExclusionsHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.DescribeExclusions',
  describeRoute({
    operationId: 'DescribeExclusions',
    description: "Describes the exclusions that are specified by the exclusions' ARNs.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeExclusionsResponseSchema) } },
      },
      '480': {
        description: 'InternalException',
        content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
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
      'x-amz-target': z.literal('InspectorService.DescribeExclusions'),
    }),
  ),
  validator('json', DescribeExclusionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
