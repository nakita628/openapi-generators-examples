import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { ApptuModel } from './model'

export const apptu = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/apptu/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApptuModel.apptuBody,
    response: {
      200: t.Void(),
      400: ApptuModel.apptuResponse400,
      401: ApptuModel.apptuResponse401,
      404: ApptuModel.apptuResponse404,
      500: ApptuModel.apptuResponse500,
      502: ApptuModel.apptuResponse502,
      503: ApptuModel.apptuResponse503,
      504: ApptuModel.apptuResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Application realted to Trade Unions',
      description: 'API to verify Application realted to Trade Unions.',
      operationId: 'apptu',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
