import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { PersonDetailsSchema, CreditCastSchema, CreditCrewSchema } from '../components'

export const personHandler = new Hono()
  .get(
    '/person/:personId',
    describeRoute({
      summary: 'Get person details',
      description: 'Returns person details based on provided personId in a JSON object.',
      tags: ['person'],
      responses: {
        '200': {
          description: 'Returned person',
          content: { 'application/json': { schema: resolver(PersonDetailsSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        personId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    validator('query', type({ 'language?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/person/:personId/combined_credits',
    describeRoute({
      summary: 'Get combined credits',
      description:
        "Returns the person's combined credits based on the provided personId in a JSON object.",
      tags: ['person'],
      responses: {
        '200': {
          description: 'Returned combined credits',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'cast?': type(CreditCastSchema).array(),
                  'crew?': type(CreditCrewSchema).array(),
                  'id?': 'number',
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        personId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    validator('query', type({ 'language?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
