import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { RfcerModel } from './model'

export const rfcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/rfcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: RfcerModel.rfcerBody,
    response: {
      200: t.Void(),
      400: RfcerModel.rfcerResponse400,
      401: RfcerModel.rfcerResponse401,
      404: RfcerModel.rfcerResponse404,
      500: RfcerModel.rfcerResponse500,
      502: RfcerModel.rfcerResponse502,
      503: RfcerModel.rfcerResponse503,
      504: RfcerModel.rfcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Registration Certificate of Firm/ Company',
      description: 'API to verify Registration Certificate of Firm/ Company.',
      operationId: 'rfcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
