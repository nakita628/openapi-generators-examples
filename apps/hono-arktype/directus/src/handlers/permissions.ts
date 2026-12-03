import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const permissionsHandler = new Hono()
  .get(
    '/permissions',
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search?': 'string',
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'groupBy?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'export?': "'csv' | 'csv_utf8' | 'json' | 'xml' | 'yaml'",
        'backlink?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'meta?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type("'total_count' | 'filter_count'").array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/permissions',
    sValidator(
      'json',
      type({
        'collection?': type('string').describe('What collection this permission applies to.'),
        'comment?': type("'none' | 'create' | 'update' | 'full'").describe(
          'If the user can post comments.',
        ),
        'create?': type("'none' | 'full'").describe('If the user can create items.'),
        'delete?': type("'none' | 'mine' | 'role' | 'full'").describe(
          'If the user can update items.',
        ),
        'explain?': type("'none' | 'create' | 'update' | 'always'").describe(
          'If the user is required to leave a comment explaining what was changed.',
        ),
        'read?': type("'none' | 'mine' | 'role' | 'full'").describe('If the user can read items.'),
        'role?': type('number.integer').describe(
          'Unique identifier of the role this permission applies to.',
        ),
        'read_field_blacklist?': type('string[]').describe(
          'Explicitly denies read access for specific fields.',
        ),
        'status?': type('string').describe('What status this permission applies to.'),
        'status_blacklist?': type('string[]').describe(
          'Explicitly denies specific statuses to be used.',
        ),
        'update?': type("'none' | 'mine' | 'role' | 'full'").describe(
          'If the user can update items.',
        ),
        'write_field_blacklist?': type('string[]').describe(
          'Explicitly denies write access for specific fields.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/permissions', (c) => { throw new Error('Not implemented') })
  .patch(
    '/permissions',
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search?': 'string',
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    sValidator(
      'json',
      type({
        'keys?': 'string[]',
        'data?': type({
          'collection?': type('string').describe('What collection this permission applies to.'),
          'comment?': type("'none' | 'create' | 'update' | 'full'").describe(
            'If the user can post comments.',
          ),
          'create?': type("'none' | 'full'").describe('If the user can create items.'),
          'delete?': type("'none' | 'mine' | 'role' | 'full'").describe(
            'If the user can update items.',
          ),
          'explain?': type("'none' | 'create' | 'update' | 'always'").describe(
            'If the user is required to leave a comment explaining what was changed.',
          ),
          'read?': type("'none' | 'mine' | 'role' | 'full'").describe(
            'If the user can read items.',
          ),
          'role?': type('number.integer').describe(
            'Unique identifier of the role this permission applies to.',
          ),
          'read_field_blacklist?': type('string[]').describe(
            'Explicitly denies read access for specific fields.',
          ),
          'status?': type('string').describe('What status this permission applies to.'),
          'status_blacklist?': type('string[]').describe(
            'Explicitly denies specific statuses to be used.',
          ),
          'update?': type("'none' | 'mine' | 'role' | 'full'").describe(
            'If the user can update items.',
          ),
          'write_field_blacklist?': type('string[]').describe(
            'Explicitly denies write access for specific fields.',
          ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/permissions/me', (c) => { throw new Error('Not implemented') })
  .get(
    '/permissions/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/permissions/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/permissions/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator(
      'json',
      type({
        'collection?': type({}).describe('What collection this permission applies to.'),
        'comment?': type("'none' | 'create' | 'update'").describe(
          'If the user can post comments. `full`.',
        ),
        'create?': type("'none' | 'full'").describe('If the user can create items.'),
        'delete?': type("'none' | 'mine' | 'role' | 'full'").describe(
          'If the user can update items.',
        ),
        'explain?': type("'none' | 'create' | 'update' | 'always'").describe(
          'If the user is required to leave a comment explaining what was changed.',
        ),
        'read?': type("'none' | 'mine' | 'role' | 'full'").describe('If the user can read items.'),
        'read_field_blacklist?': type({}).describe(
          'Explicitly denies read access for specific fields.',
        ),
        'role?': type({}).describe('Unique identifier of the role this permission applies to.'),
        'status?': type({}).describe('What status this permission applies to.'),
        'status_blacklist?': type({}).describe('Explicitly denies specific statuses to be used.'),
        'update?': type("'none' | 'mine' | 'role' | 'full'").describe(
          'If the user can update items.',
        ),
        'write_field_blacklist?': type({}).describe(
          'Explicitly denies write access for specific fields.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
