import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        view_history: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        view_history_since: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 18446744073709552000,
              () => 'must be <= 18446744073709552000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/app/cose_signatures_config', (c) => { throw new Error('Not implemented') })
  .get('/app/custom_auth', (c) => { throw new Error('Not implemented') })
  .get(
    '/app/log/blocking/private',
    tbValidator(
      'query',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
            (value) => Number(value) <= 18446744073709552000,
            () => 'must be <= 18446744073709552000',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/app/log/blocking/private', tbValidator('json', LoggingRecordInSchema), (c) => { throw new Error('Not implemented') })
  .post('/app/log/blocking/private/receipt', (c) => { throw new Error('Not implemented') })
  .post('/app/log/cose_signed_content', (c) => { throw new Error('Not implemented') })
  .get(
    '/app/log/private',
    tbValidator(
      'query',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
            (value) => Number(value) <= 18446744073709552000,
            () => 'must be <= 18446744073709552000',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/app/log/private', tbValidator('json', LoggingRecordInSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/app/log/private',
    tbValidator(
      'query',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
            (value) => Number(value) <= 18446744073709552000,
            () => 'must be <= 18446744073709552000',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/app/log/private/admin_only', tbValidator('json', LoggingRecordInSchema), (c) => { throw new Error('Not implemented') })
  .delete('/app/log/private/all', (c) => { throw new Error('Not implemented') })
  .post('/app/log/private/anonymous', tbValidator('json', LoggingRecordInSchema), (c) => { throw new Error('Not implemented') })
  .post('/app/log/private/anonymous/v2', tbValidator('json', LoggingRecordInSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/app/log/private/backup',
    tbValidator(
      'query',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
            (value) => Number(value) <= 18446744073709552000,
            () => 'must be <= 18446744073709552000',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/private/committed',
    tbValidator(
      'query',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
            (value) => Number(value) <= 18446744073709552000,
            () => 'must be <= 18446744073709552000',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/app/log/private/count', (c) => { throw new Error('Not implemented') })
  .get(
    '/app/log/private/historical',
    tbValidator(
      'query',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
            (value) => Number(value) <= 18446744073709552000,
            () => 'must be <= 18446744073709552000',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/private/historical/handle',
    tbValidator(
      'query',
      Type.Object({
        handle: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
            (value) => Number(value) <= 18446744073709552000,
            () => 'must be <= 18446744073709552000',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        seqno: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
            (value) => Number(value) <= 18446744073709552000,
            () => 'must be <= 18446744073709552000',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/private/historical/sparse',
    tbValidator(
      'query',
      Type.Object({
        seqnos: StringSchema,
        id: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
            (value) => Number(value) <= 18446744073709552000,
            () => 'must be <= 18446744073709552000',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/private/historical_receipt',
    tbValidator(
      'query',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
            (value) => Number(value) <= 18446744073709552000,
            () => 'must be <= 18446744073709552000',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/app/log/private/install_committed_index', (c) => { throw new Error('Not implemented') })
  .post(
    '/app/log/private/optional_commit',
    tbValidator(
      'query',
      Type.Object({
        wait_for_commit: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', LoggingRecordInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/app/log/private/prefix_cert', tbValidator('json', LoggingRecordInSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/app/log/private/raw_text/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/app/log/private/uninstall_committed_index', (c) => { throw new Error('Not implemented') })
  .get(
    '/app/log/public',
    tbValidator(
      'query',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
            (value) => Number(value) <= 18446744073709552000,
            () => 'must be <= 18446744073709552000',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/app/log/public', tbValidator('json', LoggingRecordInSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/app/log/public',
    tbValidator(
      'query',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
            (value) => Number(value) <= 18446744073709552000,
            () => 'must be <= 18446744073709552000',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/app/log/public/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/app/log/public/backup',
    tbValidator(
      'query',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
            (value) => Number(value) <= 18446744073709552000,
            () => 'must be <= 18446744073709552000',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/public/cose_endorsements',
    tbValidator('query', Type.Object({ identity_type: Type.Optional(IdentityTypeSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/public/cose_receipt',
    tbValidator('query', Type.Object({ identity_type: Type.Optional(IdentityTypeSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/public/cose_signature',
    tbValidator('query', Type.Object({ identity_type: Type.Optional(IdentityTypeSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/app/log/public/count', (c) => { throw new Error('Not implemented') })
  .get(
    '/app/log/public/historical/range',
    tbValidator(
      'query',
      Type.Object({
        from_seqno: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 18446744073709552000,
              () => 'must be <= 18446744073709552000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        to_seqno: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 18446744073709552000,
              () => 'must be <= 18446744073709552000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        id: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
            (value) => Number(value) <= 18446744073709552000,
            () => 'must be <= 18446744073709552000',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/public/historical_receipt',
    tbValidator(
      'query',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
            (value) => Number(value) <= 18446744073709552000,
            () => 'must be <= 18446744073709552000',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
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
    tbValidator('query', Type.Object({ transaction_id: TransactionIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/receipt/cose',
    tbValidator(
      'query',
      Type.Object({
        transaction_id: TransactionIdSchema,
        identity_type: Type.Optional(IdentityTypeSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/tx',
    tbValidator('query', Type.Object({ transaction_id: TransactionIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
