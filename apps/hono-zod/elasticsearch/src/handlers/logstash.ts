import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TypesIdSchema, LogstashTypesPipelineSchema } from '../components'

export const logstashHandler = new Hono()
  .get(
    '/_logstash/pipeline/:id',
    sValidator(
      'param',
      z.object({
        id: z.union([
          TypesIdSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIdSchema),
          ),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_logstash/pipeline/:id',
    sValidator('param', z.object({ id: TypesIdSchema })),
    sValidator('json', LogstashTypesPipelineSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_logstash/pipeline/:id',
    sValidator('param', z.object({ id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_logstash/pipeline', (c) => { throw new Error('Not implemented') })
