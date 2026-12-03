import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { RelcsModel } from './model'

export const relcs = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/relcs/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: RelcsModel.relcsBody,
    response: {
      200: t.Void(),
      400: RelcsModel.relcsResponse400,
      401: RelcsModel.relcsResponse401,
      404: RelcsModel.relcsResponse404,
      500: RelcsModel.relcsResponse500,
      502: RelcsModel.relcsResponse502,
      503: RelcsModel.relcsResponse503,
      504: RelcsModel.relcsResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Repairer License',
      description: 'API to verify Repairer License.',
      operationId: 'relcs',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
