import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import { CEListOfGlobalAlertResponse } from '../components'

export const globalAlertsHandler = new Hono().get(
  '/GlobalAlerts/',
  describeRoute({
    tags: [''],
    description:
      'Gets any active global alert for display in the forum banners, help pages, etc. Usually used for DOC alerts.',
    operationId: '.GetGlobalAlerts',
    responses: { '200': CEListOfGlobalAlertResponse },
    deprecated: false,
  }),
  validator(
    'query',
    type({
      'includestreaming?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
