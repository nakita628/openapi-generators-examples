import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MacAddressRequestSchema, MacAddressSchema } from '../components'

const t = initTRPC.create()

export const macsRouter = t.router({
  getMacs: t.procedure
    .input(
      type({
        'id?': 'string[]',
        'managing_account?': 'string',
        'consuming_account?': 'string',
        'external_ref?': 'string',
        'network_service_config?': 'string',
        'address?': 'string',
        'assigned_at?': 'string',
        'valid_not_before?': 'string',
        'valid_not_after?': 'string',
      }),
    )
    .output(type(MacAddressSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMacs: t.procedure
    .input(MacAddressRequestSchema)
    .output(MacAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMacsId: t.procedure
    .input(type({ id: type('string').describe('') }))
    .output(MacAddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMacsId: t.procedure
    .input(type({ id: type('string').describe('') }))
    .output(MacAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
