import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const archivesHandler = new Hono()
  .get(
    '/archives',
    sValidator(
      'query',
      z.object({
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
        marker: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'box-version': z.literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/archives',
    sValidator('header', z.object({ 'box-version': z.literal('2025.0') })),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({ description: 'The name of the archive.', examples: ['Some Archive'] }),
        description: z
          .string()
          .meta({
            description: 'The description of the archive.',
            examples: ['This is an archive for important documents.'],
          })
          .exactOptional(),
        storage_policy_id: z
          .string()
          .meta({
            description: 'The ID of the storage policy that the archive is assigned to.',
            examples: ['100001'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/archives/:archive_id',
    sValidator('param', z.object({ archive_id: z.string() })),
    sValidator('header', z.object({ 'box-version': z.literal('2025.0') })),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({ description: 'The name of the archive.', examples: ['Some Archive'] })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'The description of the archive.',
            examples: ['This is an archive for important documents.'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/archives/:archive_id',
    sValidator('param', z.object({ archive_id: z.string() })),
    sValidator('header', z.object({ 'box-version': z.literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
