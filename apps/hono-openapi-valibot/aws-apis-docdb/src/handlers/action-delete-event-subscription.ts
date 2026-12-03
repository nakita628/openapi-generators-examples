import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  SubscriptionNotFoundFaultSchema,
  DeleteEventSubscriptionResultSchema,
  InvalidEventSubscriptionStateFaultSchema,
} from '../components'

export const actionDeleteEventSubscriptionHandler = new Hono()
  .get(
    '/#Action=DeleteEventSubscription',
    describeRoute({
      operationId: 'GET_DeleteEventSubscription',
      description: 'Deletes an Amazon DocumentDB event notification subscription.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteEventSubscriptionResultSchema) } },
        },
        '480': {
          description: 'SubscriptionNotFoundFault',
          content: { 'text/xml': { schema: resolver(SubscriptionNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidEventSubscriptionStateFault',
          content: { 'text/xml': { schema: resolver(InvalidEventSubscriptionStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        SubscriptionName: v.string(),
        Action: v.literal('DeleteEventSubscription'),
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
    '/#Action=DeleteEventSubscription',
    describeRoute({
      operationId: 'POST_DeleteEventSubscription',
      description: 'Deletes an Amazon DocumentDB event notification subscription.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteEventSubscriptionResultSchema) } },
        },
        '480': {
          description: 'SubscriptionNotFoundFault',
          content: { 'text/xml': { schema: resolver(SubscriptionNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidEventSubscriptionStateFault',
          content: { 'text/xml': { schema: resolver(InvalidEventSubscriptionStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('DeleteEventSubscription'), Version: v.literal('2014-10-31') }),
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
