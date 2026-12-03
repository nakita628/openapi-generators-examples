import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            schema: resolver(
              z.object({ group: GroupSchema.exactOptional(), stat: StatSchema.exactOptional() }),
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
      group_path_alias: z.string().exactOptional(),
      lang: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
