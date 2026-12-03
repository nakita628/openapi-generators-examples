import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CreateAuthenticationProfileResultSchema,
  AuthenticationProfileAlreadyExistsFaultSchema,
  AuthenticationProfileQuotaExceededFaultSchema,
  InvalidAuthenticationProfileRequestFaultSchema,
} from '../components'

export const actionCreateAuthenticationProfileHandler = new Hono()
  .get(
    '/#Action=CreateAuthenticationProfile',
    describeRoute({
      operationId: 'GET_CreateAuthenticationProfile',
      description: 'Creates an authentication profile with the specified parameters.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CreateAuthenticationProfileResultSchema)),
            },
          },
        },
        '480': {
          description: 'AuthenticationProfileAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(AuthenticationProfileAlreadyExistsFaultSchema),
              ),
            },
          },
        },
        '481': {
          description: 'AuthenticationProfileQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(AuthenticationProfileQuotaExceededFaultSchema),
              ),
            },
          },
        },
        '482': {
          description: 'InvalidAuthenticationProfileRequestFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidAuthenticationProfileRequestFaultSchema),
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
          AuthenticationProfileName: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-]+$/),
            Schema.makeFilter((input) => [...input].length <= 63, {
              expected: 'a string of at most 63 characters',
            }),
          ),
          AuthenticationProfileContent: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
          Action: Schema.Literal('CreateAuthenticationProfile'),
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
    '/#Action=CreateAuthenticationProfile',
    describeRoute({
      operationId: 'POST_CreateAuthenticationProfile',
      description: 'Creates an authentication profile with the specified parameters.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CreateAuthenticationProfileResultSchema)),
            },
          },
        },
        '480': {
          description: 'AuthenticationProfileAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(AuthenticationProfileAlreadyExistsFaultSchema),
              ),
            },
          },
        },
        '481': {
          description: 'AuthenticationProfileQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(AuthenticationProfileQuotaExceededFaultSchema),
              ),
            },
          },
        },
        '482': {
          description: 'InvalidAuthenticationProfileRequestFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidAuthenticationProfileRequestFaultSchema),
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
          Action: Schema.Literal('CreateAuthenticationProfile'),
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
