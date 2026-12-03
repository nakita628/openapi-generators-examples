import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        manageable_only: z.stringbool().default(false).exactOptional(),
        search: z.string().exactOptional(),
        usage: UsageEnumSchema.default('media').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admin/file/', sValidator('form', FileUploadRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/admin/file/',
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        usage: UsageEnumSchema.default('media').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/file/used_by/',
    sValidator('query', z.object({ name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/models/',
    sValidator(
      'query',
      z.object({
        filter_has_attributes: z
          .preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable())
          .exactOptional(),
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
      z.object({
        build: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        search: z.string().exactOptional(),
        version: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/version/history/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
