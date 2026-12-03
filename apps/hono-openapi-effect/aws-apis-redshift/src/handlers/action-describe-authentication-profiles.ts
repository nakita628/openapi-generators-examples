import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidAuthenticationProfileRequestFaultSchema,
  AuthenticationProfileNotFoundFaultSchema,
  DescribeAuthenticationProfilesResultSchema,
} from '../components'

export const actionDescribeAuthenticationProfilesHandler = new Hono()
  .get(
    '/#Action=DescribeAuthenticationProfiles',
    describeRoute({
      operationId: 'GET_DescribeAuthenticationProfiles',
      description: 'Describes an authentication profile.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(DescribeAuthenticationProfilesResultSchema),
              ),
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
          AuthenticationProfileName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9\-]+$/),
              Schema.makeFilter((input) => [...input].length <= 63, {
                expected: 'a string of at most 63 characters',
              }),
            ),
          ),
          Action: Schema.Literal('DescribeAuthenticationProfiles'),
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
    '/#Action=DescribeAuthenticationProfiles',
    describeRoute({
      operationId: 'POST_DescribeAuthenticationProfiles',
      description: 'Describes an authentication profile.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(DescribeAuthenticationProfilesResultSchema),
              ),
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
          Action: Schema.Literal('DescribeAuthenticationProfiles'),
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
