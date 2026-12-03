import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const listsRouter = t.router({
  getLists: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_name: Schema.String.annotate({ description: 'Your contact list name.' }),
        }).annotate({ jsonSchemaExamples: [{ list_name: 'ListCT3QrVL4od' }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsFromListIdContactsContactIdToListId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from_list_id: Schema.Number,
          contact_id: Schema.Number,
          to_list_id: Schema.Number,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsListId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ list_id: Schema.Number })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsListId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.Number,
          list_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Your new contact list name.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteListsListId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ list_id: Schema.Number })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsListIdContacts: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ list_id: Schema.Number })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postListsListIdContacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.Number,
          address_city: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact city.' }),
          ),
          address_country: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Contact two-letter country code defined in ISO 3166.',
            }),
          ),
          address_line_1: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact address line 1.' }),
          ),
          address_line_2: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact address line 2.' }),
          ),
          address_postal_code: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact postal code.' }),
          ),
          address_state: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact state.' }),
          ),
          custom_1: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact custom 1 text.' }),
          ),
          custom_2: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact custom 2 text.' }),
          ),
          custom_3: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact custom 3 text.' }),
          ),
          custom_4: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact custom 4 text.' }),
          ),
          email: Schema.optionalKey(Schema.String.annotate({ description: 'Contact email.' })),
          fax_number: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact fax number.' }),
          ),
          first_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact firstname.' }),
          ),
          last_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact lastname.' }),
          ),
          organization_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Your organization name.' }),
          ),
          phone_number: Schema.String.annotate({
            description: 'Contact phone number in E.164 format.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsListIdContactsContactId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ list_id: Schema.Number, contact_id: Schema.Number }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsListIdContactsContactId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.Number,
          contact_id: Schema.Number,
          address_city: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact city.' }),
          ),
          address_country: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Contact two-letter country code defined in ISO 3166.',
            }),
          ),
          address_line_1: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact address line 1.' }),
          ),
          address_line_2: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact address line 2.' }),
          ),
          address_postal_code: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact postal code.' }),
          ),
          address_state: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact state.' }),
          ),
          custom_1: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact custom 1 text.' }),
          ),
          custom_2: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact custom 2 text.' }),
          ),
          custom_3: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact custom 3 text.' }),
          ),
          custom_4: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact custom 4 text.' }),
          ),
          email: Schema.optionalKey(Schema.String.annotate({ description: 'Contact email.' })),
          fax_number: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact fax number.' }),
          ),
          first_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact firstname.' }),
          ),
          last_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact lastname.' }),
          ),
          organization_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact organization name.' }),
          ),
          phone_number: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact phone number in E.164 format.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteListsListIdContactsContactId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ list_id: Schema.Number, contact_id: Schema.Number }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsListIdExportFilenameFilename: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String, list_id: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postListsListIdImport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.Number,
          field_order: Schema.Array(Schema.Unknown).annotate({
            description: 'Your field order for your contact import file.',
          }),
          file_url: Schema.String.annotate({ description: 'Path to your CSV import file.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postListsListIdImportCsvPreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.Number,
          file_url: Schema.String.annotate({ description: 'Path to your CSV import file.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsListIdImportFields: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ list_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsListIdRemoveDuplicates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.Number,
          fields: Schema.Array(Schema.Unknown).annotate({
            description: "List of Contact's fields to be used for checking.",
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsListIdRemoveOptedOutContactsOptOutListId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ list_id: Schema.Number, opt_out_list_id: Schema.Number }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
