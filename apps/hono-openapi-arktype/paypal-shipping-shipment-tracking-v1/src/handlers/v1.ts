import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  BatchTrackerCollectionSchema,
  ErrorSchema,
  TrackerSchema,
  TrackerCollectionSchema,
  TrackerIdentifierCollectionSchema,
} from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/shipping/trackers-batch',
    describeRoute({
      summary: 'Add tracking information for multiple PayPal transactions',
      description:
        '<blockquote><strong>Deprecation notice:</strong> Adding tracking details for an order through <code>/v1/shipping/trackers-batch</code> is deprecated as its a legacy way of integration. Use the new <a href="/docs/tracking/orders-api/integrate/">Orders v2 API</a> to share tracking details with PayPal.</blockquote>Adds tracking information, with or without tracking numbers, for multiple PayPal transactions. Accepts up to 20 tracking IDs. For more information, see <a href="/docs/tracking/tracking-api/integrate/#link-addtrackinginformationwithtrackingnumbers">Add tracking information with tracking numbers</a> and <a href="/docs/tracking/tracking-api/integrate/#link-addtrackinginformationwithouttrackingnumbers">Add tracking information without tracking numbers</a>.',
      operationId: 'trackers-batch.post',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP 200 OK status code and a JSON response body that shows tracking information.',
          content: { 'application/json': { schema: resolver(BatchTrackerCollectionSchema) } },
        },
        '400': {
          description:
            'The request is not well-formed, syntactically incorrect, or violates schema.',
        },
        '403': { description: 'The authorization failed due to insufficient permissions.' },
        '404': { description: 'The specified resource does not exist.' },
        '500': { description: 'An internal server error has occurred.' },
        default: {
          description: 'The error response.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/shipping/trackers/readwrite'] }],
      tags: ['trackers-batch'],
    }),
    validator('json', TrackerCollectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/shipping/trackers',
    describeRoute({
      summary: 'List tracking information',
      description:
        'Lists tracking information that meet search criteria. The tracking ID is required but the tracking number is optional.',
      operationId: 'trackers-batch.get',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP 200 OK status code and a JSON response body that lists tracking information that meets search criteria.',
          content: { 'application/json': { schema: resolver(TrackerSchema) } },
        },
        default: {
          description: 'The error response.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [
        {
          Oauth2: [
            'https://uri.paypal.com/services/shipping/trackers/read',
            'https://uri.paypal.com/services/shipping/trackers/readwrite',
          ],
        },
      ],
      tags: ['trackers'],
    }),
    validator(
      'query',
      type({
        transaction_id: 'string',
        'tracking_number?': 'string',
        'account_id?': type('string')
          .and(/^[2-9A-HJ-NP-Z]{13}$/)
          .narrow((data, ctx) => [...data].length === 13 || ctx.mustBe('exactly 13 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/shipping/trackers',
    describeRoute({
      summary: 'Add tracking information for PayPal transaction',
      description: 'Adds tracking information for a PayPal transaction.',
      operationId: 'trackers.post',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP 200 OK status code and a JSON response body that shows tracking information.',
          content: { 'application/json': { schema: resolver(TrackerIdentifierCollectionSchema) } },
        },
        default: {
          description: 'The error response.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/shipping/trackers/readwrite'] }],
      tags: ['trackers'],
    }),
    validator('json', TrackerCollectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/shipping/trackers/:id',
    describeRoute({
      summary: 'Show tracking information',
      description: 'Shows tracking information, by tracker ID, for a PayPal transaction.',
      operationId: 'trackers.get',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows tracking information.',
          content: { 'application/json': { schema: resolver(TrackerSchema) } },
        },
        default: {
          description: 'The error response.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [
        {
          Oauth2: [
            'https://uri.paypal.com/services/shipping/trackers/read',
            'https://uri.paypal.com/services/shipping/trackers/readwrite',
          ],
        },
      ],
      tags: ['trackers'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .and(/^[a-zA-Z0-9-_]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    ),
    validator(
      'query',
      type({
        'account_id?': type('string')
          .and(/^[2-9A-HJ-NP-Z]{13}$/)
          .narrow((data, ctx) => [...data].length === 13 || ctx.mustBe('exactly 13 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/shipping/trackers/:id',
    describeRoute({
      summary: 'Update or cancel tracking information for PayPal transaction',
      description:
        'Updates or cancels the tracking information for a PayPal transaction, by ID. To cancel tracking information, call this method and set the status to CANCELLED. For more information, see <a href="/docs/tracking/tracking-api/integrate/#link-updateorcanceltrackinginformation">Update or cancel tracking information</a>.',
      operationId: 'trackers.put',
      responses: {
        '204': {
          description:
            'A successful request returns the HTTP 204 OK status code with no JSON response body.',
        },
        default: {
          description: 'The error response.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/shipping/trackers/readwrite'] }],
      tags: ['trackers'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .and(/^[a-zA-Z0-9-_]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    ),
    validator('json', TrackerSchema),
    (c) => { throw new Error('Not implemented') },
  )
