import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator(
    'param',
    type({
      vin: type('string').narrow(
        (data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'),
      ),
    }),
  ),
  validator(
    'query',
    type({
      'api_key?': 'string',
      sale_date: type('string').narrow(
        (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
