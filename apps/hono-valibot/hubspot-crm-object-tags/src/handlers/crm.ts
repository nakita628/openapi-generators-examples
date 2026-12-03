import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  CreatePublicCrmObjectTagRequestSchema,
  PatchPublicCrmObjectTagRequestSchema,
  ReplacePublicCrmObjectTagRequestSchema,
} from '../components'

export const crmHandler = new Hono()
  .get(
    '/crm/object-tags/2026-09/:objectTypeId',
    sValidator(
      'param',
      v.object({ objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/object-tags/2026-09/:objectTypeId',
    sValidator(
      'param',
      v.object({ objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    sValidator('json', CreatePublicCrmObjectTagRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/object-tags/2026-09/:objectTypeId/:tagId',
    sValidator(
      'param',
      v.object({
        objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        tagId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/object-tags/2026-09/:objectTypeId/:tagId',
    sValidator(
      'param',
      v.object({
        objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        tagId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    sValidator('json', ReplacePublicCrmObjectTagRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/object-tags/2026-09/:objectTypeId/:tagId',
    sValidator(
      'param',
      v.object({
        objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        tagId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/object-tags/2026-09/:objectTypeId/:tagId',
    sValidator(
      'param',
      v.object({
        objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        tagId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    sValidator('json', PatchPublicCrmObjectTagRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
