import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ReservedNodeNotFoundFaultSchema,
  DependentServiceUnavailableFaultSchema,
  ReservedNodesMessageSchema,
} from '../components'

export const actionDescribeReservedNodesHandler = new Hono()
  .get(
    '/#Action=DescribeReservedNodes',
    describeRoute({
      operationId: 'GET_DescribeReservedNodes',
      description: 'Returns the descriptions of the reserved nodes.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ReservedNodesMessageSchema)) },
          },
        },
        '480': {
          description: 'ReservedNodeNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ReservedNodeNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'DependentServiceUnavailableFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DependentServiceUnavailableFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ReservedNodeId: Schema.optionalKey(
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
          Action: Schema.Literal('DescribeReservedNodes'),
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
    '/#Action=DescribeReservedNodes',
    describeRoute({
      operationId: 'POST_DescribeReservedNodes',
      description: 'Returns the descriptions of the reserved nodes.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ReservedNodesMessageSchema)) },
          },
        },
        '480': {
          description: 'ReservedNodeNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ReservedNodeNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'DependentServiceUnavailableFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DependentServiceUnavailableFaultSchema)),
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
          Action: Schema.Literal('DescribeReservedNodes'),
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
