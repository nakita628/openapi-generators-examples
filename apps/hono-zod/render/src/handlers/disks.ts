import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SnapshotRestorePOSTSchema } from '../components'

export const disksHandler = new Hono()
  .get(
    '/disks',
    sValidator(
      'query',
      z.object({
        ownerId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        diskId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(Paths1disks1DiskIdParameters0Schema),
          )
          .exactOptional(),
        name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        serviceId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/disks',
    sValidator(
      'json',
      z.object({ name: z.string(), sizeGB: z.int(), mountPath: z.string(), serviceId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/disks/:diskId',
    sValidator(
      'param',
      z.object({
        diskId: z
          .string()
          .regex(/^dsk-[0-9a-z]{20}$/)
          .meta({ examples: ['dsk-cph1rs3idesc73a2b2mg'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/disks/:diskId',
    sValidator(
      'param',
      z.object({
        diskId: z
          .string()
          .regex(/^dsk-[0-9a-z]{20}$/)
          .meta({ examples: ['dsk-cph1rs3idesc73a2b2mg'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/disks/:diskId',
    sValidator(
      'param',
      z.object({
        diskId: z
          .string()
          .regex(/^dsk-[0-9a-z]{20}$/)
          .meta({ examples: ['dsk-cph1rs3idesc73a2b2mg'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        name: z.string().exactOptional(),
        sizeGB: z.int().exactOptional(),
        mountPath: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/disks/:diskId/snapshots', sValidator('param', z.object({ diskId: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/disks/:diskId/snapshots/restore',
    sValidator('param', z.object({ diskId: z.string() })),
    sValidator('json', SnapshotRestorePOSTSchema),
    (c) => { throw new Error('Not implemented') },
  )
