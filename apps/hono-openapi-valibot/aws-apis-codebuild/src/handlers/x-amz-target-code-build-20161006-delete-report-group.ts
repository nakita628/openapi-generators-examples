import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputExceptionSchema,
  DeleteReportGroupOutputSchema,
  DeleteReportGroupInputSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006DeleteReportGroupHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.DeleteReportGroup',
  describeRoute({
    operationId: 'DeleteReportGroup',
    description:
      'Deletes a report group. Before you delete a report group, you must delete its reports. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteReportGroupOutputSchema) } },
      },
      '480': {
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
      'x-amz-target': v.literal('CodeBuild_20161006.DeleteReportGroup'),
    }),
  ),
  validator('json', DeleteReportGroupInputSchema),
  (c) => { throw new Error('Not implemented') },
)
