import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ from: v.string(), to: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          via: v.string(),
          nationalSearch: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          date: v.string(),
          time: v.string(),
          timeIs: v.picklist(['Arriving', 'Departing']),
          journeyPreference: v.picklist(['LeastInterchange', 'LeastTime', 'LeastWalking']),
          mode: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          accessibilityPreference: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'NoRequirements',
                'NoSolidStairs',
                'NoEscalators',
                'NoElevators',
                'StepFreeToVehicle',
                'StepFreeToPlatform',
              ]),
            ),
          ),
          fromName: v.string(),
          toName: v.string(),
          viaName: v.string(),
          maxTransferMinutes: v.string(),
          maxWalkingMinutes: v.string(),
          walkingSpeed: v.picklist(['Slow', 'Average', 'Fast']),
          cyclePreference: v.picklist([
            'None',
            'LeaveAtStation',
            'TakeOnTransport',
            'AllTheWay',
            'CycleHire',
          ]),
          adjustment: v.string(),
          bikeProficiency: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['Easy', 'Moderate', 'Fast'])),
          ),
          alternativeCycle: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          alternativeWalking: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          applyHtmlMarkup: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          useMultiModalCall: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          walkingOptimization: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          taxiOnlyTrip: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          routeBetweenEntrances: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          useRealTimeLiveArrivals: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          calcOneDirection: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
            'application/json': { schema: resolver(v.array(TflApiPresentationEntitiesModeSchema)) },
            'application/xml': { schema: resolver(v.array(TflApiPresentationEntitiesModeSchema)) },
            'text/json': { schema: resolver(v.array(TflApiPresentationEntitiesModeSchema)) },
            'text/xml': { schema: resolver(v.array(TflApiPresentationEntitiesModeSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a list of all of the available journey planner modes',
      tags: ['Journey'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
