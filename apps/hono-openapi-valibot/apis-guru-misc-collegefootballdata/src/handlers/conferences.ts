import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
import { ConferenceSchema } from '../components'

export const conferencesHandler = new Hono().get(
  '/conferences',
  describeRoute({
    description: 'Get conference list',
    operationId: 'getConferences',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(v.array(ConferenceSchema)) } },
        description: 'successful operation',
      },
      '400': { description: 'error' },
    },
    summary: 'Conferences',
    tags: ['conferences'],
  }),
  (c) => { throw new Error('Not implemented') },
)
