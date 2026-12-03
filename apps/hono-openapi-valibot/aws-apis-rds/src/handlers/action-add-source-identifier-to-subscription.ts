import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            'text/xml': { schema: resolver(AddSourceIdentifierToSubscriptionResultSchema) },
          },
        },
        '480': {
          description: 'SubscriptionNotFoundFault',
          content: { 'text/xml': { schema: resolver(SubscriptionNotFoundFaultSchema) } },
        },
        '481': {
          description: 'SourceNotFoundFault',
          content: { 'text/xml': { schema: resolver(SourceNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        SubscriptionName: v.string(),
        SourceIdentifier: v.string(),
        Action: v.literal('AddSourceIdentifierToSubscription'),
        Version: v.literal('2014-10-31'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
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
            'text/xml': { schema: resolver(AddSourceIdentifierToSubscriptionResultSchema) },
          },
        },
        '480': {
          description: 'SubscriptionNotFoundFault',
          content: { 'text/xml': { schema: resolver(SubscriptionNotFoundFaultSchema) } },
        },
        '481': {
          description: 'SourceNotFoundFault',
          content: { 'text/xml': { schema: resolver(SourceNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('AddSourceIdentifierToSubscription'),
        Version: v.literal('2014-10-31'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
