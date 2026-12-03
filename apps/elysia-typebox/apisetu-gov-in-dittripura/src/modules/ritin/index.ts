import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { RitinModel } from './model'

export const ritin = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/ritin/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: RitinModel.ritinBody,
    response: {
      200: t.Void(),
      400: RitinModel.ritinResponse400,
      401: RitinModel.ritinResponse401,
      404: RitinModel.ritinResponse404,
      500: RitinModel.ritinResponse500,
      502: RitinModel.ritinResponse502,
      503: RitinModel.ritinResponse503,
      504: RitinModel.ritinResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Right to Information',
      description: 'API to verify Right to Information.',
      operationId: 'ritin',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
