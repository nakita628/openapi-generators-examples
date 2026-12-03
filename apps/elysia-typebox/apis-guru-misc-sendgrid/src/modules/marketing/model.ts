import { t, type UnwrapSchema } from 'elysia'
import {
  Metadata2Schema,
  MetadataSchema,
  ContactDetails2Schema,
  ContactDetails3Schema,
  ContactRequestSchema,
  CustomFieldDefinitionsResponseSchema,
  ErrorSchema,
  ListSchema,
  ReservedFieldDefinitionsResponseSchema,
  SegmentSummarySchema,
  SegmentWriteV2Schema,
  SelfmetadataSchema,
  SinglesendResponseShortSchema,
} from '../../components/schemas'

export const MarketingModel = {
  GETMcContatsResponse200: t.Object({
    _metadata: t.Optional(SelfmetadataSchema),
    contact_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    result: t.Optional(t.Array(ContactDetails3Schema)),
  }),
  GETMcContatsResponse400: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  GETMcContatsResponse404: t.Object({}),
  GETMcContatsResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  PUTMcContactsBody: t.Object({
    contacts: t.Array(ContactRequestSchema, {
      minItems: 1,
      maxItems: 30000,
      description:
        'One or more contacts objects that you intend to upsert. The available fields for a contact, including the required `email` field are described below.',
    }),
    list_ids: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description: 'An array of List ID strings that this contact will be added to.',
      }),
    ),
  }),
  PUTMcContactsResponse202: t.Object({
    job_id: t.Optional(
      t.String({
        description:
          'Indicates that the contacts are queued for processing. Check the job status with the "Import Contacts Status" endpoint.',
      }),
    ),
  }),
  PUTMcContactsResponse400: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  PUTMcContactsResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  DELETEMcContactsQuery: t.Object({
    delete_all_contacts: t.Optional(t.String()),
    ids: t.Optional(t.String()),
  }),
  DELETEMcContactsResponse202: t.Object(
    { job_id: t.Object({}, { description: 'The deletion job ID.' }) },
    { description: 'The deletion job has been accepted and is being processed.' },
  ),
  DELETEMcContactsResponse400: t.Object({ errors: t.Array(t.Object({})) }),
  DELETEMcContactsResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  POSTMarketingContactsBatchBody: t.Object(
    { ids: t.Array(t.String(), { maxItems: 100 }) },
    { example: { ids: ['1234', '1235'] }, description: 'Array of IDs' },
  ),
  POSTMarketingContactsBatchResponse200: t.Object({
    result: t.Optional(t.Array(ContactDetails3Schema)),
  }),
  POSTMarketingContactsBatchResponse404: t.Object({}),
  POSTMarketingContactsBatchResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  GETMcContactsCountResponse200: t.Object({
    billable_breakdown: t.Optional(
      t.Object(
        {
          breakdown: t.Optional(
            t.Object(
              {},
              {
                minProperties: 0,
                description:
                  "A map of each subuser's billable contact usage. Each key is the subuser's ID and each value is the usage thus far this month.",
              },
            ),
          ),
          total: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: "The sum of all the subuser's billable contacts",
            }),
          ),
        },
        {
          description:
            '`billable_breakdown` will only appear to the parent user in an account with subusers.',
        },
      ),
    ),
    billable_count: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'The count of contacts this month for billing purposes.',
        default: 0,
      }),
    ),
    contact_count: t.Integer({
      maximum: 9007199254740991,
      description: 'The total number of contacts.',
    }),
  }),
  GETMcContactsCountResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  GETMarketingContactsExportsResponse200: t.Object({
    _metadata: t.Optional(
      t.Object({
        next: t.Optional(t.String({ description: 'Link to next page.' })),
        prev: t.Optional(t.String()),
        self: t.Optional(t.String({ description: 'Link to this page.' })),
      }),
    ),
    result: t.Optional(
      t.Array(
        t.Object({
          _metadata: t.Optional(
            t.Object({
              next: t.Optional(t.String()),
              prev: t.Optional(t.String()),
              self: t.Optional(t.String()),
            }),
          ),
          completed_at: t.Optional(
            t.String({ description: 'This ISO8601 timestamp when the export was completed.' }),
          ),
          created_at: t.Optional(
            t.String({ description: 'This ISO8601 timestamp when the export was created.' }),
          ),
          expires_at: t.Optional(
            t.String({ description: 'This ISO8601 timestamp when the export expires.' }),
          ),
          export_type: t.Optional(
            t.String({
              description: 'Allowed types: `contacts_export`, `list_export`, or `segment_export`.',
            }),
          ),
          id: t.Optional(t.String({ description: 'Export jobs ID.' })),
          lists: t.Optional(
            t.Array(t.Object({ ID: t.Optional(t.String()), Name: t.Optional(t.String()) })),
          ),
          segments: t.Optional(
            t.Array(t.Object({ ID: t.Optional(t.String()), Name: t.Optional(t.String()) })),
          ),
          status: t.Optional(
            t.String({ description: 'Allowed values: `pending`, `ready`, or `failure`.' }),
          ),
          urls: t.Optional(
            t.Array(t.String(), {
              description:
                'One or more download URLs for the contact file(s) if the status is `ready`.',
            }),
          ),
          user_id: t.Optional(t.String({ description: 'User ID.' })),
        }),
      ),
    ),
  }),
  GETMarketingContactsExportsResponse400: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          '': t.Optional(t.String()),
          error_id: t.Optional(t.String()),
          message: t.String(),
        }),
      ),
    ),
  }),
  GETMarketingContactsExportsResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  POSTMcContactsExportsBody: t.Object({
    file_type: t.Optional(
      t.UnionEnum(['csv', 'json'], {
        description: 'File type for export file. Choose from `json` or `csv`.',
        default: 'csv',
      }),
    ),
    list_ids: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description: 'IDs of the contact lists you want to export.',
      }),
    ),
    max_file_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The maximum size of an export file in MB. Note that when this option is specified, multiple output files may be returned from the export.',
        default: 5000,
      }),
    ),
    notifications: t.Optional(t.Object({ email: t.Optional(t.Boolean()) })),
    segment_ids: t.Optional(
      t.Array(t.String(), { description: 'IDs of the contact segments you want to export.' }),
    ),
  }),
  POSTMcContactsExportsResponse202: t.Object({
    _metadata: Metadata2Schema,
    id: t.Optional(t.String({ description: 'The ID of the export job.' })),
  }),
  POSTMcContactsExportsResponse400: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  POSTMcContactsExportsResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  GETMcContactsExportsIdParams: t.Object({ id: t.String() }),
  GETMcContactsExportsIdResponse400: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  GETMcContactsExportsIdResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  PUTMcContactsImportsBody: t.Object({
    field_mappings: t.Array(t.Union([t.String(), t.Unknown()]), {
      minItems: 1,
      uniqueItems: false,
      description: 'Import file header to reserved/custom field mapping.',
    }),
    file_type: t.Literal('csv', { description: 'Upload file type.' }),
    list_ids: t.Optional(
      t.Array(t.String(), {
        description: 'All contacts will be added to each of the specified lists.',
      }),
    ),
  }),
  PUTMcContactsImportsResponse200: t.Object({
    job_id: t.Optional(t.String({ description: 'The ID of the import job.' })),
    upload_headers: t.Optional(
      t.Array(t.Object({ header: t.String(), value: t.String() }), {
        description: 'A list of headers that must be included in PUT request.',
      }),
    ),
    upload_uri: t.Optional(t.String({ description: 'The URI to PUT the upload file to.' })),
  }),
  PUTMcContactsImportsResponse400: t.Object({
    errors: t.Array(ErrorSchema, { uniqueItems: true }),
  }),
  PUTMcContactsImportsResponse404: t.Object(
    { errors: t.Array(ErrorSchema, { uniqueItems: true }) },
    { description: 'If any of the specified lists do not exist.' },
  ),
  PUTMcContactsImportsResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  GETMarketingContactsImportsIdParams: t.Object({ id: t.String() }),
  GETMarketingContactsImportsIdResponse400: t.Object({ errors: t.Optional(ErrorSchema) }),
  GETMarketingContactsImportsIdResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  POSTMcContactsSearchBody: t.Object(
    { query: t.String() },
    {
      example: {
        query:
          "email LIKE 'ENTER_COMPLETE_OR_PARTIAL_EMAIL_ADDRESS_HERE%' AND CONTAINS(list_ids, 'YOUR_LIST_IDs')",
      },
    },
  ),
  POSTMcContactsSearchResponse200: t.Object({
    _metadata: t.Optional(SelfmetadataSchema),
    contact_count: t.Number({ description: 'The total number of contacts matched.' }),
    result: t.Optional(t.Array(ContactDetails3Schema)),
  }),
  POSTMcContactsSearchResponse400: t.Object({
    errors: t.Optional(
      t.Array(t.Object({ field: t.Optional(t.String()), message: t.Optional(t.String()) })),
    ),
  }),
  POSTMcContactsSearchResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  POSTMarketingContactsSearchEmailsBody: t.Object(
    {
      emails: t.Array(t.String({ maxLength: 100 }), {
        description:
          'One or more primary emails and/or alternate emails to search through your contacts for.',
      }),
    },
    {
      example: {
        emails: ['jane_doe@example.com', 'john_doe@example.com', 'joann_doe@example.com'],
      },
      description: '',
    },
  ),
  POSTMarketingContactsSearchEmailsResponse200: t.Object({
    result: t.Optional(t.Object({}, { additionalProperties: false })),
  }),
  POSTMarketingContactsSearchEmailsResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  GETMcContactsIdParams: t.Object({ id: t.String() }),
  GETMcContactsIdResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  GETMcFieldDefinitionsResponse200: t.Object(
    {
      _metadata: t.Optional(MetadataSchema),
      custom_fields: t.Array(CustomFieldDefinitionsResponseSchema),
      reserved_fields: ReservedFieldDefinitionsResponseSchema,
    },
    { minProperties: 0, maxProperties: 120 },
  ),
  POSTMcFieldDefinitionsBody: t.Object(
    {
      field_type: t.UnionEnum(['Text', 'Number', 'Date'], { default: undefined }),
      name: t.String({ minLength: 1, maxLength: 100 }),
    },
    { example: { field_type: 'Text', name: 'custom_field_name' } },
  ),
  POSTMcFieldDefinitionsResponse200: t.Intersect([
    CustomFieldDefinitionsResponseSchema,
    t.Object({ _metadata: t.Optional(MetadataSchema) }),
  ]),
  POSTMcFieldDefinitionsResponse400: t.Object({
    errors: t.Array(ErrorSchema, { uniqueItems: true }),
  }),
  DELETEMcFieldDefinitionsCustomFieldIdParams: t.Object({ custom_field_id: t.String() }),
  DELETEMcFieldDefinitionsCustomFieldIdResponse404: t.Object({
    errors: t.Array(ErrorSchema, { uniqueItems: true }),
  }),
  PATCHMcFieldDefinitionsCustomFieldIdParams: t.Object({ custom_field_id: t.String() }),
  PATCHMcFieldDefinitionsCustomFieldIdBody: t.Object(
    { name: t.String({ minLength: 1, maxLength: 100 }) },
    { example: { name: 'new_custom_field_name' } },
  ),
  PATCHMcFieldDefinitionsCustomFieldIdResponse200: t.Intersect([
    CustomFieldDefinitionsResponseSchema,
    t.Object({ _metadata: t.Optional(MetadataSchema) }),
  ]),
  PATCHMcFieldDefinitionsCustomFieldIdResponse400: t.Object({
    errors: t.Array(ErrorSchema, { uniqueItems: true }),
  }),
  PATCHMcFieldDefinitionsCustomFieldIdResponse404: t.Object({
    errors: t.Array(ErrorSchema, { uniqueItems: true }),
  }),
  GETMcListsQuery: t.Object({
    page_size: t.Optional(t.Number({ minimum: 1, maximum: 1000, default: 100 })),
    page_token: t.Optional(t.String()),
  }),
  GETMcListsResponse200: t.Object({
    _metadata: t.Optional(Metadata2Schema),
    result: t.Optional(t.Array(ListSchema)),
  }),
  POSTMcListsBody: t.Object(
    { name: t.String({ minLength: 1, maxLength: 100, description: 'Your name for your list' }) },
    { example: { name: 'list-name' } },
  ),
  POSTMcListsResponse400: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  GETMcListsIdParams: t.Object({ id: t.String() }),
  GETMcListsIdQuery: t.Object({ contact_sample: t.Optional(t.Boolean({ default: false })) }),
  GETMcListsIdResponse200: t.Intersect([
    ListSchema,
    t.Object({ contact_sample: t.Optional(ContactDetails2Schema) }),
  ]),
  GETMcListsIdResponse404: t.Array(ErrorSchema),
  DELETEListsIdParams: t.Object({ id: t.String() }),
  DELETEListsIdQuery: t.Object({ delete_contacts: t.Optional(t.Boolean({ default: false })) }),
  DELETEListsIdResponse200: t.Object(
    { job_id: t.Optional(t.String({ description: 'job_id of the async job' })) },
    { description: 'The delete has been accepted and is processing.' },
  ),
  DELETEListsIdResponse204: t.String({ description: 'The delete has been processed. ' }),
  DELETEListsIdResponse404: t.Object({ errors: t.Array(t.Object({})) }),
  PATCHMcListsIdParams: t.Object({ id: t.String() }),
  PATCHMcListsIdBody: t.Object(
    { name: t.Optional(t.String({ description: 'Your name for your list.' })) },
    { example: { name: 'updated-list-name' } },
  ),
  PATCHMcListsIdResponse400: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  PATCHMcListsIdResponse404: t.Object({}),
  DELETEMcListsIdContactsParams: t.Object({ id: t.String() }),
  DELETEMcListsIdContactsQuery: t.Object({ contact_ids: t.String({ minLength: 1 }) }),
  DELETEMcListsIdContactsResponse202: t.Object(
    { job_id: t.Optional(t.String({ description: 'job_id of the async job' })) },
    { description: 'The removal is accepted and processing.' },
  ),
  DELETEMcListsIdContactsResponse404: t.Unknown(),
  GETMcListsIdContactsCountParams: t.Object({ id: t.String() }),
  GETMcListsIdContactsCountResponse200: t.Object({
    billable_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    contact_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GETMcListsIdContactsCountResponse404: t.Object({}),
  GETMarketingSegmentsQuery: t.Object({
    parent_list_ids: t.Optional(t.String()),
    no_parent_list_id: t.Optional(t.Boolean({ default: false })),
  }),
  GETMarketingSegmentsResponse200: t.Object({
    results: t.Array(SegmentSummarySchema, { minItems: 0, uniqueItems: true }),
  }),
  GETMarketingSegmentsResponse500: t.Object({ errors: t.Array(t.Object({ message: t.String() })) }),
  POSTMarketingSegmentsBody: t.Intersect([
    SegmentWriteV2Schema,
    t.Object({
      parent_list_id: t.Optional(
        t.String({
          format: 'uuid',
          minLength: 36,
          maxLength: 36,
          description:
            'The id of the list if this segment is a child of a list.  This implies the query is rewritten as `(${query_dsl}) AND CONTAINS(list_ids, ${parent_list_id})`',
        }),
      ),
    }),
  ]),
  POSTMarketingSegmentsResponse500: t.Object({
    errors: t.Array(t.Object({ message: t.String() })),
  }),
  GET_segmentsQuery: t.Object({
    parent_list_ids: t.Optional(t.String()),
    no_parent_list_id: t.Optional(t.Boolean({ default: false })),
  }),
  GETSegmentsSegmentIdParams: t.Object({ segment_id: t.String() }),
  GETSegmentsSegmentIdQuery: t.Object({ contacts_sample: t.Optional(t.Boolean()) }),
  DELETESegmentsSegmentIdParams: t.Object({ segment_id: t.String() }),
  PATCHSegmentsSegmentIdParams: t.Object({ segment_id: t.String() }),
  POSTMarketingSegmentsDeleteBody: t.Object(
    { ids: t.Optional(t.Array(t.String({ format: 'uuid' }))) },
    {
      example: {
        ids: [
          'a14dcc63-d651-4c57-9826-4a3705f5c78d',
          'f3de551e-dc5c-4d42-bd08-c7f87f87f0e8',
          '1b8107b5-adf4-401c-8865-fa84ba178fb9',
          'd7900715-c904-4728-acff-9ab79627579e',
          '16641f5b-cfa3-41b9-9626-244488ee85b1',
        ],
      },
    },
  ),
  POSTMarketingSegmentsDeleteResponse200: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error: t.Optional(
            t.String({
              description:
                'error message that indicates why segment cannot be deleted ("in-use", "segment not found", "invalid uuid")',
            }),
          ),
          id: t.Optional(t.String({ description: 'Segment ID' })),
          resources: t.Optional(
            t.Object(
              {
                ids: t.Optional(t.Array(t.String(), { description: 'the resource ids' })),
                type: t.Optional(
                  t.String({ description: 'the type of resource in use (e.g., "automation")' }),
                ),
              },
              { description: 'resources in which segment is being used' },
            ),
          ),
        }),
      ),
    ),
  }),
  POSTMarketingSegmentsDeleteResponse202: t.Object({}),
  POSTMarketingSegmentsDeleteResponse400: t.Object({
    errors: t.Optional(
      t.Array(t.Object({ field: t.Optional(t.String()), message: t.Optional(t.String()) })),
    ),
  }),
  POSTMarketingSegmentsDeleteResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  GETMarketingSegmentsSegmentIdParams: t.Object({
    segment_id: t.String({ format: 'uuid', minLength: 36, maxLength: 36 }),
  }),
  GETMarketingSegmentsSegmentIdQuery: t.Object({ query_json: t.Optional(t.Boolean()) }),
  GETMarketingSegmentsSegmentIdResponse404: t.Object({
    errors: t.Array(t.Object({ field: t.String(), message: t.String() })),
  }),
  GETMarketingSegmentsSegmentIdResponse500: t.Object({
    errors: t.Array(t.Object({ message: t.String() })),
  }),
  DELETEMarketingSegmentsSegmentIdParams: t.Object({
    segment_id: t.String({ format: 'uuid', minLength: 36, maxLength: 36 }),
  }),
  DELETEMarketingSegmentsSegmentIdResponse202: t.Object({}),
  DELETEMarketingSegmentsSegmentIdResponse404: t.Object({
    errors: t.Array(t.Object({ field: t.String(), message: t.String() })),
  }),
  DELETEMarketingSegmentsSegmentIdResponse500: t.Object({
    errors: t.Array(t.Object({ message: t.String() })),
  }),
  PATCHMarketingSegmentsSegmentIdParams: t.Object({
    segment_id: t.String({ format: 'uuid', minLength: 36, maxLength: 36 }),
  }),
  PATCHMarketingSegmentsSegmentIdResponse404: t.Object({
    errors: t.Array(t.Object({ field: t.String(), message: t.String() })),
  }),
  PATCHMarketingSegmentsSegmentIdResponse500: t.Object({
    errors: t.Array(t.Object({ message: t.String() })),
  }),
  POSTMarketingSendersHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  POSTMarketingSendersBody: t.Object(
    {
      address: t.String({ description: 'The physical address of the sender identity.' }),
      address_2: t.Optional(
        t.String({ description: 'Additional sender identity address information.' }),
      ),
      city: t.String({ description: 'The city of the sender identity.' }),
      country: t.String({ description: 'The country of the sender identity.' }),
      from: t.Object({
        email: t.String({
          description: 'This is where the email will appear to originate from for your recipient',
        }),
        name: t.String({
          description:
            'This is the name appended to the from email field. IE - Your name or company name.',
        }),
      }),
      nickname: t.String({
        description: 'A nickname for the sender identity. Not used for sending.',
      }),
      reply_to: t.Optional(
        t.Object({
          email: t.String({ description: 'This is the email that your recipient will reply to.' }),
          name: t.Optional(
            t.String({
              description:
                'This is the name appended to the reply to email field. IE - Your name or company name.',
            }),
          ),
        }),
      ),
      state: t.Optional(t.String({ description: 'The state of the sender identity.' })),
      zip: t.Optional(t.String({ description: 'The zipcode of the sender identity.' })),
    },
    {
      example: {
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
    },
  ),
  POSTMarketingSendersResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  GETMarketingSinglesendsQuery: t.Object({
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_token: t.Optional(t.String()),
  }),
  GETMarketingSinglesendsResponse200: t.Object({
    _metadata: t.Optional(MetadataSchema),
    result: t.Optional(t.Array(SinglesendResponseShortSchema)),
  }),
  GETMarketingSinglesendsResponse500: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String()),
          field: t.Optional(t.String()),
          message: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  POSTMarketingSinglesendsResponse400: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String()),
          field: t.Optional(t.String()),
          message: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  POSTMarketingSinglesendsResponse500: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String()),
          field: t.Optional(t.String()),
          message: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  DELETEMarketingSinglesendsQuery: t.Object({
    ids: t.Optional(t.Array(t.String(), { minItems: 1, maxItems: 50 })),
  }),
  DELETEMarketingSinglesendsResponse404: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String()),
          field: t.Optional(t.String()),
          message: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  DELETEMarketingSinglesendsResponse500: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String()),
          field: t.Optional(t.String()),
          message: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  GETMarketingSinglesendsCategoriesResponse200: t.Object({
    categories: t.Optional(
      t.Array(t.String(), {
        maxItems: 1000,
        uniqueItems: true,
        description:
          'list of latest one thousand unique categories associated with all Single Sends in ascending order',
      }),
    ),
  }),
  GETMarketingSinglesendsCategoriesResponse500: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String()),
          field: t.Optional(t.String()),
          message: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  POSTMarketingSinglesendsSearchQuery: t.Object({
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_token: t.Optional(t.String()),
  }),
  POSTMarketingSinglesendsSearchResponse200: t.Object({
    _metadata: t.Optional(MetadataSchema),
    result: t.Optional(t.Array(SinglesendResponseShortSchema)),
  }),
  POSTMarketingSinglesendsSearchResponse404: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String()),
          field: t.Optional(t.String()),
          message: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  GETMarketingSinglesendsIdParams: t.Object({ id: t.String() }),
  GETMarketingSinglesendsIdResponse404: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String()),
          field: t.Optional(t.String()),
          message: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  GETMarketingSinglesendsIdResponse500: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String()),
          field: t.Optional(t.String()),
          message: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  POSTMarketingSinglesendsIdParams: t.Object({ id: t.String() }),
  POSTMarketingSinglesendsIdBody: t.Object({
    name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 100,
        description:
          "The name of the duplicate Single Send. If you choose to leave the name field blank, your duplicate will be assigned the name of the Single Send it was copied from with the text 'Copy of ' prepended to it. The end of the new Single Send name, including 'Copy of ', will be trimmed if the name exceeds the character limit.",
      }),
    ),
  }),
  POSTMarketingSinglesendsIdResponse404: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String()),
          field: t.Optional(t.String()),
          message: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  POSTMarketingSinglesendsIdResponse500: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String()),
          field: t.Optional(t.String()),
          message: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  DELETEMarketingSinglesendsIdParams: t.Object({ id: t.String() }),
  DELETEMarketingSinglesendsIdResponse404: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String()),
          field: t.Optional(t.String()),
          message: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  DELETEMarketingSinglesendsIdResponse500: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String()),
          field: t.Optional(t.String()),
          message: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  PATCHMarketingSinglesendsIdParams: t.Object({ id: t.String() }),
  PATCHMarketingSinglesendsIdResponse400: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String()),
          field: t.Optional(t.String()),
          message: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  PATCHMarketingSinglesendsIdResponse404: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String()),
          field: t.Optional(t.String()),
          message: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  PATCHMarketingSinglesendsIdResponse500: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String()),
          field: t.Optional(t.String()),
          message: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  PUTMarketingSinglesendsIdScheduleParams: t.Object({ id: t.String() }),
  PUTMarketingSinglesendsIdScheduleBody: t.Object(
    {
      send_at: t.Literal('now', {
        description:
          'This is the ISO 8601 time at which to send the Single Send; must be in future, or the string "now"',
      }),
    },
    { example: { send_at: '3752-01-28T23:21:52.575Z' } },
  ),
  PUTMarketingSinglesendsIdScheduleResponse201: t.Object({
    send_at: t.Optional(t.Date({ description: '' })),
    status: t.Optional(t.Literal('scheduled')),
  }),
  PUTMarketingSinglesendsIdScheduleResponse404: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String()),
          field: t.Optional(t.String()),
          message: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  PUTMarketingSinglesendsIdScheduleResponse500: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String()),
          field: t.Optional(t.String()),
          message: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  DELETEMarketingSinglesendsIdScheduleParams: t.Object({ id: t.String() }),
  DELETEMarketingSinglesendsIdScheduleResponse404: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String()),
          field: t.Optional(t.String()),
          message: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  DELETEMarketingSinglesendsIdScheduleResponse500: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_id: t.Optional(t.String()),
          field: t.Optional(t.String()),
          message: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  getallAutomationStatsQuery: t.Object({
    automation_ids: t.Optional(t.Array(t.String(), { minItems: 1, maxItems: 25 })),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
    page_token: t.Optional(t.String()),
  }),
  getAutomationsStatsExportQuery: t.Object({
    ids: t.Optional(t.Array(t.String(), { minItems: 1, maxItems: 50 })),
    timezone: t.Optional(t.String({ default: 'UTC' })),
  }),
  getAutomationsStatsExportResponse200: t.String({ description: 'CSV data' }),
  getAutomationStatParams: t.Object({ id: t.String() }),
  getAutomationStatQuery: t.Object({
    group_by: t.Optional(t.Array(t.Literal('step_id'))),
    step_ids: t.Optional(t.Array(t.String({ format: 'uuid' }), { uniqueItems: true })),
    aggregated_by: t.Optional(t.UnionEnum(['day', 'total'], { default: 'total' })),
    start_date: t.Optional(t.Date({ default: '' })),
    end_date: t.Optional(t.Date({ default: '' })),
    timezone: t.Optional(t.String({ default: 'UTC' })),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
    page_token: t.Optional(t.String()),
  }),
  getAutomationLinkStatParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getAutomationLinkStatQuery: t.Object({
    group_by: t.Optional(t.Array(t.Literal('step_id'))),
    step_ids: t.Optional(t.Array(t.String({ format: 'uuid' }), { uniqueItems: true })),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
    page_token: t.Optional(t.String()),
  }),
  getallSinglesendStatsQuery: t.Object({
    singlesend_ids: t.Optional(t.Array(t.String(), { minItems: 1, maxItems: 25 })),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
    page_token: t.Optional(t.String()),
  }),
  getSinglesendStatsExportQuery: t.Object({
    ids: t.Optional(t.Array(t.String(), { minItems: 1, maxItems: 50 })),
    timezone: t.Optional(t.String({ default: 'UTC' })),
  }),
  getSinglesendStatsExportResponse200: t.String({ description: 'CSV data' }),
  getSinglesendStatParams: t.Object({ id: t.String() }),
  getSinglesendStatQuery: t.Object({
    aggregated_by: t.Optional(t.UnionEnum(['day', 'total'], { default: 'total' })),
    start_date: t.Optional(t.Date({ default: '' })),
    end_date: t.Optional(t.Date({ default: '' })),
    timezone: t.Optional(t.String({ default: 'UTC' })),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
    page_token: t.Optional(t.String()),
    group_by: t.Optional(
      t.Array(t.UnionEnum(['ab_variation', 'ab_phase'], { default: undefined })),
    ),
  }),
  getSinglesendLinkStatParams: t.Object({ id: t.String() }),
  getSinglesendLinkStatQuery: t.Object({
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
    page_token: t.Optional(t.String()),
    group_by: t.Optional(
      t.Array(t.UnionEnum(['ab_variation', 'ab_phase'], { default: undefined })),
    ),
    ab_variation_id: t.Optional(t.String({ format: 'uuid' })),
    ab_phase_id: t.Optional(t.UnionEnum(['test', 'send'], { default: undefined })),
  }),
  getSinglesendLinkStatResponse404: t.Object({}),
  POSTMarketingTestSendEmailBody: t.Object(
    {
      custom_unsubscribe_url: t.Optional(t.String({ description: 'A custom unsubscribe URL.' })),
      emails: t.Array(t.String({ format: 'email' }), {
        minItems: 1,
        maxItems: 10,
        uniqueItems: true,
        description: 'An array of email addresses you want to send the test message to.',
      }),
      from_address: t.Optional(
        t.String({
          format: 'email',
          description: 'You can either specify this address or specify a verified sender ID.',
        }),
      ),
      sender_id: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'This ID must belong to a verified sender. Alternatively, you may supply a `from_address` email.',
        }),
      ),
      suppression_group_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      template_id: t.String({
        format: 'uuid',
        description:
          'The ID of the template that you would like to use. If you use a template that contains a subject and content (either text or HTML), then those values specified at the personalizations or message level will not be used.',
      }),
      version_id_override: t.Optional(
        t.String({
          format: 'uuid',
          description:
            ' You can override the active template with an alternative template version by passing the version ID in this field. If this field is blank, the active template version will be used.',
        }),
      ),
    },
    {
      example: {
        custom_unsubscribe_url: 'https://example.com/unsubscribe',
        emails: ['janedoe@example.com', 'tiramisu@example.com', 'bundt@example.com'],
        sender_id: 6060664,
        suppression_group_id: 21865513,
        template_id: 'f8f77db8-b9fa-4b3c-9ee8-de3d582016b8',
        version_id_override: '7734f757-8eb8-4d22-b7f0-779a72f32986',
      },
    },
  ),
  POSTMarketingTestSendEmailResponse202: t.Object({}),
} as const

export type MarketingModel = {
  [k in keyof typeof MarketingModel]: UnwrapSchema<(typeof MarketingModel)[k]>
}
