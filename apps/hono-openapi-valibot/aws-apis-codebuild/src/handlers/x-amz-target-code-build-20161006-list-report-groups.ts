import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputExceptionSchema,
  ListReportGroupsOutputSchema,
  ListReportGroupsInputSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006ListReportGroupsHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.ListReportGroups',
  describeRoute({
    operationId: 'ListReportGroups',
    description:
      ' Gets a list ARNs for the report groups in the current Amazon Web Services account. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListReportGroupsOutputSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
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
      'x-amz-target': v.literal('CodeBuild_20161006.ListReportGroups'),
    }),
  ),
  validator('json', ListReportGroupsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
