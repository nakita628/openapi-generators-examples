import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            'text/xml': { schema: resolver(RemoveSourceIdentifierFromSubscriptionResultSchema) },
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
        Action: v.literal('RemoveSourceIdentifierFromSubscription'),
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
    '/#Action=RemoveSourceIdentifierFromSubscription',
    describeRoute({
      operationId: 'POST_RemoveSourceIdentifierFromSubscription',
      description:
        'Removes a source identifier from an existing Amazon DocumentDB event notification subscription.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(RemoveSourceIdentifierFromSubscriptionResultSchema) },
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
        Action: v.literal('RemoveSourceIdentifierFromSubscription'),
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
