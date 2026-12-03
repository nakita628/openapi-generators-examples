import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { CRMResponseSchema, ErrorSchema } from '../components'

export const crmCheckHandler = new Hono().get(
  '/crm_check/car/:vin',
  describeRoute({
    description: 'Check whether particular vin has had a listing after stipulated date or not',
    operationId: 'crmCheck',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(CRMResponseSchema)) },
        },
        description: 'CRM check for given vin',
      },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'Error',
      },
    },
    summary: 'CRM check of a particular vin',
    tags: ['CRM Cleanse API'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        vin: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 10, {
            expected: 'a string of at least 10 characters',
          }),
        ),
      }),
    ),
  ),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        api_key: Schema.optionalKey(Schema.String),
        sale_date: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 8, {
            expected: 'a string of at least 8 characters',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
