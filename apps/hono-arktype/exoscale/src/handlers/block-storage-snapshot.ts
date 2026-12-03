import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { LabelsSchema } from '../components'

export const blockStorageSnapshotHandler = new Hono()
  .get('/block-storage-snapshot/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/block-storage-snapshot/:id',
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
          .describe('Snapshot name'),
        'labels?': type(LabelsSchema).or('null').describe('Resource labels'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/block-storage-snapshot/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/block-storage-snapshot', (c) => { throw new Error('Not implemented') })
