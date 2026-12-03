import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UpdateReportGroupOutputSchema,
  UpdateReportGroupInputSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006UpdateReportGroupHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.UpdateReportGroup',
  describeRoute({
    operationId: 'UpdateReportGroup',
    description: ' Updates a report group. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateReportGroupOutputSchema) } },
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
      'x-amz-target': v.literal('CodeBuild_20161006.UpdateReportGroup'),
    }),
  ),
  validator('json', UpdateReportGroupInputSchema),
  (c) => { throw new Error('Not implemented') },
)
