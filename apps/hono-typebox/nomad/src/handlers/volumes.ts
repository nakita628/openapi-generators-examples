import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CSISnapshotCreateRequestSchema, CSIVolumeRegisterRequestSchema } from '../components'

export const volumesHandler = new Hono()
  .get(
    '/volumes',
    tbValidator(
      'query',
      Type.Object({
        region: Type.Optional(Type.String()),
        namespace: Type.Optional(Type.String()),
        wait: Type.Optional(Type.String()),
        stale: Type.Optional(Type.String()),
        prefix: Type.Optional(Type.String()),
        per_page: Type.Optional(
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
        next_token: Type.Optional(Type.String()),
        node_id: Type.Optional(Type.String()),
        plugin_id: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        index: Type.Optional(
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
        'x-nomad-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/volumes',
    tbValidator(
      'query',
      Type.Object({
        region: Type.Optional(Type.String()),
        namespace: Type.Optional(Type.String()),
        idempotency_token: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-nomad-token': Type.Optional(Type.String()) })),
    tbValidator('json', CSIVolumeRegisterRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/volumes/external',
    tbValidator(
      'query',
      Type.Object({
        region: Type.Optional(Type.String()),
        namespace: Type.Optional(Type.String()),
        wait: Type.Optional(Type.String()),
        stale: Type.Optional(Type.String()),
        prefix: Type.Optional(Type.String()),
        per_page: Type.Optional(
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
        next_token: Type.Optional(Type.String()),
        plugin_id: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        index: Type.Optional(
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
        'x-nomad-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/volumes/snapshot',
    tbValidator(
      'query',
      Type.Object({
        region: Type.Optional(Type.String()),
        namespace: Type.Optional(Type.String()),
        wait: Type.Optional(Type.String()),
        stale: Type.Optional(Type.String()),
        prefix: Type.Optional(Type.String()),
        per_page: Type.Optional(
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
        next_token: Type.Optional(Type.String()),
        plugin_id: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        index: Type.Optional(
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
        'x-nomad-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/volumes/snapshot',
    tbValidator(
      'query',
      Type.Object({
        region: Type.Optional(Type.String()),
        namespace: Type.Optional(Type.String()),
        idempotency_token: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-nomad-token': Type.Optional(Type.String()) })),
    tbValidator('json', CSISnapshotCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/volumes/snapshot',
    tbValidator(
      'query',
      Type.Object({
        region: Type.Optional(Type.String()),
        namespace: Type.Optional(Type.String()),
        idempotency_token: Type.Optional(Type.String()),
        plugin_id: Type.Optional(Type.String()),
        snapshot_id: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-nomad-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
