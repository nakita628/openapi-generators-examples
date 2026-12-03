import { Elysia, t } from 'elysia'
import { OptIn1Schema, SetEurekaInfoRequestSchema, Settings1Schema } from '../../components/schemas'
import { SetEurekaInfoModel } from './model'

export const setEurekaInfo = new Elysia()
  .model({
    OptIn1: OptIn1Schema,
    SetEurekaInfoRequest: SetEurekaInfoRequestSchema,
    Settings1: Settings1Schema,
  })
  .post('/set_eureka_info', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SetEurekaInfoRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Device Settings'],
      summary: 'Set Eureka Info',
      description:
        'This can set custom values to some options.\n\nOnly fields to be modified need to be sent, not all. The example has some modifiable fields.\n\nTODO: List all modifiable fields.\n\nSending non-existant fields will still return a 200 OK, but they are not saved.',
      operationId: 'SetEurekaInfo',
    },
  })
