import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  AccessDeniedExceptionSchema,
  NoSuchEntityExceptionSchema,
  ListAssessmentTemplatesResponseSchema,
  ListAssessmentTemplatesRequestSchema,
} from '../components'

export const xAmzTargetInspectorServiceListAssessmentTemplatesHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.ListAssessmentTemplates',
  describeRoute({
    operationId: 'ListAssessmentTemplates',
    description:
      'Lists the assessment templates that correspond to the assessment targets that are specified by the ARNs of the assessment targets.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListAssessmentTemplatesResponseSchema) },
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
  validator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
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
      'x-amz-target': v.literal('InspectorService.ListAssessmentTemplates'),
    }),
  ),
  validator('json', ListAssessmentTemplatesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
