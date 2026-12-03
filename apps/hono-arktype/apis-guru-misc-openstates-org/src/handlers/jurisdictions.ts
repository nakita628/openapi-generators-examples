import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { JurisdictionClassificationSchema, JurisdictionIncludeSchema } from '../components'

export const jurisdictionsHandler = new Hono()
  .get(
    '/jurisdictions',
    sValidator(
      'query',
      type({
        'classification?': JurisdictionClassificationSchema.describe(
          'Filter returned jurisdictions by type.',
        ),
        'include?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(JurisdictionIncludeSchema).array(),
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
    '/jurisdictions/:jurisdiction_id',
    sValidator('param', type({ jurisdiction_id: 'string' })),
    sValidator(
      'query',
      type({
        'include?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(JurisdictionIncludeSchema).array(),
          )
          .describe('Additional includes for the Jurisdiction response.'),
        'apikey?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
