import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ProducerRecordListSchema, ProducerRecordToPartitionListSchema } from '../components'

export const topicsHandler = new Hono()
  .get('/topics', (c) => { throw new Error('Not implemented') })
  .get('/topics/:topicname', sValidator('param', z.object({ topicname: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/topics/:topicname',
    sValidator('param', z.object({ topicname: z.string() })),
    sValidator('query', z.object({ async: z.stringbool().exactOptional() })),
    sValidator('json', ProducerRecordListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/topics/:topicname/partitions',
    sValidator('param', z.object({ topicname: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/topics/:topicname/partitions/:partitionid',
    sValidator(
      'param',
      z.object({
        topicname: z.string(),
        partitionid: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/topics/:topicname/partitions/:partitionid',
    sValidator(
      'param',
      z.object({
        topicname: z.string(),
        partitionid: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
      }),
    ),
    sValidator('query', z.object({ async: z.stringbool().exactOptional() })),
    sValidator('json', ProducerRecordToPartitionListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/topics/:topicname/partitions/:partitionid/offsets',
    sValidator(
      'param',
      z.object({
        topicname: z.string(),
        partitionid: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
