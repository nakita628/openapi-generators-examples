import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { TopicSchema } from '../components'

export const restMethodFlickrGroupsDiscussTopicsGetListHandler = new Hono().get(
  '/rest?method=flickr.groups.discuss.topics.getList',
  describeRoute({
    description: 'Get a list of discussion topics in a group.',
    operationId: 'getGroupDiscussionsByID',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'iconfarm?': 'number',
                'iconserver?': 'number',
                'ispoolmoderated?': 'boolean',
                'lang?': 'string',
                'members?': 'number',
                'name?': 'string',
                'page?': 'number',
                'pages?': 'number',
                'per_page?': 'number',
                'privacy?': 'number',
                'topics?': type(TopicSchema).array(),
                'total?': 'number',
              }),
            ),
          },
        },
        description: 'OK',
      },
    },
    tags: ['Public'],
  }),
  validator(
    'query',
    type({
      api_key: 'string',
      'group_id?': type('string').and(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
