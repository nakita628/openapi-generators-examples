import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const journeyHandler = new Hono()
  .get(
    '/Journey/JourneyResults/:from/to/:to',
    sValidator('param', z.object({ from: z.string(), to: z.string() })),
    sValidator(
      'query',
      z.object({
        via: z.string().exactOptional(),
        nationalSearch: z.stringbool().exactOptional(),
        date: z.string().exactOptional(),
        time: z.string().exactOptional(),
        timeIs: z.enum(['Arriving', 'Departing']).exactOptional(),
        journeyPreference: z
          .enum(['LeastInterchange', 'LeastTime', 'LeastWalking'])
          .exactOptional(),
        mode: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        accessibilityPreference: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'NoRequirements',
                'NoSolidStairs',
                'NoEscalators',
                'NoElevators',
                'StepFreeToVehicle',
                'StepFreeToPlatform',
              ]),
            ),
          )
          .exactOptional(),
        fromName: z.string().exactOptional(),
        toName: z.string().exactOptional(),
        viaName: z.string().exactOptional(),
        maxTransferMinutes: z.string().exactOptional(),
        maxWalkingMinutes: z.string().exactOptional(),
        walkingSpeed: z.enum(['Slow', 'Average', 'Fast']).exactOptional(),
        cyclePreference: z
          .enum(['None', 'LeaveAtStation', 'TakeOnTransport', 'AllTheWay', 'CycleHire'])
          .exactOptional(),
        adjustment: z.string().exactOptional(),
        bikeProficiency: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['Easy', 'Moderate', 'Fast'])),
          )
          .exactOptional(),
        alternativeCycle: z.stringbool().exactOptional(),
        alternativeWalking: z.stringbool().exactOptional(),
        applyHtmlMarkup: z.stringbool().exactOptional(),
        useMultiModalCall: z.stringbool().exactOptional(),
        walkingOptimization: z.stringbool().exactOptional(),
        taxiOnlyTrip: z.stringbool().exactOptional(),
        routeBetweenEntrances: z.stringbool().exactOptional(),
        useRealTimeLiveArrivals: z.stringbool().exactOptional(),
        calcOneDirection: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Journey/Meta/Modes', (c) => { throw new Error('Not implemented') })
