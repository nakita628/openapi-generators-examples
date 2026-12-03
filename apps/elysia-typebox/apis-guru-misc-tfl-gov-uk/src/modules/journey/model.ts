import { t, type UnwrapSchema } from 'elysia'
import { TflApiPresentationEntitiesModeSchema } from '../../components/schemas'

export const JourneyModel = {
  Journey_JourneyResultsParams: t.Object({ from: t.String(), to: t.String() }),
  Journey_JourneyResultsQuery: t.Object({
    via: t.Optional(t.String()),
    nationalSearch: t.Optional(t.Boolean()),
    date: t.Optional(t.String()),
    time: t.Optional(t.String()),
    timeIs: t.Optional(t.UnionEnum(['Arriving', 'Departing'], { default: undefined })),
    journeyPreference: t.Optional(
      t.UnionEnum(['LeastInterchange', 'LeastTime', 'LeastWalking'], { default: undefined }),
    ),
    mode: t.Optional(t.Array(t.String())),
    accessibilityPreference: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'NoRequirements',
            'NoSolidStairs',
            'NoEscalators',
            'NoElevators',
            'StepFreeToVehicle',
            'StepFreeToPlatform',
          ],
          { default: undefined },
        ),
      ),
    ),
    fromName: t.Optional(t.String()),
    toName: t.Optional(t.String()),
    viaName: t.Optional(t.String()),
    maxTransferMinutes: t.Optional(t.String()),
    maxWalkingMinutes: t.Optional(t.String()),
    walkingSpeed: t.Optional(t.UnionEnum(['Slow', 'Average', 'Fast'], { default: undefined })),
    cyclePreference: t.Optional(
      t.UnionEnum(['None', 'LeaveAtStation', 'TakeOnTransport', 'AllTheWay', 'CycleHire'], {
        default: undefined,
      }),
    ),
    adjustment: t.Optional(t.String()),
    bikeProficiency: t.Optional(
      t.Array(t.UnionEnum(['Easy', 'Moderate', 'Fast'], { default: undefined })),
    ),
    alternativeCycle: t.Optional(t.Boolean()),
    alternativeWalking: t.Optional(t.Boolean()),
    applyHtmlMarkup: t.Optional(t.Boolean()),
    useMultiModalCall: t.Optional(t.Boolean()),
    walkingOptimization: t.Optional(t.Boolean()),
    taxiOnlyTrip: t.Optional(t.Boolean()),
    routeBetweenEntrances: t.Optional(t.Boolean()),
    useRealTimeLiveArrivals: t.Optional(t.Boolean()),
    calcOneDirection: t.Optional(t.Boolean()),
  }),
  Journey_MetaResponse200: t.Array(TflApiPresentationEntitiesModeSchema),
} as const

export type JourneyModel = {
  [k in keyof typeof JourneyModel]: UnwrapSchema<(typeof JourneyModel)[k]>
}
