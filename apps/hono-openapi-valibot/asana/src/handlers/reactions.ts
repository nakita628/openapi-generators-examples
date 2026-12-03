import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({ data: v.array(ReactionCompactSchema), next_page: NextPageSchema }),
              ),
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
    v.object({
      opt_pretty: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      offset: v.optional(v.string()),
      target: v.string(),
      emoji_base: v.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
