import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  DescribeAssessmentTemplatesResponseSchema,
  DescribeAssessmentTemplatesRequestSchema,
} from '../components'

export const xAmzTargetInspectorServiceDescribeAssessmentTemplatesHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.DescribeAssessmentTemplates',
  describeRoute({
    operationId: 'DescribeAssessmentTemplates',
    description:
      'Describes the assessment templates that are specified by the ARNs of the assessment templates.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeAssessmentTemplatesResponseSchema) },
        },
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
      'x-amz-target': v.literal('InspectorService.DescribeAssessmentTemplates'),
    }),
  ),
  validator('json', DescribeAssessmentTemplatesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
