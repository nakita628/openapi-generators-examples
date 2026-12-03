import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreatePublicCrmObjectTagRequestSchema,
  PatchPublicCrmObjectTagRequestSchema,
  ReplacePublicCrmObjectTagRequestSchema,
} from '../components'

export const crmHandler = new Hono()
  .get(
    '/crm/object-tags/2026-09/:objectTypeId',
    sValidator('param', type({ objectTypeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/object-tags/2026-09/:objectTypeId',
    sValidator('param', type({ objectTypeId: 'string' })),
    sValidator('json', CreatePublicCrmObjectTagRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/object-tags/2026-09/:objectTypeId/:tagId',
    sValidator(
      'param',
      type({
        objectTypeId: 'string',
        tagId: type('string')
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
  .put(
    '/crm/object-tags/2026-09/:objectTypeId/:tagId',
    sValidator(
      'param',
      type({
        objectTypeId: 'string',
        tagId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        objectTypeId: 'string',
        tagId: type('string')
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
  .patch(
    '/crm/object-tags/2026-09/:objectTypeId/:tagId',
    sValidator(
      'param',
      type({
        objectTypeId: 'string',
        tagId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', PatchPublicCrmObjectTagRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
