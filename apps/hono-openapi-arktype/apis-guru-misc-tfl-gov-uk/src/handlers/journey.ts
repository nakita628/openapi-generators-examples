import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('param', type({ from: 'string', to: 'string' })),
    validator(
      'query',
      type({
        'via?': 'string',
        'nationalSearch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'date?': 'string',
        'time?': 'string',
        'timeIs?': "'Arriving' | 'Departing'",
        'journeyPreference?': "'LeastInterchange' | 'LeastTime' | 'LeastWalking'",
        'mode?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'accessibilityPreference?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'NoRequirements' | 'NoSolidStairs' | 'NoEscalators' | 'NoElevators' | 'StepFreeToVehicle' | 'StepFreeToPlatform'",
          ).array(),
        ),
        'fromName?': 'string',
        'toName?': 'string',
        'viaName?': 'string',
        'maxTransferMinutes?': 'string',
        'maxWalkingMinutes?': 'string',
        'walkingSpeed?': "'Slow' | 'Average' | 'Fast'",
        'cyclePreference?':
          "'None' | 'LeaveAtStation' | 'TakeOnTransport' | 'AllTheWay' | 'CycleHire'",
        'adjustment?': 'string',
        'bikeProficiency?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'Easy' | 'Moderate' | 'Fast'").array(),
        ),
        'alternativeCycle?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'alternativeWalking?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'applyHtmlMarkup?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'useMultiModalCall?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'walkingOptimization?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'taxiOnlyTrip?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'routeBetweenEntrances?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'useRealTimeLiveArrivals?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'calcOneDirection?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
            'application/json': {
              schema: resolver(type(TflApiPresentationEntitiesModeSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(TflApiPresentationEntitiesModeSchema).array()),
            },
            'text/json': { schema: resolver(type(TflApiPresentationEntitiesModeSchema).array()) },
            'text/xml': { schema: resolver(type(TflApiPresentationEntitiesModeSchema).array()) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a list of all of the available journey planner modes',
      tags: ['Journey'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
