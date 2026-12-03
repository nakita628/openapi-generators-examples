import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('InspectorService.DescribeAssessmentRuns'),
    }),
  ),
  validator('json', DescribeAssessmentRunsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
