import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  BulkCreateContactsRequestSchema,
  BulkDeleteContactsRequestSchema,
  BulkUpdateContactsRequestSchema,
  ContactSearchRequestSchema,
  CreateContactRequestSchema,
  IntercomVersionSchema,
  MergeContactsRequestSchema,
  MergePreviewRequestSchema,
  UpdateContactRequestSchema,
} from '../components'

export const contactsHandler = new Hono()
  .get(
    '/contacts/:contact_id/companies',
    sValidator('param', z.object({ contact_id: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(60),
          )
          .default(50)
          .meta({ examples: [50] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('desc')
          .meta({ examples: ['desc'] })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/:contact_id/companies',
    sValidator('param', z.object({ contact_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator(
      'json',
      z.object({
        id: z
          .string()
          .meta({
            description: 'The unique identifier for the company which is given by Intercom',
            examples: ['58a430d35458202d41b1e65b'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contacts/:contact_id/companies/:company_id',
    sValidator('param', z.object({ contact_id: z.string(), company_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/:contact_id/notes',
    sValidator('param', z.object({ contact_id: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        order: z.enum(['asc', 'desc']).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/:contact_id/notes',
    sValidator('param', z.object({ contact_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator(
      'json',
      z.object({
        body: z.string().meta({ description: 'The text of the note.', examples: ['New note'] }),
        admin_id: z
          .string()
          .meta({ description: 'The unique identifier of a given admin.', examples: ['123'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/:contact_id/segments',
    sValidator('param', z.object({ contact_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/:contact_id/subscriptions',
    sValidator('param', z.object({ contact_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/:contact_id/subscriptions',
    sValidator('param', z.object({ contact_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator(
      'json',
      z.object({
        id: z
          .string()
          .meta({
            description: 'The unique identifier for the subscription which is given by Intercom',
            examples: ['37846'],
          }),
        consent_type: z
          .string()
          .meta({
            description:
              "Ignored. Whether the contact is opted in or out is decided by the subscription type's own `consent_type`, not by this value.",
            examples: ['opt_in'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contacts/:contact_id/subscriptions/:subscription_id',
    sValidator('param', z.object({ contact_id: z.string(), subscription_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/:contact_id/tags',
    sValidator('param', z.object({ contact_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/:contact_id/tags',
    sValidator('param', z.object({ contact_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator(
      'json',
      z.object({
        id: z
          .string()
          .meta({
            description: 'The unique identifier for the tag which is given by Intercom',
            examples: ['7522907'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contacts/:contact_id/tags/:tag_id',
    sValidator('param', z.object({ contact_id: z.string(), tag_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/deleted',
    sValidator(
      'query',
      z.object({
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(150),
          )
          .default(10)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        escape_identity: z.stringbool().default(true).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/:contact_id',
    sValidator('param', z.object({ contact_id: z.string() })),
    sValidator(
      'query',
      z.object({
        include_merge_history: z.stringbool().default(false).exactOptional(),
        escape_identity: z.stringbool().default(true).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/contacts/:contact_id',
    sValidator('param', z.object({ contact_id: z.string() })),
    sValidator(
      'query',
      z.object({ include_merge_history: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', z.xor([UpdateContactRequestSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contacts/:contact_id',
    sValidator('param', z.object({ contact_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/merge',
    sValidator(
      'query',
      z.object({ include_merge_history: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', MergeContactsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/merge/preview',
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', MergePreviewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/search',
    sValidator(
      'query',
      z.object({
        include_merge_history: z.stringbool().default(false).exactOptional(),
        escape_identity: z.stringbool().default(true).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', ContactSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/activities',
    sValidator(
      'query',
      z.object({
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(150),
          )
          .default(50)
          .exactOptional(),
        starting_after: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts',
    sValidator(
      'query',
      z.object({
        include_merge_history: z.stringbool().default(false).exactOptional(),
        escape_identity: z.stringbool().default(true).exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(150),
          )
          .default(10)
          .exactOptional(),
        starting_after: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts',
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', CreateContactRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/find_by_external_id/:external_id',
    sValidator('param', z.object({ external_id: z.string() })),
    sValidator(
      'query',
      z.object({
        include_merge_history: z.stringbool().default(false).exactOptional(),
        escape_identity: z.stringbool().default(true).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/:contact_id/archive',
    sValidator('param', z.object({ contact_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/:contact_id/unarchive',
    sValidator('param', z.object({ contact_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/:id/banners',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/:id/banners/:view_id/dismiss',
    sValidator('param', z.object({ id: z.string(), view_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/:contact_id/block',
    sValidator('param', z.object({ contact_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/:id/merge_histories',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(150),
          )
          .default(50)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/contacts/bulk',
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', BulkUpdateContactsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/bulk',
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', BulkCreateContactsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/bulk/delete',
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', BulkDeleteContactsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/bulk/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
