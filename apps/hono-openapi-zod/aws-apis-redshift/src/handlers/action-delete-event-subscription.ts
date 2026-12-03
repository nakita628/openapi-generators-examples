import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { SubscriptionNotFoundFaultSchema, InvalidSubscriptionStateFaultSchema } from '../components'

export const actionDeleteEventSubscriptionHandler = new Hono()
  .get(
    '/#Action=DeleteEventSubscription',
    describeRoute({
      operationId: 'GET_DeleteEventSubscription',
      description: 'Deletes an Amazon Redshift event notification subscription.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'SubscriptionNotFoundFault',
          content: { 'text/xml': { schema: resolver(SubscriptionNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidSubscriptionStateFault',
          content: { 'text/xml': { schema: resolver(InvalidSubscriptionStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        SubscriptionName: z.string().max(2147483647),
        Action: z.literal('DeleteEventSubscription'),
        Version: z.literal('2012-12-01'),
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
    '/#Action=DeleteEventSubscription',
    describeRoute({
      operationId: 'POST_DeleteEventSubscription',
      description: 'Deletes an Amazon Redshift event notification subscription.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'SubscriptionNotFoundFault',
          content: { 'text/xml': { schema: resolver(SubscriptionNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidSubscriptionStateFault',
          content: { 'text/xml': { schema: resolver(InvalidSubscriptionStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('DeleteEventSubscription'), Version: z.literal('2012-12-01') }),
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
