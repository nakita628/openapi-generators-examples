import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator('header', z.object({ 'kh-run-uuid': z.string() })),
  validator('json', ReportSchema),
  (c) => { throw new Error('Not implemented') },
)
