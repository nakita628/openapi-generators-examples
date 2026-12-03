import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundFaultSchema,
  InvalidResourceStateFaultSchema,
  KMSKeyNotAccessibleFaultSchema,
  ResourceAlreadyExistsFaultSchema,
  ModifyReplicationTaskResponseSchema,
  ModifyReplicationTaskMessageSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101ModifyReplicationTaskHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationTask',
  describeRoute({
    operationId: 'ModifyReplicationTask',
    description:
      '<p>Modifies the specified replication task.</p> <p>You can\'t modify the task endpoints. The task must be stopped before you can modify it. </p> <p>For more information about DMS tasks, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.html">Working with Migration Tasks</a> in the <i>Database Migration Service User Guide</i>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ModifyReplicationTaskResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidResourceStateFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidResourceStateFaultSchema)),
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
        description: 'ResourceAlreadyExistsFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceAlreadyExistsFaultSchema)),
          },
        },
      },
      '483': {
        description: 'KMSKeyNotAccessibleFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(KMSKeyNotAccessibleFaultSchema)),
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
        'x-amz-target': Schema.Literal('AmazonDMSv20160101.ModifyReplicationTask'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ModifyReplicationTaskMessageSchema)),
  (c) => { throw new Error('Not implemented') },
)
