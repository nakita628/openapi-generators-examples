import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 150 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(150),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ai/content_import_sources',
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator('json', CreateContentImportSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ai/content_import_sources/:source_id',
    sValidator('param', v.object({ source_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ai/content_import_sources/:source_id',
    sValidator('param', v.object({ source_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator('json', UpdateContentImportSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ai/content_import_sources/:source_id',
    sValidator('param', v.object({ source_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ai/external_pages',
    sValidator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 150 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(150),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ai/external_pages',
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator('json', CreateExternalPageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ai/external_pages/:page_id',
    sValidator('param', v.object({ page_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ai/external_pages/:page_id',
    sValidator('param', v.object({ page_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator('json', UpdateExternalPageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ai/external_pages/:page_id',
    sValidator('param', v.object({ page_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ai/external_pages/:external_page_id/tags',
    sValidator('param', v.object({ external_page_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator(
      'json',
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The unique identifier of the tag to apply, as given by Intercom.'),
          v.metadata({ examples: ['7522907'] }),
        ),
        admin_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional id of the teammate to attribute the tagging to. Defaults to the authenticating teammate.',
            ),
            v.metadata({ examples: ['1234'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ai/external_pages/:external_page_id/tags/:id',
    sValidator('param', v.object({ external_page_id: v.string(), id: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
