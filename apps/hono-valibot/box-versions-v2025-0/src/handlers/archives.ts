import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const archivesHandler = new Hono()
  .get(
    '/archives',
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
          marker: v.string(),
        }),
      ),
    ),
    sValidator('header', v.object({ 'box-version': v.literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/archives',
    sValidator('header', v.object({ 'box-version': v.literal('2025.0') })),
    sValidator(
      'json',
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the archive.'),
          v.metadata({ examples: ['Some Archive'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the archive.'),
            v.metadata({ examples: ['This is an archive for important documents.'] }),
          ),
        ),
        storage_policy_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID of the storage policy that the archive is assigned to.'),
            v.metadata({ examples: ['100001'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/archives/:archive_id',
    sValidator('param', v.object({ archive_id: v.string() })),
    sValidator('header', v.object({ 'box-version': v.literal('2025.0') })),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('The name of the archive.'),
            v.metadata({ examples: ['Some Archive'] }),
          ),
          description: v.pipe(
            v.string(),
            v.description('The description of the archive.'),
            v.metadata({ examples: ['This is an archive for important documents.'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/archives/:archive_id',
    sValidator('param', v.object({ archive_id: v.string() })),
    sValidator('header', v.object({ 'box-version': v.literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
