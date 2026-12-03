import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AllSegmentsResponseSchema,
  AutomationsLinkStatsResponseSchema,
  AutomationsResponseSchema,
  ContactDetails2Schema,
  ContactDetails3Schema,
  ContactExportSchema,
  ContactImportSchema,
  ContactRequestSchema,
  CustomFieldDefinitionsResponseSchema,
  FullSegmentSchema,
  ListSchema,
  MetadataSchema,
  ReservedFieldDefinitionsResponseSchema,
  SegmentResponseSchema,
  SegmentSummarySchema,
  SegmentWriteV2Schema,
  SelfmetadataSchema,
  SenderIDSchema,
  SinglesendRequestSchema,
  SinglesendResponseSchema,
  SinglesendResponseShortSchema,
  SinglesendScheduleSchema,
  SinglesendsLinkStatsResponseSchema,
  SinglesendsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const marketingRouter = t.router({
  getMarketingContacts: t.procedure
    .output(
      type({
        '_metadata?': SelfmetadataSchema,
        'contact_count?': 'number.integer',
        'result?': type(ContactDetails3Schema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMarketingContacts: t.procedure
    .input(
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
    )
    .output(
      type({
        'job_id?': type('string').describe(
          'Indicates that the contacts are queued for processing. Check the job status with the "Import Contacts Status" endpoint.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingContacts: t.procedure
    .input(type({ 'delete_all_contacts?': 'string', 'ids?': 'string' }))
    .output(
      type({ job_id: type({}).describe('The deletion job ID.') }).describe(
        'The deletion job has been accepted and is being processed.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingContactsBatch: t.procedure
    .input(type({ ids: type('string[]').and(type('unknown[] <= 100')) }).describe('Array of IDs'))
    .output(type({ 'result?': type(ContactDetails3Schema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingContactsCount: t.procedure
    .output(
      type({
        'billable_breakdown?': type({
          'breakdown?': type({}).describe(
            "A map of each subuser's billable contact usage. Each key is the subuser's ID and each value is the usage thus far this month.",
          ),
          'total?': type('number.integer').describe(
            "The sum of all the subuser's billable contacts",
          ),
        }).describe(
          '`billable_breakdown` will only appear to the parent user in an account with subusers.',
        ),
        'billable_count?': type('number.integer >= 0').describe(
          'The count of contacts this month for billing purposes.',
        ),
        contact_count: type('number.integer').describe('The total number of contacts.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingContactsExports: t.procedure
    .output(
      type({
        '_metadata?': type({
          'next?': type('string').describe('Link to next page.'),
          'prev?': 'string',
          'self?': type('string').describe('Link to this page.'),
        }),
        'result?': type(
          type({
            '_metadata?': type({ 'next?': 'string', 'prev?': 'string', 'self?': 'string' }),
            'completed_at?': type('string').describe(
              'This ISO8601 timestamp when the export was completed.',
            ),
            'created_at?': type('string').describe(
              'This ISO8601 timestamp when the export was created.',
            ),
            'expires_at?': type('string').describe(
              'This ISO8601 timestamp when the export expires.',
            ),
            'export_type?': type('string').describe(
              'Allowed types: `contacts_export`, `list_export`, or `segment_export`.',
            ),
            'id?': type('string').describe('Export jobs ID.'),
            'lists?': type(type({ 'ID?': 'string', 'Name?': 'string' })).array(),
            'segments?': type(type({ 'ID?': 'string', 'Name?': 'string' })).array(),
            'status?': type('string').describe('Allowed values: `pending`, `ready`, or `failure`.'),
            'urls?': type('string[]').describe(
              'One or more download URLs for the contact file(s) if the status is `ready`.',
            ),
            'user_id?': type('string').describe('User ID.'),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingContactsExports: t.procedure
    .input(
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
    )
    .output(
      type({
        _metadata: MetadataSchema,
        'id?': type('string').describe('The ID of the export job.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingContactsExportsId: t.procedure
    .input(type({ id: 'string' }))
    .output(ContactExportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMarketingContactsImports: t.procedure
    .input(
      type({
        field_mappings: type(type('string | unknown | null').array())
          .and(type('unknown[] >= 1'))
          .describe('Import file header to reserved/custom field mapping.'),
        file_type: type("'csv'").describe('Upload file type.'),
        'list_ids?': type('string[]').describe(
          'All contacts will be added to each of the specified lists.',
        ),
      }),
    )
    .output(
      type({
        'job_id?': type('string').describe('The ID of the import job.'),
        'upload_headers?': type(type({ header: 'string', value: 'string' }))
          .array()
          .describe('A list of headers that must be included in PUT request.'),
        'upload_uri?': type('string').describe('The URI to PUT the upload file to.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingContactsImportsId: t.procedure
    .input(type({ id: 'string' }))
    .output(ContactImportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingContactsSearch: t.procedure
    .input(type({ query: 'string' }))
    .output(
      type({
        '_metadata?': SelfmetadataSchema,
        contact_count: type('number').describe('The total number of contacts matched.'),
        'result?': type(ContactDetails3Schema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingContactsSearchEmails: t.procedure
    .input(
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
    )
    .output(type({ 'result?': type({ '+': 'reject' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingContactsId: t.procedure
    .input(type({ id: 'string' }))
    .output(ContactDetails3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingFieldDefinitions: t.procedure
    .output(
      type({
        '_metadata?': MetadataSchema,
        custom_fields: type(CustomFieldDefinitionsResponseSchema).array(),
        reserved_fields: ReservedFieldDefinitionsResponseSchema,
      })
        .narrow((data) => Object.keys(data).length >= 0)
        .narrow((data) => Object.keys(data).length <= 120),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingFieldDefinitions: t.procedure
    .input(
      type({
        field_type: "'Text' | 'Number' | 'Date'",
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    )
    .output(type(CustomFieldDefinitionsResponseSchema).and(type({ '_metadata?': MetadataSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingFieldDefinitionsCustomFieldId: t.procedure
    .input(type({ custom_field_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMarketingFieldDefinitionsCustomFieldId: t.procedure
    .input(
      type({
        custom_field_id: 'string',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    )
    .output(type(CustomFieldDefinitionsResponseSchema).and(type({ '_metadata?': MetadataSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingLists: t.procedure
    .input(type({ 'page_size?': 'number >= 1 & number <= 1000', 'page_token?': 'string' }))
    .output(type({ '_metadata?': MetadataSchema, 'result?': type(ListSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingLists: t.procedure
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('Your name for your list'),
      }),
    )
    .output(ListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingListsId: t.procedure
    .input(type({ id: 'string', 'contact_sample?': 'boolean' }))
    .output(type(ListSchema).and(type({ 'contact_sample?': ContactDetails2Schema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingListsId: t.procedure
    .input(type({ id: 'string', 'delete_contacts?': 'boolean' }))
    .output(
      type({ 'job_id?': type('string').describe('job_id of the async job') }).describe(
        'The delete has been accepted and is processing.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMarketingListsId: t.procedure
    .input(type({ id: 'string', 'name?': type('string').describe('Your name for your list.') }))
    .output(ListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingListsIdContacts: t.procedure
    .input(
      type({
        id: 'string',
        contact_ids: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(
      type({ 'job_id?': type('string').describe('job_id of the async job') }).describe(
        'The removal is accepted and processing.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingListsIdContactsCount: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'billable_count?': 'number.integer', 'contact_count?': 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingSegments: t.procedure
    .input(type({ 'parent_list_ids?': 'string', 'no_parent_list_id?': 'boolean' }))
    .output(
      type({
        results: type(type(SegmentSummarySchema).array())
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingSegments: t.procedure
    .input(
      type(SegmentWriteV2Schema).and(
        type({
          'parent_list_id?': type('string.uuid')
            .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
            .describe(
              'The id of the list if this segment is a child of a list.  This implies the query is rewritten as `(${query_dsl}) AND CONTAINS(list_ids, ${parent_list_id})`',
            ),
        }),
      ),
    )
    .output(FullSegmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingSegments20: t.procedure
    .input(type({ 'parent_list_ids?': 'string', 'no_parent_list_id?': 'boolean' }))
    .output(AllSegmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingSegments20: t.procedure
    .input(SegmentWriteV2Schema)
    .output(SegmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingSegments20SegmentId: t.procedure
    .input(type({ segment_id: 'string', 'contacts_sample?': 'boolean' }))
    .output(SegmentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingSegments20SegmentId: t.procedure
    .input(type({ segment_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMarketingSegments20SegmentId: t.procedure
    .input(
      type({
        segment_id: 'string',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('Name of the segment.'),
        'query_dsl?': type('string').describe(
          'SQL query which will filter contacts based on the conditions provided',
        ),
      }),
    )
    .output(SegmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingSegmentsDelete: t.procedure
    .input(type({ 'ids?': 'string.uuid[]' }))
    .output(
      type({
        'errors?': type(
          type({
            'error?': type('string').describe(
              'error message that indicates why segment cannot be deleted ("in-use", "segment not found", "invalid uuid")',
            ),
            'id?': type('string').describe('Segment ID'),
            'resources?': type({
              'ids?': type('string[]').describe('the resource ids'),
              'type?': type('string').describe('the type of resource in use (e.g., "automation")'),
            }).describe('resources in which segment is being used'),
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingSegmentsSegmentId: t.procedure
    .input(
      type({
        segment_id: type('string.uuid').narrow(
          (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
        ),
        'query_json?': 'boolean',
      }),
    )
    .output(FullSegmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingSegmentsSegmentId: t.procedure
    .input(
      type({
        segment_id: type('string.uuid').narrow(
          (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
        ),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMarketingSegmentsSegmentId: t.procedure
    .input(
      type({
        segment_id: type('string.uuid').narrow(
          (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('Name of the segment.'),
        'parent_list_ids?': type('string[]')
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'The array of list ids to filter contacts on when building this segment. It allows only one such list id for now. We will support more in future',
          ),
        query_dsl: type('string').describe(
          'SQL query which will filter contacts based on the conditions provided',
        ),
      }),
    )
    .output(FullSegmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingSenders: t.procedure
    .input(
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
    )
    .output(SenderIDSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingSinglesends: t.procedure
    .input(type({ 'page_size?': 'number.integer', 'page_token?': 'string' }))
    .output(
      type({
        '_metadata?': MetadataSchema,
        'result?': type(SinglesendResponseShortSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingSinglesends: t.procedure
    .input(SinglesendRequestSchema)
    .output(SinglesendResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingSinglesends: t.procedure
    .input(type({ 'ids?': type('string[]').and(type('1 <= unknown[] <= 50')) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingSinglesendsCategories: t.procedure
    .output(
      type({
        'categories?': type('string[]')
          .and(type('unknown[] <= 1000'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'list of latest one thousand unique categories associated with all Single Sends in ascending order',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingSinglesendsSearch: t.procedure
    .input(
      type({
        'page_size?': 'number.integer',
        'page_token?': 'string',
        'categories?': type('string[]')
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'categories to associate with this Single Send, match any single send that has at least one of the categories',
          ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('leading and trailing wildcard search on name of the Single Send'),
        'status?': type("'draft' | 'scheduled' | 'triggered'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('current status of the Single Send'),
      }),
    )
    .output(
      type({
        '_metadata?': MetadataSchema,
        'result?': type(SinglesendResponseShortSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingSinglesendsId: t.procedure
    .input(type({ id: 'string' }))
    .output(SinglesendResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingSinglesendsId: t.procedure
    .input(
      type({
        id: 'string',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            "The name of the duplicate Single Send. If you choose to leave the name field blank, your duplicate will be assigned the name of the Single Send it was copied from with the text 'Copy of ' prepended to it. The end of the new Single Send name, including 'Copy of ', will be trimmed if the name exceeds the character limit.",
          ),
      }),
    )
    .output(SinglesendResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingSinglesendsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchMarketingSinglesendsId: t.procedure
    .input(
      type({
        id: 'string',
        'categories?': type('string[]')
          .and(type('unknown[] <= 10'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The categories to associate with this Single Send.'),
        'email_config?': type({
          'custom_unsubscribe_url?': type('string.url | null').describe(
            'The URL allowing recipients to unsubscribe — you must provide this or the `suppression_group_id`.',
          ),
          'design_id?': type('string').describe(
            'A `design_id` can be used in place of `html_content`, `plain_content`, and/or `subject`. You can retrieve a design\'s ID from the ["List Designs" endpoint](https://sendgrid.api-docs.io/v3.0/designs-api/list-designs) or by pulling it from the design\'s detail page URL in the Marketing Campaigns App.',
          ),
          'editor?': type("'code' | 'design'").describe(
            'The editor — `"design"` or `"code"` — used to modify the Single Send\'s design in the Marketing Campaigns App.',
          ),
          'generate_plain_content?': type('boolean').describe(
            'If set to `true`, `plain_content` is always generated from `html_content`. If set to false, `plain_content` is not altered.',
          ),
          'html_content?': type('string').describe(
            'The HTML content of the Single Send. Do not include this field when using a `design_id`.',
          ),
          'ip_pool?': type('string | null').describe(
            'The name of the IP Pool from which the Single Send emails are sent.',
          ),
          'plain_content?': type('string').describe(
            'The plain text content of the Single Send. Do not include this field when using a `design_id`.',
          ),
          'sender_id?': type('number.integer | null').describe(
            'The ID of the verified Sender. You can retrieve a verified Sender\'s ID from the ["Get Verified Senders" endpoint](https://sendgrid.api-docs.io/v3.0/sender-verification/get-verified-senders) or by pulling it from the Sender\'s detail page URL in the SendGrid App.',
          ),
          'subject?': type('string').describe(
            'The subject line of the Single Send. Do not include this field when using a `design_id`.',
          ),
          'suppression_group_id?': type('number.integer | null').describe(
            'The ID of the Suppression Group to allow recipients to unsubscribe — you must provide this or the `custom_unsubscribe_url`.',
          ),
        }),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The name of the Single Send.'),
        'send_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The ISO 8601 time at which to send the Single Send — this must be set for a future time.',
        ),
        'send_to?': type({
          'all?': type('boolean').describe(
            'Set to `true` to send to All Contacts. If set to `false`, at least one `list_ids` or `segment_ids` value must be provided before the Single Send is scheduled to be sent to recipients.',
          ),
          'list_ids?': type('string.uuid[]')
            .and(type('unknown[] <= 10'))
            .describe('The recipient List IDs that will receive the Single Send.'),
          'segment_ids?': type('string.uuid[]')
            .and(type('unknown[] <= 10'))
            .describe('The recipient Segment IDs that will receive the Single Send.'),
        }),
      }),
    )
    .output(SinglesendResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMarketingSinglesendsIdSchedule: t.procedure
    .input(
      type({
        id: 'string',
        send_at: type("'now'").describe(
          'This is the ISO 8601 time at which to send the Single Send; must be in future, or the string "now"',
        ),
      }),
    )
    .output(
      type({
        'send_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(''),
        'status?': "'scheduled'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingSinglesendsIdSchedule: t.procedure
    .input(type({ id: 'string' }))
    .output(SinglesendScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingStatsAutomations: t.procedure
    .input(
      type({
        'automation_ids?': type('string[]').and(type('1 <= unknown[] <= 25')),
        'page_size?': 'number.integer >= 1 & number.integer <= 100',
        'page_token?': 'string',
      }),
    )
    .output(AutomationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingStatsAutomationsExport: t.procedure
    .input(
      type({ 'ids?': type('string[]').and(type('1 <= unknown[] <= 50')), 'timezone?': 'string' }),
    )
    .output(type('string').describe('CSV data'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingStatsAutomationsId: t.procedure
    .input(
      type({
        id: 'string',
        'group_by?': "'step_id'[]",
        'step_ids?': type('string.uuid[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'aggregated_by?': "'day' | 'total'",
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'timezone?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 100',
        'page_token?': 'string',
      }),
    )
    .output(AutomationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingStatsAutomationsIdLinks: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'group_by?': "'step_id'[]",
        'step_ids?': type('string.uuid[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'page_size?': 'number.integer >= 1 & number.integer <= 100',
        'page_token?': 'string',
      }),
    )
    .output(AutomationsLinkStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingStatsSinglesends: t.procedure
    .input(
      type({
        'singlesend_ids?': type('string[]').and(type('1 <= unknown[] <= 25')),
        'page_size?': 'number.integer >= 1 & number.integer <= 100',
        'page_token?': 'string',
      }),
    )
    .output(SinglesendsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingStatsSinglesendsExport: t.procedure
    .input(
      type({ 'ids?': type('string[]').and(type('1 <= unknown[] <= 50')), 'timezone?': 'string' }),
    )
    .output(type('string').describe('CSV data'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingStatsSinglesendsId: t.procedure
    .input(
      type({
        id: 'string',
        'aggregated_by?': "'day' | 'total'",
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'timezone?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 100',
        'page_token?': 'string',
        'group_by?': type("'ab_variation' | 'ab_phase'").array(),
      }),
    )
    .output(SinglesendsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingStatsSinglesendsIdLinks: t.procedure
    .input(
      type({
        id: 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 100',
        'page_token?': 'string',
        'group_by?': type("'ab_variation' | 'ab_phase'").array(),
        'ab_variation_id?': 'string.uuid',
        'ab_phase_id?': "'test' | 'send'",
      }),
    )
    .output(SinglesendsLinkStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingTestSendEmail: t.procedure
    .input(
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
