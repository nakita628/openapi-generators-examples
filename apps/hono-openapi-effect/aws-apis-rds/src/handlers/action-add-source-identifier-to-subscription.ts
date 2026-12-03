import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AddSourceIdentifierToSubscriptionResultSchema,
  SubscriptionNotFoundFaultSchema,
  SourceNotFoundFaultSchema,
} from '../components'

export const actionAddSourceIdentifierToSubscriptionHandler = new Hono()
  .get(
    '/#Action=AddSourceIdentifierToSubscription',
    describeRoute({
      operationId: 'GET_AddSourceIdentifierToSubscription',
      description: 'Adds a source identifier to an existing RDS event notification subscription.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(AddSourceIdentifierToSubscriptionResultSchema),
              ),
            },
          },
        },
        '480': {
          description: 'SubscriptionNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'SourceNotFoundFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(SourceNotFoundFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SubscriptionName: Schema.String,
          SourceIdentifier: Schema.String,
          Action: Schema.Literal('AddSourceIdentifierToSubscription'),
          Version: Schema.Literal('2014-10-31'),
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
    '/#Action=AddSourceIdentifierToSubscription',
    describeRoute({
      operationId: 'POST_AddSourceIdentifierToSubscription',
      description: 'Adds a source identifier to an existing RDS event notification subscription.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(AddSourceIdentifierToSubscriptionResultSchema),
              ),
            },
          },
        },
        '480': {
          description: 'SubscriptionNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'SourceNotFoundFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(SourceNotFoundFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('AddSourceIdentifierToSubscription'),
          Version: Schema.Literal('2014-10-31'),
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
