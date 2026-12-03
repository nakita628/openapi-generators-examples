import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidAuthenticationProfileRequestFaultSchema,
  DeleteAuthenticationProfileResultSchema,
  AuthenticationProfileNotFoundFaultSchema,
} from '../components'

export const actionDeleteAuthenticationProfileHandler = new Hono()
  .get(
    '/#Action=DeleteAuthenticationProfile',
    describeRoute({
      operationId: 'GET_DeleteAuthenticationProfile',
      description: 'Deletes an authentication profile.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteAuthenticationProfileResultSchema)),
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
          Action: Schema.Literal('DeleteAuthenticationProfile'),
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
    '/#Action=DeleteAuthenticationProfile',
    describeRoute({
      operationId: 'POST_DeleteAuthenticationProfile',
      description: 'Deletes an authentication profile.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteAuthenticationProfileResultSchema)),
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
          Action: Schema.Literal('DeleteAuthenticationProfile'),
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
