import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { NoSuchEntityExceptionSchema, GetAccessKeyLastUsedResponseSchema } from '../components'

export const actionGetAccessKeyLastUsedHandler = new Hono()
  .get(
    '/#Action=GetAccessKeyLastUsed',
    describeRoute({
      operationId: 'GET_GetAccessKeyLastUsed',
      description:
        'Retrieves information about when the specified access key was last used. The information includes the date and time of last use, along with the Amazon Web Services service and Region that were specified in the last request made with that key.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(GetAccessKeyLastUsedResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NoSuchEntityException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(NoSuchEntityExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AccessKeyId: Schema.String.check(
            Schema.isPattern(/[\w]+/),
            Schema.makeFilter((input) => [...input].length >= 16, {
              expected: 'a string of at least 16 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          Action: Schema.Literal('GetAccessKeyLastUsed'),
          Version: Schema.Literal('2010-05-08'),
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
    '/#Action=GetAccessKeyLastUsed',
    describeRoute({
      operationId: 'POST_GetAccessKeyLastUsed',
      description:
        'Retrieves information about when the specified access key was last used. The information includes the date and time of last use, along with the Amazon Web Services service and Region that were specified in the last request made with that key.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(GetAccessKeyLastUsedResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NoSuchEntityException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(NoSuchEntityExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('GetAccessKeyLastUsed'),
          Version: Schema.Literal('2010-05-08'),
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
