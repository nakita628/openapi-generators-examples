import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { GroupSchema, StatSchema } from '../components'

export const restMethodFlickrGroupsGetInfoHandler = new Hono().get(
  '/rest?method=flickr.groups.getInfo',
  describeRoute({
    description: 'Get information about a group',
    operationId: 'getGroupByID',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(v.partial(v.object({ group: GroupSchema, stat: StatSchema }))),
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
      group_path_alias: v.optional(v.string()),
      lang: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
