import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ActiveSubscriptionDTOSchema } from '../components'

export const subscriptionHandler = new Hono()
  .get(
    '/subscription',
    describeRoute({
      description:
        'Returns all subscriptions. Subscriptions are automatically removed if they do not work (ie. if 404 status is returned). To improve notification reliability one can use this method to check if subscription is still active and re-subscribe if necessary.',
      operationId: 'getAll_4',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/subscription/getAll.json#responseBody',
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(ActiveSubscriptionDTOSchema)),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns all subscriptions',
      tags: ['Subscription'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription',
    describeRoute({
      description: 'Subscribe to event. Returns subscription Id.',
      operationId: 'subscribe',
      responses: {
        '201': {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/subscription/subscribe_created.json#responseBody',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
          description: 'Success',
        },
        '409': {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/subscription/subscribe_conflict.json#responseBody',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Subscribe to event',
      tags: ['Subscription'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscription/supports',
    describeRoute({
      description: 'This method can be used to determine if hooks are supported.',
      operationId: 'areHooksSupported',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'This method can be used to determine if hooks are supported.',
      tags: ['Subscription'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscription/:subscriptionId',
    describeRoute({
      description: 'Unsubscribe from job status changed event',
      operationId: 'unsubscribe',
      responses: { '200': { description: 'Success' } },
      summary: 'Unsubscribe from event',
      tags: ['Subscription'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
