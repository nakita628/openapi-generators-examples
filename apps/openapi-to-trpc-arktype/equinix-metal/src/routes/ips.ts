import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FindIPAddressById200ResponseSchema,
  FindIPAvailabilitiesCidrParameterSchema,
  IPAvailabilitiesListSchema,
} from '../components'

const t = initTRPC.create()

export const ipsRouter = t.router({
  getIpsId: t.procedure
    .input(type({ id: 'string.uuid', 'include?': 'string[]', 'exclude?': 'string[]' }))
    .output(FindIPAddressById200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpsId: t.procedure.input(type({ id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpsId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'include?': 'string[]',
        'exclude?': 'string[]',
        'details?': 'string',
        'customdata?': type({}),
        'tags?': 'string[]',
      }),
    )
    .output(FindIPAddressById200ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpsIdAvailable: t.procedure
    .input(type({ id: 'string.uuid', cidr: FindIPAvailabilitiesCidrParameterSchema }))
    .output(IPAvailabilitiesListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpsIdCustomdata: t.procedure.input(type({ id: 'string.uuid' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
