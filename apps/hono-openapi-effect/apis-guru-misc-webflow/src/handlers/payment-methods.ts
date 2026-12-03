import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  EmptySchema,
  ErrorSchema,
  PatchPaymentMethodIdSchema,
  PaymentMethodSchema,
  PaymentMethodsSchema,
  PostPaymentMethodsSchema,
} from '../components'

export const paymentMethodsHandler = new Hono()
  .get(
    '/paymentMethods',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaymentMethodsSchema)),
            },
          },
          description: '200 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: '400 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: '403 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: '404 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '415': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: '415 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: '500 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
      },
      security: [{ OAuth2: ['api.lucidtech.ai/paymentmethods:read'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/paymentMethods',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaymentMethodSchema)),
            },
          },
          description: '200 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: '400 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: '403 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: '404 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '415': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: '415 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: '500 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
      },
      security: [{ OAuth2: ['api.lucidtech.ai/paymentmethods:write'] }],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'content-type': Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(PostPaymentMethodsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/paymentMethods',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EmptySchema)) },
          },
          description: '200 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Methods': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(EmptySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/paymentMethods/:paymentMethodId',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaymentMethodSchema)),
            },
          },
          description: '200 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: '400 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: '403 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: '404 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '415': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: '415 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: '500 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
      },
      security: [{ OAuth2: ['api.lucidtech.ai/paymentmethods:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentMethodId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/paymentMethods/:paymentMethodId',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaymentMethodSchema)),
            },
          },
          description: '200 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: '400 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: '403 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: '404 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '415': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: '415 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: '500 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
      },
      security: [{ OAuth2: ['api.lucidtech.ai/paymentmethods:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentMethodId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/paymentMethods/:paymentMethodId',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EmptySchema)) },
          },
          description: '200 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Methods': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentMethodId: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(EmptySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/paymentMethods/:paymentMethodId',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaymentMethodSchema)),
            },
          },
          description: '200 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: '400 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: '403 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: '404 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '415': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: '415 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: '500 response',
          headers: {
            'Access-Control-Allow-Headers': { schema: { type: 'string' } },
            'Access-Control-Allow-Origin': { schema: { type: 'string' } },
          },
        },
      },
      security: [{ OAuth2: ['api.lucidtech.ai/paymentmethods:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentMethodId: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'content-type': Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(PatchPaymentMethodIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
