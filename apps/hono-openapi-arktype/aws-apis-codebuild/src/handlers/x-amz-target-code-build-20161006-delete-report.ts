import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  DeleteReportOutputSchema,
  DeleteReportInputSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006DeleteReportHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.DeleteReport',
  describeRoute({
    operationId: 'DeleteReport',
    description: ' Deletes a report. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteReportOutputSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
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
      'x-amz-target': "'CodeBuild_20161006.DeleteReport'",
    }),
  ),
  validator('json', DeleteReportInputSchema),
  (c) => { throw new Error('Not implemented') },
)
