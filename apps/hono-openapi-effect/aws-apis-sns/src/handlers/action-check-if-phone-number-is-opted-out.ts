import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParameterExceptionSchema,
  InternalErrorExceptionSchema,
  AuthorizationErrorExceptionSchema,
  CheckIfPhoneNumberIsOptedOutResponseSchema,
  ThrottledExceptionSchema,
} from '../components'

export const actionCheckIfPhoneNumberIsOptedOutHandler = new Hono()
  .get(
    '/#Action=CheckIfPhoneNumberIsOptedOut',
    describeRoute({
      operationId: 'GET_CheckIfPhoneNumberIsOptedOut',
      description:
        '<p>Accepts a phone number and indicates whether the phone holder has opted out of receiving SMS messages from your Amazon Web Services account. You cannot send SMS messages to a number that is opted out.</p> <p>To resume sending messages, you can opt in the number by using the <code>OptInPhoneNumber</code> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CheckIfPhoneNumberIsOptedOutResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'ThrottledException',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ThrottledExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalErrorException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InternalErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'AuthorizationErrorException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(AuthorizationErrorExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidParameterException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          phoneNumber: Schema.String,
          Action: Schema.Literal('CheckIfPhoneNumberIsOptedOut'),
          Version: Schema.Literal('2010-03-31'),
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
    '/#Action=CheckIfPhoneNumberIsOptedOut',
    describeRoute({
      operationId: 'POST_CheckIfPhoneNumberIsOptedOut',
      description:
        '<p>Accepts a phone number and indicates whether the phone holder has opted out of receiving SMS messages from your Amazon Web Services account. You cannot send SMS messages to a number that is opted out.</p> <p>To resume sending messages, you can opt in the number by using the <code>OptInPhoneNumber</code> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CheckIfPhoneNumberIsOptedOutResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'ThrottledException',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ThrottledExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalErrorException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InternalErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'AuthorizationErrorException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(AuthorizationErrorExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidParameterException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CheckIfPhoneNumberIsOptedOut'),
          Version: Schema.Literal('2010-03-31'),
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
