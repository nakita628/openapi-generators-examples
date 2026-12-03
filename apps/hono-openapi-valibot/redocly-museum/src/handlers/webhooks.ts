import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { SpecialEventSchema } from '../components'

export const webhooksHandler = new Hono().post(
  '/publishNewEvent',
  describeRoute({
    summary: 'New special event added',
    description: 'Publish details of a new or updated event.',
    operationId: 'publishNewEvent',
    tags: ['Events'],
    responses: { '202': { description: 'Data accepted.' } },
  }),
  validator('json', SpecialEventSchema),
  (c) => { throw new Error('Not implemented') },
)
