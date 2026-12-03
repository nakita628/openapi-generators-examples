import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { BlockStorageSnapshotRefSchema, InstanceRefSchema, LabelsSchema } from '../components'

export const blockStorageHandler = new Hono()
  .put(
    '/block-storage/:id:attach',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'json',
      z.object({
        instance: InstanceRefSchema.meta({
          description:
            'Instance to attach to, this can only be done if the volume is not currently attached',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/block-storage/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/block-storage/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'json',
      z.object({
        name: z.string().max(255).nullable().meta({ description: 'Volume name' }).exactOptional(),
        labels: LabelsSchema.nullable().meta({ description: 'Resource labels' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/block-storage/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/block-storage/:id:create-snapshot',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'json',
      z.object({
        name: z.string().min(1).max(255).meta({ description: 'Snapshot name' }).exactOptional(),
        labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/block-storage/:id:resize-volume',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'json',
      z.object({
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().positive())
          .meta({ description: 'Volume size in GiB' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/block-storage/:id:detach', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/block-storage',
    sValidator('query', z.object({ 'instance-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/block-storage',
    sValidator(
      'json',
      z.object({
        name: z.string().max(255).meta({ description: 'Volume name' }).exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .meta({
            description:
              'Volume size in GiB.\n                            When a snapshot ID is supplied, this defaults to the size of the source volume, but can be set to a larger value.',
          })
          .exactOptional(),
        labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
        'block-storage-snapshot': BlockStorageSnapshotRefSchema.meta({
          description: 'Block storage snapshot',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
