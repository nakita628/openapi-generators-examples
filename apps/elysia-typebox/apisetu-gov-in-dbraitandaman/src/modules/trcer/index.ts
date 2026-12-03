import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { TrcerModel } from './model'

export const trcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/trcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: TrcerModel.trcerBody,
    response: {
      200: t.Void(),
      400: TrcerModel.trcerResponse400,
      401: TrcerModel.trcerResponse401,
      404: TrcerModel.trcerResponse404,
      500: TrcerModel.trcerResponse500,
      502: TrcerModel.trcerResponse502,
      503: TrcerModel.trcerResponse503,
      504: TrcerModel.trcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Transfer Certificate',
      description: 'API to verify Transfer Certificate.',
      operationId: 'trcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
