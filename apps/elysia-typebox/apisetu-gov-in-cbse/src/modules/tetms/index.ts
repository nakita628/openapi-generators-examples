import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { TetmsModel } from './model'

export const tetms = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/tetms/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: TetmsModel.tetmsBody,
    response: {
      200: t.Void(),
      400: TetmsModel.tetmsResponse400,
      401: TetmsModel.tetmsResponse401,
      404: TetmsModel.tetmsResponse404,
      500: TetmsModel.tetmsResponse500,
      502: TetmsModel.tetmsResponse502,
      503: TetmsModel.tetmsResponse503,
      504: TetmsModel.tetmsResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Teachers Eligibility Test Mark Sheet',
      description: 'API to verify Teachers Eligibility Test Mark Sheet.',
      operationId: 'tetms',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
