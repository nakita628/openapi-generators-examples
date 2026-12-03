import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.DeleteReportGroup'",
    }),
  ),
  validator('json', DeleteReportGroupInputSchema),
  (c) => { throw new Error('Not implemented') },
)
