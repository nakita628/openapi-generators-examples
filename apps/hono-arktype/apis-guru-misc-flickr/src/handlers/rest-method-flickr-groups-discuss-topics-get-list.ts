import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const restMethodFlickrGroupsDiscussTopicsGetListHandler = new Hono().get(
  '/rest?method=flickr.groups.discuss.topics.getList',
  sValidator(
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
