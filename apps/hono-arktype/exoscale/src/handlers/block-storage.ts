import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { BlockStorageSnapshotRefSchema, InstanceRefSchema, LabelsSchema } from '../components'

export const blockStorageHandler = new Hono()
  .put(
    '/block-storage/:id:attach',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        instance: InstanceRefSchema.describe(
          'Instance to attach to, this can only be done if the volume is not currently attached',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/block-storage/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/block-storage/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('Volume name'),
        'labels?': type(LabelsSchema).or('null').describe('Resource labels'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/block-storage/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/block-storage/:id:create-snapshot',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Snapshot name'),
        'labels?': LabelsSchema.describe('Resource labels'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/block-storage/:id:resize-volume',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        size: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
          .describe('Volume size in GiB'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/block-storage/:id:detach', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get('/block-storage', sValidator('query', type({ 'instance-id?': 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/block-storage',
    sValidator(
      'json',
      type({
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Volume name'),
        'size?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            'Volume size in GiB.\n                            When a snapshot ID is supplied, this defaults to the size of the source volume, but can be set to a larger value.',
          ),
        'labels?': LabelsSchema.describe('Resource labels'),
        'block-storage-snapshot?': BlockStorageSnapshotRefSchema.describe('Block storage snapshot'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
