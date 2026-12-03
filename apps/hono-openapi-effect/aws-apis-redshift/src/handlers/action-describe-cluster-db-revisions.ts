import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ClusterNotFoundFaultSchema,
  InvalidClusterStateFaultSchema,
  ClusterDbRevisionsMessageSchema,
} from '../components'

export const actionDescribeClusterDbRevisionsHandler = new Hono()
  .get(
    '/#Action=DescribeClusterDbRevisions',
    describeRoute({
      operationId: 'GET_DescribeClusterDbRevisions',
      description: 'Returns an array of <code>ClusterDbRevision</code> objects.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ClusterDbRevisionsMessageSchema)),
            },
          },
        },
        '480': {
          description: 'ClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ClusterNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'InvalidClusterStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidClusterStateFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ClusterIdentifier: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2147483647, {
                expected: 'a string of at most 2147483647 characters',
              }),
            ),
          ),
          MaxRecords: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          Marker: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2147483647, {
                expected: 'a string of at most 2147483647 characters',
              }),
            ),
          ),
          Action: Schema.Literal('DescribeClusterDbRevisions'),
          Version: Schema.Literal('2012-12-01'),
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
    '/#Action=DescribeClusterDbRevisions',
    describeRoute({
      operationId: 'POST_DescribeClusterDbRevisions',
      description: 'Returns an array of <code>ClusterDbRevision</code> objects.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ClusterDbRevisionsMessageSchema)),
            },
          },
        },
        '480': {
          description: 'ClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ClusterNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'InvalidClusterStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidClusterStateFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxRecords: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('DescribeClusterDbRevisions'),
          Version: Schema.Literal('2012-12-01'),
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
