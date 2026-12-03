import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'InspectorService.DescribeFindings'",
    }),
  ),
  validator('json', DescribeFindingsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
