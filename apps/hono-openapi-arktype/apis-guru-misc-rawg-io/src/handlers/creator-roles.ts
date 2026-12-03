import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { PositionSchema } from '../components'

export const creatorRolesHandler = new Hono().get(
  '/creator-roles',
  describeRoute({
    description: '',
    operationId: 'creator-roles_list',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                count: 'number.integer',
                'next?': 'string.url | null',
                'previous?': 'string.url | null',
                results: type(PositionSchema).array(),
              }),
            ),
          },
        },
        description: '',
      },
    },
    summary: 'Get a list of creator positions (jobs).',
    tags: ['creator-roles'],
  }),
  validator(
    'query',
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
