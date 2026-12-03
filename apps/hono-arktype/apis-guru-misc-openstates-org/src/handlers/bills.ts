import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { BillIncludeSchema, BillSortOptionSchema } from '../components'

export const billsHandler = new Hono()
  .get(
    '/bills',
    sValidator(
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
    sValidator('header', type({ 'x-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bills/ocd-bill/:openstates_bill_id',
    sValidator('param', type({ openstates_bill_id: 'string' })),
    sValidator(
      'query',
      type({
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(BillIncludeSchema).array(),
        ),
        'apikey?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bills/:jurisdiction/:session/:bill_id',
    sValidator('param', type({ jurisdiction: 'string', session: 'string', bill_id: 'string' })),
    sValidator(
      'query',
      type({
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(BillIncludeSchema).array(),
        ),
        'apikey?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
