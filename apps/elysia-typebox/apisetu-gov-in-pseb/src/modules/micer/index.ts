import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { MicerModel } from './model'

export const micer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/micer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: MicerModel.micerBody,
    response: {
      200: t.Void(),
      400: MicerModel.micerResponse400,
      401: MicerModel.micerResponse401,
      404: MicerModel.micerResponse404,
      500: MicerModel.micerResponse500,
      502: MicerModel.micerResponse502,
      503: MicerModel.micerResponse503,
      504: MicerModel.micerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Migration Certificate',
      description: 'API to verify Migration Certificate.',
      operationId: 'micer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
