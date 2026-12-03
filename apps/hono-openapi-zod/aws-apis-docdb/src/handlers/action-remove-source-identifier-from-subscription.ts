import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        SubscriptionName: z.string(),
        SourceIdentifier: z.string(),
        Action: z.literal('RemoveSourceIdentifierFromSubscription'),
        Version: z.literal('2014-10-31'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
      z.object({
        Action: z.literal('RemoveSourceIdentifierFromSubscription'),
        Version: z.literal('2014-10-31'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
