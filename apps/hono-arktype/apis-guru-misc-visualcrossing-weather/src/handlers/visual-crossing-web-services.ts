import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const visualCrossingWebServicesHandler = new Hono()
  .get(
    '/VisualCrossingWebServices/rest/services/timeline/:location',
    sValidator('param', type({ location: 'string' })),
    sValidator(
      'query',
      type({
        'contentType?': 'string',
        'unitGroup?': 'string',
        'include?': 'string',
        'lang?': 'string',
        key: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/VisualCrossingWebServices/rest/services/timeline/:location/:startdate',
    sValidator('param', type({ location: 'string', startdate: 'string' })),
    sValidator(
      'query',
      type({
        'contentType?': 'string',
        'unitGroup?': 'string',
        'include?': 'string',
        'lang?': 'string',
        key: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/VisualCrossingWebServices/rest/services/timeline/:location/:startdate/:enddate',
    sValidator('param', type({ location: 'string', startdate: 'string', enddate: 'string' })),
    sValidator(
      'query',
      type({
        'contentType?': 'string',
        'unitGroup?': 'string',
        'include?': 'string',
        'lang?': 'string',
        key: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/VisualCrossingWebServices/rest/services/weatherdata/forecast',
    sValidator(
      'query',
      type({
        'sendAsDatasource?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'allowAsynch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'shortColumnNames?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'locations?': 'string',
        'aggregateHours?': 'string',
        'contentType?': 'string',
        'unitGroup?': 'string',
        'key?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/VisualCrossingWebServices/rest/services/weatherdata/history',
    sValidator(
      'query',
      type({
        'maxDistance?': 'string',
        'shortColumnNames?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'endDateTime?': 'string',
        'aggregateHours?': 'string',
        'collectStationContributions?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'startDateTime?': 'string',
        'maxStations?': 'string',
        'allowAsynch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'locations?': 'string',
        'includeNormals?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'contentType?': 'string',
        'unitGroup?': 'string',
        'key?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
