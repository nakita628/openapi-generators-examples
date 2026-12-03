import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        SubscriptionName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: "'DeleteEventSubscription'",
        Version: "'2012-12-01'",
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
    validator('query', type({ Action: "'DeleteEventSubscription'", Version: "'2012-12-01'" })),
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
