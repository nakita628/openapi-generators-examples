import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { AecmwModel } from './model'

export const aecmw = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/aecmw/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: AecmwModel.aecmwBody,
    response: {
      200: t.Void(),
      400: AecmwModel.aecmwResponse400,
      401: AecmwModel.aecmwResponse401,
      404: AecmwModel.aecmwResponse404,
      500: AecmwModel.aecmwResponse500,
      502: AecmwModel.aecmwResponse502,
      503: AecmwModel.aecmwResponse503,
      504: AecmwModel.aecmwResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Application for Renewal of Contractor Migrant Workmen license',
      description: 'API to verify Application for Renewal of Contractor Migrant Workmen license.',
      operationId: 'aecmw',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
