import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            schema: resolver(v.partial(v.object({ person: PersonSchema, stat: StatSchema }))),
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
      user_id: v.optional(v.pipe(v.string(), v.regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/))),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
