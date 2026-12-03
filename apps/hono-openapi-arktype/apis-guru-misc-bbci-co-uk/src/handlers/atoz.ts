import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { IblSchema } from '../components'

export const atozHandler = new Hono().get(
  '/atoz/:letter/programmes',
  describeRoute({
    description: 'Get the Programmes whose title begins with the given initial character.',
    operationId: 'Get_Programmes AtoZ search_',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(IblSchema) } },
        description: 'Default response',
      },
    },
    security: [],
    summary: 'Programmes by initial title character',
    tags: ['A to Z'],
  }),
  validator('param', type({ letter: type('string').and(/[a-z](0-9)/) })),
  validator(
    'query',
    type({
      rights: "'mobile' | 'tv' | 'web'",
      page: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      per_page: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      initial_child_count: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 4'),
      sort: "'title'",
      sort_direction: "'asc' | 'desc'",
      availability: "'all' | 'available'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
