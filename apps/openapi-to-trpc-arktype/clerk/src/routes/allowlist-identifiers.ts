import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AllowlistIdentifierSchema, DeletedObjectSchema } from '../components'

const t = initTRPC.create()

export const allowlistIdentifiersRouter = t.router({
  getAllowlistIdentifiers: t.procedure
    .input(
      type({
        'paginated?': 'boolean',
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(type(AllowlistIdentifierSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAllowlistIdentifiers: t.procedure
    .input(
      type({
        identifier: type('string').describe(
          'The identifier to be added in the allow-list.\nThis can be an email address, a phone number, or a web3 wallet.',
        ),
        'notify?': type('boolean').describe(
          'This flag denotes whether the given identifier will receive an invitation to join the application.\nNote that this only works for email address and phone number identifiers.',
        ),
        '+': 'reject',
      }),
    )
    .output(AllowlistIdentifierSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAllowlistIdentifiersIdentifierId: t.procedure
    .input(type({ identifier_id: 'string' }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
