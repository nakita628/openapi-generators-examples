import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const listsRouter = t.router({
  getLists: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLists: t.procedure
    .input(type({ list_name: type('string').describe('Your contact list name.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsFromListIdContactsContactIdToListId: t.procedure
    .input(type({ from_list_id: 'number', contact_id: 'number', to_list_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsListId: t.procedure.input(type({ list_id: 'number' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putListsListId: t.procedure
    .input(
      type({
        list_id: 'number',
        'list_name?': type('string').describe('Your new contact list name.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteListsListId: t.procedure.input(type({ list_id: 'number' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getListsListIdContacts: t.procedure.input(type({ list_id: 'number' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postListsListIdContacts: t.procedure
    .input(
      type({
        list_id: 'number',
        'address_city?': type('string').describe('Contact city.'),
        'address_country?': type('string').describe(
          'Contact two-letter country code defined in ISO 3166.',
        ),
        'address_line_1?': type('string').describe('Contact address line 1.'),
        'address_line_2?': type('string').describe('Contact address line 2.'),
        'address_postal_code?': type('string').describe('Contact postal code.'),
        'address_state?': type('string').describe('Contact state.'),
        'custom_1?': type('string').describe('Contact custom 1 text.'),
        'custom_2?': type('string').describe('Contact custom 2 text.'),
        'custom_3?': type('string').describe('Contact custom 3 text.'),
        'custom_4?': type('string').describe('Contact custom 4 text.'),
        'email?': type('string').describe('Contact email.'),
        'fax_number?': type('string').describe('Contact fax number.'),
        'first_name?': type('string').describe('Contact firstname.'),
        'last_name?': type('string').describe('Contact lastname.'),
        'organization_name?': type('string').describe('Your organization name.'),
        phone_number: type('string').describe('Contact phone number in E.164 format.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsListIdContactsContactId: t.procedure
    .input(type({ list_id: 'number', contact_id: 'number' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsListIdContactsContactId: t.procedure
    .input(
      type({
        list_id: 'number',
        contact_id: 'number',
        'address_city?': type('string').describe('Contact city.'),
        'address_country?': type('string').describe(
          'Contact two-letter country code defined in ISO 3166.',
        ),
        'address_line_1?': type('string').describe('Contact address line 1.'),
        'address_line_2?': type('string').describe('Contact address line 2.'),
        'address_postal_code?': type('string').describe('Contact postal code.'),
        'address_state?': type('string').describe('Contact state.'),
        'custom_1?': type('string').describe('Contact custom 1 text.'),
        'custom_2?': type('string').describe('Contact custom 2 text.'),
        'custom_3?': type('string').describe('Contact custom 3 text.'),
        'custom_4?': type('string').describe('Contact custom 4 text.'),
        'email?': type('string').describe('Contact email.'),
        'fax_number?': type('string').describe('Contact fax number.'),
        'first_name?': type('string').describe('Contact firstname.'),
        'last_name?': type('string').describe('Contact lastname.'),
        'organization_name?': type('string').describe('Contact organization name.'),
        'phone_number?': type('string').describe('Contact phone number in E.164 format.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteListsListIdContactsContactId: t.procedure
    .input(type({ list_id: 'number', contact_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsListIdExportFilenameFilename: t.procedure
    .input(type({ filename: 'string', list_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postListsListIdImport: t.procedure
    .input(
      type({
        list_id: 'number',
        field_order: type('unknown[]').describe('Your field order for your contact import file.'),
        file_url: type('string').describe('Path to your CSV import file.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postListsListIdImportCsvPreview: t.procedure
    .input(
      type({
        list_id: 'number',
        file_url: type('string').describe('Path to your CSV import file.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsListIdImportFields: t.procedure.input(type({ list_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putListsListIdRemoveDuplicates: t.procedure
    .input(
      type({
        list_id: 'number',
        fields: type('unknown[]').describe("List of Contact's fields to be used for checking."),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsListIdRemoveOptedOutContactsOptOutListId: t.procedure
    .input(type({ list_id: 'number', opt_out_list_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
