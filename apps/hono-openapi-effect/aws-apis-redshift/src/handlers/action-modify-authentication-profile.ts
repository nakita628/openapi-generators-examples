import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AuthenticationProfileQuotaExceededFaultSchema,
  InvalidAuthenticationProfileRequestFaultSchema,
  AuthenticationProfileNotFoundFaultSchema,
  ModifyAuthenticationProfileResultSchema,
} from '../components'

export const actionModifyAuthenticationProfileHandler = new Hono()
  .get(
    '/#Action=ModifyAuthenticationProfile',
    describeRoute({
      operationId: 'GET_ModifyAuthenticationProfile',
      description: 'Modifies an authentication profile.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ModifyAuthenticationProfileResultSchema)),
            },
          },
        },
        '480': {
          description: 'AuthenticationProfileNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(AuthenticationProfileNotFoundFaultSchema)),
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
          Action: Schema.Literal('ModifyAuthenticationProfile'),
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
    '/#Action=ModifyAuthenticationProfile',
    describeRoute({
      operationId: 'POST_ModifyAuthenticationProfile',
      description: 'Modifies an authentication profile.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ModifyAuthenticationProfileResultSchema)),
            },
          },
        },
        '480': {
          description: 'AuthenticationProfileNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(AuthenticationProfileNotFoundFaultSchema)),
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
          Action: Schema.Literal('ModifyAuthenticationProfile'),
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
