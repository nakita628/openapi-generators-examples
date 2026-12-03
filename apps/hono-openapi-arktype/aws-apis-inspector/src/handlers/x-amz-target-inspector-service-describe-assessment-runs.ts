import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  DescribeAssessmentRunsResponseSchema,
  DescribeAssessmentRunsRequestSchema,
} from '../components'

export const xAmzTargetInspectorServiceDescribeAssessmentRunsHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.DescribeAssessmentRuns',
  describeRoute({
    operationId: 'DescribeAssessmentRuns',
    description:
      'Describes the assessment runs that are specified by the ARNs of the assessment runs.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeAssessmentRunsResponseSchema) } },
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
      'x-amz-target': "'InspectorService.DescribeAssessmentRuns'",
    }),
  ),
  validator('json', DescribeAssessmentRunsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
