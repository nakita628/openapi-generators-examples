import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { IncerModel } from './model'

export const incer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/incer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: IncerModel.incerBody,
    response: {
      200: t.Void(),
      400: IncerModel.incerResponse400,
      401: IncerModel.incerResponse401,
      404: IncerModel.incerResponse404,
      500: IncerModel.incerResponse500,
      502: IncerModel.incerResponse502,
      503: IncerModel.incerResponse503,
      504: IncerModel.incerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Income Certificate',
      description: 'API to verify Income Certificate.',
      operationId: 'incer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
