import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundFaultSchema,
  InvalidResourceStateFaultSchema,
  AccessDeniedFaultSchema,
  DeleteReplicationTaskAssessmentRunResponseSchema,
  DeleteReplicationTaskAssessmentRunMessageSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101DeleteReplicationTaskAssessmentRunHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTaskAssessmentRun',
    describeRoute({
      operationId: 'DeleteReplicationTaskAssessmentRun',
      description:
        '<p>Deletes the record of a single premigration assessment run.</p> <p>This operation removes all metadata that DMS maintains about this assessment run. However, the operation leaves untouched all information about this assessment run that is stored in your Amazon S3 bucket.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DeleteReplicationTaskAssessmentRunResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'AccessDeniedFault',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedFaultSchema)),
            },
          },
        },
        '481': {
          description: 'ResourceNotFoundFault',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundFaultSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidResourceStateFault',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidResourceStateFaultSchema)),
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
          'x-amz-target': Schema.Literal('AmazonDMSv20160101.DeleteReplicationTaskAssessmentRun'),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DeleteReplicationTaskAssessmentRunMessageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
