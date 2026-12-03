import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { SetEurekaInfoRequestSchema } from '../components'

export const setEurekaInfoHandler = new Hono().post(
  '/set_eureka_info',
  describeRoute({
    deprecated: false,
    description:
      'This can set custom values to some options.\n\nOnly fields to be modified need to be sent, not all. The example has some modifiable fields.\n\nTODO: List all modifiable fields.\n\nSending non-existant fields will still return a 200 OK, but they are not saved.',
    operationId: 'SetEurekaInfo',
    responses: {
      '200': {
        content: {
          'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
        },
        description: '',
        headers: {},
      },
    },
    summary: 'Set Eureka Info',
    tags: ['Device Settings'],
  }),
  validator('json', Schema.toStandardSchemaV1(SetEurekaInfoRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
