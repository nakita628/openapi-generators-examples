import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  SubscriptionNotFoundFaultSchema,
  SourceNotFoundFaultSchema,
  RemoveSourceIdentifierFromSubscriptionResultSchema,
} from '../components'

export const actionRemoveSourceIdentifierFromSubscriptionHandler = new Hono()
  .get(
    '/#Action=RemoveSourceIdentifierFromSubscription',
    describeRoute({
      operationId: 'GET_RemoveSourceIdentifierFromSubscription',
      description:
        'Removes a source identifier from an existing Amazon DocumentDB event notification subscription.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(RemoveSourceIdentifierFromSubscriptionResultSchema),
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
          Action: Schema.Literal('RemoveSourceIdentifierFromSubscription'),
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
    '/#Action=RemoveSourceIdentifierFromSubscription',
    describeRoute({
      operationId: 'POST_RemoveSourceIdentifierFromSubscription',
      description:
        'Removes a source identifier from an existing Amazon DocumentDB event notification subscription.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(RemoveSourceIdentifierFromSubscriptionResultSchema),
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
          Action: Schema.Literal('RemoveSourceIdentifierFromSubscription'),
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
