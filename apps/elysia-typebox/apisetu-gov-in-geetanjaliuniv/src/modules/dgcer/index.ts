import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { DgcerModel } from './model'

export const dgcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/dgcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: DgcerModel.dgcerBody,
    response: {
      200: t.Void(),
      400: DgcerModel.dgcerResponse400,
      401: DgcerModel.dgcerResponse401,
      404: DgcerModel.dgcerResponse404,
      500: DgcerModel.dgcerResponse500,
      502: DgcerModel.dgcerResponse502,
      503: DgcerModel.dgcerResponse503,
      504: DgcerModel.dgcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Degree/ Diploma Certificate',
      description: 'API to verify Degree/ Diploma Certificate.',
      operationId: 'dgcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
