import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.CreateReportGroup'",
    }),
  ),
  validator('json', CreateReportGroupInputSchema),
  (c) => { throw new Error('Not implemented') },
)
