import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TypesIdSchema, LogstashTypesPipelineSchema } from '../components'

export const logstashHandler = new Hono()
  .get(
    '/_logstash/pipeline/:id',
    sValidator(
      'param',
      v.object({
        id: v.union([
          TypesIdSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIdSchema),
          ),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_logstash/pipeline/:id',
    sValidator('param', v.object({ id: TypesIdSchema })),
    sValidator('json', LogstashTypesPipelineSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_logstash/pipeline/:id',
    sValidator('param', v.object({ id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_logstash/pipeline', (c) => { throw new Error('Not implemented') })
