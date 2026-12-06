import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  IdentityTypeSchema,
  LoggingRecordInSchema,
  TransactionIdSchema,
  StringSchema,
} from '../components'

export const appHandler = new Hono()
  .get('/app/api', (c) => { throw new Error('Not implemented') })
  .get(
    '/app/commit',
    sValidator(
      'query',
      type({
        'view_history?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'view_history_since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/app/cose_signatures_config', (c) => { throw new Error('Not implemented') })
  .get('/app/custom_auth', (c) => { throw new Error('Not implemented') })
  .get(
    '/app/log/blocking/private',
    sValidator(
      'query',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/app/log/blocking/private', sValidator('json', LoggingRecordInSchema), (c) => { throw new Error('Not implemented') })
  .post('/app/log/blocking/private/receipt', (c) => { throw new Error('Not implemented') })
  .post('/app/log/cose_signed_content', (c) => { throw new Error('Not implemented') })
  .get(
    '/app/log/private',
    sValidator(
      'query',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/app/log/private', sValidator('json', LoggingRecordInSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/app/log/private',
    sValidator(
      'query',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/app/log/private/admin_only', sValidator('json', LoggingRecordInSchema), (c) => { throw new Error('Not implemented') })
  .delete('/app/log/private/all', (c) => { throw new Error('Not implemented') })
  .post('/app/log/private/anonymous', sValidator('json', LoggingRecordInSchema), (c) => { throw new Error('Not implemented') })
  .post('/app/log/private/anonymous/v2', sValidator('json', LoggingRecordInSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/app/log/private/backup',
    sValidator(
      'query',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/private/committed',
    sValidator(
      'query',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/app/log/private/count', (c) => { throw new Error('Not implemented') })
  .get(
    '/app/log/private/historical',
    sValidator(
      'query',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/private/historical/handle',
    sValidator(
      'query',
      type({
        handle: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
        seqno: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/private/historical/sparse',
    sValidator(
      'query',
      type({
        seqnos: StringSchema,
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/private/historical_receipt',
    sValidator(
      'query',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/app/log/private/install_committed_index', (c) => { throw new Error('Not implemented') })
  .post(
    '/app/log/private/optional_commit',
    sValidator(
      'query',
      type({
        'wait_for_commit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', LoggingRecordInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/app/log/private/prefix_cert', sValidator('json', LoggingRecordInSchema), (c) => { throw new Error('Not implemented') })
  .post('/app/log/private/raw_text/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/app/log/private/uninstall_committed_index', (c) => { throw new Error('Not implemented') })
  .get(
    '/app/log/public',
    sValidator(
      'query',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/app/log/public', sValidator('json', LoggingRecordInSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/app/log/public',
    sValidator(
      'query',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/app/log/public/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/app/log/public/backup',
    sValidator(
      'query',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/public/cose_endorsements',
    sValidator('query', type({ 'identity_type?': IdentityTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/public/cose_receipt',
    sValidator('query', type({ 'identity_type?': IdentityTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/public/cose_signature',
    sValidator('query', type({ 'identity_type?': IdentityTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/app/log/public/count', (c) => { throw new Error('Not implemented') })
  .get(
    '/app/log/public/historical/range',
    sValidator(
      'query',
      type({
        'from_seqno?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
        'to_seqno?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/public/historical_receipt',
    sValidator(
      'query',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/app/log/public/trusted_keys', (c) => { throw new Error('Not implemented') })
  .get('/app/log/public/verify_cose_receipt', (c) => { throw new Error('Not implemented') })
  .get('/app/log/request_query', (c) => { throw new Error('Not implemented') })
  .post('/app/log/signed_statement', (c) => { throw new Error('Not implemented') })
  .get('/app/log/transparent_statement', (c) => { throw new Error('Not implemented') })
  .post('/app/multi_auth', (c) => { throw new Error('Not implemented') })
  .get(
    '/app/receipt',
    sValidator('query', type({ transaction_id: TransactionIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/receipt/cose',
    sValidator(
      'query',
      type({ transaction_id: TransactionIdSchema, 'identity_type?': IdentityTypeSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/app/tx', sValidator('query', type({ transaction_id: TransactionIdSchema })), (c) => { throw new Error('Not implemented') })
