import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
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
  getBillingGroup: t.procedure.output(BillingGroupListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postBillingGroup: t.procedure
    .input(BillingGroupCreateRequestBodySchema)
    .output(BillingGroupCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupBillingGroupIdCredits: t.procedure
    .input(type({ billing_group_id: 'string' }))
    .output(BillingGroupCreditsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillingGroupBillingGroupIdCredits: t.procedure
    .input(type({ billing_group_id: 'string', code: type('string').describe('Code') }))
    .output(BillingGroupCreditsClaimResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupBillingGroupId: t.procedure
    .input(type({ billing_group_id: 'string' }))
    .output(BillingGroupGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBillingGroupBillingGroupId: t.procedure
    .input(
      type({
        billing_group_id: 'string',
        'account_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
          .describe('Account ID'),
        'address_lines?': type('string[]').and(type('unknown[] <= 3')).describe('Address lines'),
        'billing_address_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
          .describe('Address ID'),
        'billing_contact_emails?': type(
          type(
            type({
              email: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
                )
                .describe('User email address'),
            }),
          ).array(),
        )
          .and(type('unknown[] <= 10'))
          .describe('List of billing groups contact email addresses'),
        'billing_currency?': type(
          "'AUD' | 'CAD' | 'CHF' | 'DKK' | 'EUR' | 'GBP' | 'JPY' | 'NOK' | 'NZD' | 'SEK' | 'SGD' | 'USD'",
        ).describe('Billing currency'),
        'billing_emails?': type(
          type(
            type({
              email: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
                )
                .describe('User email address'),
            }),
          ).array(),
        )
          .and(type('unknown[] <= 10'))
          .describe('List of project billing email addresses'),
        'billing_extra_text?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'Extra text to be included in all project invoices, e.g. purchase order or cost center number',
          ),
        'billing_group_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Billing group name'),
        'card_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Credit card ID'),
        'city?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Address city'),
        'company?': type('string')
          .narrow((data, ctx) => [...data].length <= 83 || ctx.mustBe('at most 83 characters'))
          .describe('Name of a company'),
        'country_code?': type('string')
          .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))
          .describe('Two letter country code for billing country'),
        'shipping_address_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
          .describe('Address ID'),
        'state?': type('string')
          .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
          .describe('Address state or province'),
        'vat_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('EU VAT Identification Number'),
        'zip_code?': type('string')
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
          .describe('Address zip code'),
      }),
    )
    .output(BillingGroupUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBillingGroupBillingGroupId: t.procedure
    .input(type({ billing_group_id: 'string' }))
    .output(BillingGroupDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupBillingGroupIdEvents: t.procedure
    .input(type({ billing_group_id: 'string' }))
    .output(BillingGroupEventListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupBillingGroupIdInvoiceInvoiceNumberCsv: t.procedure
    .input(
      type({
        billing_group_id: 'string',
        invoice_number: 'string',
        cookie: 'string',
        'project?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupBillingGroupIdInvoiceInvoiceNumberDownloadCookie: t.procedure
    .input(
      type({ billing_group_id: 'string', invoice_number: 'string', download_cookie: 'string' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupBillingGroupIdInvoiceInvoiceNumber: t.procedure
    .input(type({ billing_group_id: 'string', invoice_number: 'string' }))
    .output(BillingGroupInvoiceGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupBillingGroupIdInvoiceInvoiceNumberLines: t.procedure
    .input(type({ billing_group_id: 'string', invoice_number: 'string' }))
    .output(BillingGroupInvoiceLinesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupBillingGroupIdInvoice: t.procedure
    .input(type({ billing_group_id: 'string' }))
    .output(BillingGroupInvoiceListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillingGroupBillingGroupIdProjectAssignProject: t.procedure
    .input(type({ billing_group_id: 'string', project: 'string' }))
    .output(BillingGroupProjectAssignResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupBillingGroupIdProjects: t.procedure
    .input(type({ billing_group_id: 'string' }))
    .output(BillingGroupProjectListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillingGroupBillingGroupIdProjectsAssign: t.procedure
    .input(type({ billing_group_id: 'string' }))
    .output(BillingGroupProjectsAssignResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
