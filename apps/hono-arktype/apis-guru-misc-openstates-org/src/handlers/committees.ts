import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CommitteeClassificationSchema,
  CommitteeIncludeSchema,
  OrgClassificationSchema,
} from '../components'

export const committeesHandler = new Hono()
  .get(
    '/committees',
    sValidator(
      'query',
      type({
        'jurisdiction?': type('string').describe('Filter by jurisdiction name or ID.'),
        'classification?': CommitteeClassificationSchema,
        'parent?': type('string').describe('ocd-organization ID of parent committee.'),
        'chamber?': OrgClassificationSchema.describe(
          'Chamber of committee, generally upper or lower.',
        ),
        'include?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(CommitteeIncludeSchema).array(),
          )
          .describe('Additional includes for the Committee response.'),
        'apikey?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committees/:committee_id',
    sValidator('param', type({ committee_id: 'string' })),
    sValidator(
      'query',
      type({
        'include?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(CommitteeIncludeSchema).array(),
          )
          .describe('Additional includes for the Committee response.'),
        'apikey?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
