import { Elysia } from 'elysia'
import {
  InvalidFieldSchema,
  JSONObjectSchema,
  PublicKeyResponseSchema,
  RestServiceErrorSchema,
} from '../../components/schemas'
import { PublickeyModel } from './model'

export const publickey = new Elysia()
  .model({
    InvalidField: InvalidFieldSchema,
    JSONObject: JSONObjectSchema,
    PublicKeyResponse: PublicKeyResponseSchema,
    RestServiceError: RestServiceErrorSchema,
  })
  .get('/publicKey', ({ query }) => { throw new Error('Not implemented') }, {
    query: PublickeyModel.getPublicKeyQuery,
    response: {
      200: 'PublicKeyResponse',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Manage card PIN'],
      summary: 'Get an RSA public key',
      description:
        'Get an [RSA](https://en.wikipedia.org/wiki/RSA_(cryptosystem)) public key to encrypt or decrypt card data.\n\n You need the RSA public key to generate the `encryptedKey` required to:\n- [Change a PIN](https://docs.adyen.com/api-explorer/balanceplatform/2/post/pins/change).\n- [Reveal a PIN](https://docs.adyen.com/api-explorer/balanceplatform/2/post/pins/reveal).\n- [Reveal a PAN](https://docs.adyen.com/api-explorer/balanceplatform/2/post/paymentInstruments/reveal).',
      operationId: 'get-publicKey',
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
