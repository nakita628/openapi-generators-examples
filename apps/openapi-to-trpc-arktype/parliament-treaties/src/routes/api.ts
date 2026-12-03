import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BusinessItemResourceCollectionSchema,
  BusinessItemResourceSchema,
  GovernmentOrganisationResourceCollectionSchema,
  HouseSchema,
  ParliamentaryProcessSchema,
  SeriesMembershipResourceCollectionSchema,
  SeriesMembershipTypeSchema,
  TreatyResourceCollectionSchema,
  TreatyResourceSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiBusinessItemId: t.procedure
    .input(type({ id: type('string | null').describe('Business item with the ID specified') }))
    .output(BusinessItemResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGovernmentOrganisation: t.procedure
    .output(GovernmentOrganisationResourceCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesMembership: t.procedure.output(SeriesMembershipResourceCollectionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTreaty: t.procedure
    .input(
      type({
        'SearchText?': type('string | null').describe(
          'Treaties which contains the search text specified',
        ),
        'GovernmentOrganisationId?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647 | null',
        ).describe('Treaties with the government organisation id specified'),
        'Series?': SeriesMembershipTypeSchema,
        'ParliamentaryProcess?': ParliamentaryProcessSchema,
        'DebateScheduled?': type('boolean | null').describe(
          'Treaties which contain a scheduled debate',
        ),
        'MotionToNotRatify?': type('boolean | null').describe(
          'Treaties which contain a motion to not ratify',
        ),
        'RecommendedNotRatify?': type('boolean | null').describe(
          'Treaties which are recommended to not ratify',
        ),
        'House?': HouseSchema,
        'Skip?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
        ).describe('The number of records to skip from the first, default is 0'),
        'Take?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
        ).describe('The number of records to return, default is 20'),
      }),
    )
    .output(TreatyResourceCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTreatyId: t.procedure
    .input(type({ id: type('string | null').describe('Treaty with ID specified') }))
    .output(TreatyResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTreatyIdBusinessItems: t.procedure
    .input(
      type({
        id: type('string | null').describe(
          'Business items belonging to treaty with the ID specified',
        ),
      }),
    )
    .output(BusinessItemResourceCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
