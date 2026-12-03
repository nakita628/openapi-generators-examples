import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { OrgClassificationSchema, PersonIncludeSchema } from '../components'

export const peopleHandler = new Hono().get(
  '/people',
  sValidator(
    'query',
    type({
      'jurisdiction?': type('string').describe('Filter by jurisdiction name or id.'),
      'name?': type('string').describe('Filter by name, case-insensitive match.'),
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe('Filter by id, can be specified multiple times for multiple people.'),
      'org_classification?': OrgClassificationSchema.describe('Filter by current role.'),
      'district?': type('string').describe('Filter by district name.'),
      'include?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(PersonIncludeSchema).array(),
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
