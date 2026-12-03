import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { VochseModel } from './model'

export const vochse = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/vochse/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: VochseModel.vochseBody,
    response: {
      200: t.Void(),
      400: VochseModel.vochseResponse400,
      401: VochseModel.vochseResponse401,
      404: VochseModel.vochseResponse404,
      500: VochseModel.vochseResponse500,
      502: VochseModel.vochseResponse502,
      503: VochseModel.vochseResponse503,
      504: VochseModel.vochseResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Vocational Higher Secondary',
      description: 'API to verify Vocational Higher Secondary.',
      operationId: 'vochse',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
