import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerErrorSchema,
  TableNotFoundExceptionSchema,
  LimitExceededExceptionSchema,
  ExportTableToPointInTimeOutputSchema,
  ExportTableToPointInTimeInputSchema,
  PointInTimeRecoveryUnavailableExceptionSchema,
  InvalidExportTimeExceptionSchema,
  ExportConflictExceptionSchema,
} from '../components'

export const xAmzTargetDynamoDb20120810ExportTableToPointInTimeHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.ExportTableToPointInTime',
  describeRoute({
    operationId: 'ExportTableToPointInTime',
    description:
      'Exports table data to an S3 bucket. The table must have point in time recovery enabled, and you can export data from any time within the point in time recovery window.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ExportTableToPointInTimeOutputSchema) } },
      },
      '480': {
        description: 'TableNotFoundException',
        content: { 'application/json': { schema: resolver(TableNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'PointInTimeRecoveryUnavailableException',
        content: {
          'application/json': { schema: resolver(PointInTimeRecoveryUnavailableExceptionSchema) },
        },
      },
      '482': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '483': {
        description: 'InvalidExportTimeException',
        content: { 'application/json': { schema: resolver(InvalidExportTimeExceptionSchema) } },
      },
      '484': {
        description: 'ExportConflictException',
        content: { 'application/json': { schema: resolver(ExportConflictExceptionSchema) } },
      },
      '485': {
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
      'x-amz-target': "'DynamoDB_20120810.ExportTableToPointInTime'",
    }),
  ),
  validator('json', ExportTableToPointInTimeInputSchema),
  (c) => { throw new Error('Not implemented') },
)
