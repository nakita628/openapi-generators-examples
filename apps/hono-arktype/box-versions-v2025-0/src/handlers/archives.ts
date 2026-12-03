import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const archivesHandler = new Hono()
  .get(
    '/archives',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'marker?': 'string',
      }),
    ),
    sValidator('header', type({ 'box-version': "'2025.0'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/archives',
    sValidator('header', type({ 'box-version': "'2025.0'" })),
    sValidator(
      'json',
      type({
        name: type('string').describe('The name of the archive.'),
        'description?': type('string').describe('The description of the archive.'),
        'storage_policy_id?': type('string').describe(
          'The ID of the storage policy that the archive is assigned to.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/archives/:archive_id',
    sValidator('param', type({ archive_id: 'string' })),
    sValidator('header', type({ 'box-version': "'2025.0'" })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('The name of the archive.'),
        'description?': type('string').describe('The description of the archive.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/archives/:archive_id',
    sValidator('param', type({ archive_id: 'string' })),
    sValidator('header', type({ 'box-version': "'2025.0'" })),
    (c) => { throw new Error('Not implemented') },
  )
