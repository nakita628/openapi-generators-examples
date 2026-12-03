import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { CRMResponseSchema, ErrorSchema } from '../components'

export const crmCheckHandler = new Hono().get(
  '/crm_check/car/:vin',
  describeRoute({
    description: 'Check whether particular vin has had a listing after stipulated date or not',
    operationId: 'crmCheck',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(CRMResponseSchema) } },
        description: 'CRM check for given vin',
      },
      default: {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'Error',
      },
    },
    summary: 'CRM check of a particular vin',
    tags: ['CRM Cleanse API'],
  }),
  validator('param', v.object({ vin: v.pipe(v.string(), v.minCodePoints(10)) })),
  validator(
    'query',
    v.object({
      api_key: v.optional(v.string()),
      sale_date: v.pipe(v.string(), v.minCodePoints(8)),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
