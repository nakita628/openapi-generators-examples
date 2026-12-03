import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('header', v.object({ 'kh-run-uuid': v.string() })),
  validator('json', ReportSchema),
  (c) => { throw new Error('Not implemented') },
)
