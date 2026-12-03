import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  ReservedCacheNodesOfferingMessageSchema,
  ReservedCacheNodesOfferingNotFoundFaultSchema,
} from '../components'

export const actionDescribeReservedCacheNodesOfferingsHandler = new Hono()
  .get(
    '/#Action=DescribeReservedCacheNodesOfferings',
    describeRoute({
      operationId: 'GET_DescribeReservedCacheNodesOfferings',
      description: 'Lists available reserved cache node offerings.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ReservedCacheNodesOfferingMessageSchema)),
            },
          },
        },
        '480': {
          description: 'ReservedCacheNodesOfferingNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ReservedCacheNodesOfferingNotFoundFaultSchema),
              ),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidParameterCombinationException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidParameterCombinationExceptionSchema),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ReservedCacheNodesOfferingId: Schema.optionalKey(Schema.String),
          CacheNodeType: Schema.optionalKey(Schema.String),
          Duration: Schema.optionalKey(Schema.String),
          ProductDescription: Schema.optionalKey(Schema.String),
          OfferingType: Schema.optionalKey(Schema.String),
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
          Marker: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('DescribeReservedCacheNodesOfferings'),
          Version: Schema.Literal('2015-02-02'),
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
    '/#Action=DescribeReservedCacheNodesOfferings',
    describeRoute({
      operationId: 'POST_DescribeReservedCacheNodesOfferings',
      description: 'Lists available reserved cache node offerings.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ReservedCacheNodesOfferingMessageSchema)),
            },
          },
        },
        '480': {
          description: 'ReservedCacheNodesOfferingNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ReservedCacheNodesOfferingNotFoundFaultSchema),
              ),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidParameterCombinationException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidParameterCombinationExceptionSchema),
              ),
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
          Action: Schema.Literal('DescribeReservedCacheNodesOfferings'),
          Version: Schema.Literal('2015-02-02'),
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
