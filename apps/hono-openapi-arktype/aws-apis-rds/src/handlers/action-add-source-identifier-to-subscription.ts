import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        SubscriptionName: 'string',
        SourceIdentifier: 'string',
        Action: "'AddSourceIdentifierToSubscription'",
        Version: "'2014-10-31'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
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
      type({ Action: "'AddSourceIdentifierToSubscription'", Version: "'2014-10-31'" }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
