import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  CreateContactOptionsSchema,
  UpdateContactOptionsSchema,
  CreateContactImportOptionsSchema,
  UpdateContactTopicsOptionsSchema,
} from '../components'

export const contactsHandler = new Hono()
  .get(
    '/contacts',
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          after: v.string(),
          before: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/contacts', sValidator('json', CreateContactOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/contacts/imports',
    sValidator(
      'query',
      v.partial(
        v.object({
          status: v.picklist(['queued', 'in_progress', 'completed', 'failed']),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          after: v.string(),
          before: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/contacts/imports', sValidator('form', CreateContactImportOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/contacts/imports/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/contacts/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/contacts/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/contacts/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', UpdateContactOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/:contact_id/segments',
    sValidator('param', v.object({ contact_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          after: v.string(),
          before: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/:contact_id/segments/:segment_id',
    sValidator('param', v.object({ contact_id: v.string(), segment_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contacts/:contact_id/segments/:segment_id',
    sValidator('param', v.object({ contact_id: v.string(), segment_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/:contact_id/topics',
    sValidator('param', v.object({ contact_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          after: v.string(),
          before: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/contacts/:contact_id/topics',
    sValidator('param', v.object({ contact_id: v.string() })),
    sValidator('json', UpdateContactTopicsOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
