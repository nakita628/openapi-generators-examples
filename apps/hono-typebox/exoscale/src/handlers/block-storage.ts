import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { BlockStorageSnapshotRefSchema, InstanceRefSchema, LabelsSchema } from '../components'

export const blockStorageHandler = new Hono()
  .put(
    '/block-storage/:id:attach',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', Type.Object({ instance: InstanceRefSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/block-storage/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/block-storage/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.Union([Type.String({ maxLength: 255, description: 'Volume name' }), Type.Null()]),
        ),
        labels: Type.Optional(Type.Union([LabelsSchema, Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/block-storage/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/block-storage/:id:create-snapshot',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.String({ minLength: 1, maxLength: 255, description: 'Snapshot name' }),
        ),
        labels: Type.Optional(LabelsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/block-storage/:id:resize-volume',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({
        size: Type.Integer({ exclusiveMinimum: 0, description: 'Volume size in GiB' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/block-storage/:id:detach',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/block-storage',
    tbValidator(
      'query',
      Type.Object({ 'instance-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/block-storage',
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(Type.String({ maxLength: 255, description: 'Volume name' })),
        size: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              'Volume size in GiB.\n                            When a snapshot ID is supplied, this defaults to the size of the source volume, but can be set to a larger value.',
          }),
        ),
        labels: Type.Optional(LabelsSchema),
        'block-storage-snapshot': Type.Optional(BlockStorageSnapshotRefSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
