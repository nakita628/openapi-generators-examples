import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { TetcrModel } from './model'

export const tetcr = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/tetcr/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: TetcrModel.tetcrBody,
    response: {
      200: t.Void(),
      400: TetcrModel.tetcrResponse400,
      401: TetcrModel.tetcrResponse401,
      404: TetcrModel.tetcrResponse404,
      500: TetcrModel.tetcrResponse500,
      502: TetcrModel.tetcrResponse502,
      503: TetcrModel.tetcrResponse503,
      504: TetcrModel.tetcrResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Teachers Eligibility Test Certificate',
      description: 'API to verify Teachers Eligibility Test Certificate.',
      operationId: 'tetcr',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
