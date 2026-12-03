import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { UnsupportedOperationFaultSchema, UsageLimitNotFoundFaultSchema } from '../components'

export const actionDeleteUsageLimitHandler = new Hono()
  .get(
    '/#Action=DeleteUsageLimit',
    describeRoute({
      operationId: 'GET_DeleteUsageLimit',
      description: 'Deletes a usage limit from a cluster.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'UsageLimitNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UsageLimitNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'UnsupportedOperationFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UnsupportedOperationFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          UsageLimitId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
          Action: Schema.Literal('DeleteUsageLimit'),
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
    '/#Action=DeleteUsageLimit',
    describeRoute({
      operationId: 'POST_DeleteUsageLimit',
      description: 'Deletes a usage limit from a cluster.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'UsageLimitNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UsageLimitNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'UnsupportedOperationFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UnsupportedOperationFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteUsageLimit'),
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
