import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const bucketsHandler = new Hono()
  .get(
    '/buckets',
    tbValidator(
      'query',
      Type.Object({
        _limit: Type.Optional(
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
              (value) => Number(value) <= 9223372036854776000,
              () => 'must be <= 9223372036854776000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        _sort: Type.Optional(Type.Array(Type.String())),
        _token: Type.Optional(Type.String()),
        _since: Type.Optional(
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
              (value) => Number(value) <= 9223372036854776000,
              () => 'must be <= 9223372036854776000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        _to: Type.Optional(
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
              (value) => Number(value) <= 9223372036854776000,
              () => 'must be <= 9223372036854776000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        _before: Type.Optional(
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
              (value) => Number(value) <= 9223372036854776000,
              () => 'must be <= 9223372036854776000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        id: Type.Optional(Type.String()),
        last_modified: Type.Optional(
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
              (value) => Number(value) <= 9223372036854776000,
              () => 'must be <= 9223372036854776000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        _fields: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'if-match': Type.Optional(Type.String({ pattern: '^"([0-9]+?)"$|\\*' })),
        'if-none-match': Type.Optional(Type.String({ pattern: '^"([0-9]+?)"$|\\*' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/monitor/collections/changes/records',
    tbValidator(
      'query',
      Type.Object({
        _limit: Type.Optional(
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
              (value) => Number(value) <= 9223372036854776000,
              () => 'must be <= 9223372036854776000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        _sort: Type.Optional(Type.Array(Type.String())),
        _token: Type.Optional(Type.String()),
        _since: Type.Optional(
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
              (value) => Number(value) <= 9223372036854776000,
              () => 'must be <= 9223372036854776000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        _to: Type.Optional(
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
              (value) => Number(value) <= 9223372036854776000,
              () => 'must be <= 9223372036854776000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        _before: Type.Optional(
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
              (value) => Number(value) <= 9223372036854776000,
              () => 'must be <= 9223372036854776000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        id: Type.Optional(Type.String()),
        last_modified: Type.Optional(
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
              (value) => Number(value) <= 9223372036854776000,
              () => 'must be <= 9223372036854776000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        _fields: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'if-match': Type.Optional(Type.String({ pattern: '^"([0-9]+?)"$|\\*' })),
        'if-none-match': Type.Optional(Type.String({ pattern: '^"([0-9]+?)"$|\\*' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bid/collections/:cid/changeset',
    tbValidator('param', Type.Object({ bid: Type.String(), cid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        _since: Type.Optional(Type.String({ pattern: '^"([0-9]+?)"$' })),
        _expected: Type.String(),
        _limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        bucket: Type.Optional(Type.String()),
        collection: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucket_id/collections',
    tbValidator('param', Type.Object({ bucket_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        _limit: Type.Optional(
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
              (value) => Number(value) <= 9223372036854776000,
              () => 'must be <= 9223372036854776000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        _sort: Type.Optional(Type.Array(Type.String())),
        _token: Type.Optional(Type.String()),
        _since: Type.Optional(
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
              (value) => Number(value) <= 9223372036854776000,
              () => 'must be <= 9223372036854776000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        _to: Type.Optional(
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
              (value) => Number(value) <= 9223372036854776000,
              () => 'must be <= 9223372036854776000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        _before: Type.Optional(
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
              (value) => Number(value) <= 9223372036854776000,
              () => 'must be <= 9223372036854776000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        id: Type.Optional(Type.String()),
        last_modified: Type.Optional(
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
              (value) => Number(value) <= 9223372036854776000,
              () => 'must be <= 9223372036854776000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        _fields: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'if-match': Type.Optional(Type.String({ pattern: '^"([0-9]+?)"$|\\*' })),
        'if-none-match': Type.Optional(Type.String({ pattern: '^"([0-9]+?)"$|\\*' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucket_id/collections/:collection_id/records',
    tbValidator('param', Type.Object({ bucket_id: Type.String(), collection_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        _limit: Type.Optional(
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
              (value) => Number(value) <= 9223372036854776000,
              () => 'must be <= 9223372036854776000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        _sort: Type.Optional(Type.Array(Type.String())),
        _token: Type.Optional(Type.String()),
        _since: Type.Optional(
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
              (value) => Number(value) <= 9223372036854776000,
              () => 'must be <= 9223372036854776000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        _to: Type.Optional(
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
              (value) => Number(value) <= 9223372036854776000,
              () => 'must be <= 9223372036854776000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        _before: Type.Optional(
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
              (value) => Number(value) <= 9223372036854776000,
              () => 'must be <= 9223372036854776000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        id: Type.Optional(Type.String()),
        last_modified: Type.Optional(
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
              (value) => Number(value) <= 9223372036854776000,
              () => 'must be <= 9223372036854776000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        _fields: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'if-match': Type.Optional(Type.String({ pattern: '^"([0-9]+?)"$|\\*' })),
        'if-none-match': Type.Optional(Type.String({ pattern: '^"([0-9]+?)"$|\\*' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucket_id/collections/:collection_id/records/:id',
    tbValidator(
      'param',
      Type.Object({ bucket_id: Type.String(), collection_id: Type.String(), id: Type.String() }),
    ),
    tbValidator('query', Type.Object({ _fields: Type.Optional(Type.Array(Type.String())) })),
    tbValidator(
      'header',
      Type.Object({
        'if-match': Type.Optional(Type.String({ pattern: '^"([0-9]+?)"$|\\*' })),
        'if-none-match': Type.Optional(Type.String({ pattern: '^"([0-9]+?)"$|\\*' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/buckets/:bucket_id/collections/:collection_id/records/:id/attachment',
    tbValidator(
      'param',
      Type.Object({ bucket_id: Type.String(), collection_id: Type.String(), id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/buckets/:bucket_id/collections/:collection_id/records/:id/attachment',
    tbValidator(
      'param',
      Type.Object({ bucket_id: Type.String(), collection_id: Type.String(), id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucket_id/collections/:id',
    tbValidator('param', Type.Object({ bucket_id: Type.String(), id: Type.String() })),
    tbValidator('query', Type.Object({ _fields: Type.Optional(Type.Array(Type.String())) })),
    tbValidator(
      'header',
      Type.Object({
        'if-match': Type.Optional(Type.String({ pattern: '^"([0-9]+?)"$|\\*' })),
        'if-none-match': Type.Optional(Type.String({ pattern: '^"([0-9]+?)"$|\\*' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucket_id/groups',
    tbValidator('param', Type.Object({ bucket_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        _limit: Type.Optional(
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
              (value) => Number(value) <= 9223372036854776000,
              () => 'must be <= 9223372036854776000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        _sort: Type.Optional(Type.Array(Type.String())),
        _token: Type.Optional(Type.String()),
        _since: Type.Optional(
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
              (value) => Number(value) <= 9223372036854776000,
              () => 'must be <= 9223372036854776000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        _to: Type.Optional(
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
              (value) => Number(value) <= 9223372036854776000,
              () => 'must be <= 9223372036854776000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        _before: Type.Optional(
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
              (value) => Number(value) <= 9223372036854776000,
              () => 'must be <= 9223372036854776000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        id: Type.Optional(Type.String()),
        last_modified: Type.Optional(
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
              (value) => Number(value) <= 9223372036854776000,
              () => 'must be <= 9223372036854776000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        _fields: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'if-match': Type.Optional(Type.String({ pattern: '^"([0-9]+?)"$|\\*' })),
        'if-none-match': Type.Optional(Type.String({ pattern: '^"([0-9]+?)"$|\\*' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucket_id/groups/:id',
    tbValidator('param', Type.Object({ bucket_id: Type.String(), id: Type.String() })),
    tbValidator('query', Type.Object({ _fields: Type.Optional(Type.Array(Type.String())) })),
    tbValidator(
      'header',
      Type.Object({
        'if-match': Type.Optional(Type.String({ pattern: '^"([0-9]+?)"$|\\*' })),
        'if-none-match': Type.Optional(Type.String({ pattern: '^"([0-9]+?)"$|\\*' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ _fields: Type.Optional(Type.Array(Type.String())) })),
    tbValidator(
      'header',
      Type.Object({
        'if-match': Type.Optional(Type.String({ pattern: '^"([0-9]+?)"$|\\*' })),
        'if-none-match': Type.Optional(Type.String({ pattern: '^"([0-9]+?)"$|\\*' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
