import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  TflApiPresentationEntitiesJourneyPlannerItineraryResultSchema,
  TflApiPresentationEntitiesModeSchema,
} from '../components'

const t = initTRPC.create()

export const JourneyRouter = t.router({
  getJourneyJourneyResultsFromToTo: t.procedure
    .input(
      type({
        from: 'string',
        to: 'string',
        'via?': 'string',
        'nationalSearch?': 'boolean',
        'date?': 'string',
        'time?': 'string',
        'timeIs?': "'Arriving' | 'Departing'",
        'journeyPreference?': "'LeastInterchange' | 'LeastTime' | 'LeastWalking'",
        'mode?': 'string[]',
        'accessibilityPreference?': type(
          "'NoRequirements' | 'NoSolidStairs' | 'NoEscalators' | 'NoElevators' | 'StepFreeToVehicle' | 'StepFreeToPlatform'",
        ).array(),
        'fromName?': 'string',
        'toName?': 'string',
        'viaName?': 'string',
        'maxTransferMinutes?': 'string',
        'maxWalkingMinutes?': 'string',
        'walkingSpeed?': "'Slow' | 'Average' | 'Fast'",
        'cyclePreference?':
          "'None' | 'LeaveAtStation' | 'TakeOnTransport' | 'AllTheWay' | 'CycleHire'",
        'adjustment?': 'string',
        'bikeProficiency?': type("'Easy' | 'Moderate' | 'Fast'").array(),
        'alternativeCycle?': 'boolean',
        'alternativeWalking?': 'boolean',
        'applyHtmlMarkup?': 'boolean',
        'useMultiModalCall?': 'boolean',
        'walkingOptimization?': 'boolean',
        'taxiOnlyTrip?': 'boolean',
        'routeBetweenEntrances?': 'boolean',
        'useRealTimeLiveArrivals?': 'boolean',
        'calcOneDirection?': 'boolean',
      }),
    )
    .output(TflApiPresentationEntitiesJourneyPlannerItineraryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJourneyMetaModes: t.procedure
    .output(type(TflApiPresentationEntitiesModeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
