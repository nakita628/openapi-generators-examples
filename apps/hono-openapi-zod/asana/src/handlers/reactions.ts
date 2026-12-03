import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({
                data: z.array(ReactionCompactSchema).exactOptional(),
                next_page: NextPageSchema.exactOptional(),
              }),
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
    z.object({
      opt_pretty: z.stringbool().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      offset: z.string().exactOptional(),
      target: z.string(),
      emoji_base: z.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
