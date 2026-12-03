import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { PersonSchema, StatSchema } from '../components'

export const restMethodFlickrPeopleGetInfoHandler = new Hono().get(
  '/rest?method=flickr.people.getInfo',
  describeRoute({
    description: 'Returns a person',
    operationId: 'getPersonByID',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(type({ 'person?': PersonSchema, 'stat?': StatSchema })),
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
      'user_id?': type('string').and(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
