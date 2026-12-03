import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NetlicensingSchema))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NetlicensingSchema))),
            },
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NetlicensingSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(NetlicensingSchema)) },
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentMethodNumber: Schema.String })),
    ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NetlicensingSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(NetlicensingSchema)) },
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentMethodNumber: Schema.String })),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          active: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: "If set to 'false', the Payment Method is disabled." }),
          ),
          'paypal.subject': Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The e-mail address of the PayPal account for which you are making the API calls.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
