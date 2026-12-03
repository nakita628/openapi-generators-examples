import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2Incidents: t.procedure
    .input(
      type({
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'occurred_before?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'occurred_after?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'incident_type?':
          "'crash' | 'hazard' | 'theft' | 'unconfirmed' | 'infrastructure_issue' | 'chop_shop'",
        'proximity?': 'string',
        'proximity_square?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'query?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2IncidentsId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Locations: t.procedure
    .input(
      type({
        'occurred_before?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'occurred_after?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'incident_type?':
          "'crash' | 'hazard' | 'theft' | 'unconfirmed' | 'infrastructure_issue' | 'chop_shop'",
        'proximity?': 'string',
        'proximity_square?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'query?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'all?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LocationsMarkers: t.procedure
    .input(
      type({
        'occurred_before?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'occurred_after?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'incident_type?':
          "'crash' | 'hazard' | 'theft' | 'unconfirmed' | 'infrastructure_issue' | 'chop_shop'",
        'proximity?': 'string',
        'proximity_square?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'query?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'all?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
