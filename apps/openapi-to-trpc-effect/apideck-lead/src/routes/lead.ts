import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          filter: Schema.optionalKey(LeadsFilterSchema),
          sort: Schema.optionalKey(LeadsSortSchema),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetLeadsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLeadLeads: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          addresses: Schema.optionalKey(Schema.Array(AddressSchema)),
          company_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['2'] }),
          ),
          company_name: Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Spacex'] }),
          contact_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['2'] }),
          ),
          created_at: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
              readOnly: true,
            }),
          ),
          currency: Schema.optionalKey(CurrencySchema),
          custom_fields: Schema.optionalKey(Schema.Array(CustomFieldSchema)),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['A thinker'] }),
          ),
          emails: Schema.optionalKey(Schema.Array(EmailSchema)),
          fax: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['+12129876543'] }),
          ),
          first_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Elon'] }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['12345'], readOnly: true }),
          ),
          language: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'language code according to ISO 639-1. For the United States - EN',
              jsonSchemaExamples: ['EN'],
            }),
          ),
          last_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Musk'] }),
          ),
          lead_source: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Cold Call'] }),
          ),
          monetary_amount: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [75000] }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ jsonSchemaExamples: ['Elon Musk'] }),
          owner_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['54321'] })),
          phone_numbers: Schema.optionalKey(Schema.Array(PhoneNumberSchema)),
          prefix: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Sir'] }),
          ),
          social_links: Schema.optionalKey(Schema.Array(SocialLinkSchema)),
          status: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['New'] }),
          ),
          tags: Schema.optionalKey(TagsSchema),
          title: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['CEO'] }),
          ),
          updated_at: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
              readOnly: true,
            }),
          ),
          websites: Schema.optionalKey(Schema.Array(WebsiteSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateLeadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLeadLeadsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetLeadResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLeadLeadsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteLeadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchLeadLeadsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          addresses: Schema.optionalKey(Schema.Array(AddressSchema)),
          company_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['2'] }),
          ),
          company_name: Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Spacex'] }),
          contact_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['2'] }),
          ),
          created_at: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
              readOnly: true,
            }),
          ),
          currency: Schema.optionalKey(CurrencySchema),
          custom_fields: Schema.optionalKey(Schema.Array(CustomFieldSchema)),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['A thinker'] }),
          ),
          emails: Schema.optionalKey(Schema.Array(EmailSchema)),
          fax: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['+12129876543'] }),
          ),
          first_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Elon'] }),
          ),
          language: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'language code according to ISO 639-1. For the United States - EN',
              jsonSchemaExamples: ['EN'],
            }),
          ),
          last_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Musk'] }),
          ),
          lead_source: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Cold Call'] }),
          ),
          monetary_amount: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [75000] }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ jsonSchemaExamples: ['Elon Musk'] }),
          owner_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['54321'] })),
          phone_numbers: Schema.optionalKey(Schema.Array(PhoneNumberSchema)),
          prefix: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Sir'] }),
          ),
          social_links: Schema.optionalKey(Schema.Array(SocialLinkSchema)),
          status: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['New'] }),
          ),
          tags: Schema.optionalKey(TagsSchema),
          title: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['CEO'] }),
          ),
          updated_at: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
              readOnly: true,
            }),
          ),
          websites: Schema.optionalKey(Schema.Array(WebsiteSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateLeadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
