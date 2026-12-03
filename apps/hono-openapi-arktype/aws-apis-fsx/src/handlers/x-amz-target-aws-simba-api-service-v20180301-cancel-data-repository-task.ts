import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  BadRequestSchema,
  InternalServerErrorSchema,
  CancelDataRepositoryTaskResponseSchema,
  CancelDataRepositoryTaskRequestSchema,
  UnsupportedOperationSchema,
  DataRepositoryTaskNotFoundSchema,
  DataRepositoryTaskEndedSchema,
} from '../components'

export const xAmzTargetAwsSimbaApiServiceV20180301CancelDataRepositoryTaskHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.CancelDataRepositoryTask',
  describeRoute({
    operationId: 'CancelDataRepositoryTask',
    description:
      '<p>Cancels an existing Amazon FSx for Lustre data repository task if that task is in either the <code>PENDING</code> or <code>EXECUTING</code> state. When you cancel a task, Amazon FSx does the following.</p> <ul> <li> <p>Any files that FSx has already exported are not reverted.</p> </li> <li> <p>FSx continues to export any files that are "in-flight" when the cancel operation is received.</p> </li> <li> <p>FSx does not export any files that have not yet been exported.</p> </li> </ul>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(CancelDataRepositoryTaskResponseSchema) },
        },
      },
      '480': {
        description: 'BadRequest',
        content: { 'application/json': { schema: resolver(BadRequestSchema) } },
      },
      '481': {
        description: 'UnsupportedOperation',
        content: { 'application/json': { schema: resolver(UnsupportedOperationSchema) } },
      },
      '482': {
        description: 'DataRepositoryTaskNotFound',
        content: { 'application/json': { schema: resolver(DataRepositoryTaskNotFoundSchema) } },
      },
      '483': {
        description: 'DataRepositoryTaskEnded',
        content: { 'application/json': { schema: resolver(DataRepositoryTaskEndedSchema) } },
      },
      '484': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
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
      'x-amz-target': "'AWSSimbaAPIService_v20180301.CancelDataRepositoryTask'",
    }),
  ),
  validator('json', CancelDataRepositoryTaskRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
