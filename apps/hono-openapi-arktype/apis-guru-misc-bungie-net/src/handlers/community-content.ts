import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({
                'DetailedErrorTrace?': 'string',
                'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                'ErrorStatus?': 'string',
                'Message?': 'string',
                'MessageData?': type({ '[string]': 'string' }),
                'Response?': ForumPostSearchResponseSchema,
                'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
              }),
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
    type({
      mediaFilter: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      page: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      sort: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
