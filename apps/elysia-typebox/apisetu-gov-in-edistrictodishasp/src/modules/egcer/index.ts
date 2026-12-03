import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { EgcerModel } from './model'

export const egcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/egcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: EgcerModel.egcerBody,
    response: {
      200: t.Void(),
      400: EgcerModel.egcerResponse400,
      401: EgcerModel.egcerResponse401,
      404: EgcerModel.egcerResponse404,
      500: EgcerModel.egcerResponse500,
      502: EgcerModel.egcerResponse502,
      503: EgcerModel.egcerResponse503,
      504: EgcerModel.egcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Economically Backward In General Caste Certificate',
      description: 'API to verify Economically Backward In General Caste Certificate.',
      operationId: 'egcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
