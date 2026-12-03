import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BlocklistIdentifierSchema,
  BlocklistIdentifiersSchema,
  DeletedObjectSchema,
} from '../components'

const t = initTRPC.create()

export const blocklistIdentifiersRouter = t.router({
  getBlocklistIdentifiers: t.procedure.output(BlocklistIdentifiersSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postBlocklistIdentifiers: t.procedure
    .input(
      type({
        identifier: type('string').describe(
          'The identifier to be added in the block-list.\nThis can be an email address, a phone number, or a web3 wallet.',
        ),
        '+': 'reject',
      }),
    )
    .output(BlocklistIdentifierSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBlocklistIdentifiersIdentifierId: t.procedure
    .input(type({ identifier_id: 'string' }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
