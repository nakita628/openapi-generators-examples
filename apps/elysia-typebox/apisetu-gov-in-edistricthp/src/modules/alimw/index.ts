import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { AlimwModel } from './model'

export const alimw = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/alimw/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: AlimwModel.alimwBody,
    response: {
      200: t.Void(),
      400: AlimwModel.alimwResponse400,
      401: AlimwModel.alimwResponse401,
      404: AlimwModel.alimwResponse404,
      500: AlimwModel.alimwResponse500,
      502: AlimwModel.alimwResponse502,
      503: AlimwModel.alimwResponse503,
      504: AlimwModel.alimwResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Application for License for Inter State Migrant Workmen',
      description: 'API to verify Application for License for Inter State Migrant Workmen.',
      operationId: 'alimw',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
