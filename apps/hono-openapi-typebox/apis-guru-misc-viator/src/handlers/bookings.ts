import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  _401UNAUTHORIZEDSchema,
  _406NOTACCEPTABLESchema,
  _500INTERNALSERVERERRORSchema,
  _503SERVICEUNAVAILABLESchema,
  CancelBookingQuoteResponseSchema,
  CancelBookingResponseSchema,
  CancellationReasonsResponseSchema,
  CancellationRequestSchema,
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

export const bookingsHandler = new Hono()
  .get(
    '/bookings/cancel-reasons',
    describeRoute({
      description:
        'Retrieves a dictionary of unique identification codes (`cancellationReasonCode`) and their associated natural-language descriptions (`cancellationReasonText`).\n\nFor information on how to use this service, see: [Cancellation API workflow](#section/Common-workflows-and-data-validation/Cancellation-API-workflow)\n\n**Note**: \n\n  * This service &lt;u&gt;requires&lt;/u&gt; [exp-api-key](#section/Authentication/exp-api-key) to be included as a header parameter. Please speak to your account manager if you have not yet been issued an exp-api-key.\n  * The base URL for the server for this endpoint is different from the older endpoints described in this document. Use `https://api.sandbox.viator.com/partner/cancel-reasons`\n',
      operationId: 'cancellationReasons',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { '1': { $ref: '#/components/examples/cancel-reasons-example' } },
              schema: resolver(toStandardSchemaV1(Type.Array(CancellationReasonsResponseSchema))),
            },
          },
          description: 'Success',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(_401UNAUTHORIZEDSchema)) },
          },
          description: 'Unauthorized',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(_406NOTACCEPTABLESchema)) },
          },
          description: 'Not Acceptable',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(_500INTERNALSERVERERRORSchema)),
            },
          },
          description: 'Internal Server Error',
        },
        '503': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(_503SERVICEUNAVAILABLESchema)),
            },
          },
          description: 'Service Unavailable',
        },
      },
      servers: [
        {
          description: 'Sandbox server (uses test data)',
          url: 'https://api.sandbox.viator.com/partner',
        },
      ],
      summary: '/bookings/cancel-reasons',
      tags: ['Booking services'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bookings/:booking-reference/cancel',
    describeRoute({
      description:
        'Submits a cancellation request for the specified booking\n\nFor information on how to use this service, see: [Cancellation API workflow](#section/Common-workflows-and-data-validation/Cancellation-API-workflow)\n\n**Note**: \n\n  * This service &lt;u&gt;requires&lt;/u&gt; [exp-api-key](#section/Authentication/exp-api-key) to be included as a header parameter. Please speak to your account manager if you have not yet been issued an exp-api-key.\n  * The base URL for the server for this endpoint is different from the older endpoints described in this document. Use `https://api.sandbox.viator.com/partner/bookings/{booking-reference}/cancel`\n',
      operationId: 'cancelBooking',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                '1': {
                  summary: 'canceled',
                  value: { bookingId: 'BR-580669678', status: 'ACCEPTED' },
                },
                '2': {
                  summary: 'already canceled',
                  value: {
                    bookingId: 'BR-580669678',
                    reason: 'ALREADY_CANCELLED',
                    status: 'DECLINED',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CancelBookingResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Optional(Type.Literal('BAD_REQUEST', { examples: ['BAD_REQUEST'] })),
                    message: Type.Optional(
                      Type.Literal('Missing cancellation reason', {
                        examples: ['Missing cancellation reason'],
                      }),
                    ),
                    timestamp: Type.Optional(
                      Type.String({
                        description: 'Timestamp of the request',
                        examples: ['2019-09-17T03:20:45.737043Z'],
                      }),
                    ),
                    trackingId: Type.Optional(
                      Type.String({
                        description:
                          'Tracking identifier for this error response (useful when seeking support)',
                        examples: ['XXXX'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Bad request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(_401UNAUTHORIZEDSchema)) },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Optional(Type.Literal('NOT_FOUND', { examples: ['NOT_FOUND'] })),
                    message: Type.Optional(
                      Type.Literal('Booking not found', {
                        description:
                          'The specified booking was not found; or, it was not created with this API key',
                        examples: ['Booking not found'],
                      }),
                    ),
                    timestamp: Type.Optional(
                      Type.String({
                        description: 'Timestamp of the request',
                        examples: ['2019-09-17T03:20:45.737043Z'],
                      }),
                    ),
                    trackingId: Type.Optional(
                      Type.String({
                        description:
                          'Tracking identifier for this error response (useful when seeking support)',
                        examples: ['XXXX'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Not found',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(_406NOTACCEPTABLESchema)) },
          },
          description: 'Not Acceptable',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(_500INTERNALSERVERERRORSchema)),
            },
          },
          description: 'Internal Server Error',
        },
        '503': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(_503SERVICEUNAVAILABLESchema)),
            },
          },
          description: 'Service Unavailable',
        },
      },
      servers: [
        {
          description: 'Sandbox server (uses test data)',
          url: 'https://api.sandbox.viator.com/partner',
        },
      ],
      summary: '/bookings/{booking-reference}/cancel',
      tags: ['Booking services'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'booking-reference': Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    ),
    validator('json', toStandardSchemaV1(CancellationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bookings/:booking-reference/cancel-quote',
    describeRoute({
      description:
        'Retrieves a quote for the cancellation of a booking\n\nFor information on how to use this service, see: [Cancellation API workflow](#section/Common-workflows-and-data-validation/Cancellation-API-workflow)\n\n**Note**: \n\n  * This service &lt;u&gt;requires&lt;/u&gt; [exp-api-key](#section/Authentication/exp-api-key) to be included as a header parameter. Please speak to your account manager if you have not yet been issued an exp-api-key.\n  * The base URL for the server for this endpoint is different from the older endpoints described in this document. Use `https://api.sandbox.viator.com/partner/bookings/{booking-reference}/cancel-quote`\n',
      operationId: 'cancelBookingQuote',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { '1': { $ref: '#/components/examples/bookings-id-cancel-quote-example' } },
              schema: resolver(toStandardSchemaV1(CancelBookingQuoteResponseSchema)),
            },
          },
          description: 'Success',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(_401UNAUTHORIZEDSchema)) },
          },
          description: 'Unauthorized',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(_406NOTACCEPTABLESchema)) },
          },
          description: 'Not Acceptable',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(_500INTERNALSERVERERRORSchema)),
            },
          },
          description: 'Internal Server Error',
        },
        '503': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(_503SERVICEUNAVAILABLESchema)),
            },
          },
          description: 'Service Unavailable',
        },
      },
      servers: [
        {
          description: 'Sandbox server (uses test data)',
          url: 'https://api.sandbox.viator.com/partner',
        },
      ],
      summary: '/bookings/{booking-reference}/cancel-quote',
      tags: ['Booking services'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'booking-reference': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
