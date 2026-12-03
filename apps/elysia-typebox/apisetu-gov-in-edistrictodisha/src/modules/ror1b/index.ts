import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { Ror1bModel } from './model'

export const ror1b = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/ror1b/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: Ror1bModel.ror1bBody,
    response: {
      200: t.Void(),
      400: Ror1bModel.ror1bResponse400,
      401: Ror1bModel.ror1bResponse401,
      404: Ror1bModel.ror1bResponse404,
      500: Ror1bModel.ror1bResponse500,
      502: Ror1bModel.ror1bResponse502,
      503: Ror1bModel.ror1bResponse503,
      504: Ror1bModel.ror1bResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Records of Rights',
      description: 'API to verify Records of Rights.',
      operationId: 'ror1b',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
