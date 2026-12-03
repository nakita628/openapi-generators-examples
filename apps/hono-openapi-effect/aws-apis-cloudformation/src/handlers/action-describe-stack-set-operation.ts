import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  OperationNotFoundExceptionSchema,
  StackSetNotFoundExceptionSchema,
  DescribeStackSetOperationOutputSchema,
} from '../components'

export const actionDescribeStackSetOperationHandler = new Hono()
  .get(
    '/#Action=DescribeStackSetOperation',
    describeRoute({
      operationId: 'GET_DescribeStackSetOperation',
      description: 'Returns the description of the specified StackSet operation.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DescribeStackSetOperationOutputSchema)),
            },
          },
        },
        '480': {
          description: 'StackSetNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(StackSetNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'OperationNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(OperationNotFoundExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StackSetName: Schema.String,
          OperationId: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          CallAs: Schema.optionalKey(Schema.Literals(['SELF', 'DELEGATED_ADMIN'])),
          Action: Schema.Literal('DescribeStackSetOperation'),
          Version: Schema.Literal('2010-05-15'),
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
    '/#Action=DescribeStackSetOperation',
    describeRoute({
      operationId: 'POST_DescribeStackSetOperation',
      description: 'Returns the description of the specified StackSet operation.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DescribeStackSetOperationOutputSchema)),
            },
          },
        },
        '480': {
          description: 'StackSetNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(StackSetNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'OperationNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(OperationNotFoundExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DescribeStackSetOperation'),
          Version: Schema.Literal('2010-05-15'),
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
