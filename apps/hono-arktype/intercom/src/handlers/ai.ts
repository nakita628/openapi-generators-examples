import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 150'),
      }),
    ),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ai/content_import_sources',
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator('json', CreateContentImportSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ai/content_import_sources/:source_id',
    sValidator('param', type({ source_id: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ai/content_import_sources/:source_id',
    sValidator('param', type({ source_id: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator('json', UpdateContentImportSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ai/content_import_sources/:source_id',
    sValidator('param', type({ source_id: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ai/external_pages',
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 150'),
      }),
    ),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ai/external_pages',
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator('json', CreateExternalPageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ai/external_pages/:page_id',
    sValidator('param', type({ page_id: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ai/external_pages/:page_id',
    sValidator('param', type({ page_id: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator('json', UpdateExternalPageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ai/external_pages/:page_id',
    sValidator('param', type({ page_id: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ai/external_pages/:external_page_id/tags',
    sValidator('param', type({ external_page_id: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator(
      'json',
      type({
        id: type('string').describe(
          'The unique identifier of the tag to apply, as given by Intercom.',
        ),
        'admin_id?': type('string | null').describe(
          'Optional id of the teammate to attribute the tagging to. Defaults to the authenticating teammate.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ai/external_pages/:external_page_id/tags/:id',
    sValidator('param', type({ external_page_id: 'string', id: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
