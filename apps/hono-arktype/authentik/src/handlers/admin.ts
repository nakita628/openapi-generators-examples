import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  FileUploadRequestSchema,
  PatchedSettingsRequestSchema,
  SettingsRequestSchema,
  UsageEnumSchema,
} from '../components'

export const adminHandler = new Hono()
  .get('/admin/apps/', (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/file/',
    sValidator(
      'query',
      type({
        'manageable_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search?': 'string',
        'usage?': UsageEnumSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admin/file/', sValidator('form', FileUploadRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/admin/file/',
    sValidator('query', type({ 'name?': 'string', 'usage?': UsageEnumSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/file/used_by/', sValidator('query', type({ 'name?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/models/',
    sValidator(
      'query',
      type({
        'filter_has_attributes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).or('null'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/settings/', (c) => { throw new Error('Not implemented') })
  .put('/admin/settings/', sValidator('json', SettingsRequestSchema), (c) => { throw new Error('Not implemented') })
  .patch('/admin/settings/', sValidator('json', PatchedSettingsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/admin/system/', (c) => { throw new Error('Not implemented') })
  .post('/admin/system/', (c) => { throw new Error('Not implemented') })
  .get('/admin/version/', (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/version/history/',
    sValidator(
      'query',
      type({
        'build?': 'string',
        'ordering?': 'string',
        'search?': 'string',
        'version?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/version/history/:id/',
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
