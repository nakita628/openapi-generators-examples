import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchTrackerCollectionSchema)),
            },
          },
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/shipping/trackers/readwrite'] }],
      tags: ['trackers-batch'],
    }),
    validator('json', Schema.toStandardSchemaV1(TrackerCollectionSchema)),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TrackerSchema)) },
          },
        },
        default: {
          description: 'The error response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.String,
          tracking_number: Schema.optionalKey(Schema.String),
          account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[2-9A-HJ-NP-Z]{13}$/),
              Schema.makeFilter((input) => [...input].length === 13, {
                expected: 'a string of 13 characters',
              }),
            ),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TrackerIdentifierCollectionSchema)),
            },
          },
        },
        default: {
          description: 'The error response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/shipping/trackers/readwrite'] }],
      tags: ['trackers'],
    }),
    validator('json', Schema.toStandardSchemaV1(TrackerCollectionSchema)),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TrackerSchema)) },
          },
        },
        default: {
          description: 'The error response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9-_]*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[2-9A-HJ-NP-Z]{13}$/),
              Schema.makeFilter((input) => [...input].length === 13, {
                expected: 'a string of 13 characters',
              }),
            ),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/shipping/trackers/readwrite'] }],
      tags: ['trackers'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9-_]*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TrackerSchema)),
    (c) => { throw new Error('Not implemented') },
  )
