import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { FslcsModel } from './model'

export const fslcs = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/fslcs/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: FslcsModel.fslcsBody,
    response: {
      200: t.Void(),
      400: FslcsModel.fslcsResponse400,
      401: FslcsModel.fslcsResponse401,
      404: FslcsModel.fslcsResponse404,
      500: FslcsModel.fslcsResponse500,
      502: FslcsModel.fslcsResponse502,
      503: FslcsModel.fslcsResponse503,
      504: FslcsModel.fslcsResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Food Stuff License',
      description: 'API to verify Food Stuff License.',
      operationId: 'fslcs',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
