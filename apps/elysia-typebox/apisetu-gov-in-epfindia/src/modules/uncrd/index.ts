import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { UncrdModel } from './model'

export const uncrd = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/uncrd/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: UncrdModel.uncrdBody,
    response: {
      200: t.Void(),
      400: UncrdModel.uncrdResponse400,
      401: UncrdModel.uncrdResponse401,
      404: UncrdModel.uncrdResponse404,
      500: UncrdModel.uncrdResponse500,
      502: UncrdModel.uncrdResponse502,
      503: UncrdModel.uncrdResponse503,
      504: UncrdModel.uncrdResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'UAN Card',
      description: 'API to verify UAN Card.',
      operationId: 'uncrd',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
