import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({
                iconfarm: z.number().exactOptional(),
                iconserver: z.number().exactOptional(),
                ispoolmoderated: z.boolean().exactOptional(),
                lang: z.string().exactOptional(),
                members: z.number().exactOptional(),
                name: z.string().exactOptional(),
                page: z.number().exactOptional(),
                pages: z.number().exactOptional(),
                per_page: z.number().exactOptional(),
                privacy: z.number().exactOptional(),
                topics: z.array(TopicSchema).exactOptional(),
                total: z.number().exactOptional(),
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
    z.object({
      api_key: z.string(),
      group_id: z
        .string()
        .regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)
        .exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
