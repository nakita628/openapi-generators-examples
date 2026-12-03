import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { DncerModel } from './model'

export const dncer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/dncer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: DncerModel.dncerBody,
    response: {
      200: t.Void(),
      400: DncerModel.dncerResponse400,
      401: DncerModel.dncerResponse401,
      404: DncerModel.dncerResponse404,
      500: DncerModel.dncerResponse500,
      502: DncerModel.dncerResponse502,
      503: DncerModel.dncerResponse503,
      504: DncerModel.dncerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Distance Certificate',
      description: 'API to verify Distance Certificate.',
      operationId: 'dncer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
