import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TflApiPresentationEntitiesJourneyPlannerItineraryResultSchema,
  TflApiPresentationEntitiesModeSchema,
} from '../components'

export const journeyHandler = new Hono()
  .get(
    '/Journey/JourneyResults/:from/to/:to',
    describeRoute({
      deprecated: false,
      operationId: 'Journey_JourneyResults',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(TflApiPresentationEntitiesJourneyPlannerItineraryResultSchema),
            },
            'application/xml': {
              schema: resolver(TflApiPresentationEntitiesJourneyPlannerItineraryResultSchema),
            },
            'text/json': {
              schema: resolver(TflApiPresentationEntitiesJourneyPlannerItineraryResultSchema),
            },
            'text/xml': {
              schema: resolver(TflApiPresentationEntitiesJourneyPlannerItineraryResultSchema),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Perform a Journey Planner search from the parameters specified in simple types',
      tags: ['Journey'],
    }),
    validator('param', z.object({ from: z.string(), to: z.string() })),
    validator(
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
  .get(
    '/Journey/Meta/Modes',
    describeRoute({
      deprecated: false,
      operationId: 'Journey_Meta',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(TflApiPresentationEntitiesModeSchema)) },
            'application/xml': { schema: resolver(z.array(TflApiPresentationEntitiesModeSchema)) },
            'text/json': { schema: resolver(z.array(TflApiPresentationEntitiesModeSchema)) },
            'text/xml': { schema: resolver(z.array(TflApiPresentationEntitiesModeSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a list of all of the available journey planner modes',
      tags: ['Journey'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
