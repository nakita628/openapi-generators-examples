import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ListReportsForReportGroupOutputSchema,
  ListReportsForReportGroupInputSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006ListReportsForReportGroupHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.ListReportsForReportGroup',
  describeRoute({
    operationId: 'ListReportsForReportGroup',
    description:
      ' Returns a list of ARNs for the reports that belong to a <code>ReportGroup</code>. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListReportsForReportGroupOutputSchema) },
        },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      'x-amz-target': v.literal('CodeBuild_20161006.ListReportsForReportGroup'),
    }),
  ),
  validator('json', ListReportsForReportGroupInputSchema),
  (c) => { throw new Error('Not implemented') },
)
