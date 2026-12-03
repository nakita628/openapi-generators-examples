import { Elysia } from 'elysia'
import {
  _401UNAUTHORIZEDSchema,
  _406NOTACCEPTABLESchema,
  _500INTERNALSERVERERRORSchema,
  _503SERVICEUNAVAILABLESchema,
  CancelBookingQuoteResponseSchema,
  CancelBookingResponseSchema,
  CancellationReasonSchema,
  CancellationReasonsResponseSchema,
  CancellationRequestSchema,
  RefundDetailsSchema,
} from '../../components/schemas'
import { BookingsModel } from './model'

export const bookings = new Elysia()
  .model({
    _401UNAUTHORIZED: _401UNAUTHORIZEDSchema,
    _406NOTACCEPTABLE: _406NOTACCEPTABLESchema,
    _500INTERNALSERVERERROR: _500INTERNALSERVERERRORSchema,
    _503SERVICEUNAVAILABLE: _503SERVICEUNAVAILABLESchema,
    CancelBookingQuoteResponse: CancelBookingQuoteResponseSchema,
    CancelBookingResponse: CancelBookingResponseSchema,
    CancellationReason: CancellationReasonSchema,
    CancellationReasonsResponse: CancellationReasonsResponseSchema,
    CancellationRequest: CancellationRequestSchema,
    RefundDetails: RefundDetailsSchema,
  })
  .get('/bookings/cancel-reasons', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: BookingsModel.cancellationReasonsHeaders,
    response: {
      200: BookingsModel.cancellationReasonsResponse200,
      401: '_401UNAUTHORIZED',
      406: '_406NOTACCEPTABLE',
      500: '_500INTERNALSERVERERROR',
      503: '_503SERVICEUNAVAILABLE',
    },
    detail: {
      tags: ['Booking services'],
      summary: '/bookings/cancel-reasons',
      description:
        'Retrieves a dictionary of unique identification codes (`cancellationReasonCode`) and their associated natural-language descriptions (`cancellationReasonText`).\n\nFor information on how to use this service, see: [Cancellation API workflow](#section/Common-workflows-and-data-validation/Cancellation-API-workflow)\n\n**Note**: \n\n  * This service &lt;u&gt;requires&lt;/u&gt; [exp-api-key](#section/Authentication/exp-api-key) to be included as a header parameter. Please speak to your account manager if you have not yet been issued an exp-api-key.\n  * The base URL for the server for this endpoint is different from the older endpoints described in this document. Use `https://api.sandbox.viator.com/partner/cancel-reasons`\n',
      operationId: 'cancellationReasons',
    },
  })
  .post('/bookings/:booking-reference/cancel', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: BookingsModel.cancelBookingParams,
    headers: BookingsModel.cancelBookingHeaders,
    body: 'CancellationRequest',
    response: {
      200: 'CancelBookingResponse',
      400: BookingsModel.cancelBookingResponse400,
      401: '_401UNAUTHORIZED',
      404: BookingsModel.cancelBookingResponse404,
      406: '_406NOTACCEPTABLE',
      500: '_500INTERNALSERVERERROR',
      503: '_503SERVICEUNAVAILABLE',
    },
    detail: {
      tags: ['Booking services'],
      summary: '/bookings/{booking-reference}/cancel',
      description:
        'Submits a cancellation request for the specified booking\n\nFor information on how to use this service, see: [Cancellation API workflow](#section/Common-workflows-and-data-validation/Cancellation-API-workflow)\n\n**Note**: \n\n  * This service &lt;u&gt;requires&lt;/u&gt; [exp-api-key](#section/Authentication/exp-api-key) to be included as a header parameter. Please speak to your account manager if you have not yet been issued an exp-api-key.\n  * The base URL for the server for this endpoint is different from the older endpoints described in this document. Use `https://api.sandbox.viator.com/partner/bookings/{booking-reference}/cancel`\n',
      operationId: 'cancelBooking',
    },
  })
  .get('/bookings/:booking-reference/cancel-quote', ({ params }) => { throw new Error('Not implemented') }, {
    params: BookingsModel.cancelBookingQuoteParams,
    response: {
      200: 'CancelBookingQuoteResponse',
      401: '_401UNAUTHORIZED',
      406: '_406NOTACCEPTABLE',
      500: '_500INTERNALSERVERERROR',
      503: '_503SERVICEUNAVAILABLE',
    },
    detail: {
      tags: ['Booking services'],
      summary: '/bookings/{booking-reference}/cancel-quote',
      description:
        'Retrieves a quote for the cancellation of a booking\n\nFor information on how to use this service, see: [Cancellation API workflow](#section/Common-workflows-and-data-validation/Cancellation-API-workflow)\n\n**Note**: \n\n  * This service &lt;u&gt;requires&lt;/u&gt; [exp-api-key](#section/Authentication/exp-api-key) to be included as a header parameter. Please speak to your account manager if you have not yet been issued an exp-api-key.\n  * The base URL for the server for this endpoint is different from the older endpoints described in this document. Use `https://api.sandbox.viator.com/partner/bookings/{booking-reference}/cancel-quote`\n',
      operationId: 'cancelBookingQuote',
    },
  })
