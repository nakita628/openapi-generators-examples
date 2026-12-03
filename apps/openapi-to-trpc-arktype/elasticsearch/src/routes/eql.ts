import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EqlTypesEqlSearchResponseBaseSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesEpochTimeUnitMillisSchema,
  TypesIdSchema,
} from '../components'

const t = initTRPC.create()

export const eqlRouter = t.router({
  getEqlSearchId: t.procedure
    .input(
      type({
        id: TypesIdSchema,
        'keep_alive?': TypesDurationSchema,
        'wait_for_completion_timeout?': TypesDurationSchema,
      }),
    )
    .output(EqlTypesEqlSearchResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEqlSearchId: t.procedure
    .input(type({ id: TypesIdSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEqlSearchStatusId: t.procedure
    .input(type({ id: TypesIdSchema }))
    .output(
      type({
        id: TypesIdSchema.describe('Identifier for the search.'),
        is_partial: type('boolean').describe(
          'If true, the search request is still executing. If false, the search is completed.',
        ),
        is_running: type('boolean').describe(
          'If true, the response does not contain complete search results. This could be because either the search is still running (is_running status is false), or because it is already completed (is_running status is true) and results are partial due to failures or timeouts.',
        ),
        'start_time_in_millis?': TypesEpochTimeUnitMillisSchema.describe(
          'For a running search shows a timestamp when the eql search started, in milliseconds since the Unix epoch.',
        ),
        'expiration_time_in_millis?': TypesEpochTimeUnitMillisSchema.describe(
          'Shows a timestamp when the eql search will be expired, in milliseconds since the Unix epoch. When this time is reached, the search and its results are deleted, even if the search is still ongoing.',
        ),
        'completion_status?': type('number').describe(
          'For a completed search shows the http status code of the completed search.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
