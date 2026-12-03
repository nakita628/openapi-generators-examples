import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BankAccountCreatePlainSchema,
  BankAccountUpdatePlainSchema,
  PayPalAccountSchema,
  PaymentCardCreatePlainSchema,
  PaymentCardUpdatePlainSchema,
  PaymentInstrument2Schema,
  PaymentInstrumentCreateTokenSchema,
  PaymentInstrumentUpdateTokenSchema,
  ResourceIdSchema,
  ConflictResponse,
  ForbiddenResponse,
  NotFoundResponse,
  UnauthorizedResponse,
  ValidationErrorResponse,
} from '../components'

export const paymentInstrumentsHandler = new Hono()
  .get(
    '/payment-instruments',
    describeRoute({
      description: 'Retrieve a list of payment instruments.\n',
      operationId: 'GetPaymentInstrumentCollection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(PaymentInstrument2Schema)) } },
          description: 'A list of payment instruments was retrieved successfully.',
          headers: {
            'Pagination-Limit': { $ref: '#/components/headers/Pagination-Limit' },
            'Pagination-Offset': { $ref: '#/components/headers/Pagination-Offset' },
            'Pagination-Total': { $ref: '#/components/headers/Pagination-Total' },
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
      summary: 'Retrieve a list of payment instruments',
      tags: ['Payment Instruments'],
    }),
    validator(
      'query',
      z.object({
        filter: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        q: z.string().exactOptional(),
        expand: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment-instruments',
    describeRoute({
      description:
        'Create a payment instrument.\nIf such payment card or bank account payment instrument already exists then updates it instead.\n',
      operationId: 'PostPaymentInstrument',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(PaymentInstrument2Schema) } },
          description: 'Payment instrument was created.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '303': {
          content: { 'application/json': { schema: resolver(PaymentInstrument2Schema) } },
          description: 'Payment instrument was updated.',
          headers: {
            Location: { $ref: '#/components/headers/Location' },
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': ValidationErrorResponse,
      },
      summary: 'Create a Payment Instrument',
      tags: ['Payment Instruments'],
    }),
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    validator(
      'json',
      z.union([
        PaymentInstrumentCreateTokenSchema,
        PaymentCardCreatePlainSchema,
        BankAccountCreatePlainSchema,
        PayPalAccountSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payment-instruments/:id',
    describeRoute({
      description: 'Retrieve a payment instrument by ID.\n',
      operationId: 'GetPaymentInstrument',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaymentInstrument2Schema) } },
          description: 'Payment Instrument was retrieved successfully.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a Payment Instrument',
      tags: ['Payment Instruments'],
    }),
    validator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    ),
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/payment-instruments/:id',
    describeRoute({
      description: "Update allowed payment instrument's values.",
      operationId: 'PatchPaymentInstrument',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaymentInstrument2Schema) } },
          description: 'Payment instrument was updated.',
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': ValidationErrorResponse,
      },
      summary: "Update a Payment Instrument's values",
      tags: ['Payment Instruments'],
    }),
    validator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    ),
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    validator(
      'json',
      z.xor([
        PaymentInstrumentUpdateTokenSchema,
        PaymentCardUpdatePlainSchema,
        BankAccountUpdatePlainSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment-instruments/:id/deactivation',
    describeRoute({
      description: 'Deactivate a payment instrument.\n',
      operationId: 'PostPaymentInstrumentDeactivation',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(PaymentInstrument2Schema) } },
          description: 'Payment instrument was deactivated.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '409': ConflictResponse,
      },
      summary: 'Deactivate a payment instrument',
      tags: ['Payment Instruments'],
    }),
    validator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    ),
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
