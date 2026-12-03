import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const rolesHandler = new Hono()
  .get(
    '/roles',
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
    '/roles',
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
        'description?': type('string').describe('Description of the role.'),
        'enforce_tfa?': type('boolean').describe(
          'Whether or not this role enforces the use of 2FA.',
        ),
        'external_id?': type('string').describe('ID used with external services in SCIM.'),
        'ip_access?': type('string[]').describe(
          'Array of IP addresses that are allowed to connect to the API as a user of this role.',
        ),
        'module_listing?': type('string').describe(
          'Custom override for the admin app module bar navigation.',
        ),
        'name?': type('string').describe('Name of the role.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/roles', (c) => { throw new Error('Not implemented') })
  .patch(
    '/roles',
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
          'description?': type('string').describe('Description of the role.'),
          'enforce_tfa?': type('boolean').describe(
            'Whether or not this role enforces the use of 2FA.',
          ),
          'external_id?': type('string').describe('ID used with external services in SCIM.'),
          'ip_access?': type('string[]').describe(
            'Array of IP addresses that are allowed to connect to the API as a user of this role.',
          ),
          'module_listing?': type('string').describe(
            'Custom override for the admin app module bar navigation.',
          ),
          'name?': type('string').describe('Name of the role.'),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/roles/:id',
    sValidator('param', type({ id: 'string' })),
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
  .delete('/roles/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/roles/:id',
    sValidator('param', type({ id: 'string' })),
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
        'description?': type('string').describe('Description of the role.'),
        'enforce_tfa?': type('boolean').describe(
          'Whether or not this role enforces the use of 2FA.',
        ),
        'external_id?': type('string').describe('ID used with external services in SCIM.'),
        'ip_access?': type('string[]').describe(
          'Array of IP addresses that are allowed to connect to the API as a user of this role.',
        ),
        'module_listing?': type('string').describe(
          'Custom override for the admin app module bar navigation.',
        ),
        'name?': type('string').describe('Name of the role.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
