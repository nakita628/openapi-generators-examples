import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CancellationReasonsResponseSchema)),
              ),
            },
          },
          description: 'Success',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(_401UNAUTHORIZEDSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '406': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(_406NOTACCEPTABLESchema)),
            },
          },
          description: 'Not Acceptable',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(_500INTERNALSERVERERRORSchema)),
            },
          },
          description: 'Internal Server Error',
        },
        '503': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(_503SERVICEUNAVAILABLESchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.annotate({ jsonSchemaExamples: ['en-US'] }),
        }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(CancelBookingResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.optionalKey(
                      Schema.Literal('BAD_REQUEST').annotate({
                        jsonSchemaExamples: ['BAD_REQUEST'],
                      }),
                    ),
                    message: Schema.optionalKey(
                      Schema.Literal('Missing cancellation reason').annotate({
                        jsonSchemaExamples: ['Missing cancellation reason'],
                      }),
                    ),
                    timestamp: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Timestamp of the request',
                        jsonSchemaExamples: ['2019-09-17T03:20:45.737043Z'],
                      }),
                    ),
                    trackingId: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Tracking identifier for this error response (useful when seeking support)',
                        jsonSchemaExamples: ['XXXX'],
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(_401UNAUTHORIZEDSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.optionalKey(
                      Schema.Literal('NOT_FOUND').annotate({ jsonSchemaExamples: ['NOT_FOUND'] }),
                    ),
                    message: Schema.optionalKey(
                      Schema.Literal('Booking not found').annotate({
                        description:
                          'The specified booking was not found; or, it was not created with this API key',
                        jsonSchemaExamples: ['Booking not found'],
                      }),
                    ),
                    timestamp: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Timestamp of the request',
                        jsonSchemaExamples: ['2019-09-17T03:20:45.737043Z'],
                      }),
                    ),
                    trackingId: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Tracking identifier for this error response (useful when seeking support)',
                        jsonSchemaExamples: ['XXXX'],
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(_406NOTACCEPTABLESchema)),
            },
          },
          description: 'Not Acceptable',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(_500INTERNALSERVERERRORSchema)),
            },
          },
          description: 'Internal Server Error',
        },
        '503': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(_503SERVICEUNAVAILABLESchema)),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'booking-reference': Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.annotate({ jsonSchemaExamples: ['en-US'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CancellationRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(CancelBookingQuoteResponseSchema)),
            },
          },
          description: 'Success',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(_401UNAUTHORIZEDSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '406': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(_406NOTACCEPTABLESchema)),
            },
          },
          description: 'Not Acceptable',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(_500INTERNALSERVERERRORSchema)),
            },
          },
          description: 'Internal Server Error',
        },
        '503': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(_503SERVICEUNAVAILABLESchema)),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'booking-reference': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
