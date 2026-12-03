import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { PhcerModel } from './model'

export const phcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/phcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: PhcerModel.phcerBody,
    response: {
      200: t.Void(),
      400: PhcerModel.phcerResponse400,
      401: PhcerModel.phcerResponse401,
      404: PhcerModel.phcerResponse404,
      500: PhcerModel.phcerResponse500,
      502: PhcerModel.phcerResponse502,
      503: PhcerModel.phcerResponse503,
      504: PhcerModel.phcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Pharmacist Registration Certificate',
      description: 'API to verify Pharmacist Registration Certificate.',
      operationId: 'phcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
