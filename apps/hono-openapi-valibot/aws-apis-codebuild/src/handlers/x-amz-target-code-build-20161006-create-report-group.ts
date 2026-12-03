import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  AccountLimitExceededExceptionSchema,
  CreateReportGroupOutputSchema,
  CreateReportGroupInputSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006CreateReportGroupHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.CreateReportGroup',
  describeRoute({
    operationId: 'CreateReportGroup',
    description: ' Creates a report group. A report group contains a collection of reports. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateReportGroupOutputSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'ResourceAlreadyExistsException',
        content: { 'application/json': { schema: resolver(ResourceAlreadyExistsExceptionSchema) } },
      },
      '482': {
        description: 'AccountLimitExceededException',
        content: { 'application/json': { schema: resolver(AccountLimitExceededExceptionSchema) } },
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
      'x-amz-target': v.literal('CodeBuild_20161006.CreateReportGroup'),
    }),
  ),
  validator('json', CreateReportGroupInputSchema),
  (c) => { throw new Error('Not implemented') },
)
