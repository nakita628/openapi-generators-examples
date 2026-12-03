import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { MutanModel } from './model'

export const mutan = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/mutan/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: MutanModel.mutanBody,
    response: {
      200: t.Void(),
      400: MutanModel.mutanResponse400,
      401: MutanModel.mutanResponse401,
      404: MutanModel.mutanResponse404,
      500: MutanModel.mutanResponse500,
      502: MutanModel.mutanResponse502,
      503: MutanModel.mutanResponse503,
      504: MutanModel.mutanResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Mutation Report/ePattadar Passbook',
      description: 'API to verify Mutation Report/ePattadar Passbook.',
      operationId: 'mutan',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
