import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        view_history: z.stringbool().exactOptional(),
        view_history_since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(18446744073709552000),
          )
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(18446744073709552000),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(18446744073709552000),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/app/log/private', sValidator('json', LoggingRecordInSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/app/log/private',
    sValidator(
      'query',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(18446744073709552000),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(18446744073709552000),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/private/committed',
    sValidator(
      'query',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(18446744073709552000),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/app/log/private/count', (c) => { throw new Error('Not implemented') })
  .get(
    '/app/log/private/historical',
    sValidator(
      'query',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(18446744073709552000),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/private/historical/handle',
    sValidator(
      'query',
      z.object({
        handle: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(18446744073709552000),
        ),
        seqno: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(18446744073709552000),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/private/historical/sparse',
    sValidator(
      'query',
      z.object({
        seqnos: StringSchema,
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(18446744073709552000),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/private/historical_receipt',
    sValidator(
      'query',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(18446744073709552000),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/app/log/private/install_committed_index', (c) => { throw new Error('Not implemented') })
  .post(
    '/app/log/private/optional_commit',
    sValidator('query', z.object({ wait_for_commit: z.stringbool().exactOptional() })),
    sValidator('json', LoggingRecordInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/app/log/private/prefix_cert', sValidator('json', LoggingRecordInSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/app/log/private/raw_text/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/app/log/private/uninstall_committed_index', (c) => { throw new Error('Not implemented') })
  .get(
    '/app/log/public',
    sValidator(
      'query',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(18446744073709552000),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/app/log/public', sValidator('json', LoggingRecordInSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/app/log/public',
    sValidator(
      'query',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(18446744073709552000),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/app/log/public/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/app/log/public/backup',
    sValidator(
      'query',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(18446744073709552000),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/public/cose_endorsements',
    sValidator('query', z.object({ identity_type: IdentityTypeSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/public/cose_receipt',
    sValidator('query', z.object({ identity_type: IdentityTypeSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/public/cose_signature',
    sValidator('query', z.object({ identity_type: IdentityTypeSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/app/log/public/count', (c) => { throw new Error('Not implemented') })
  .get(
    '/app/log/public/historical/range',
    sValidator(
      'query',
      z.object({
        from_seqno: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(18446744073709552000),
          )
          .exactOptional(),
        to_seqno: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(18446744073709552000),
          )
          .exactOptional(),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(18446744073709552000),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/public/historical_receipt',
    sValidator(
      'query',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(18446744073709552000),
        ),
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
    sValidator('query', z.object({ transaction_id: TransactionIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/receipt/cose',
    sValidator(
      'query',
      z.object({
        transaction_id: TransactionIdSchema,
        identity_type: IdentityTypeSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/app/tx', sValidator('query', z.object({ transaction_id: TransactionIdSchema })), (c) => { throw new Error('Not implemented') })
