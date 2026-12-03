import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ProducerRecordListSchema, ProducerRecordToPartitionListSchema } from '../components'

export const topicsHandler = new Hono()
  .get('/topics', (c) => { throw new Error('Not implemented') })
  .get('/topics/:topicname', sValidator('param', v.object({ topicname: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/topics/:topicname',
    sValidator('param', v.object({ topicname: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          async: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('json', ProducerRecordListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/topics/:topicname/partitions',
    sValidator('param', v.object({ topicname: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/topics/:topicname/partitions/:partitionid',
    sValidator(
      'param',
      v.object({
        topicname: v.string(),
        partitionid: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/topics/:topicname/partitions/:partitionid',
    sValidator(
      'param',
      v.object({
        topicname: v.string(),
        partitionid: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          async: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('json', ProducerRecordToPartitionListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/topics/:topicname/partitions/:partitionid/offsets',
    sValidator(
      'param',
      v.object({
        topicname: v.string(),
        partitionid: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
