import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  _400Schema,
  _401Schema,
  _403Schema,
  _404Schema,
  _405Schema,
  _409Schema,
  _422Schema,
  _429Schema,
  _500Schema,
  _503Schema,
} from '../components'

export const offerEventsHandler = new Hono().post(
  '/offer_events',
  describeRoute({
    tags: ['offer_events'],
    summary: 'Create an offer event',
    description:
      'The Create Offer Event API records user interactions with an offer for tracking and analytics purposes.\n\nUse this API to log user-triggered engagement events such as:\n\n* `viewed` - when an offer is displayed to the user.\n* `dismissed` - when the user closes or ignores the offer. These events are essential for accurate offer performance reporting and funnel analysis. Make sure to send them as they happen.\n\n**Note:** System-driven events like accepted and fulfilled are captured automatically by the growth system through fulfillment workflows. You do not need to post these.\n',
    operationId: 'create_an_offer_event',
    responses: {
      '204': { description: 'No Content' },
      '400': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_400Schema) } },
      },
      '401': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_401Schema) } },
      },
      '403': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_403Schema) } },
      },
      '404': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_404Schema) } },
      },
      '405': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_405Schema) } },
      },
      '409': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_409Schema) } },
      },
      '422': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_422Schema) } },
      },
      '429': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_429Schema) } },
      },
      '500': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_500Schema) } },
      },
      '503': {
        description: 'on error',
        content: { 'application/json': { schema: resolver(_503Schema) } },
      },
    },
    deprecated: false,
    security: [{ BasicAuth: [] }],
    servers: [
      {
        url: '{protocol}://{site}.grow.{environment}:{port}/api/v2',
        variables: {
          protocol: { default: 'https', enum: ['http', 'https'] },
          site: { default: 'demo' },
          environment: { default: 'chargebee.com', enum: ['chargebee.com'] },
          port: { default: '443', enum: ['443', '8080'] },
        },
      },
      {
        url: '{protocol}://{site}-test.grow.{environment}:{port}/api/v2',
        variables: {
          protocol: { default: 'https', enum: ['http', 'https'] },
          site: { default: 'demo' },
          environment: { default: 'chargebee.com', enum: ['chargebee.com'] },
          port: { default: '443', enum: ['443', '8080'] },
        },
      },
    ],
  }),
  validator(
    'header',
    v.partial(
      v.object({
        'chargebee-request-origin-device': v.pipe(
          v.string(),
          v.description('The device from which the customer has made the request'),
          v.metadata({ examples: ['Android'] }),
        ),
        'chargebee-request-origin-user': v.pipe(
          v.pipe(v.string(), v.email()),
          v.description(
            'The email address of your customer/user. Use this when the email address has only ASCII characters.',
          ),
          v.metadata({ examples: ['user@example.com'] }),
        ),
        'chargebee-request-origin-user-encoded': v.pipe(
          v.pipe(v.string(), v.email()),
          v.description(
            'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
          ),
          v.metadata({ examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'] }),
        ),
        'chargebee-request-origin-ip': v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
            ),
          ),
          v.description('The IP address of the customer where the request originated'),
          v.metadata({ examples: ['192.168.1.2'] }),
        ),
        'chargebee-event-actions': v.pipe(
          v.literal('all-disabled'),
          v.description('skip all actions to be done on the events'),
        ),
        'chargebee-event-email': v.pipe(
          v.literal('all-disabled'),
          v.description('skip only emails'),
        ),
        'chargebee-event-webhook': v.pipe(
          v.literal('all-disabled'),
          v.description(' skip only webhooks'),
        ),
        'chargebee-business-entity-id': v.pipe(
          v.pipe(v.string(), v.maxCodePoints(50)),
          v.description(
            'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          ),
        ),
      }),
    ),
  ),
  validator(
    'form',
    v.pipe(
      v.object({
        personalized_offer_id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(50)),
          v.description('The ID of the personalized offer the event pertains to.\n'),
          v.metadata({ examples: [null], deprecated: false }),
        ),
        type: v.pipe(
          v.picklist(['viewed', 'dismissed']),
          v.description(
            "The type of engagement event to be recorded.\n\n* dismissed - Logged when the user closes or ignores the offer without accepting\n* viewed - Logged when the user's UI renders or displays the offer\n",
          ),
          v.metadata({ examples: [null], deprecated: false }),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
