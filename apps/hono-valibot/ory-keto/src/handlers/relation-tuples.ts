import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  BatchCheckPermissionBodySchema,
  PostCheckPermissionBodySchema,
  PostCheckPermissionOrErrorBodySchema,
} from '../components'

export const relationTuplesHandler = new Hono()
  .get(
    '/relation-tuples',
    sValidator(
      'query',
      v.object({
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(1000n),
          ),
          '250',
        ),
        page_token: v.optional(v.string()),
        namespace: v.optional(v.string()),
        object: v.optional(v.string()),
        relation: v.optional(v.string()),
        subject_id: v.optional(v.string()),
        'subject_set.namespace': v.optional(v.string()),
        'subject_set.object': v.optional(v.string()),
        'subject_set.relation': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/relation-tuples/batch/check',
    sValidator(
      'query',
      v.partial(
        v.object({
          'max-depth': v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    sValidator('json', BatchCheckPermissionBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relation-tuples/check',
    sValidator(
      'query',
      v.partial(
        v.object({
          namespace: v.string(),
          object: v.string(),
          relation: v.string(),
          subject_id: v.string(),
          'subject_set.namespace': v.string(),
          'subject_set.object': v.string(),
          'subject_set.relation': v.string(),
          'max-depth': v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/relation-tuples/check',
    sValidator(
      'query',
      v.partial(
        v.object({
          'max-depth': v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    sValidator('json', PostCheckPermissionOrErrorBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relation-tuples/check/openapi',
    sValidator(
      'query',
      v.partial(
        v.object({
          namespace: v.string(),
          object: v.string(),
          relation: v.string(),
          subject_id: v.string(),
          'subject_set.namespace': v.string(),
          'subject_set.object': v.string(),
          'subject_set.relation': v.string(),
          'max-depth': v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/relation-tuples/check/openapi',
    sValidator(
      'query',
      v.partial(
        v.object({
          'max-depth': v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    sValidator('json', PostCheckPermissionBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relation-tuples/expand',
    sValidator(
      'query',
      v.object({
        namespace: v.string(),
        object: v.string(),
        relation: v.string(),
        'max-depth': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
