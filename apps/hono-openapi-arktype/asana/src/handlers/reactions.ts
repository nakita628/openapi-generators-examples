import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NextPageSchema,
  ReactionCompactSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
} from '../components'

export const reactionsHandler = new Hono().get(
  '/reactions',
  describeRoute({
    summary: 'Get reactions with an emoji base on an object.',
    description: 'Returns the reactions with a specified emoji base character on the object.',
    operationId: 'getReactionsOnObject',
    tags: ['Reactions'],
    responses: {
      '200': {
        description: "Successfully retrieved the specified object's reactions.",
        content: {
          'application/json': {
            schema: resolver(
              type({ 'data?': type(ReactionCompactSchema).array(), 'next_page?': NextPageSchema }),
            ),
          },
        },
      },
      '400': BadRequestResponse,
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '404': NotFoundResponse,
      '500': InternalServerErrorResponse,
    },
    security: [{ personalAccessToken: [] }, { oauth2: [] }],
  }),
  validator(
    'query',
    type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      target: 'string',
      emoji_base: 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
