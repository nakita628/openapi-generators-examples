import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { LabelsSchema } from '../components'

export const blockStorageSnapshotHandler = new Hono()
  .get('/block-storage-snapshot/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/block-storage-snapshot/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'json',
      z.object({
        name: z.string().max(255).nullable().meta({ description: 'Snapshot name' }).exactOptional(),
        labels: LabelsSchema.nullable().meta({ description: 'Resource labels' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/block-storage-snapshot/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/block-storage-snapshot', (c) => { throw new Error('Not implemented') })
