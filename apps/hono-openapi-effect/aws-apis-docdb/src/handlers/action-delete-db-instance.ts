import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DBInstanceNotFoundFaultSchema,
  InvalidDBClusterStateFaultSchema,
  InvalidDBInstanceStateFaultSchema,
  SnapshotQuotaExceededFaultSchema,
  DeleteDBInstanceResultSchema,
  DBSnapshotAlreadyExistsFaultSchema,
} from '../components'

export const actionDeleteDbInstanceHandler = new Hono()
  .get(
    '/#Action=DeleteDBInstance',
    describeRoute({
      operationId: 'GET_DeleteDBInstance',
      description: 'Deletes a previously provisioned instance.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteDBInstanceResultSchema)),
            },
          },
        },
        '480': {
          description: 'DBInstanceNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DBInstanceNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidDBInstanceStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidDBInstanceStateFaultSchema)),
            },
          },
        },
        '482': {
          description: 'DBSnapshotAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DBSnapshotAlreadyExistsFaultSchema)),
            },
          },
        },
        '483': {
          description: 'SnapshotQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SnapshotQuotaExceededFaultSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidDBClusterStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidDBClusterStateFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DBInstanceIdentifier: Schema.String,
          Action: Schema.Literal('DeleteDBInstance'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    ),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DeleteDBInstance',
    describeRoute({
      operationId: 'POST_DeleteDBInstance',
      description: 'Deletes a previously provisioned instance.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteDBInstanceResultSchema)),
            },
          },
        },
        '480': {
          description: 'DBInstanceNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DBInstanceNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidDBInstanceStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidDBInstanceStateFaultSchema)),
            },
          },
        },
        '482': {
          description: 'DBSnapshotAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DBSnapshotAlreadyExistsFaultSchema)),
            },
          },
        },
        '483': {
          description: 'SnapshotQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SnapshotQuotaExceededFaultSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidDBClusterStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidDBClusterStateFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteDBInstance'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    ),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
