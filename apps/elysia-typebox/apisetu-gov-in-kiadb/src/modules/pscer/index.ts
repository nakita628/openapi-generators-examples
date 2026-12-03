import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { PscerModel } from './model'

export const pscer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/pscer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: PscerModel.pscerBody,
    response: {
      200: t.Void(),
      400: PscerModel.pscerResponse400,
      401: PscerModel.pscerResponse401,
      404: PscerModel.pscerResponse404,
      500: PscerModel.pscerResponse500,
      502: PscerModel.pscerResponse502,
      503: PscerModel.pscerResponse503,
      504: PscerModel.pscerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Possession Certificate',
      description: 'API to verify Possession Certificate.',
      operationId: 'pscer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
