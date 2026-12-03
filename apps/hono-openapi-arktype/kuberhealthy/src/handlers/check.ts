import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ReportSchema } from '../components'

export const checkHandler = new Hono().post(
  '/check',
  describeRoute({
    summary: 'Report an external check result',
    responses: {
      '200': { description: 'Report accepted' },
      '400': { description: 'Invalid report' },
    },
  }),
  validator('header', type({ 'kh-run-uuid': 'string' })),
  validator('json', ReportSchema),
  (c) => { throw new Error('Not implemented') },
)
