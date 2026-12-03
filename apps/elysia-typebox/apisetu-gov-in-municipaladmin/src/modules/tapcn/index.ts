import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { TapcnModel } from './model'

export const tapcn = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/tapcn/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: TapcnModel.tapcnBody,
    response: {
      200: t.Void(),
      400: TapcnModel.tapcnResponse400,
      401: TapcnModel.tapcnResponse401,
      404: TapcnModel.tapcnResponse404,
      500: TapcnModel.tapcnResponse500,
      502: TapcnModel.tapcnResponse502,
      503: TapcnModel.tapcnResponse503,
      504: TapcnModel.tapcnResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'New Tap Connection',
      description: 'API to verify New Tap Connection.',
      operationId: 'tapcn',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
