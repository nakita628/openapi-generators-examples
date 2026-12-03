import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        contacts: v.pipe(
          v.pipe(v.array(ContactRequestSchema), v.minLength(1), v.maxLength(30000)),
          v.description(
            'One or more contacts objects that you intend to upsert. The available fields for a contact, including the required `email` field are described below.',
          ),
        ),
        list_ids: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('An array of List ID strings that this contact will be added to.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/contacts',
    sValidator('query', v.partial(v.object({ delete_all_contacts: v.string(), ids: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/contacts/batch',
    sValidator(
      'json',
      v.pipe(
        v.object({ ids: v.pipe(v.array(v.string()), v.maxLength(100)) }),
        v.description('Array of IDs'),
        v.metadata({ examples: [{ ids: ['1234', '1235'] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/marketing/contacts/count', (c) => { throw new Error('Not implemented') })
  .get('/marketing/contacts/exports', (c) => { throw new Error('Not implemented') })
  .post(
    '/marketing/contacts/exports',
    sValidator(
      'json',
      v.object({
        file_type: v.pipe(
          v.optional(v.picklist(['csv', 'json']), 'csv'),
          v.description('File type for export file. Choose from `json` or `csv`.'),
        ),
        list_ids: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('IDs of the contact lists you want to export.'),
          ),
        ),
        max_file_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 5000),
          v.description(
            'The maximum size of an export file in MB. Note that when this option is specified, multiple output files may be returned from the export.',
          ),
        ),
        notifications: v.optional(v.partial(v.object({ email: v.boolean() }))),
        segment_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('IDs of the contact segments you want to export.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/contacts/exports/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/marketing/contacts/imports',
    sValidator(
      'json',
      v.object({
        field_mappings: v.pipe(
          v.pipe(v.array(v.union([v.string(), v.nullable(v.any())])), v.minLength(1)),
          v.description('Import file header to reserved/custom field mapping.'),
        ),
        file_type: v.pipe(v.literal('csv'), v.description('Upload file type.')),
        list_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('All contacts will be added to each of the specified lists.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/contacts/imports/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/contacts/search',
    sValidator(
      'json',
      v.pipe(
        v.object({ query: v.string() }),
        v.metadata({
          examples: [
            {
              query:
                "email LIKE 'ENTER_COMPLETE_OR_PARTIAL_EMAIL_ADDRESS_HERE%' AND CONTAINS(list_ids, 'YOUR_LIST_IDs')",
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/contacts/search/emails',
    sValidator(
      'json',
      v.pipe(
        v.object({
          emails: v.pipe(
            v.array(v.pipe(v.string(), v.maxCodePoints(100))),
            v.description(
              'One or more primary emails and/or alternate emails to search through your contacts for.',
            ),
          ),
        }),
        v.description(''),
        v.metadata({
          examples: [
            { emails: ['jane_doe@example.com', 'john_doe@example.com', 'joann_doe@example.com'] },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/marketing/contacts/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/marketing/field_definitions', (c) => { throw new Error('Not implemented') })
  .post(
    '/marketing/field_definitions',
    sValidator(
      'json',
      v.pipe(
        v.object({
          field_type: v.picklist(['Text', 'Number', 'Date']),
          name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        }),
        v.metadata({ examples: [{ field_type: 'Text', name: 'custom_field_name' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/field_definitions/:custom_field_id',
    sValidator('param', v.object({ custom_field_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/marketing/field_definitions/:custom_field_id',
    sValidator('param', v.object({ custom_field_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)) }),
        v.metadata({ examples: [{ name: 'new_custom_field_name' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/lists',
    sValidator(
      'query',
      v.object({
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        page_token: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/lists',
    sValidator(
      'json',
      v.pipe(
        v.object({
          name: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
            v.description('Your name for your list'),
          ),
        }),
        v.metadata({ examples: [{ name: 'list-name' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/lists/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        contact_sample: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/lists/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        delete_contacts: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/marketing/lists/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({ name: v.pipe(v.string(), v.description('Your name for your list.')) }),
        ),
        v.metadata({ examples: [{ name: 'updated-list-name' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/lists/:id/contacts',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.object({ contact_ids: v.pipe(v.string(), v.minCodePoints(1)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/lists/:id/contacts/count',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/segments',
    sValidator(
      'query',
      v.object({
        parent_list_ids: v.optional(v.string()),
        no_parent_list_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/segments',
    sValidator(
      'json',
      v.intersect([
        SegmentWriteV2Schema,
        v.partial(
          v.object({
            parent_list_id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
                v.codePoints(36),
              ),
              v.description(
                'The id of the list if this segment is a child of a list.  This implies the query is rewritten as `(${query_dsl}) AND CONTAINS(list_ids, ${parent_list_id})`',
              ),
            ),
          }),
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/segments/2.0',
    sValidator(
      'query',
      v.object({
        parent_list_ids: v.optional(v.string()),
        no_parent_list_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/marketing/segments/2.0', sValidator('json', SegmentWriteV2Schema), (c) => { throw new Error('Not implemented') })
  .get(
    '/marketing/segments/2.0/:segment_id',
    sValidator('param', v.object({ segment_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          contacts_sample: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/segments/2.0/:segment_id',
    sValidator('param', v.object({ segment_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/marketing/segments/2.0/:segment_id',
    sValidator('param', v.object({ segment_id: v.string() })),
    sValidator('json', SegmentUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/segments/delete',
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            ids: v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              ids: [
                'a14dcc63-d651-4c57-9826-4a3705f5c78d',
                'f3de551e-dc5c-4d42-bd08-c7f87f87f0e8',
                '1b8107b5-adf4-401c-8865-fa84ba178fb9',
                'd7900715-c904-4728-acff-9ab79627579e',
                '16641f5b-cfa3-41b9-9626-244488ee85b1',
              ],
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/segments/:segment_id',
    sValidator(
      'param',
      v.object({
        segment_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.codePoints(36),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          query_json: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/segments/:segment_id',
    sValidator(
      'param',
      v.object({
        segment_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.codePoints(36),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/marketing/segments/:segment_id',
    sValidator(
      'param',
      v.object({
        segment_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.codePoints(36),
        ),
      }),
    ),
    sValidator('json', SegmentWriteV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/senders',
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          address: v.pipe(
            v.string(),
            v.description('The physical address of the sender identity.'),
          ),
          address_2: v.optional(
            v.pipe(v.string(), v.description('Additional sender identity address information.')),
          ),
          city: v.pipe(v.string(), v.description('The city of the sender identity.')),
          country: v.pipe(v.string(), v.description('The country of the sender identity.')),
          from: v.object({
            email: v.pipe(
              v.string(),
              v.description(
                'This is where the email will appear to originate from for your recipient',
              ),
            ),
            name: v.pipe(
              v.string(),
              v.description(
                'This is the name appended to the from email field. IE - Your name or company name.',
              ),
            ),
          }),
          nickname: v.pipe(
            v.string(),
            v.description('A nickname for the sender identity. Not used for sending.'),
          ),
          reply_to: v.optional(
            v.object({
              email: v.pipe(
                v.string(),
                v.description('This is the email that your recipient will reply to.'),
              ),
              name: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'This is the name appended to the reply to email field. IE - Your name or company name.',
                  ),
                ),
              ),
            }),
          ),
          state: v.optional(v.pipe(v.string(), v.description('The state of the sender identity.'))),
          zip: v.optional(v.pipe(v.string(), v.description('The zipcode of the sender identity.'))),
        }),
        v.metadata({
          examples: [
            {
              address: '1234 Fake St.',
              address_2: '',
              city: 'San Francisco',
              country: 'United States',
              from: { email: 'orders@example.com', name: 'Example Orders' },
              nickname: 'Example Orders',
              reply_to: { email: 'support@example.com', name: 'Example Support' },
              state: 'CA',
              zip: '94105',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/singlesends',
    sValidator(
      'query',
      v.partial(
        v.object({
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_token: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/marketing/singlesends', sValidator('json', SinglesendRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/marketing/singlesends',
    sValidator(
      'query',
      v.partial(
        v.object({
          ids: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.minLength(1),
            v.maxLength(50),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/marketing/singlesends/categories', (c) => { throw new Error('Not implemented') })
  .post(
    '/marketing/singlesends/search',
    sValidator(
      'query',
      v.partial(
        v.object({
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_token: v.string(),
        }),
      ),
    ),
    sValidator('json', SinglesendSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/marketing/singlesends/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/marketing/singlesends/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
            v.description(
              "The name of the duplicate Single Send. If you choose to leave the name field blank, your duplicate will be assigned the name of the Single Send it was copied from with the text 'Copy of ' prepended to it. The end of the new Single Send name, including 'Copy of ', will be trimmed if the name exceeds the character limit.",
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/singlesends/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/marketing/singlesends/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', SinglesendRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/marketing/singlesends/:id/schedule',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          send_at: v.pipe(
            v.literal('now'),
            v.description(
              'This is the ISO 8601 time at which to send the Single Send; must be in future, or the string "now"',
            ),
          ),
        }),
        v.metadata({ examples: [{ send_at: '3752-01-28T23:21:52.575Z' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/singlesends/:id/schedule',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/stats/automations',
    sValidator(
      'query',
      v.object({
        automation_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.minLength(1),
            v.maxLength(25),
          ),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        page_token: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/stats/automations/export',
    sValidator(
      'query',
      v.object({
        ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.minLength(1),
            v.maxLength(50),
          ),
        ),
        timezone: v.optional(v.string(), 'UTC'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/stats/automations/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        group_by: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('step_id')),
          ),
        ),
        step_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        aggregated_by: v.optional(v.picklist(['day', 'total']), 'total'),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          '',
        ),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          '',
        ),
        timezone: v.optional(v.string(), 'UTC'),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        page_token: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/stats/automations/:id/links',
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
    sValidator(
      'query',
      v.object({
        group_by: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('step_id')),
          ),
        ),
        step_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        page_token: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/stats/singlesends',
    sValidator(
      'query',
      v.object({
        singlesend_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.minLength(1),
            v.maxLength(25),
          ),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        page_token: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/stats/singlesends/export',
    sValidator(
      'query',
      v.object({
        ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.minLength(1),
            v.maxLength(50),
          ),
        ),
        timezone: v.optional(v.string(), 'UTC'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/stats/singlesends/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        aggregated_by: v.optional(v.picklist(['day', 'total']), 'total'),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          '',
        ),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          '',
        ),
        timezone: v.optional(v.string(), 'UTC'),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        page_token: v.optional(v.string()),
        group_by: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['ab_variation', 'ab_phase'])),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/stats/singlesends/:id/links',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        page_token: v.optional(v.string()),
        group_by: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['ab_variation', 'ab_phase'])),
          ),
        ),
        ab_variation_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        ab_phase_id: v.optional(v.picklist(['test', 'send'])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/test/send_email',
    sValidator(
      'json',
      v.pipe(
        v.object({
          custom_unsubscribe_url: v.optional(
            v.pipe(v.string(), v.description('A custom unsubscribe URL.')),
          ),
          emails: v.pipe(
            v.pipe(
              v.array(v.pipe(v.string(), v.email())),
              v.minLength(1),
              v.maxLength(10),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('An array of email addresses you want to send the test message to.'),
          ),
          from_address: v.optional(
            v.pipe(
              v.pipe(v.string(), v.email()),
              v.description('You can either specify this address or specify a verified sender ID.'),
            ),
          ),
          sender_id: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'This ID must belong to a verified sender. Alternatively, you may supply a `from_address` email.',
              ),
            ),
          ),
          suppression_group_id: v.optional(v.pipe(v.number(), v.integer())),
          template_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'The ID of the template that you would like to use. If you use a template that contains a subject and content (either text or HTML), then those values specified at the personalizations or message level will not be used.',
            ),
          ),
          version_id_override: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description(
                ' You can override the active template with an alternative template version by passing the version ID in this field. If this field is blank, the active template version will be used.',
              ),
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              custom_unsubscribe_url: 'https://example.com/unsubscribe',
              emails: ['janedoe@example.com', 'tiramisu@example.com', 'bundt@example.com'],
              sender_id: 6060664,
              suppression_group_id: 21865513,
              template_id: 'f8f77db8-b9fa-4b3c-9ee8-de3d582016b8',
              version_id_override: '7734f757-8eb8-4d22-b7f0-779a72f32986',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
