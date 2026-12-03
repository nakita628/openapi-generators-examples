import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            schema: resolver(
              z.object({ person: PersonSchema.exactOptional(), stat: StatSchema.exactOptional() }),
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
      user_id: z
        .string()
        .regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
