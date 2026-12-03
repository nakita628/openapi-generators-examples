import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator('param', z.object({ vin: z.string().min(10) })),
  validator(
    'query',
    z.object({ api_key: z.string().exactOptional(), sale_date: z.string().min(8) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
