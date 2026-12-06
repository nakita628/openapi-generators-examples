import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          view_history: v.pipe(
            v.string(),
            v.metadata({ type: 'boolean' }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
          view_history_since: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 18446744073709552000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(18446744073709552000),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/app/cose_signatures_config', (c) => { throw new Error('Not implemented') })
  .get('/app/custom_auth', (c) => { throw new Error('Not implemented') })
  .get(
    '/app/log/blocking/private',
    sValidator(
      'query',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 18446744073709552000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(18446744073709552000),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 18446744073709552000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(18446744073709552000),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 18446744073709552000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(18446744073709552000),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 18446744073709552000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(18446744073709552000),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/private/committed',
    sValidator(
      'query',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 18446744073709552000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(18446744073709552000),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 18446744073709552000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(18446744073709552000),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/private/historical/handle',
    sValidator(
      'query',
      v.object({
        handle: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 18446744073709552000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(18446744073709552000),
        ),
        seqno: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 18446744073709552000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(18446744073709552000),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/private/historical/sparse',
    sValidator(
      'query',
      v.object({
        seqnos: StringSchema,
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 18446744073709552000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(18446744073709552000),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/private/historical_receipt',
    sValidator(
      'query',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 18446744073709552000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(18446744073709552000),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/app/log/private/install_committed_index', (c) => { throw new Error('Not implemented') })
  .post(
    '/app/log/private/optional_commit',
    sValidator(
      'query',
      v.partial(
        v.object({
          wait_for_commit: v.pipe(
            v.string(),
            v.metadata({ type: 'boolean' }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', LoggingRecordInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/app/log/private/prefix_cert', sValidator('json', LoggingRecordInSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/app/log/private/raw_text/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/app/log/private/uninstall_committed_index', (c) => { throw new Error('Not implemented') })
  .get(
    '/app/log/public',
    sValidator(
      'query',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 18446744073709552000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(18446744073709552000),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 18446744073709552000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(18446744073709552000),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 18446744073709552000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(18446744073709552000),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/public/cose_endorsements',
    sValidator('query', v.partial(v.object({ identity_type: IdentityTypeSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/public/cose_receipt',
    sValidator('query', v.partial(v.object({ identity_type: IdentityTypeSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/public/cose_signature',
    sValidator('query', v.partial(v.object({ identity_type: IdentityTypeSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/app/log/public/count', (c) => { throw new Error('Not implemented') })
  .get(
    '/app/log/public/historical/range',
    sValidator(
      'query',
      v.object({
        from_seqno: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 18446744073709552000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(18446744073709552000),
          ),
        ),
        to_seqno: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 18446744073709552000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(18446744073709552000),
          ),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 18446744073709552000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(18446744073709552000),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/public/historical_receipt',
    sValidator(
      'query',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 18446744073709552000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(18446744073709552000),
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
    sValidator('query', v.object({ transaction_id: TransactionIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/receipt/cose',
    sValidator(
      'query',
      v.object({
        transaction_id: TransactionIdSchema,
        identity_type: v.optional(IdentityTypeSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/app/tx', sValidator('query', v.object({ transaction_id: TransactionIdSchema })), (c) => { throw new Error('Not implemented') })
