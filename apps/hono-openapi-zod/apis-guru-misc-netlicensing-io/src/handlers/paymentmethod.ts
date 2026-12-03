import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { NetlicensingSchema } from '../components'

export const paymentmethodHandler = new Hono()
  .get(
    '/paymentmethod',
    describeRoute({
      description: 'Return a list of all Payment Methods for the current Vendor',
      operationId: 'listPaymentMethods',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(NetlicensingSchema)) },
            'application/xml': { schema: resolver(z.array(NetlicensingSchema)) },
          },
          description: 'Successful request',
        },
        '400': { description: 'Malformed or illegal request' },
        '403': { description: 'Access is denied' },
        '404': { description: 'Resource not found' },
        '500': { description: 'Internal service error' },
      },
      security: [{ basicAuth: [] }],
      summary: 'List Payment Methods',
      tags: ['Payment Method'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/paymentmethod/:paymentMethodNumber',
    describeRoute({
      description: "Return a Payment Method info by 'paymentMethodNumber'",
      operationId: 'getPaymentMethod',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(NetlicensingSchema) },
            'application/xml': { schema: resolver(NetlicensingSchema) },
          },
          description: 'Successful request',
        },
        '400': { description: 'Malformed or illegal request' },
        '403': { description: 'Access is denied' },
        '404': { description: 'Resource not found' },
        '500': { description: 'Internal service error' },
      },
      security: [{ basicAuth: [] }],
      summary: 'Get Payment Method',
      tags: ['Payment Method'],
    }),
    validator('param', z.object({ paymentMethodNumber: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/paymentmethod/:paymentMethodNumber',
    describeRoute({
      description:
        'Sets the provided properties to a Payment Method. Return an updated Payment Method',
      operationId: 'updatePaymentMethod',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(NetlicensingSchema) },
            'application/xml': { schema: resolver(NetlicensingSchema) },
          },
          description: 'Successful request',
        },
        '400': { description: 'Malformed or illegal request' },
        '403': { description: 'Access is denied' },
        '404': { description: 'Resource not found' },
        '500': { description: 'Internal service error' },
      },
      security: [{ basicAuth: [] }],
      summary: 'Update Payment Method',
      tags: ['Payment Method'],
    }),
    validator('param', z.object({ paymentMethodNumber: z.string() })),
    validator(
      'form',
      z.object({
        active: z
          .stringbool()
          .meta({ description: "If set to 'false', the Payment Method is disabled." })
          .exactOptional(),
        'paypal.subject': z
          .string()
          .meta({
            description:
              'The e-mail address of the PayPal account for which you are making the API calls.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
