import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  ContactRequestSchema,
  SegmentUpdateSchema,
  SegmentWriteV2Schema,
  SinglesendRequestSchema,
  SinglesendSearchSchema,
} from '../components'

export const marketingHandler = new Hono()
  .get('/marketing/contacts', (c) => { throw new Error('Not implemented') })
  .put(
    '/marketing/contacts',
    sValidator(
      'json',
      type({
        contacts: type(type(ContactRequestSchema).array())
          .and(type('1 <= unknown[] <= 30000'))
          .describe(
            'One or more contacts objects that you intend to upsert. The available fields for a contact, including the required `email` field are described below.',
          ),
        'list_ids?': type('string.uuid[]').describe(
          'An array of List ID strings that this contact will be added to.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/contacts',
    sValidator('query', type({ 'delete_all_contacts?': 'string', 'ids?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/contacts/batch',
    sValidator(
      'json',
      type({ ids: type('string[]').and(type('unknown[] <= 100')) }).describe('Array of IDs'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/marketing/contacts/count', (c) => { throw new Error('Not implemented') })
  .get('/marketing/contacts/exports', (c) => { throw new Error('Not implemented') })
  .post(
    '/marketing/contacts/exports',
    sValidator(
      'json',
      type({
        'file_type?': type("'csv' | 'json'").describe(
          'File type for export file. Choose from `json` or `csv`.',
        ),
        'list_ids?': type('string.uuid[]').describe('IDs of the contact lists you want to export.'),
        'max_file_size?': type('number.integer').describe(
          'The maximum size of an export file in MB. Note that when this option is specified, multiple output files may be returned from the export.',
        ),
        'notifications?': type({ 'email?': 'boolean' }),
        'segment_ids?': type('string[]').describe(
          'IDs of the contact segments you want to export.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/marketing/contacts/exports/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/marketing/contacts/imports',
    sValidator(
      'json',
      type({
        field_mappings: type(type('string | unknown | null').array())
          .and(type('unknown[] >= 1'))
          .describe('Import file header to reserved/custom field mapping.'),
        file_type: type("'csv'").describe('Upload file type.'),
        'list_ids?': type('string[]').describe(
          'All contacts will be added to each of the specified lists.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/marketing/contacts/imports/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/marketing/contacts/search', sValidator('json', type({ query: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/marketing/contacts/search/emails',
    sValidator(
      'json',
      type({
        emails: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        )
          .array()
          .describe(
            'One or more primary emails and/or alternate emails to search through your contacts for.',
          ),
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/marketing/contacts/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/marketing/field_definitions', (c) => { throw new Error('Not implemented') })
  .post(
    '/marketing/field_definitions',
    sValidator(
      'json',
      type({
        field_type: "'Text' | 'Number' | 'Date'",
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/field_definitions/:custom_field_id',
    sValidator('param', type({ custom_field_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/marketing/field_definitions/:custom_field_id',
    sValidator('param', type({ custom_field_id: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/lists',
    sValidator(
      'query',
      type({
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 1000'),
        'page_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/lists',
    sValidator(
      'json',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('Your name for your list'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/lists/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'contact_sample?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/lists/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'delete_contacts?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/marketing/lists/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', type({ 'name?': type('string').describe('Your name for your list.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/lists/:id/contacts',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        contact_ids: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/lists/:id/contacts/count',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/segments',
    sValidator(
      'query',
      type({
        'parent_list_ids?': 'string',
        'no_parent_list_id?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/segments',
    sValidator(
      'json',
      type(SegmentWriteV2Schema).and(
        type({
          'parent_list_id?': type('string.uuid')
            .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
            .describe(
              'The id of the list if this segment is a child of a list.  This implies the query is rewritten as `(${query_dsl}) AND CONTAINS(list_ids, ${parent_list_id})`',
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/segments/2.0',
    sValidator(
      'query',
      type({
        'parent_list_ids?': 'string',
        'no_parent_list_id?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/marketing/segments/2.0', sValidator('json', SegmentWriteV2Schema), (c) => { throw new Error('Not implemented') })
  .get(
    '/marketing/segments/2.0/:segment_id',
    sValidator('param', type({ segment_id: 'string' })),
    sValidator(
      'query',
      type({
        'contacts_sample?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/segments/2.0/:segment_id',
    sValidator('param', type({ segment_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/marketing/segments/2.0/:segment_id',
    sValidator('param', type({ segment_id: 'string' })),
    sValidator('json', SegmentUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/segments/delete',
    sValidator('json', type({ 'ids?': 'string.uuid[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/segments/:segment_id',
    sValidator(
      'param',
      type({
        segment_id: type('string.uuid').narrow(
          (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'query_json?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/segments/:segment_id',
    sValidator(
      'param',
      type({
        segment_id: type('string.uuid').narrow(
          (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/marketing/segments/:segment_id',
    sValidator(
      'param',
      type({
        segment_id: type('string.uuid').narrow(
          (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
        ),
      }),
    ),
    sValidator('json', SegmentWriteV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/senders',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator(
      'json',
      type({
        address: type('string').describe('The physical address of the sender identity.'),
        'address_2?': type('string').describe('Additional sender identity address information.'),
        city: type('string').describe('The city of the sender identity.'),
        country: type('string').describe('The country of the sender identity.'),
        from: type({
          email: type('string').describe(
            'This is where the email will appear to originate from for your recipient',
          ),
          name: type('string').describe(
            'This is the name appended to the from email field. IE - Your name or company name.',
          ),
        }),
        nickname: type('string').describe(
          'A nickname for the sender identity. Not used for sending.',
        ),
        'reply_to?': type({
          email: type('string').describe('This is the email that your recipient will reply to.'),
          'name?': type('string').describe(
            'This is the name appended to the reply to email field. IE - Your name or company name.',
          ),
        }),
        'state?': type('string').describe('The state of the sender identity.'),
        'zip?': type('string').describe('The zipcode of the sender identity.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/singlesends',
    sValidator(
      'query',
      type({
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/marketing/singlesends', sValidator('json', SinglesendRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/marketing/singlesends',
    sValidator(
      'query',
      type({
        'ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('1 <= unknown[] <= 50')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/marketing/singlesends/categories', (c) => { throw new Error('Not implemented') })
  .post(
    '/marketing/singlesends/search',
    sValidator(
      'query',
      type({
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_token?': 'string',
      }),
    ),
    sValidator('json', SinglesendSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/marketing/singlesends/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/marketing/singlesends/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            "The name of the duplicate Single Send. If you choose to leave the name field blank, your duplicate will be assigned the name of the Single Send it was copied from with the text 'Copy of ' prepended to it. The end of the new Single Send name, including 'Copy of ', will be trimmed if the name exceeds the character limit.",
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/marketing/singlesends/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/marketing/singlesends/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', SinglesendRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/marketing/singlesends/:id/schedule',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
      type({
        send_at: type("'now'").describe(
          'This is the ISO 8601 time at which to send the Single Send; must be in future, or the string "now"',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/singlesends/:id/schedule',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/stats/automations',
    sValidator(
      'query',
      type({
        'automation_ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('1 <= unknown[] <= 25')),
        ),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/stats/automations/export',
    sValidator(
      'query',
      type({
        'ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('1 <= unknown[] <= 50')),
        ),
        'timezone?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/stats/automations/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'group_by?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'step_id'[]"),
        'step_ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string.uuid[]').narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        ),
        'aggregated_by?': "'day' | 'total'",
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'timezone?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/stats/automations/:id/links',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'group_by?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'step_id'[]"),
        'step_ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string.uuid[]').narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        ),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/stats/singlesends',
    sValidator(
      'query',
      type({
        'singlesend_ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('1 <= unknown[] <= 25')),
        ),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/stats/singlesends/export',
    sValidator(
      'query',
      type({
        'ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('1 <= unknown[] <= 50')),
        ),
        'timezone?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/stats/singlesends/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'aggregated_by?': "'day' | 'total'",
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'timezone?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page_token?': 'string',
        'group_by?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'ab_variation' | 'ab_phase'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/stats/singlesends/:id/links',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page_token?': 'string',
        'group_by?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'ab_variation' | 'ab_phase'").array(),
        ),
        'ab_variation_id?': 'string.uuid',
        'ab_phase_id?': "'test' | 'send'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/test/send_email',
    sValidator(
      'json',
      type({
        'custom_unsubscribe_url?': type('string').describe('A custom unsubscribe URL.'),
        emails: type('string.email[]')
          .and(type('1 <= unknown[] <= 10'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('An array of email addresses you want to send the test message to.'),
        'from_address?': type('string.email').describe(
          'You can either specify this address or specify a verified sender ID.',
        ),
        'sender_id?': type('number.integer').describe(
          'This ID must belong to a verified sender. Alternatively, you may supply a `from_address` email.',
        ),
        'suppression_group_id?': 'number.integer',
        template_id: type('string.uuid').describe(
          'The ID of the template that you would like to use. If you use a template that contains a subject and content (either text or HTML), then those values specified at the personalizations or message level will not be used.',
        ),
        'version_id_override?': type('string.uuid').describe(
          ' You can override the active template with an alternative template version by passing the version ID in this field. If this field is blank, the active template version will be used.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
