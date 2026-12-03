import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  GoneExceptionSchema,
  LimitExceededExceptionSchema,
  ForbiddenExceptionSchema,
  GetConnectionResponseSchema,
  PayloadTooLargeExceptionSchema,
} from '../components'

export const connectionsHandler = new Hono()
  .get(
    '/@connections/:connectionId',
    describeRoute({
      operationId: 'GetConnection',
      description: 'Get information about the connection with the provided id.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetConnectionResponseSchema)),
            },
          },
        },
        '480': {
          description: 'GoneException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GoneExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenExceptionSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ connectionId: Schema.String }))),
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
    '/@connections/:connectionId',
    describeRoute({
      operationId: 'PostToConnection',
      description: 'Sends the provided data to the specified connection.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'GoneException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GoneExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'PayloadTooLargeException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PayloadTooLargeExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ForbiddenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenExceptionSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ connectionId: Schema.String }))),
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
          Data: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 131072, {
              expected: 'a string of at most 131072 characters',
            }),
          ).annotate({
            description: 'The data to be sent to the client specified by its connection id.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/@connections/:connectionId',
    describeRoute({
      operationId: 'DeleteConnection',
      description: 'Delete the connection with the provided id.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'GoneException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GoneExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenExceptionSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ connectionId: Schema.String }))),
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
