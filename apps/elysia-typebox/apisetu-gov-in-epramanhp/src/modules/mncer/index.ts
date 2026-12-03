import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { MncerModel } from './model'

export const mncer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/mncer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: MncerModel.mncerBody,
    response: {
      200: t.Void(),
      400: MncerModel.mncerResponse400,
      401: MncerModel.mncerResponse401,
      404: MncerModel.mncerResponse404,
      500: MncerModel.mncerResponse500,
      502: MncerModel.mncerResponse502,
      503: MncerModel.mncerResponse503,
      504: MncerModel.mncerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Minority Certificate',
      description: 'API to verify Minority Certificate.',
      operationId: 'mncer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
