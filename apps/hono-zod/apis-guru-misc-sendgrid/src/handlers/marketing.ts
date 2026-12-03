import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        contacts: z
          .array(ContactRequestSchema)
          .min(1)
          .max(30000)
          .meta({
            description:
              'One or more contacts objects that you intend to upsert. The available fields for a contact, including the required `email` field are described below.',
          }),
        list_ids: z
          .array(z.uuid())
          .meta({ description: 'An array of List ID strings that this contact will be added to.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/contacts',
    sValidator(
      'query',
      z.object({
        delete_all_contacts: z.string().exactOptional(),
        ids: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/contacts/batch',
    sValidator(
      'json',
      z
        .object({ ids: z.array(z.string()).max(100) })
        .meta({ description: 'Array of IDs', examples: [{ ids: ['1234', '1235'] }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/marketing/contacts/count', (c) => { throw new Error('Not implemented') })
  .get('/marketing/contacts/exports', (c) => { throw new Error('Not implemented') })
  .post(
    '/marketing/contacts/exports',
    sValidator(
      'json',
      z.object({
        file_type: z
          .enum(['csv', 'json'])
          .default('csv')
          .meta({ description: 'File type for export file. Choose from `json` or `csv`.' })
          .exactOptional(),
        list_ids: z
          .array(z.uuid())
          .meta({ description: 'IDs of the contact lists you want to export.' })
          .exactOptional(),
        max_file_size: z
          .int()
          .default(5000)
          .meta({
            description:
              'The maximum size of an export file in MB. Note that when this option is specified, multiple output files may be returned from the export.',
          })
          .exactOptional(),
        notifications: z.object({ email: z.boolean().exactOptional() }).exactOptional(),
        segment_ids: z
          .array(z.string())
          .meta({ description: 'IDs of the contact segments you want to export.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/contacts/exports/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/marketing/contacts/imports',
    sValidator(
      'json',
      z.object({
        field_mappings: z
          .array(z.union([z.string(), z.any().nullable()]))
          .min(1)
          .meta({ description: 'Import file header to reserved/custom field mapping.' }),
        file_type: z.literal('csv').meta({ description: 'Upload file type.' }),
        list_ids: z
          .array(z.string())
          .meta({ description: 'All contacts will be added to each of the specified lists.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/contacts/imports/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/contacts/search',
    sValidator(
      'json',
      z
        .object({ query: z.string() })
        .meta({
          examples: [
            {
              query:
                "email LIKE 'ENTER_COMPLETE_OR_PARTIAL_EMAIL_ADDRESS_HERE%' AND CONTAINS(list_ids, 'YOUR_LIST_IDs')",
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/contacts/search/emails',
    sValidator(
      'json',
      z
        .object({
          emails: z
            .array(z.string().max(100))
            .meta({
              description:
                'One or more primary emails and/or alternate emails to search through your contacts for.',
            }),
        })
        .meta({
          description: '',
          examples: [
            { emails: ['jane_doe@example.com', 'john_doe@example.com', 'joann_doe@example.com'] },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/marketing/contacts/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/marketing/field_definitions', (c) => { throw new Error('Not implemented') })
  .post(
    '/marketing/field_definitions',
    sValidator(
      'json',
      z
        .object({
          field_type: z.enum(['Text', 'Number', 'Date']),
          name: z.string().min(1).max(100),
        })
        .meta({ examples: [{ field_type: 'Text', name: 'custom_field_name' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/field_definitions/:custom_field_id',
    sValidator('param', z.object({ custom_field_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/marketing/field_definitions/:custom_field_id',
    sValidator('param', z.object({ custom_field_id: z.string() })),
    sValidator(
      'json',
      z
        .object({ name: z.string().min(1).max(100) })
        .meta({ examples: [{ name: 'new_custom_field_name' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/lists',
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/lists',
    sValidator(
      'json',
      z
        .object({
          name: z.string().min(1).max(100).meta({ description: 'Your name for your list' }),
        })
        .meta({ examples: [{ name: 'list-name' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/lists/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({ contact_sample: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/lists/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({ delete_contacts: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/marketing/lists/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'Your name for your list.' }).exactOptional(),
        })
        .meta({ examples: [{ name: 'updated-list-name' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/lists/:id/contacts',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ contact_ids: z.string().min(1) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/lists/:id/contacts/count',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/segments',
    sValidator(
      'query',
      z.object({
        parent_list_ids: z.string().exactOptional(),
        no_parent_list_id: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/segments',
    sValidator(
      'json',
      z.intersection(
        SegmentWriteV2Schema,
        z.object({
          parent_list_id: z
            .uuid()
            .length(36)
            .meta({
              description:
                'The id of the list if this segment is a child of a list.  This implies the query is rewritten as `(${query_dsl}) AND CONTAINS(list_ids, ${parent_list_id})`',
            })
            .exactOptional(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/segments/2.0',
    sValidator(
      'query',
      z.object({
        parent_list_ids: z.string().exactOptional(),
        no_parent_list_id: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/marketing/segments/2.0', sValidator('json', SegmentWriteV2Schema), (c) => { throw new Error('Not implemented') })
  .get(
    '/marketing/segments/2.0/:segment_id',
    sValidator('param', z.object({ segment_id: z.string() })),
    sValidator('query', z.object({ contacts_sample: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/segments/2.0/:segment_id',
    sValidator('param', z.object({ segment_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/marketing/segments/2.0/:segment_id',
    sValidator('param', z.object({ segment_id: z.string() })),
    sValidator('json', SegmentUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/segments/delete',
    sValidator(
      'json',
      z
        .object({ ids: z.array(z.uuid()).exactOptional() })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/segments/:segment_id',
    sValidator('param', z.object({ segment_id: z.uuid().length(36) })),
    sValidator('query', z.object({ query_json: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/segments/:segment_id',
    sValidator('param', z.object({ segment_id: z.uuid().length(36) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/marketing/segments/:segment_id',
    sValidator('param', z.object({ segment_id: z.uuid().length(36) })),
    sValidator('json', SegmentWriteV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/senders',
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          address: z.string().meta({ description: 'The physical address of the sender identity.' }),
          address_2: z
            .string()
            .meta({ description: 'Additional sender identity address information.' })
            .exactOptional(),
          city: z.string().meta({ description: 'The city of the sender identity.' }),
          country: z.string().meta({ description: 'The country of the sender identity.' }),
          from: z.object({
            email: z
              .string()
              .meta({
                description:
                  'This is where the email will appear to originate from for your recipient',
              }),
            name: z
              .string()
              .meta({
                description:
                  'This is the name appended to the from email field. IE - Your name or company name.',
              }),
          }),
          nickname: z
            .string()
            .meta({ description: 'A nickname for the sender identity. Not used for sending.' }),
          reply_to: z
            .object({
              email: z
                .string()
                .meta({ description: 'This is the email that your recipient will reply to.' }),
              name: z
                .string()
                .meta({
                  description:
                    'This is the name appended to the reply to email field. IE - Your name or company name.',
                })
                .exactOptional(),
            })
            .exactOptional(),
          state: z
            .string()
            .meta({ description: 'The state of the sender identity.' })
            .exactOptional(),
          zip: z
            .string()
            .meta({ description: 'The zipcode of the sender identity.' })
            .exactOptional(),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/singlesends',
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/marketing/singlesends', sValidator('json', SinglesendRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/marketing/singlesends',
    sValidator(
      'query',
      z.object({
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).min(1).max(50),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/marketing/singlesends/categories', (c) => { throw new Error('Not implemented') })
  .post(
    '/marketing/singlesends/search',
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    ),
    sValidator('json', SinglesendSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/marketing/singlesends/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/marketing/singlesends/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              "The name of the duplicate Single Send. If you choose to leave the name field blank, your duplicate will be assigned the name of the Single Send it was copied from with the text 'Copy of ' prepended to it. The end of the new Single Send name, including 'Copy of ', will be trimmed if the name exceeds the character limit.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/singlesends/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/marketing/singlesends/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', SinglesendRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/marketing/singlesends/:id/schedule',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z
        .object({
          send_at: z
            .literal('now')
            .meta({
              description:
                'This is the ISO 8601 time at which to send the Single Send; must be in future, or the string "now"',
            }),
        })
        .meta({ examples: [{ send_at: '3752-01-28T23:21:52.575Z' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/singlesends/:id/schedule',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/stats/automations',
    sValidator(
      'query',
      z.object({
        automation_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).min(1).max(25),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(50)
          .exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/stats/automations/export',
    sValidator(
      'query',
      z.object({
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).min(1).max(50),
          )
          .exactOptional(),
        timezone: z.string().default('UTC').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/stats/automations/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        group_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('step_id')),
          )
          .exactOptional(),
        step_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        aggregated_by: z.enum(['day', 'total']).default('total').exactOptional(),
        start_date: z.iso.date().default('').exactOptional(),
        end_date: z.iso.date().default('').exactOptional(),
        timezone: z.string().default('UTC').exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(50)
          .exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/stats/automations/:id/links',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        group_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('step_id')),
          )
          .exactOptional(),
        step_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(50)
          .exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/stats/singlesends',
    sValidator(
      'query',
      z.object({
        singlesend_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).min(1).max(25),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(50)
          .exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/stats/singlesends/export',
    sValidator(
      'query',
      z.object({
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).min(1).max(50),
          )
          .exactOptional(),
        timezone: z.string().default('UTC').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/stats/singlesends/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        aggregated_by: z.enum(['day', 'total']).default('total').exactOptional(),
        start_date: z.iso.date().default('').exactOptional(),
        end_date: z.iso.date().default('').exactOptional(),
        timezone: z.string().default('UTC').exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(50)
          .exactOptional(),
        page_token: z.string().exactOptional(),
        group_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['ab_variation', 'ab_phase'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/stats/singlesends/:id/links',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(50)
          .exactOptional(),
        page_token: z.string().exactOptional(),
        group_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['ab_variation', 'ab_phase'])),
          )
          .exactOptional(),
        ab_variation_id: z.uuid().exactOptional(),
        ab_phase_id: z.enum(['test', 'send']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/test/send_email',
    sValidator(
      'json',
      z
        .object({
          custom_unsubscribe_url: z
            .string()
            .meta({ description: 'A custom unsubscribe URL.' })
            .exactOptional(),
          emails: z
            .array(z.email())
            .min(1)
            .max(10)
            .refine((val) => new Set(val).size === val.length)
            .meta({
              description: 'An array of email addresses you want to send the test message to.',
            }),
          from_address: z
            .email()
            .meta({
              description: 'You can either specify this address or specify a verified sender ID.',
            })
            .exactOptional(),
          sender_id: z
            .int()
            .meta({
              description:
                'This ID must belong to a verified sender. Alternatively, you may supply a `from_address` email.',
            })
            .exactOptional(),
          suppression_group_id: z.int().exactOptional(),
          template_id: z
            .uuid()
            .meta({
              description:
                'The ID of the template that you would like to use. If you use a template that contains a subject and content (either text or HTML), then those values specified at the personalizations or message level will not be used.',
            }),
          version_id_override: z
            .uuid()
            .meta({
              description:
                ' You can override the active template with an alternative template version by passing the version ID in this field. If this field is blank, the active template version will be used.',
            })
            .exactOptional(),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
