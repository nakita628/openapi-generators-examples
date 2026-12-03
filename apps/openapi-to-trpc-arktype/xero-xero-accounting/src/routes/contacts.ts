import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AttachmentsSchema,
  CISSettingsSchema,
  ContactSchema,
  ContactsSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  PaginationSchema,
  ValidationErrorSchema,
} from '../components'

const t = initTRPC.create()

export const ContactsRouter = t.router({
  getContacts: t.procedure
    .input(
      type({
        'where?': 'string',
        'order?': 'string',
        'IDs?': 'string.uuid[]',
        'page?': 'number.integer',
        'includeArchived?': 'boolean',
        'summaryOnly?': 'boolean',
        'searchTerm?': 'string',
        'pageSize?': 'number.integer',
      }),
    )
    .output(ContactsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContacts: t.procedure
    .input(
      type({
        'summarizeErrors?': 'boolean',
        'pagination?': PaginationSchema,
        'Warnings?': type(ValidationErrorSchema)
          .array()
          .describe('Displays array of warning messages from the API'),
        'Contacts?': type(ContactSchema).array(),
      }),
    )
    .output(ContactsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContacts: t.procedure
    .input(
      type({
        'summarizeErrors?': 'boolean',
        'pagination?': PaginationSchema,
        'Warnings?': type(ValidationErrorSchema)
          .array()
          .describe('Displays array of warning messages from the API'),
        'Contacts?': type(ContactSchema).array(),
      }),
    )
    .output(ContactsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsContactNumber: t.procedure
    .input(type({ ContactNumber: 'string' }))
    .output(ContactsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsContactID: t.procedure
    .input(type({ ContactID: 'string.uuid' }))
    .output(ContactsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsContactID: t.procedure
    .input(
      type({
        ContactID: 'string.uuid',
        'pagination?': PaginationSchema,
        'Warnings?': type(ValidationErrorSchema)
          .array()
          .describe('Displays array of warning messages from the API'),
        'Contacts?': type(ContactSchema).array(),
      }),
    )
    .output(ContactsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsContactIDAttachments: t.procedure
    .input(type({ ContactID: 'string.uuid' }))
    .output(AttachmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsContactIDAttachmentsAttachmentID: t.procedure
    .input(type({ ContactID: 'string.uuid', AttachmentID: 'string.uuid' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsContactIDAttachmentsFileName: t.procedure
    .input(type({ ContactID: 'string.uuid', FileName: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContactsContactIDAttachmentsFileName: t.procedure
    .input(type({ ContactID: 'string.uuid', FileName: 'string' }))
    .output(AttachmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsContactIDAttachmentsFileName: t.procedure
    .input(type({ ContactID: 'string.uuid', FileName: 'string' }))
    .output(AttachmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsContactIDCISSettings: t.procedure
    .input(type({ ContactID: 'string.uuid' }))
    .output(CISSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsContactIDHistory: t.procedure
    .input(type({ ContactID: 'string.uuid' }))
    .output(HistoryRecordsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContactsContactIDHistory: t.procedure
    .input(type({ ContactID: 'string.uuid', 'HistoryRecords?': type(HistoryRecordSchema).array() }))
    .output(HistoryRecordsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
