import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { ArcmwModel } from './model'

export const arcmw = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/arcmw/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: ArcmwModel.arcmwBody,
    response: {
      200: t.Void(),
      400: ArcmwModel.arcmwResponse400,
      401: ArcmwModel.arcmwResponse401,
      404: ArcmwModel.arcmwResponse404,
      500: ArcmwModel.arcmwResponse500,
      502: ArcmwModel.arcmwResponse502,
      503: ArcmwModel.arcmwResponse503,
      504: ArcmwModel.arcmwResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Application for Registration of Contractor Migrant Workmen license',
      description:
        'API to verify Application for Registration of Contractor Migrant Workmen license.',
      operationId: 'arcmw',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
