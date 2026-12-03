import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const journeyHandler = new Hono()
  .get(
    '/Journey/JourneyResults/:from/to/:to',
    sValidator('param', type({ from: 'string', to: 'string' })),
    sValidator(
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
  .get('/Journey/Meta/Modes', (c) => { throw new Error('Not implemented') })
