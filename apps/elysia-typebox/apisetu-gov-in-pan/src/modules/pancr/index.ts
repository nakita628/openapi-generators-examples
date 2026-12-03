import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { PancrModel } from './model'

export const pancr = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/pancr/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: PancrModel.pancrBody,
    response: {
      200: t.Void(),
      400: PancrModel.pancrResponse400,
      401: PancrModel.pancrResponse401,
      404: PancrModel.pancrResponse404,
      500: PancrModel.pancrResponse500,
      502: PancrModel.pancrResponse502,
      503: PancrModel.pancrResponse503,
      504: PancrModel.pancrResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'PAN Verification Record',
      description: 'API to verify PAN Verification Record.',
      operationId: 'pancr',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
