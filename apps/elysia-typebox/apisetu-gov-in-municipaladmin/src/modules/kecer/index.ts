import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { KecerModel } from './model'

export const kecer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/kecer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: KecerModel.kecerBody,
    response: {
      200: t.Void(),
      400: KecerModel.kecerResponse400,
      401: KecerModel.kecerResponse401,
      404: KecerModel.kecerResponse404,
      500: KecerModel.kecerResponse500,
      502: KecerModel.kecerResponse502,
      503: KecerModel.kecerResponse503,
      504: KecerModel.kecerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Khatha Extract / Certificate',
      description: 'API to verify Khatha Extract / Certificate.',
      operationId: 'kecer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
