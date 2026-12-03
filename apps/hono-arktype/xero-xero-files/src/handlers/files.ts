import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { FileObjectSchema, UploadObjectSchema, AssociationSchema } from '../components'

export const filesHandler = new Hono()
  .get(
    '/Files',
    sValidator(
      'query',
      type({
        'pagesize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'sort?': "'Name' | 'Size' | 'CreatedDateUTC'",
        'direction?': "'ASC' | 'DESC'",
      }),
    ),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Files',
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('form', UploadObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Files/:FileId',
    sValidator('param', type({ FileId: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Files/:FileId',
    sValidator('param', type({ FileId: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', FileObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Files/:FileId',
    sValidator('param', type({ FileId: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Files/:FolderId',
    sValidator('param', type({ FolderId: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('form', UploadObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Files/:FileId/Content',
    sValidator('param', type({ FileId: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Files/:FileId/Associations',
    sValidator('param', type({ FileId: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Files/:FileId/Associations',
    sValidator('param', type({ FileId: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', AssociationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Files/:FileId/Associations/:ObjectId',
    sValidator('param', type({ FileId: 'string.uuid', ObjectId: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
