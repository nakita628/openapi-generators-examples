import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { SaveMultipleReviewsRequestSchema } from '../components'

export const reviewsHandler = new Hono()
  .get(
    '/reviews',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a list of reviews.',
      operationId: 'GetalistofReviews',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'data?': type(
                    type({
                      'approved?': type('boolean').describe(
                        'If the review was approved (`true`) or not (`false`).',
                      ),
                      'id?': type('string').describe('Review ID.'),
                      'locale?': type('string | null').describe("Review's locale."),
                      'location?': type('string | null').describe("Review's origin location."),
                      'pastReviews?': type('string | null').describe(
                        'Past reviews of the same product.',
                      ),
                      'productId?': type('string').describe('Product ID.'),
                      'rating?': type('number').describe('Customer rating.'),
                      'reviewDateTime?': type('string').describe("Review's date and time."),
                      'reviewerName?': type('string').describe('Reviewer name.'),
                      'searchDate?': type('string').describe("Review's search date."),
                      'shopperId?': type('string').describe('Shopper email.'),
                      'sku?': type('string | null').describe('SKU ID.'),
                      'text?': type('string').describe("Review's text."),
                      'title?': type('string').describe("Review's title."),
                      'verifiedPurchaser?': type('boolean').describe(
                        'If the reviewer is a verified purchaser (`true`) or not (`false`).',
                      ),
                    }).describe("Review's information."),
                  )
                    .array()
                    .describe('Array of reviews.'),
                  'range?': type({
                    'from?': type('number').describe('Zero base starting record number.'),
                    'to?': type('number').describe('Zero base ending record number.'),
                    'total?': type('number').describe('Total number of reviews on the list.'),
                  }).describe("Range of the review's list."),
                }).describe(''),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get a list of Reviews',
      tags: ['Review'],
    }),
    validator(
      'query',
      type({
        search_term: 'string',
        from: 'string',
        to: 'string',
        order_by: 'string',
        status: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        product_id: 'string',
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reviews',
    describeRoute({
      deprecated: false,
      description: 'Creates multiple reviews.',
      operationId: 'SaveMultipleReviews',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                '8e1a5e11-c0c9-11ec-835d-0a591b8a3ec1',
                '9257c203-c0c9-11ec-835d-0e02dd207951',
              ],
              schema: resolver(
                type(type('string').describe('Review ID.')).array().describe('List of review IDs.'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create Multiple Reviews',
      tags: ['Review'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator('json', type(SaveMultipleReviewsRequestSchema).array().describe('')),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/reviews',
    describeRoute({
      deprecated: false,
      description: 'Deletes multiple reviews at once.',
      operationId: 'DeleteMultipleReviews',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type('boolean').describe('If the review was deleted (`true`) or not (`false`).'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Delete Multiple Reviews',
      tags: ['Review'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type(type('string').describe('Review ID.')).array().describe('Array of reviews IDs.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
