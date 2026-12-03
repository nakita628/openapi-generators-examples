import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
  validator('header', Schema.toStandardSchemaV1(Schema.Struct({ 'kh-run-uuid': Schema.String }))),
  validator('json', Schema.toStandardSchemaV1(ReportSchema)),
  (c) => { throw new Error('Not implemented') },
)
