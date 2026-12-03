import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TypesIdSchema, TypesIdsSchema, LogstashTypesPipelineSchema } from '../components'

export const logstashHandler = new Hono()
  .get(
    '/_logstash/pipeline/:id',
    tbValidator('param', Type.Object({ id: TypesIdsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_logstash/pipeline/:id',
    tbValidator('param', Type.Object({ id: TypesIdSchema })),
    tbValidator('json', LogstashTypesPipelineSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_logstash/pipeline/:id',
    tbValidator('param', Type.Object({ id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_logstash/pipeline', (c) => { throw new Error('Not implemented') })
