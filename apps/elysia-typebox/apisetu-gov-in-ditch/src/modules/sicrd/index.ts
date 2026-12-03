import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { SicrdModel } from './model'

export const sicrd = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/sicrd/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: SicrdModel.sicrdBody,
    response: {
      200: t.Void(),
      400: SicrdModel.sicrdResponse400,
      401: SicrdModel.sicrdResponse401,
      404: SicrdModel.sicrdResponse404,
      500: SicrdModel.sicrdResponse500,
      502: SicrdModel.sicrdResponse502,
      503: SicrdModel.sicrdResponse503,
      504: SicrdModel.sicrdResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Senior Citizen Identity Card/ Certificate',
      description: 'API to verify Senior Citizen Identity Card/ Certificate.',
      operationId: 'sicrd',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
