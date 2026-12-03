import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { BtcerModel } from './model'

export const btcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/btcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: BtcerModel.btcerBody,
    response: {
      200: t.Void(),
      400: BtcerModel.btcerResponse400,
      401: BtcerModel.btcerResponse401,
      404: BtcerModel.btcerResponse404,
      500: BtcerModel.btcerResponse500,
      502: BtcerModel.btcerResponse502,
      503: BtcerModel.btcerResponse503,
      504: BtcerModel.btcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Birth Certificate',
      description: 'API to verify Birth Certificate.',
      operationId: 'btcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
