import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CancelDataRepositoryTaskResponseSchema)),
          },
        },
      },
      '480': {
        description: 'BadRequest',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(BadRequestSchema)) },
        },
      },
      '481': {
        description: 'UnsupportedOperation',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnsupportedOperationSchema)),
          },
        },
      },
      '482': {
        description: 'DataRepositoryTaskNotFound',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DataRepositoryTaskNotFoundSchema)),
          },
        },
      },
      '483': {
        description: 'DataRepositoryTaskEnded',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DataRepositoryTaskEndedSchema)),
          },
        },
      },
      '484': {
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('AWSSimbaAPIService_v20180301.CancelDataRepositoryTask'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CancelDataRepositoryTaskRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
