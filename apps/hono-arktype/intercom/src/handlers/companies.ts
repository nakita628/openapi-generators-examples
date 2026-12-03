import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateOrUpdateCompanyRequestSchema,
  UpdateCompanyRequestSchema,
  IntercomVersionSchema,
  CompanySearchRequestSchema,
} from '../components'

export const companiesHandler = new Hono()
  .get(
    '/companies',
    sValidator(
      'query',
      type({
        'name?': 'string',
        'company_id?': 'string',
        'tag_id?': 'string',
        'segment_id?': 'string',
        'type?': "'user' | 'users'",
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 60'),
      }),
    ),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies',
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator('json', CreateOrUpdateCompanyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:company_id',
    sValidator('param', type({ company_id: 'string' })),
    sValidator(
      'query',
      type({
        'type?': "'user' | 'users'",
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 60'),
      }),
    ),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/companies/:company_id',
    sValidator('param', type({ company_id: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator('json', UpdateCompanyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/companies/:company_id',
    sValidator('param', type({ company_id: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:company_id/contacts',
    sValidator('param', type({ company_id: 'string' })),
    sValidator(
      'query',
      type({
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'starting_after?': 'string',
        'include_merge_history?': 'string',
      }),
    ),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:company_id/segments',
    sValidator('param', type({ company_id: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:company_id/notes',
    sValidator('param', type({ company_id: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'order?': "'asc' | 'desc'",
      }),
    ),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:company_id/notes',
    sValidator('param', type({ company_id: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator(
      'json',
      type({
        body: type('string').describe('The text of the note.'),
        'admin_id?': type('string').describe(
          'The unique identifier of the admin creating the note. If not provided, defaults to the admin associated with the access token.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/search',
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator('json', CompanySearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/list',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 60'),
        'order?': "'asc' | 'desc'",
      }),
    ),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/scroll',
    sValidator('query', type({ 'scroll_param?': 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
