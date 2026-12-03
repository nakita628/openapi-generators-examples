import { Elysia } from 'elysia'
import {
  InvalidFieldSchema,
  JSONObjectSchema,
  PinChangeRequestSchema,
  PinChangeResponseSchema,
  RestServiceErrorSchema,
  RevealPinRequestSchema,
  RevealPinResponseSchema,
} from '../../components/schemas'
import { PinsModel } from './model'

export const pins = new Elysia()
  .model({
    InvalidField: InvalidFieldSchema,
    JSONObject: JSONObjectSchema,
    PinChangeRequest: PinChangeRequestSchema,
    PinChangeResponse: PinChangeResponseSchema,
    RestServiceError: RestServiceErrorSchema,
    RevealPinRequest: RevealPinRequestSchema,
    RevealPinResponse: RevealPinResponseSchema,
  })
  .post('/pins/change', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PinChangeRequest',
    response: {
      200: 'PinChangeResponse',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Manage card PIN'],
      summary: 'Change a card PIN',
      description:
        'Changes the personal identification number (PIN) of a specified card.\n\nTo make this request, your API credential must have the following role:\n* Bank Issuing PIN Change Webservice role',
      operationId: 'post-pins-change',
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .post('/pins/reveal', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RevealPinRequest',
    response: {
      200: 'RevealPinResponse',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Manage card PIN'],
      summary: 'Reveal a card PIN',
      description:
        'Returns an encrypted PIN block that contains the PIN of a specified card. You can use the decrypted data to reveal the PIN in your user interface.\n\nTo make this request, your API credential must have the following role:\n* Bank Issuing PIN Reveal Webservice role',
      operationId: 'post-pins-reveal',
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
