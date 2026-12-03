import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  DescribeFindingsResponseSchema,
  DescribeFindingsRequestSchema,
} from '../components'

export const xAmzTargetInspectorServiceDescribeFindingsHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.DescribeFindings',
  describeRoute({
    operationId: 'DescribeFindings',
    description: 'Describes the findings that are specified by the ARNs of the findings.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeFindingsResponseSchema) } },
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
      'x-amz-target': z.literal('InspectorService.DescribeFindings'),
    }),
  ),
  validator('json', DescribeFindingsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
