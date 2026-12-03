import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { LccepModel } from './model'

export const lccep = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/lccep/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: LccepModel.lccepBody,
    response: {
      200: t.Void(),
      400: LccepModel.lccepResponse400,
      401: LccepModel.lccepResponse401,
      404: LccepModel.lccepResponse404,
      500: LccepModel.lccepResponse500,
      502: LccepModel.lccepResponse502,
      503: LccepModel.lccepResponse503,
      504: LccepModel.lccepResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Local Candidate/ Status Certificate',
      description: 'API to verify Local Candidate/ Status Certificate.',
      operationId: 'lccep',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
