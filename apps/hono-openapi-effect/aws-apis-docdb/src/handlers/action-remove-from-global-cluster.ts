import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DBClusterNotFoundFaultSchema,
  GlobalClusterNotFoundFaultSchema,
  InvalidGlobalClusterStateFaultSchema,
  RemoveFromGlobalClusterResultSchema,
} from '../components'

export const actionRemoveFromGlobalClusterHandler = new Hono()
  .get(
    '/#Action=RemoveFromGlobalCluster',
    describeRoute({
      operationId: 'GET_RemoveFromGlobalCluster',
      description:
        '<p>Detaches an Amazon DocumentDB secondary cluster from a global cluster. The cluster becomes a standalone cluster with read-write capability instead of being read-only and receiving data from a primary in a different region. </p> <note> <p>This action only applies to Amazon DocumentDB clusters.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(RemoveFromGlobalClusterResultSchema)),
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
          DbClusterIdentifier: Schema.String,
          Action: Schema.Literal('RemoveFromGlobalCluster'),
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
    '/#Action=RemoveFromGlobalCluster',
    describeRoute({
      operationId: 'POST_RemoveFromGlobalCluster',
      description:
        '<p>Detaches an Amazon DocumentDB secondary cluster from a global cluster. The cluster becomes a standalone cluster with read-write capability instead of being read-only and receiving data from a primary in a different region. </p> <note> <p>This action only applies to Amazon DocumentDB clusters.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(RemoveFromGlobalClusterResultSchema)),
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
          Action: Schema.Literal('RemoveFromGlobalCluster'),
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
