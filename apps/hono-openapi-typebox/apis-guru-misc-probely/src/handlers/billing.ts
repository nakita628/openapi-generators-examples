import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BillingSchema,
  SubscriptionSchema,
  TargetIdsSchema,
  ActionResponse,
  BadRequestErrorResponse,
  BillingResponse,
  ForbiddenErrorResponse,
  InvoiceResponse,
  UnauthorizedErrorResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const billingHandler = new Hono()
  .get(
    '/billing/',
    describeRoute({
      responses: { '200': BillingResponse },
      summary: 'Retrieve billing information',
      tags: ['Account'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/billing/',
    describeRoute({
      responses: {
        '200': BillingResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      summary: 'Update billing information',
      tags: ['Account'],
    }),
    validator('json', toStandardSchemaV1(BillingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/billing/',
    describeRoute({
      responses: {
        '200': BillingResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      summary: 'Partial update billing information',
      tags: ['Account'],
    }),
    validator('json', toStandardSchemaV1(BillingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing/actions/',
    describeRoute({
      responses: { '200': ActionResponse },
      summary: 'Action that should be taken to enable the selected targets',
      tags: ['Account'],
    }),
    validator('json', toStandardSchemaV1(TargetIdsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing/estimate/',
    describeRoute({
      responses: {
        '200': InvoiceResponse,
        '400': BadRequestErrorResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      summary: 'Estimate costs of updating a subscription',
      tags: ['Account'],
    }),
    validator('json', toStandardSchemaV1(SubscriptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing/subscribe/',
    describeRoute({
      responses: {
        '200': InvoiceResponse,
        '400': BadRequestErrorResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      summary: 'Update a subscription',
      tags: ['Account'],
    }),
    validator('json', toStandardSchemaV1(SubscriptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
