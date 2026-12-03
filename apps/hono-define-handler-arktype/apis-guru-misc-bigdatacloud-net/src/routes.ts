import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getDataIpGeolocationFullHandler = defineHandler({
  query: {
    '~standard': type({ 'ip?': 'string', 'localityLanguage?': 'string', 'key?': 'string' })[
      '~standard'
    ],
  },
})

export const getDataIpGeolocationWithConfidenceHandler = defineHandler({
  query: {
    '~standard': type({ 'ip?': 'string', 'localityLanguage?': 'string', 'key?': 'string' })[
      '~standard'
    ],
  },
})
