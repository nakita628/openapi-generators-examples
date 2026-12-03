import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { MpkbyModel } from './model'

export const mpkby = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/mpkby/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: MpkbyModel.mpkbyBody,
    response: {
      200: t.Void(),
      400: MpkbyModel.mpkbyResponse400,
      401: MpkbyModel.mpkbyResponse401,
      404: MpkbyModel.mpkbyResponse404,
      500: MpkbyModel.mpkbyResponse500,
      502: MpkbyModel.mpkbyResponse502,
      503: MpkbyModel.mpkbyResponse503,
      504: MpkbyModel.mpkbyResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Small Savings Agent License',
      description: 'API to verify Small Savings Agent License.',
      operationId: 'mpkby',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
