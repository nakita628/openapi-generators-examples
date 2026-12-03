import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CardProfileListSchema,
  CardProfileSchema,
  CreateACardProfileParametersSchema,
} from '../components'

const t = initTRPC.create()

export const cardProfilesRouter = t.router({
  getCardProfiles: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('Return the page of entries after this one.'),
        'limit?': type('number.integer >= 0').describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
        'status.in?': type("'pending' | 'rejected' | 'active' | 'archived'")
          .array()
          .describe(
            'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
          ),
      }),
    )
    .output(CardProfileListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardProfiles: t.procedure
    .input(CreateACardProfileParametersSchema)
    .output(CardProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardProfilesCardProfileId: t.procedure
    .input(
      type({ card_profile_id: type('string').describe('The identifier of the Card Profile.') }),
    )
    .output(CardProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
