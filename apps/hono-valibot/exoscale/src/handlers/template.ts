import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ZoneSchema } from '../components'

export const templateHandler = new Hono()
  .get(
    '/template/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/template/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('Template name'),
          ),
          description: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Template Description'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/template/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({ 'target-zone': v.pipe(ZoneSchema, v.description('Target Zone name')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/template/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/template',
    sValidator(
      'query',
      v.partial(v.object({ visibility: v.picklist(['private', 'public']), family: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/template',
    sValidator(
      'json',
      v.object({
        'application-consistent-snapshot-enabled': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Template with support for Application Consistent Snapshots'),
          ),
        ),
        maintainer: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('Template maintainer'),
          ),
        ),
        description: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Template description')),
        ),
        'ssh-key-enabled': v.pipe(v.boolean(), v.description('Enable SSH key-based login')),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('Template name'),
        ),
        'default-user': v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('Template default user'),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.gtValue(0n),
            ),
            v.description('Template size'),
          ),
        ),
        'password-enabled': v.pipe(v.boolean(), v.description('Enable password-based login')),
        build: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('Template build'),
          ),
        ),
        checksum: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Template MD5 checksum'),
        ),
        'boot-mode': v.optional(
          v.pipe(v.picklist(['legacy', 'uefi']), v.description('Boot mode (default: legacy)')),
        ),
        url: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Template source URL')),
        version: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('Template version'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
