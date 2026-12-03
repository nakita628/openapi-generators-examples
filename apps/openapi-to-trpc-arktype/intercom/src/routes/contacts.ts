import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BannerDismissSchema,
  BannerListSchema,
  BulkCreateContactsRequestSchema,
  BulkDeleteContactsRequestSchema,
  BulkUpdateContactsRequestSchema,
  CompanySchema,
  ContactActivityListSchema,
  ContactArchivedSchema,
  ContactAttachedCompaniesSchema,
  ContactBlockedSchema,
  ContactDeletedSchema,
  ContactListSchema,
  ContactSchema,
  ContactSegmentsSchema,
  ContactUnarchivedSchema,
  ContactsBulkJobSchema,
  CreateContactRequestSchema,
  DeletedContactListSchema,
  MergeHistoryListSchema,
  MergePreviewRequestSchema,
  MergePreviewResponseSchema,
  MultipleFilterSearchRequestSchema,
  NoteListSchema,
  NoteSchema,
  SingleFilterSearchRequestSchema,
  StartingAfterPagingSchema,
  SubscriptionTypeListSchema,
  SubscriptionTypeSchema,
  TagListSchema,
  TagSchema,
  UpdateContactRequestSchema,
} from '../components'

const t = initTRPC.create()

export const contactsRouter = t.router({
  getContactsContactIdCompanies: t.procedure
    .input(
      type({
        contact_id: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer <= 60',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(ContactAttachedCompaniesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsContactIdCompanies: t.procedure
    .input(
      type({
        contact_id: 'string',
        id: type('string').describe(
          'The unique identifier for the company which is given by Intercom',
        ),
      }),
    )
    .output(CompanySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactsContactIdCompaniesCompanyId: t.procedure
    .input(type({ contact_id: 'string', company_id: 'string' }))
    .output(CompanySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsContactIdNotes: t.procedure
    .input(
      type({
        contact_id: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(NoteListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsContactIdNotes: t.procedure
    .input(
      type({
        contact_id: 'string',
        body: type('string').describe('The text of the note.'),
        'admin_id?': type('string').describe('The unique identifier of a given admin.'),
      }),
    )
    .output(NoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsContactIdSegments: t.procedure
    .input(type({ contact_id: 'string' }))
    .output(ContactSegmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsContactIdSubscriptions: t.procedure
    .input(type({ contact_id: 'string' }))
    .output(SubscriptionTypeListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsContactIdSubscriptions: t.procedure
    .input(
      type({
        contact_id: 'string',
        id: type('string').describe(
          'The unique identifier for the subscription which is given by Intercom',
        ),
        'consent_type?': type('string').describe(
          "Ignored. Whether the contact is opted in or out is decided by the subscription type's own `consent_type`, not by this value.",
        ),
      }),
    )
    .output(SubscriptionTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactsContactIdSubscriptionsSubscriptionId: t.procedure
    .input(type({ contact_id: 'string', subscription_id: 'string' }))
    .output(SubscriptionTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsContactIdTags: t.procedure
    .input(type({ contact_id: 'string' }))
    .output(TagListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsContactIdTags: t.procedure
    .input(
      type({
        contact_id: 'string',
        id: type('string').describe('The unique identifier for the tag which is given by Intercom'),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactsContactIdTagsTagId: t.procedure
    .input(type({ contact_id: 'string', tag_id: 'string' }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsDeleted: t.procedure
    .input(
      type({
        'per_page?': 'number.integer >= 1 & number.integer <= 150',
        'page?': 'number.integer >= 1',
        'escape_identity?': 'boolean',
      }),
    )
    .output(DeletedContactListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsContactId: t.procedure
    .input(
      type({
        contact_id: 'string',
        'include_merge_history?': 'boolean',
        'escape_identity?': 'boolean',
      }),
    )
    .output(ContactSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContactsContactId: t.procedure
    .input(
      type({
        contact_id: 'string',
        'include_merge_history?': 'boolean',
        body: UpdateContactRequestSchema,
      }),
    )
    .output(ContactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactsContactId: t.procedure
    .input(type({ contact_id: 'string' }))
    .output(ContactDeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsMerge: t.procedure
    .input(
      type({
        'include_merge_history?': 'boolean',
        from: type('string').describe(
          'The unique identifier for the contact to merge away from. Must be a lead.',
        ),
        into: type('string').describe(
          'The unique identifier for the contact to merge into. Must be a user.',
        ),
        'skip_duplicate_validation?': type('boolean').describe(
          'Set to `true` to merge two contacts that are not duplicates (they share no matching email or phone).',
        ),
      }),
    )
    .output(ContactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsMergePreview: t.procedure
    .input(MergePreviewRequestSchema)
    .output(MergePreviewResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsSearch: t.procedure
    .input(
      type({
        'include_merge_history?': 'boolean',
        'escape_identity?': 'boolean',
        query: type(SingleFilterSearchRequestSchema).or(MultipleFilterSearchRequestSchema),
        'pagination?': StartingAfterPagingSchema,
        'sort?': type({
          'field?': type('string').describe('The field to sort the results on.'),
          'order?': type("'ascending' | 'descending'").describe(
            'The order to sort the results in. Defaults to `descending` when omitted. Values other than `ascending` or `descending` return a `400` error with code `invalid_sort_order`.',
          ),
        }).describe('An optional object to sort the results by.'),
      }),
    )
    .output(ContactListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsActivities: t.procedure
    .input(
      type({
        'per_page?': 'number.integer >= 1 & number.integer <= 150',
        'starting_after?': 'string',
      }),
    )
    .output(ContactActivityListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContacts: t.procedure
    .input(
      type({
        'include_merge_history?': 'boolean',
        'escape_identity?': 'boolean',
        'per_page?': 'number.integer >= 1 & number.integer <= 150',
        'starting_after?': 'string',
      }),
    )
    .output(ContactListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContacts: t.procedure
    .input(CreateContactRequestSchema)
    .output(ContactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsFindByExternalIdExternalId: t.procedure
    .input(
      type({
        external_id: 'string',
        'include_merge_history?': 'boolean',
        'escape_identity?': 'boolean',
      }),
    )
    .output(ContactSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsContactIdArchive: t.procedure
    .input(type({ contact_id: 'string' }))
    .output(ContactArchivedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsContactIdUnarchive: t.procedure
    .input(type({ contact_id: 'string' }))
    .output(ContactUnarchivedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsIdBanners: t.procedure
    .input(type({ id: 'string' }))
    .output(BannerListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsIdBannersViewIdDismiss: t.procedure
    .input(type({ id: 'string', view_id: 'string' }))
    .output(BannerDismissSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsContactIdBlock: t.procedure
    .input(type({ contact_id: 'string' }))
    .output(ContactBlockedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsIdMergeHistories: t.procedure
    .input(
      type({
        id: 'string',
        'cursor?': 'string',
        'per_page?': 'number.integer >= 1 & number.integer <= 150',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(MergeHistoryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContactsBulk: t.procedure
    .input(BulkUpdateContactsRequestSchema)
    .output(ContactsBulkJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsBulk: t.procedure
    .input(BulkCreateContactsRequestSchema)
    .output(ContactsBulkJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsBulkDelete: t.procedure
    .input(BulkDeleteContactsRequestSchema)
    .output(ContactsBulkJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsBulkId: t.procedure
    .input(type({ id: 'string' }))
    .output(ContactsBulkJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
