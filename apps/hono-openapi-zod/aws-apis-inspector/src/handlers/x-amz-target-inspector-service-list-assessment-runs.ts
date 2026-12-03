import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  AccessDeniedExceptionSchema,
  NoSuchEntityExceptionSchema,
  ListAssessmentRunsResponseSchema,
  ListAssessmentRunsRequestSchema,
} from '../components'

export const xAmzTargetInspectorServiceListAssessmentRunsHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.ListAssessmentRuns',
  describeRoute({
    operationId: 'ListAssessmentRuns',
    description:
      'Lists the assessment runs that correspond to the assessment templates that are specified by the ARNs of the assessment templates.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListAssessmentRunsResponseSchema) } },
      },
      '480': {
        description: 'InternalException',
        content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '482': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '483': {
        description: 'NoSuchEntityException',
        content: { 'application/json': { schema: resolver(NoSuchEntityExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('InspectorService.ListAssessmentRuns'),
    }),
  ),
  validator('json', ListAssessmentRunsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
