import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ contact_id: v.string() })),
    sValidator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 60 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(60),
            ),
            '50',
          ),
          v.metadata({ examples: [50], default: 50 }),
        ),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'desc'),
          v.metadata({ examples: ['desc'] }),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/:contact_id/companies',
    sValidator('param', v.object({ contact_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator(
      'json',
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for the company which is given by Intercom'),
          v.metadata({ examples: ['58a430d35458202d41b1e65b'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contacts/:contact_id/companies/:company_id',
    sValidator('param', v.object({ contact_id: v.string(), company_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/:contact_id/notes',
    sValidator('param', v.object({ contact_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          order: v.picklist(['asc', 'desc']),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/:contact_id/notes',
    sValidator('param', v.object({ contact_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator(
      'json',
      v.object({
        body: v.pipe(
          v.string(),
          v.description('The text of the note.'),
          v.metadata({ examples: ['New note'] }),
        ),
        admin_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The unique identifier of a given admin.'),
            v.metadata({ examples: ['123'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/:contact_id/segments',
    sValidator('param', v.object({ contact_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/:contact_id/subscriptions',
    sValidator('param', v.object({ contact_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/:contact_id/subscriptions',
    sValidator('param', v.object({ contact_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator(
      'json',
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for the subscription which is given by Intercom'),
          v.metadata({ examples: ['37846'] }),
        ),
        consent_type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Ignored. Whether the contact is opted in or out is decided by the subscription type's own `consent_type`, not by this value.",
            ),
            v.metadata({ examples: ['opt_in'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contacts/:contact_id/subscriptions/:subscription_id',
    sValidator('param', v.object({ contact_id: v.string(), subscription_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/:contact_id/tags',
    sValidator('param', v.object({ contact_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/:contact_id/tags',
    sValidator('param', v.object({ contact_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator(
      'json',
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for the tag which is given by Intercom'),
          v.metadata({ examples: ['7522907'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contacts/:contact_id/tags/:tag_id',
    sValidator('param', v.object({ contact_id: v.string(), tag_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/deleted',
    sValidator(
      'query',
      v.object({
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
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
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
        escape_identity: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/:contact_id',
    sValidator('param', v.object({ contact_id: v.string() })),
    sValidator(
      'query',
      v.object({
        include_merge_history: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        escape_identity: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/contacts/:contact_id',
    sValidator('param', v.object({ contact_id: v.string() })),
    sValidator(
      'query',
      v.object({
        include_merge_history: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator('json', v.union([UpdateContactRequestSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contacts/:contact_id',
    sValidator('param', v.object({ contact_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/merge',
    sValidator(
      'query',
      v.object({
        include_merge_history: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator('json', MergeContactsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/merge/preview',
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator('json', MergePreviewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/search',
    sValidator(
      'query',
      v.object({
        include_merge_history: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        escape_identity: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator('json', ContactSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/activities',
    sValidator(
      'query',
      v.object({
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
        starting_after: v.optional(v.string()),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts',
    sValidator(
      'query',
      v.object({
        include_merge_history: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        escape_identity: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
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
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        starting_after: v.optional(v.string()),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts',
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator('json', CreateContactRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/find_by_external_id/:external_id',
    sValidator('param', v.object({ external_id: v.string() })),
    sValidator(
      'query',
      v.object({
        include_merge_history: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        escape_identity: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/:contact_id/archive',
    sValidator('param', v.object({ contact_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/:contact_id/unarchive',
    sValidator('param', v.object({ contact_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/:id/banners',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/:id/banners/:view_id/dismiss',
    sValidator('param', v.object({ id: v.string(), view_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/:contact_id/block',
    sValidator('param', v.object({ contact_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/:id/merge_histories',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        cursor: v.optional(v.string()),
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
        order: v.optional(v.picklist(['asc', 'desc'])),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/contacts/bulk',
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator('json', BulkUpdateContactsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/bulk',
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator('json', BulkCreateContactsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/bulk/delete',
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator('json', BulkDeleteContactsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/bulk/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
