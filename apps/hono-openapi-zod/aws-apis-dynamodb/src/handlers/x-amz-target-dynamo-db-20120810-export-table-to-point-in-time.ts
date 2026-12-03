import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('DynamoDB_20120810.ExportTableToPointInTime'),
    }),
  ),
  validator('json', ExportTableToPointInTimeInputSchema),
  (c) => { throw new Error('Not implemented') },
)
