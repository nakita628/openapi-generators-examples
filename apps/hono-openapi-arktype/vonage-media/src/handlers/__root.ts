import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { MediaSchema } from '../components'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    description:
      'Retrieve information about multiple media items with the ability to search and paginate.',
    operationId: 'list-and-search-media-items',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                '_embedded?': type({ 'media?': type(MediaSchema).array() }).describe(
                  'A collection of media items. See [retrieve a media item](#retrieve-a-media-item) for a description of the returned fields',
                ),
                '_links?': type({
                  'first?': type({ 'href?': 'string' }),
                  'last?': type({ 'href?': 'string' }),
                  'self?': type({ 'href?': 'string' }),
                }),
                'count?': type('number.integer').describe(
                  'The total number of records returned by your request.',
                ),
                'page_index?': type('number.integer').describe(
                  'The `page_index` used in your request.',
                ),
                'page_size?': type('number.integer').describe(
                  'The amount of records returned in this response.',
                ),
              }),
            ),
          },
        },
        description: 'Successfully retrieved',
      },
    },
    summary: 'List and search media items',
  }),
  validator(
    'query',
    type({
      'order?': "'ascending' | 'descending'",
      'page_index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'start_time?': 'string',
      'end_time?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
