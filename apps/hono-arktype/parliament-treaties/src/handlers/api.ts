import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { HouseSchema, ParliamentaryProcessSchema, SeriesMembershipTypeSchema } from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/BusinessItem/:id',
    sValidator(
      'param',
      type({ id: type('string | null').describe('Business item with the ID specified') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/GovernmentOrganisation', (c) => { throw new Error('Not implemented') })
  .get('/api/SeriesMembership', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/Treaty',
    sValidator(
      'query',
      type({
        'SearchText?': type('string | null').describe(
          'Treaties which contains the search text specified',
        ),
        'GovernmentOrganisationId?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to(
                'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
              ),
          )
            .or('null')
            .describe('Treaties with the government organisation id specified'),
        ),
        'Series?': SeriesMembershipTypeSchema,
        'ParliamentaryProcess?': ParliamentaryProcessSchema,
        'DebateScheduled?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Treaties which contain a scheduled debate'),
        ),
        'MotionToNotRatify?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Treaties which contain a motion to not ratify'),
        ),
        'RecommendedNotRatify?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Treaties which are recommended to not ratify'),
        ),
        'House?': HouseSchema,
        'Skip?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
          )
          .describe('The number of records to skip from the first, default is 0'),
        'Take?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
          )
          .describe('The number of records to return, default is 20'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Treaty/:id',
    sValidator('param', type({ id: type('string | null').describe('Treaty with ID specified') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Treaty/:id/BusinessItems',
    sValidator(
      'param',
      type({
        id: type('string | null').describe(
          'Business items belonging to treaty with the ID specified',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
