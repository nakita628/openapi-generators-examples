import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'json',
      Type.Object({
        contacts: Type.Array(ContactRequestSchema, {
          minItems: 1,
          maxItems: 30000,
          description:
            'One or more contacts objects that you intend to upsert. The available fields for a contact, including the required `email` field are described below.',
        }),
        list_ids: Type.Optional(
          Type.Array(Type.String({ format: 'uuid' }), {
            description: 'An array of List ID strings that this contact will be added to.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/contacts',
    tbValidator(
      'query',
      Type.Object({
        delete_all_contacts: Type.Optional(Type.String()),
        ids: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/contacts/batch',
    tbValidator(
      'json',
      Type.Object(
        { ids: Type.Array(Type.String(), { maxItems: 100 }) },
        { description: 'Array of IDs', examples: [{ ids: ['1234', '1235'] }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/marketing/contacts/count', (c) => { throw new Error('Not implemented') })
  .get('/marketing/contacts/exports', (c) => { throw new Error('Not implemented') })
  .post(
    '/marketing/contacts/exports',
    tbValidator(
      'json',
      Type.Object({
        file_type: Type.Optional(
          Type.Union([Type.Literal('csv'), Type.Literal('json')], {
            description: 'File type for export file. Choose from `json` or `csv`.',
            default: 'csv',
          }),
        ),
        list_ids: Type.Optional(
          Type.Array(Type.String({ format: 'uuid' }), {
            description: 'IDs of the contact lists you want to export.',
          }),
        ),
        max_file_size: Type.Optional(
          Type.Integer({
            description:
              'The maximum size of an export file in MB. Note that when this option is specified, multiple output files may be returned from the export.',
            default: 5000,
          }),
        ),
        notifications: Type.Optional(Type.Object({ email: Type.Optional(Type.Boolean()) })),
        segment_ids: Type.Optional(
          Type.Array(Type.String(), {
            description: 'IDs of the contact segments you want to export.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/contacts/exports/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/marketing/contacts/imports',
    tbValidator(
      'json',
      Type.Object({
        field_mappings: Type.Array(
          Type.Union([Type.String(), Type.Union([Type.Any(), Type.Null()])]),
          { minItems: 1, description: 'Import file header to reserved/custom field mapping.' },
        ),
        file_type: Type.Literal('csv', { description: 'Upload file type.' }),
        list_ids: Type.Optional(
          Type.Array(Type.String(), {
            description: 'All contacts will be added to each of the specified lists.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/contacts/imports/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/contacts/search',
    tbValidator(
      'json',
      Type.Object(
        { query: Type.String() },
        {
          examples: [
            {
              query:
                "email LIKE 'ENTER_COMPLETE_OR_PARTIAL_EMAIL_ADDRESS_HERE%' AND CONTAINS(list_ids, 'YOUR_LIST_IDs')",
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/contacts/search/emails',
    tbValidator(
      'json',
      Type.Object(
        {
          emails: Type.Array(Type.String({ maxLength: 100 }), {
            description:
              'One or more primary emails and/or alternate emails to search through your contacts for.',
          }),
        },
        {
          description: '',
          examples: [
            { emails: ['jane_doe@example.com', 'john_doe@example.com', 'joann_doe@example.com'] },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/contacts/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/marketing/field_definitions', (c) => { throw new Error('Not implemented') })
  .post(
    '/marketing/field_definitions',
    tbValidator(
      'json',
      Type.Object(
        {
          field_type: Type.Union([
            Type.Literal('Text'),
            Type.Literal('Number'),
            Type.Literal('Date'),
          ]),
          name: Type.String({ minLength: 1, maxLength: 100 }),
        },
        { examples: [{ field_type: 'Text', name: 'custom_field_name' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/field_definitions/:custom_field_id',
    tbValidator('param', Type.Object({ custom_field_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/marketing/field_definitions/:custom_field_id',
    tbValidator('param', Type.Object({ custom_field_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        { name: Type.String({ minLength: 1, maxLength: 100 }) },
        { examples: [{ name: 'new_custom_field_name' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/lists',
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '100',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_token: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/lists',
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({
            minLength: 1,
            maxLength: 100,
            description: 'Your name for your list',
          }),
        },
        { examples: [{ name: 'list-name' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/lists/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        contact_sample: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/lists/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        delete_contacts: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/marketing/lists/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        { name: Type.Optional(Type.String({ description: 'Your name for your list.' })) },
        { examples: [{ name: 'updated-list-name' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/lists/:id/contacts',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ contact_ids: Type.String({ minLength: 1 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/lists/:id/contacts/count',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/segments',
    tbValidator(
      'query',
      Type.Object({
        parent_list_ids: Type.Optional(Type.String()),
        no_parent_list_id: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/segments',
    tbValidator(
      'json',
      Type.Intersect([
        SegmentWriteV2Schema,
        Type.Object({
          parent_list_id: Type.Optional(
            Type.String({
              format: 'uuid',
              minLength: 36,
              maxLength: 36,
              description:
                'The id of the list if this segment is a child of a list.  This implies the query is rewritten as `(${query_dsl}) AND CONTAINS(list_ids, ${parent_list_id})`',
            }),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/segments/2.0',
    tbValidator(
      'query',
      Type.Object({
        parent_list_ids: Type.Optional(Type.String()),
        no_parent_list_id: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/marketing/segments/2.0', tbValidator('json', SegmentWriteV2Schema), (c) => { throw new Error('Not implemented') })
  .get(
    '/marketing/segments/2.0/:segment_id',
    tbValidator('param', Type.Object({ segment_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        contacts_sample: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/segments/2.0/:segment_id',
    tbValidator('param', Type.Object({ segment_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/marketing/segments/2.0/:segment_id',
    tbValidator('param', Type.Object({ segment_id: Type.String() })),
    tbValidator('json', SegmentUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/segments/delete',
    tbValidator(
      'json',
      Type.Object(
        { ids: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))) },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/segments/:segment_id',
    tbValidator(
      'param',
      Type.Object({ segment_id: Type.String({ format: 'uuid', minLength: 36, maxLength: 36 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        query_json: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/segments/:segment_id',
    tbValidator(
      'param',
      Type.Object({ segment_id: Type.String({ format: 'uuid', minLength: 36, maxLength: 36 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/marketing/segments/:segment_id',
    tbValidator(
      'param',
      Type.Object({ segment_id: Type.String({ format: 'uuid', minLength: 36, maxLength: 36 }) }),
    ),
    tbValidator('json', SegmentWriteV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/senders',
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          address: Type.String({ description: 'The physical address of the sender identity.' }),
          address_2: Type.Optional(
            Type.String({ description: 'Additional sender identity address information.' }),
          ),
          city: Type.String({ description: 'The city of the sender identity.' }),
          country: Type.String({ description: 'The country of the sender identity.' }),
          from: Type.Object({
            email: Type.String({
              description:
                'This is where the email will appear to originate from for your recipient',
            }),
            name: Type.String({
              description:
                'This is the name appended to the from email field. IE - Your name or company name.',
            }),
          }),
          nickname: Type.String({
            description: 'A nickname for the sender identity. Not used for sending.',
          }),
          reply_to: Type.Optional(
            Type.Object({
              email: Type.String({
                description: 'This is the email that your recipient will reply to.',
              }),
              name: Type.Optional(
                Type.String({
                  description:
                    'This is the name appended to the reply to email field. IE - Your name or company name.',
                }),
              ),
            }),
          ),
          state: Type.Optional(Type.String({ description: 'The state of the sender identity.' })),
          zip: Type.Optional(Type.String({ description: 'The zipcode of the sender identity.' })),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/singlesends',
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_token: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/marketing/singlesends', tbValidator('json', SinglesendRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/marketing/singlesends',
    tbValidator(
      'query',
      Type.Object({ ids: Type.Optional(Type.Array(Type.String(), { minItems: 1, maxItems: 50 })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/marketing/singlesends/categories', (c) => { throw new Error('Not implemented') })
  .post(
    '/marketing/singlesends/search',
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_token: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', SinglesendSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/singlesends/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/singlesends/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 100,
            description:
              "The name of the duplicate Single Send. If you choose to leave the name field blank, your duplicate will be assigned the name of the Single Send it was copied from with the text 'Copy of ' prepended to it. The end of the new Single Send name, including 'Copy of ', will be trimmed if the name exceeds the character limit.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/singlesends/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/marketing/singlesends/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', SinglesendRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/marketing/singlesends/:id/schedule',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          send_at: Type.Literal('now', {
            description:
              'This is the ISO 8601 time at which to send the Single Send; must be in future, or the string "now"',
          }),
        },
        { examples: [{ send_at: '3752-01-28T23:21:52.575Z' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/singlesends/:id/schedule',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/stats/automations',
    tbValidator(
      'query',
      Type.Object({
        automation_ids: Type.Optional(Type.Array(Type.String(), { minItems: 1, maxItems: 25 })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_token: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/stats/automations/export',
    tbValidator(
      'query',
      Type.Object({
        ids: Type.Optional(Type.Array(Type.String(), { minItems: 1, maxItems: 50 })),
        timezone: Type.Optional(Type.String({ default: 'UTC' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/stats/automations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        group_by: Type.Optional(Type.Array(Type.Literal('step_id'))),
        step_ids: Type.Optional(Type.Array(Type.String({ format: 'uuid' }), { uniqueItems: true })),
        aggregated_by: Type.Optional(
          Type.Union([Type.Literal('day'), Type.Literal('total')], { default: 'total' }),
        ),
        start_date: Type.Optional(Type.String({ format: 'date', default: '' })),
        end_date: Type.Optional(Type.String({ format: 'date', default: '' })),
        timezone: Type.Optional(Type.String({ default: 'UTC' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_token: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/stats/automations/:id/links',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        group_by: Type.Optional(Type.Array(Type.Literal('step_id'))),
        step_ids: Type.Optional(Type.Array(Type.String({ format: 'uuid' }), { uniqueItems: true })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_token: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/stats/singlesends',
    tbValidator(
      'query',
      Type.Object({
        singlesend_ids: Type.Optional(Type.Array(Type.String(), { minItems: 1, maxItems: 25 })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_token: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/stats/singlesends/export',
    tbValidator(
      'query',
      Type.Object({
        ids: Type.Optional(Type.Array(Type.String(), { minItems: 1, maxItems: 50 })),
        timezone: Type.Optional(Type.String({ default: 'UTC' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/stats/singlesends/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        aggregated_by: Type.Optional(
          Type.Union([Type.Literal('day'), Type.Literal('total')], { default: 'total' }),
        ),
        start_date: Type.Optional(Type.String({ format: 'date', default: '' })),
        end_date: Type.Optional(Type.String({ format: 'date', default: '' })),
        timezone: Type.Optional(Type.String({ default: 'UTC' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_token: Type.Optional(Type.String()),
        group_by: Type.Optional(
          Type.Array(Type.Union([Type.Literal('ab_variation'), Type.Literal('ab_phase')])),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/stats/singlesends/:id/links',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_token: Type.Optional(Type.String()),
        group_by: Type.Optional(
          Type.Array(Type.Union([Type.Literal('ab_variation'), Type.Literal('ab_phase')])),
        ),
        ab_variation_id: Type.Optional(Type.String({ format: 'uuid' })),
        ab_phase_id: Type.Optional(Type.Union([Type.Literal('test'), Type.Literal('send')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/test/send_email',
    tbValidator(
      'json',
      Type.Object(
        {
          custom_unsubscribe_url: Type.Optional(
            Type.String({ description: 'A custom unsubscribe URL.' }),
          ),
          emails: Type.Array(Type.String({ format: 'email' }), {
            minItems: 1,
            maxItems: 10,
            uniqueItems: true,
            description: 'An array of email addresses you want to send the test message to.',
          }),
          from_address: Type.Optional(
            Type.String({
              format: 'email',
              description: 'You can either specify this address or specify a verified sender ID.',
            }),
          ),
          sender_id: Type.Optional(
            Type.Integer({
              description:
                'This ID must belong to a verified sender. Alternatively, you may supply a `from_address` email.',
            }),
          ),
          suppression_group_id: Type.Optional(Type.Integer()),
          template_id: Type.String({
            format: 'uuid',
            description:
              'The ID of the template that you would like to use. If you use a template that contains a subject and content (either text or HTML), then those values specified at the personalizations or message level will not be used.',
          }),
          version_id_override: Type.Optional(
            Type.String({
              format: 'uuid',
              description:
                ' You can override the active template with an alternative template version by passing the version ID in this field. If this field is blank, the active template version will be used.',
            }),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
