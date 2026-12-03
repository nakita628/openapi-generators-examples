import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        manageable_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        search: v.optional(v.string()),
        usage: v.optional(UsageEnumSchema, 'media'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admin/file/', sValidator('form', FileUploadRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/admin/file/',
    sValidator(
      'query',
      v.object({ name: v.optional(v.string()), usage: v.optional(UsageEnumSchema, 'media') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/file/used_by/',
    sValidator('query', v.partial(v.object({ name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/models/',
    sValidator(
      'query',
      v.partial(
        v.object({
          filter_has_attributes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          build: v.string(),
          ordering: v.string(),
          search: v.string(),
          version: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/version/history/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
