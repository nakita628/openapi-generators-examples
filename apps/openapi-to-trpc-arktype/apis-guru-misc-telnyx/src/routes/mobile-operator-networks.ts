import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MobileOperatorNetworkSchema, PaginationMetaSchema } from '../components'

const t = initTRPC.create()

export const mobileOperatorNetworksRouter = t.router({
  getMobileOperatorNetworks: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
        'filter[name][starts_with]?': 'string',
        'filter[name][contains]?': 'string',
        'filter[name][ends_with]?': 'string',
        'filter[country_code]?': 'string',
        'filter[mcc]?': 'string',
        'filter[mnc]?': 'string',
        'filter[tadig]?': 'string',
      }),
    )
    .output(
      type({ 'data?': type(MobileOperatorNetworkSchema).array(), 'meta?': PaginationMetaSchema }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
