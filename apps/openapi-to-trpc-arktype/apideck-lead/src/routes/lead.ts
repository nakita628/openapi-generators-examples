import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddressSchema,
  CreateLeadResponseSchema,
  CurrencySchema,
  CustomFieldSchema,
  DeleteLeadResponseSchema,
  EmailSchema,
  GetLeadResponseSchema,
  GetLeadsResponseSchema,
  LeadsFilterSchema,
  LeadsSortSchema,
  PhoneNumberSchema,
  SocialLinkSchema,
  TagsSchema,
  UpdateLeadResponseSchema,
  WebsiteSchema,
} from '../components'

const t = initTRPC.create()

export const leadRouter = t.router({
  getLeadLeads: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'cursor?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'filter?': LeadsFilterSchema,
        'sort?': LeadsSortSchema,
        'fields?': 'string | null',
      }),
    )
    .output(GetLeadsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLeadLeads: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'addresses?': type(AddressSchema).array(),
        'company_id?': 'string | null',
        company_name: 'string | null',
        'contact_id?': 'string | null',
        'created_at?': 'string',
        'currency?': CurrencySchema,
        'custom_fields?': type(CustomFieldSchema).array(),
        'description?': 'string | null',
        'emails?': type(EmailSchema).array(),
        'fax?': 'string | null',
        'first_name?': 'string | null',
        'id?': 'string',
        'language?': type('string | null').describe(
          'language code according to ISO 639-1. For the United States - EN',
        ),
        'last_name?': 'string | null',
        'lead_source?': 'string | null',
        'monetary_amount?': 'number | null',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'owner_id?': 'string',
        'phone_numbers?': type(PhoneNumberSchema).array(),
        'prefix?': 'string | null',
        'social_links?': type(SocialLinkSchema).array(),
        'status?': 'string | null',
        'tags?': TagsSchema,
        'title?': 'string | null',
        'updated_at?': 'string',
        'websites?': type(WebsiteSchema).array(),
      }),
    )
    .output(CreateLeadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLeadLeadsId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean', 'fields?': 'string | null' }))
    .output(GetLeadResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLeadLeadsId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean' }))
    .output(DeleteLeadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchLeadLeadsId: t.procedure
    .input(
      type({
        id: 'string',
        'raw?': 'boolean',
        'addresses?': type(AddressSchema).array(),
        'company_id?': 'string | null',
        company_name: 'string | null',
        'contact_id?': 'string | null',
        'created_at?': 'string',
        'currency?': CurrencySchema,
        'custom_fields?': type(CustomFieldSchema).array(),
        'description?': 'string | null',
        'emails?': type(EmailSchema).array(),
        'fax?': 'string | null',
        'first_name?': 'string | null',
        'language?': type('string | null').describe(
          'language code according to ISO 639-1. For the United States - EN',
        ),
        'last_name?': 'string | null',
        'lead_source?': 'string | null',
        'monetary_amount?': 'number | null',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'owner_id?': 'string',
        'phone_numbers?': type(PhoneNumberSchema).array(),
        'prefix?': 'string | null',
        'social_links?': type(SocialLinkSchema).array(),
        'status?': 'string | null',
        'tags?': TagsSchema,
        'title?': 'string | null',
        'updated_at?': 'string',
        'websites?': type(WebsiteSchema).array(),
      }),
    )
    .output(UpdateLeadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
