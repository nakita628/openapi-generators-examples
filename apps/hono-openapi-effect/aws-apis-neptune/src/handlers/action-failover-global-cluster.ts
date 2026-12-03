import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DBClusterNotFoundFaultSchema,
  InvalidDBClusterStateFaultSchema,
  GlobalClusterNotFoundFaultSchema,
  InvalidGlobalClusterStateFaultSchema,
  FailoverGlobalClusterResultSchema,
} from '../components'

export const actionFailoverGlobalClusterHandler = new Hono()
  .get(
    '/#Action=FailoverGlobalCluster',
    describeRoute({
      operationId: 'GET_FailoverGlobalCluster',
      description:
        '<p>Initiates the failover process for a Neptune global database.</p> <p>A failover for a Neptune global database promotes one of secondary read-only DB clusters to be the primary DB cluster and demotes the primary DB cluster to being a secondary (read-only) DB cluster. In other words, the role of the current primary DB cluster and the selected target secondary DB cluster are switched. The selected secondary DB cluster assumes full read/write capabilities for the Neptune global database.</p> <note> <p>This action applies <b>only</b> to Neptune global databases. This action is only intended for use on healthy Neptune global databases with healthy Neptune DB clusters and no region-wide outages, to test disaster recovery scenarios or to reconfigure the global database topology.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(FailoverGlobalClusterResultSchema)),
            },
          },
        },
        '480': {
          description: 'GlobalClusterNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(GlobalClusterNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidGlobalClusterStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidGlobalClusterStateFaultSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidDBClusterStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidDBClusterStateFaultSchema)),
            },
          },
        },
        '483': {
          description: 'DBClusterNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DBClusterNotFoundFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          GlobalClusterIdentifier: Schema.String.check(
            Schema.isPattern(/[A-Za-z][0-9A-Za-z-:._]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          TargetDbClusterIdentifier: Schema.String,
          Action: Schema.Literal('FailoverGlobalCluster'),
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
    '/#Action=FailoverGlobalCluster',
    describeRoute({
      operationId: 'POST_FailoverGlobalCluster',
      description:
        '<p>Initiates the failover process for a Neptune global database.</p> <p>A failover for a Neptune global database promotes one of secondary read-only DB clusters to be the primary DB cluster and demotes the primary DB cluster to being a secondary (read-only) DB cluster. In other words, the role of the current primary DB cluster and the selected target secondary DB cluster are switched. The selected secondary DB cluster assumes full read/write capabilities for the Neptune global database.</p> <note> <p>This action applies <b>only</b> to Neptune global databases. This action is only intended for use on healthy Neptune global databases with healthy Neptune DB clusters and no region-wide outages, to test disaster recovery scenarios or to reconfigure the global database topology.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(FailoverGlobalClusterResultSchema)),
            },
          },
        },
        '480': {
          description: 'GlobalClusterNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(GlobalClusterNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidGlobalClusterStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidGlobalClusterStateFaultSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidDBClusterStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidDBClusterStateFaultSchema)),
            },
          },
        },
        '483': {
          description: 'DBClusterNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DBClusterNotFoundFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('FailoverGlobalCluster'),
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
