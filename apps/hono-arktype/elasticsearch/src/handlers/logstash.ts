import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TypesIdSchema, LogstashTypesPipelineSchema } from '../components'

export const logstashHandler = new Hono()
  .get(
    '/_logstash/pipeline/:id',
    sValidator(
      'param',
      type({
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesIdSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesIdSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_logstash/pipeline/:id',
    sValidator('param', type({ id: TypesIdSchema })),
    sValidator('json', LogstashTypesPipelineSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/_logstash/pipeline/:id', sValidator('param', type({ id: TypesIdSchema })), (c) => { throw new Error('Not implemented') })
  .get('/_logstash/pipeline', (c) => { throw new Error('Not implemented') })
