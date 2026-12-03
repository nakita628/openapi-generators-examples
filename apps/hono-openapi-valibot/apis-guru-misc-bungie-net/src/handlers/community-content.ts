import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ForumPostSearchResponseSchema } from '../components'

export const communityContentHandler = new Hono().get(
  '/CommunityContent/Get/:sort/:mediaFilter/:page/',
  describeRoute({
    deprecated: false,
    description: 'Returns community content.',
    operationId: 'CommunityContent.GetCommunityContent',
    responses: {
      '200': {
        content: {
          '*/*': {
            schema: resolver(
              v.partial(
                v.object({
                  DetailedErrorTrace: v.string(),
                  ErrorCode: v.pipe(
                    v.number(),
                    v.integer(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  ErrorStatus: v.string(),
                  Message: v.string(),
                  MessageData: v.record(v.string(), v.string()),
                  Response: ForumPostSearchResponseSchema,
                  ThrottleSeconds: v.pipe(
                    v.number(),
                    v.integer(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                }),
              ),
            ),
          },
        },
        description:
          'Look at the Response property for more information about the nature of this response',
      },
    },
    tags: ['CommunityContent'],
  }),
  validator(
    'param',
    v.object({
      mediaFilter: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sort: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
