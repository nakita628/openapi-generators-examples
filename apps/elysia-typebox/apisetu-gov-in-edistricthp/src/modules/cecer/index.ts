import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { CecerModel } from './model'

export const cecer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/cecer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: CecerModel.cecerBody,
    response: {
      200: t.Void(),
      400: CecerModel.cecerResponse400,
      401: CecerModel.cecerResponse401,
      404: CecerModel.cecerResponse404,
      500: CecerModel.cecerResponse500,
      502: CecerModel.cecerResponse502,
      503: CecerModel.cecerResponse503,
      504: CecerModel.cecerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Renewal Certificate of Contract Labour License',
      description: 'API to verify Renewal Certificate of Contract Labour License.',
      operationId: 'cecer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
