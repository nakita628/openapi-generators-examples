import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            'application/json': { schema: resolver(v.array(NetlicensingSchema)) },
            'application/xml': { schema: resolver(v.array(NetlicensingSchema)) },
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
    validator('param', v.object({ paymentMethodNumber: v.string() })),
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
    validator('param', v.object({ paymentMethodNumber: v.string() })),
    validator(
      'form',
      v.partial(
        v.object({
          active: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description("If set to 'false', the Payment Method is disabled."),
          ),
          'paypal.subject': v.pipe(
            v.string(),
            v.description(
              'The e-mail address of the PayPal account for which you are making the API calls.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
