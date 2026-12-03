import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({
                  iconfarm: v.number(),
                  iconserver: v.number(),
                  ispoolmoderated: v.boolean(),
                  lang: v.string(),
                  members: v.number(),
                  name: v.string(),
                  page: v.number(),
                  pages: v.number(),
                  per_page: v.number(),
                  privacy: v.number(),
                  topics: v.array(TopicSchema),
                  total: v.number(),
                }),
              ),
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
    v.object({
      api_key: v.string(),
      group_id: v.optional(v.pipe(v.string(), v.regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/))),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
