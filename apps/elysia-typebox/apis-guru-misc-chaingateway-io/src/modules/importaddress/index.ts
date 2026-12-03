import { Elysia } from 'elysia'
import {
  CipherparamsSchema,
  ContentSchema,
  CryptoSchema,
  KdfparamsSchema,
  ImportAddressSchema,
  ImportAddressRequestSchema,
} from '../../components/schemas'
import { ImportaddressModel } from './model'

export const importaddress = new Elysia()
  .model({
    Cipherparams: CipherparamsSchema,
    Content: ContentSchema,
    Crypto: CryptoSchema,
    Kdfparams: KdfparamsSchema,
    ImportAddress: ImportAddressSchema,
    ImportAddressRequest: ImportAddressRequestSchema,
  })
  .post('/importAddress', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ImportaddressModel.importAddressHeaders,
    body: 'ImportAddressRequest',
    response: { 200: 'ImportAddress' },
    detail: {
      tags: ['Address Requests'],
      summary: 'importAddress',
      description: 'Returns all ethereum addresses created with an account.',
      operationId: 'importAddress',
    },
  })
