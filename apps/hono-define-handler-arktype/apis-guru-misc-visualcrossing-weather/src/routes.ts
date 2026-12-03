import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getVisualCrossingWebServicesRestServicesTimelineLocationHandler = defineHandler({
  param: { '~standard': type({ location: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'contentType?': 'string',
      'unitGroup?': 'string',
      'include?': 'string',
      'lang?': 'string',
      key: 'string',
    })['~standard'],
  },
})

export const getVisualCrossingWebServicesRestServicesTimelineLocationStartdateHandler =
  defineHandler({
    param: { '~standard': type({ location: 'string', startdate: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'contentType?': 'string',
        'unitGroup?': 'string',
        'include?': 'string',
        'lang?': 'string',
        key: 'string',
      })['~standard'],
    },
  })

export const getVisualCrossingWebServicesRestServicesTimelineLocationStartdateEnddateHandler =
  defineHandler({
    param: {
      '~standard': type({ location: 'string', startdate: 'string', enddate: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        'contentType?': 'string',
        'unitGroup?': 'string',
        'include?': 'string',
        'lang?': 'string',
        key: 'string',
      })['~standard'],
    },
  })

export const getVisualCrossingWebServicesRestServicesWeatherdataForecastHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getVisualCrossingWebServicesRestServicesWeatherdataHistoryHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
})
