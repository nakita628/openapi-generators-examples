import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
            schema: resolver(type({ 'group?': GroupSchema, 'stat?': StatSchema })),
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
      'group_path_alias?': 'string',
      'lang?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
