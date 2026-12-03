import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { SecerModel } from './model'

export const secer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/secer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: SecerModel.secerBody,
    response: {
      200: t.Void(),
      400: SecerModel.secerResponse400,
      401: SecerModel.secerResponse401,
      404: SecerModel.secerResponse404,
      500: SecerModel.secerResponse500,
      502: SecerModel.secerResponse502,
      503: SecerModel.secerResponse503,
      504: SecerModel.secerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Renewal Certificate of Shops And Commercial Establishment',
      description: 'API to verify Renewal Certificate of Shops And Commercial Establishment.',
      operationId: 'secer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
