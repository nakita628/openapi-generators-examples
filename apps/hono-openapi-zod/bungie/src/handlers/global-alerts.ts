import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator('query', z.object({ includestreaming: z.stringbool().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
