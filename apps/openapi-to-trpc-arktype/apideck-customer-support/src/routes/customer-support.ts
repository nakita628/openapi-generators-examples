import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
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
      type({
        'raw?': 'boolean',
        'cursor?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'fields?': 'string | null',
      }),
    )
    .output(GetCustomerSupportCustomersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomerSupportCustomers: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'addresses?': type(AddressSchema).array(),
        'bank_accounts?': BankAccountSchema,
        'company_name?': CompanyNameSchema,
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time when the object was created.'),
        'created_by?': type('string | null').describe('The user who created the object.'),
        'currency?': CurrencySchema,
        'emails?': type(EmailSchema).array(),
        'first_name?': FirstNameSchema,
        'id?': type('string').describe('A unique identifier for an object.'),
        'individual?': 'boolean | null',
        'last_name?': LastNameSchema,
        'notes?': 'string | null',
        'phone_numbers?': type(PhoneNumberSchema).array(),
        'status?': type(
          "'active' | 'archived' | 'gdpr-erasure-request' | 'unknown' | null",
        ).describe('Customer status'),
        'tax_number?': 'string | null',
        'updated_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('The date and time when the object was last updated.'),
        'updated_by?': type('string | null').describe('The user who last updated the object.'),
      }),
    )
    .output(CreateCustomerSupportCustomerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomerSupportCustomersId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean', 'fields?': 'string | null' }))
    .output(GetCustomerSupportCustomerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomerSupportCustomersId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean' }))
    .output(DeleteCustomerSupportCustomerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCustomerSupportCustomersId: t.procedure
    .input(
      type({
        id: 'string',
        'raw?': 'boolean',
        'addresses?': type(AddressSchema).array(),
        'bank_accounts?': BankAccountSchema,
        'company_name?': CompanyNameSchema,
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time when the object was created.'),
        'created_by?': type('string | null').describe('The user who created the object.'),
        'currency?': CurrencySchema,
        'emails?': type(EmailSchema).array(),
        'first_name?': FirstNameSchema,
        'individual?': 'boolean | null',
        'last_name?': LastNameSchema,
        'notes?': 'string | null',
        'phone_numbers?': type(PhoneNumberSchema).array(),
        'status?': type(
          "'active' | 'archived' | 'gdpr-erasure-request' | 'unknown' | null",
        ).describe('Customer status'),
        'tax_number?': 'string | null',
        'updated_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('The date and time when the object was last updated.'),
        'updated_by?': type('string | null').describe('The user who last updated the object.'),
      }),
    )
    .output(UpdateCustomerSupportCustomerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
