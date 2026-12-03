import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AddressSchema,
  BankAccountSchema,
  CompanyNameSchema,
  CreateCustomerSupportCustomerResponseSchema,
  CurrencySchema,
  DeleteCustomerSupportCustomerResponseSchema,
  EmailSchema,
  FirstNameSchema,
  GetCustomerSupportCustomerResponseSchema,
  GetCustomerSupportCustomersResponseSchema,
  LastNameSchema,
  PhoneNumberSchema,
  UpdateCustomerSupportCustomerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const customerSupportRouter = t.router({
  getCustomerSupportCustomers: t.procedure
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
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCustomerSupportCustomersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomerSupportCustomers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          addresses: Schema.optionalKey(Schema.Array(AddressSchema)),
          bank_accounts: Schema.optionalKey(BankAccountSchema),
          company_name: Schema.optionalKey(CompanyNameSchema),
          created_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The date and time when the object was created.',
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
              readOnly: true,
            }),
          ),
          created_by: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The user who created the object.',
              jsonSchemaExamples: ['12345'],
              readOnly: true,
            }),
          ),
          currency: Schema.optionalKey(CurrencySchema),
          emails: Schema.optionalKey(Schema.Array(EmailSchema)),
          first_name: Schema.optionalKey(FirstNameSchema),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A unique identifier for an object.',
              jsonSchemaExamples: ['12345'],
              readOnly: true,
            }),
          ),
          individual: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [true] }),
          ),
          last_name: Schema.optionalKey(LastNameSchema),
          notes: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['Some notes about this customer'],
            }),
          ),
          phone_numbers: Schema.optionalKey(Schema.Array(PhoneNumberSchema)),
          status: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals(['active', 'archived', 'gdpr-erasure-request', 'unknown']),
            ).annotate({ description: 'Customer status', jsonSchemaExamples: ['active'] }),
          ),
          tax_number: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['US123945459'] }),
          ),
          updated_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description: 'The date and time when the object was last updated.',
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
              readOnly: true,
            }),
          ),
          updated_by: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The user who last updated the object.',
              jsonSchemaExamples: ['12345'],
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateCustomerSupportCustomerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomerSupportCustomersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCustomerSupportCustomerResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomerSupportCustomersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteCustomerSupportCustomerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCustomerSupportCustomersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          addresses: Schema.optionalKey(Schema.Array(AddressSchema)),
          bank_accounts: Schema.optionalKey(BankAccountSchema),
          company_name: Schema.optionalKey(CompanyNameSchema),
          created_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The date and time when the object was created.',
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
              readOnly: true,
            }),
          ),
          created_by: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The user who created the object.',
              jsonSchemaExamples: ['12345'],
              readOnly: true,
            }),
          ),
          currency: Schema.optionalKey(CurrencySchema),
          emails: Schema.optionalKey(Schema.Array(EmailSchema)),
          first_name: Schema.optionalKey(FirstNameSchema),
          individual: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [true] }),
          ),
          last_name: Schema.optionalKey(LastNameSchema),
          notes: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['Some notes about this customer'],
            }),
          ),
          phone_numbers: Schema.optionalKey(Schema.Array(PhoneNumberSchema)),
          status: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals(['active', 'archived', 'gdpr-erasure-request', 'unknown']),
            ).annotate({ description: 'Customer status', jsonSchemaExamples: ['active'] }),
          ),
          tax_number: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['US123945459'] }),
          ),
          updated_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description: 'The date and time when the object was last updated.',
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
              readOnly: true,
            }),
          ),
          updated_by: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The user who last updated the object.',
              jsonSchemaExamples: ['12345'],
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateCustomerSupportCustomerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
