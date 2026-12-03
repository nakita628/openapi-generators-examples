import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ContactRequestSchema, ContactSchema } from '../components'

const t = initTRPC.create()

export const contactsRouter = t.router({
  getContacts: t.procedure
    .input(
      type({
        'id?': 'string[]',
        'managing_account?': 'string',
        'consuming_account?': 'string',
        'external_ref?': 'string',
      }),
    )
    .output(type(ContactSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContacts: t.procedure
    .input(ContactRequestSchema)
    .output(ContactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsId: t.procedure
    .input(type({ id: type('string').describe('') }))
    .output(ContactSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContactsId: t.procedure
    .input(type({ id: type('string').describe(''), body: ContactRequestSchema }))
    .output(ContactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactsId: t.procedure
    .input(type({ id: type('string').describe('') }))
    .output(ContactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchContactsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'consuming_account?': type('string').describe(
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        ),
        'email?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
          ),
        )
          .or('null')
          .describe('The email of the legal company entity.\n'),
        'external_ref?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
          ),
        )
          .or('null')
          .describe('Reference field, free to use for the API user.'),
        'managing_account?': type('string').describe(
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        ),
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
          ),
        )
          .or('null')
          .describe('A name of a person or an organisation'),
        'telephone?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
          ),
        )
          .or('null')
          .describe('The telephone number in E.164 Phone Number Formatting'),
      }),
    )
    .output(ContactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
