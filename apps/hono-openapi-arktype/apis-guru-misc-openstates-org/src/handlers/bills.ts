import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  BillSchema,
  BillIncludeSchema,
  BillListSchema,
  BillSortOptionSchema,
  HTTPValidationErrorSchema,
} from '../components'

export const billsHandler = new Hono()
  .get(
    '/bills',
    describeRoute({
      description:
        'Search for bills matching given criteria.\n\nMust either specify a jurisdiction or a full text query (q).  Additional parameters will\nfuther restrict bills returned.',
      operationId: 'bills_search_bills_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BillListSchema) } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Bills Search',
      tags: ['bills'],
    }),
    validator(
      'query',
      type({
        'jurisdiction?': type('string').describe('Filter by jurisdiction name or ID.'),
        'session?': type('string').describe('Filter by session identifier.'),
        'chamber?': type('string').describe('Filter by chamber of origination.'),
        'identifier?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe('Filter to only include bills with this identifier.'),
        'classification?': type('string').describe(
          'Filter by classification, e.g. bill or resolution',
        ),
        'subject?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe('Filter by one or more subjects.'),
        'updated_since?': type('string').describe(
          'Filter to only include bills with updates since a given date.',
        ),
        'created_since?': type('string').describe(
          'Filter to only include bills created since a given date.',
        ),
        'action_since?': type('string').describe(
          'Filter to only include bills with an action since a given date.',
        ),
        'sort?': BillSortOptionSchema.describe('Desired sort order for bill results.'),
        'sponsor?': type('string').describe(
          'Filter to only include bills sponsored by a given name or person ID.',
        ),
        'sponsor_classification?': type('string').describe(
          'Filter matched sponsors to only include particular types of sponsorships.',
        ),
        'q?': type('string').describe('Filter by full text search term.'),
        'include?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(BillIncludeSchema).array(),
          )
          .describe('Additional information to include in response.'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'apikey?': 'string',
      }),
    ),
    validator('header', type({ 'x-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bills/ocd-bill/:openstates_bill_id',
    describeRoute({
      description: 'Obtain bill information by internal ID in the format ocd-bill/*uuid*.',
      operationId: 'bill_detail_by_id_bills_ocd_bill__openstates_bill_id__get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BillSchema) } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Bill Detail By Id',
      tags: ['bills'],
    }),
    validator('param', type({ openstates_bill_id: 'string' })),
    validator(
      'query',
      type({
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(BillIncludeSchema).array(),
        ),
        'apikey?': 'string',
      }),
    ),
    validator('header', type({ 'x-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bills/:jurisdiction/:session/:bill_id',
    describeRoute({
      description: 'Obtain bill information based on (state, session, bill_id).',
      operationId: 'bill_detail_bills__jurisdiction___session___bill_id__get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BillSchema) } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Bill Detail',
      tags: ['bills'],
    }),
    validator('param', type({ jurisdiction: 'string', session: 'string', bill_id: 'string' })),
    validator(
      'query',
      type({
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(BillIncludeSchema).array(),
        ),
        'apikey?': 'string',
      }),
    ),
    validator('header', type({ 'x-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
