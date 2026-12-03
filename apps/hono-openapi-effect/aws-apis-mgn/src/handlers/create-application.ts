import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ApplicationSchema,
  UninitializedAccountExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ConflictExceptionSchema,
  TagValueSchema,
} from '../components'

export const createApplicationHandler = new Hono().post(
  '/CreateApplication',
  describeRoute({
    operationId: 'CreateApplication',
    description: 'Create application.',
    responses: {
      '201': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApplicationSchema)) },
        },
      },
      '480': {
        description: 'UninitializedAccountException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UninitializedAccountExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ServiceQuotaExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceQuotaExceededExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ConflictException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ConflictExceptionSchema)),
          },
        },
      },
    },
  }),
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
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        description: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^[^\x00]*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 600, {
              expected: 'a string of at most 600 characters',
            }),
          ).annotate({ description: 'Application description.' }),
        ),
        name: Schema.String.check(
          Schema.isPattern(/^[^\s\x00]( *[^\s\x00])*$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ).annotate({ description: 'Application name.' }),
        tags: Schema.optionalKey(
          Schema.Record(Schema.String, TagValueSchema).annotate({
            description: 'Application tags.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
