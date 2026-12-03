import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { PalcsModel } from './model'

export const palcs = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/palcs/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: PalcsModel.palcsBody,
    response: {
      200: t.Void(),
      400: PalcsModel.palcsResponse400,
      401: PalcsModel.palcsResponse401,
      404: PalcsModel.palcsResponse404,
      500: PalcsModel.palcsResponse500,
      502: PalcsModel.palcsResponse502,
      503: PalcsModel.palcsResponse503,
      504: PalcsModel.palcsResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Packers License',
      description: 'API to verify Packers License.',
      operationId: 'palcs',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
