import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
  validator('json', Schema.toStandardSchemaV1(SpecialEventSchema)),
  (c) => { throw new Error('Not implemented') },
)
