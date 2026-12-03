import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { MuseumHoursSchema, BadRequestResponse, NotFoundResponse } from '../components'

export const museumHoursHandler = new Hono().get(
  '/museum-hours',
  describeRoute({
    summary: 'Get museum hours',
    description: 'Get upcoming museum operating hours.',
    operationId: 'getMuseumHours',
    tags: ['Operations'],
    responses: {
      '200': {
        description: 'Success.',
        content: {
          'application/json': {
            schema: resolver(MuseumHoursSchema),
            examples: {
              default_example: { $ref: '#/components/examples/GetMuseumHoursResponseExample' },
            },
          },
        },
      },
      '400': BadRequestResponse,
      '404': NotFoundResponse,
    },
  }),
  validator(
    'query',
    type({
      'startDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 30'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
