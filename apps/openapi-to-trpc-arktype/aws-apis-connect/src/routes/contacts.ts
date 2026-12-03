import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeContactResponseSchema,
  ReferenceSchema,
  UpdateContactResponseSchema,
} from '../components'

const t = initTRPC.create()

export const contactsRouter = t.router({
  getContactsInstanceIdContactId: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        ContactId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    )
    .output(DescribeContactResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsInstanceIdContactId: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        ContactId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
          .describe('The name of the contact.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('The description of the contact.'),
        'References?': type({ '[string]': ReferenceSchema }).describe(
          'Well-formed data on contact, shown to agents on Contact Control Panel (CCP).',
        ),
      }),
    )
    .output(UpdateContactResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
