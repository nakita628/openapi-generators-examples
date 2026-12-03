import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreateContentImportSourceRequestSchema,
  CreateExternalPageRequestSchema,
  IntercomVersionSchema,
  UpdateContentImportSourceRequestSchema,
  UpdateExternalPageRequestSchema,
} from '../components'

export const aiHandler = new Hono()
  .get(
    '/ai/content_import_sources',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(150),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ai/content_import_sources',
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', CreateContentImportSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ai/content_import_sources/:source_id',
    sValidator('param', z.object({ source_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ai/content_import_sources/:source_id',
    sValidator('param', z.object({ source_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', UpdateContentImportSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ai/content_import_sources/:source_id',
    sValidator('param', z.object({ source_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ai/external_pages',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(150),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ai/external_pages',
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', CreateExternalPageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ai/external_pages/:page_id',
    sValidator('param', z.object({ page_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ai/external_pages/:page_id',
    sValidator('param', z.object({ page_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', UpdateExternalPageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ai/external_pages/:page_id',
    sValidator('param', z.object({ page_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ai/external_pages/:external_page_id/tags',
    sValidator('param', z.object({ external_page_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator(
      'json',
      z.object({
        id: z
          .string()
          .meta({
            description: 'The unique identifier of the tag to apply, as given by Intercom.',
            examples: ['7522907'],
          }),
        admin_id: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional id of the teammate to attribute the tagging to. Defaults to the authenticating teammate.',
            examples: ['1234'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ai/external_pages/:external_page_id/tags/:id',
    sValidator('param', z.object({ external_page_id: z.string(), id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
