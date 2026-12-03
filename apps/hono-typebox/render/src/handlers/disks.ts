import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { SnapshotRestorePOSTSchema } from '../components'

export const disksHandler = new Hono()
  .get(
    '/disks',
    tbValidator(
      'query',
      Type.Object({
        ownerId: Type.Optional(Type.Array(Type.String())),
        diskId: Type.Optional(Type.Array(Paths1disks1DiskIdParameters0Schema)),
        name: Type.Optional(Type.Array(Type.String())),
        createdBefore: Type.Optional(Type.String({ format: 'date-time' })),
        createdAfter: Type.Optional(Type.String({ format: 'date-time' })),
        updatedBefore: Type.Optional(Type.String({ format: 'date-time' })),
        updatedAfter: Type.Optional(Type.String({ format: 'date-time' })),
        serviceId: Type.Optional(Type.Array(Type.String())),
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/disks',
    tbValidator(
      'json',
      Type.Object({
        name: Type.String(),
        sizeGB: Type.Integer(),
        mountPath: Type.String(),
        serviceId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/disks/:diskId',
    tbValidator(
      'param',
      Type.Object({
        diskId: Type.String({
          pattern: '^dsk-[0-9a-z]{20}$',
          examples: ['dsk-cph1rs3idesc73a2b2mg'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/disks/:diskId',
    tbValidator(
      'param',
      Type.Object({
        diskId: Type.String({
          pattern: '^dsk-[0-9a-z]{20}$',
          examples: ['dsk-cph1rs3idesc73a2b2mg'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/disks/:diskId',
    tbValidator(
      'param',
      Type.Object({
        diskId: Type.String({
          pattern: '^dsk-[0-9a-z]{20}$',
          examples: ['dsk-cph1rs3idesc73a2b2mg'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(Type.String()),
        sizeGB: Type.Optional(Type.Integer()),
        mountPath: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/disks/:diskId/snapshots',
    tbValidator('param', Type.Object({ diskId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/disks/:diskId/snapshots/restore',
    tbValidator('param', Type.Object({ diskId: Type.String() })),
    tbValidator('json', SnapshotRestorePOSTSchema),
    (c) => { throw new Error('Not implemented') },
  )
