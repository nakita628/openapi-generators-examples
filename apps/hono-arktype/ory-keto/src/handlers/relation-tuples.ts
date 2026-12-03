import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'page_size?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'page_token?': 'string',
        'namespace?': 'string',
        'object?': 'string',
        'relation?': 'string',
        'subject_id?': 'string',
        'subject_set.namespace?': 'string',
        'subject_set.object?': 'string',
        'subject_set.relation?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/relation-tuples/batch/check',
    sValidator(
      'query',
      type({
        'max-depth?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', BatchCheckPermissionBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relation-tuples/check',
    sValidator(
      'query',
      type({
        'namespace?': 'string',
        'object?': 'string',
        'relation?': 'string',
        'subject_id?': 'string',
        'subject_set.namespace?': 'string',
        'subject_set.object?': 'string',
        'subject_set.relation?': 'string',
        'max-depth?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/relation-tuples/check',
    sValidator(
      'query',
      type({
        'max-depth?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', PostCheckPermissionOrErrorBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relation-tuples/check/openapi',
    sValidator(
      'query',
      type({
        'namespace?': 'string',
        'object?': 'string',
        'relation?': 'string',
        'subject_id?': 'string',
        'subject_set.namespace?': 'string',
        'subject_set.object?': 'string',
        'subject_set.relation?': 'string',
        'max-depth?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/relation-tuples/check/openapi',
    sValidator(
      'query',
      type({
        'max-depth?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', PostCheckPermissionBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relation-tuples/expand',
    sValidator(
      'query',
      type({
        namespace: 'string',
        object: 'string',
        relation: 'string',
        'max-depth?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
