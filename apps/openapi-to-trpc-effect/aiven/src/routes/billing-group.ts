import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BillingGroupCreateRequestBodySchema,
  BillingGroupCreateResponseSchema,
  BillingGroupCreditsClaimResponseSchema,
  BillingGroupCreditsListResponseSchema,
  BillingGroupDeleteResponseSchema,
  BillingGroupEventListResponseSchema,
  BillingGroupGetResponseSchema,
  BillingGroupInvoiceGetResponseSchema,
  BillingGroupInvoiceLinesListResponseSchema,
  BillingGroupInvoiceListResponseSchema,
  BillingGroupListResponseSchema,
  BillingGroupProjectAssignResponseSchema,
  BillingGroupProjectListResponseSchema,
  BillingGroupProjectsAssignResponseSchema,
  BillingGroupUpdateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const billingGroupRouter = t.router({
  getBillingGroup: t.procedure
    .output(Schema.toStandardSchemaV1(BillingGroupListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillingGroup: t.procedure
    .input(Schema.toStandardSchemaV1(BillingGroupCreateRequestBodySchema))
    .output(Schema.toStandardSchemaV1(BillingGroupCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupBillingGroupIdCredits: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ billing_group_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(BillingGroupCreditsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillingGroupBillingGroupIdCredits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          billing_group_id: Schema.String,
          code: Schema.String.annotate({ description: 'Code' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BillingGroupCreditsClaimResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupBillingGroupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ billing_group_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(BillingGroupGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBillingGroupBillingGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          billing_group_id: Schema.String,
          account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ).annotate({ description: 'Account ID' }),
          ),
          address_lines: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMaxLength(3))
              .annotate({ description: 'Address lines' }),
          ),
          billing_address_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ).annotate({ description: 'Address ID' }),
          ),
          billing_contact_emails: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                email: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 254, {
                    expected: 'a string of at most 254 characters',
                  }),
                ).annotate({ description: 'User email address' }),
              }),
            )
              .check(Schema.isMaxLength(10))
              .annotate({ description: 'List of billing groups contact email addresses' }),
          ),
          billing_currency: Schema.optionalKey(
            Schema.Literals([
              'AUD',
              'CAD',
              'CHF',
              'DKK',
              'EUR',
              'GBP',
              'JPY',
              'NOK',
              'NZD',
              'SEK',
              'SGD',
              'USD',
            ]).annotate({ description: 'Billing currency' }),
          ),
          billing_emails: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                email: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 254, {
                    expected: 'a string of at most 254 characters',
                  }),
                ).annotate({ description: 'User email address' }),
              }),
            )
              .check(Schema.isMaxLength(10))
              .annotate({ description: 'List of project billing email addresses' }),
          ),
          billing_extra_text: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description:
                'Extra text to be included in all project invoices, e.g. purchase order or cost center number',
            }),
          ),
          billing_group_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'Billing group name' }),
          ),
          card_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Credit card ID' }),
          ),
          city: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Address city' }),
          ),
          company: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 83, {
                expected: 'a string of at most 83 characters',
              }),
            ).annotate({ description: 'Name of a company' }),
          ),
          country_code: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2, {
                expected: 'a string of at most 2 characters',
              }),
            ).annotate({ description: 'Two letter country code for billing country' }),
          ),
          shipping_address_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ).annotate({ description: 'Address ID' }),
          ),
          state: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 30, {
                expected: 'a string of at most 30 characters',
              }),
            ).annotate({ description: 'Address state or province' }),
          ),
          vat_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'EU VAT Identification Number' }),
          ),
          zip_code: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ).annotate({ description: 'Address zip code' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BillingGroupUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBillingGroupBillingGroupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ billing_group_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(BillingGroupDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupBillingGroupIdEvents: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ billing_group_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(BillingGroupEventListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupBillingGroupIdInvoiceInvoiceNumberCsv: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          billing_group_id: Schema.String,
          invoice_number: Schema.String,
          cookie: Schema.String,
          project: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupBillingGroupIdInvoiceInvoiceNumberDownloadCookie: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          billing_group_id: Schema.String,
          invoice_number: Schema.String,
          download_cookie: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupBillingGroupIdInvoiceInvoiceNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ billing_group_id: Schema.String, invoice_number: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BillingGroupInvoiceGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupBillingGroupIdInvoiceInvoiceNumberLines: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ billing_group_id: Schema.String, invoice_number: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BillingGroupInvoiceLinesListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupBillingGroupIdInvoice: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ billing_group_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(BillingGroupInvoiceListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillingGroupBillingGroupIdProjectAssignProject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ billing_group_id: Schema.String, project: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BillingGroupProjectAssignResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupBillingGroupIdProjects: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ billing_group_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(BillingGroupProjectListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillingGroupBillingGroupIdProjectsAssign: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ billing_group_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(BillingGroupProjectsAssignResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
