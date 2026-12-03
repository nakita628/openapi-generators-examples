import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ProducerRecordListSchema, ProducerRecordToPartitionListSchema } from '../components'

export const topicsHandler = new Hono()
  .get('/topics', (c) => { throw new Error('Not implemented') })
  .get('/topics/:topicname', sValidator('param', type({ topicname: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/topics/:topicname',
    sValidator('param', type({ topicname: 'string' })),
    sValidator(
      'query',
      type({
        'async?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', ProducerRecordListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/topics/:topicname/partitions',
    sValidator('param', type({ topicname: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/topics/:topicname/partitions/:partitionid',
    sValidator(
      'param',
      type({
        topicname: 'string',
        partitionid: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/topics/:topicname/partitions/:partitionid',
    sValidator(
      'param',
      type({
        topicname: 'string',
        partitionid: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    sValidator(
      'query',
      type({
        'async?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', ProducerRecordToPartitionListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/topics/:topicname/partitions/:partitionid/offsets',
    sValidator(
      'param',
      type({
        topicname: 'string',
        partitionid: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
