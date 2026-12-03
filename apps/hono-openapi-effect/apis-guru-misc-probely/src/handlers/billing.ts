import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
    validator('json', Schema.toStandardSchemaV1(BillingSchema)),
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
    validator('json', Schema.toStandardSchemaV1(BillingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing/actions/',
    describeRoute({
      responses: { '200': ActionResponse },
      summary: 'Action that should be taken to enable the selected targets',
      tags: ['Account'],
    }),
    validator('json', Schema.toStandardSchemaV1(TargetIdsSchema)),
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
    validator('json', Schema.toStandardSchemaV1(SubscriptionSchema)),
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
    validator('json', Schema.toStandardSchemaV1(SubscriptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
