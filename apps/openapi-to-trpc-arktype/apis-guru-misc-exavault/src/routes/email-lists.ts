import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EmailListCollectionResponseSchema,
  EmailListResponseSchema,
  EmptyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const emailListsRouter = t.router({
  getEmailLists: t.procedure
    .input(type({ 'include?': 'string' }))
    .output(EmailListCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailLists: t.procedure
    .input(
      type({
        emails: type('string[]').describe(
          'Array of email addresses to include in the email list. ',
        ),
        name: type('string').describe('Name of the email list. '),
      }),
    )
    .output(EmailListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailListsId: t.procedure
    .input(type({ id: 'number.integer', 'include?': 'string' }))
    .output(EmailListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmailListsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(EmptyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmailListsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'emails?': type('string[]').describe('Email addresses that replace existing list.'),
        'name?': type('string').describe('Name of the email list.'),
      }),
    )
    .output(EmailListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
