import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { DipcrModel } from './model'

export const dipcr = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/dipcr/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: DipcrModel.dipcrBody,
    response: {
      200: t.Void(),
      400: DipcrModel.dipcrResponse400,
      401: DipcrModel.dipcrResponse401,
      404: DipcrModel.dipcrResponse404,
      500: DipcrModel.dipcrResponse500,
      502: DipcrModel.dipcrResponse502,
      503: DipcrModel.dipcrResponse503,
      504: DipcrModel.dipcrResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Diploma Certificate',
      description: 'API to verify Diploma Certificate.',
      operationId: 'dipcr',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
