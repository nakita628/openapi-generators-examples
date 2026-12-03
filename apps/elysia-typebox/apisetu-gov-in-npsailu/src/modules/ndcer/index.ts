import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { NdcerModel } from './model'

export const ndcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/ndcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: NdcerModel.ndcerBody,
    response: {
      200: t.Void(),
      400: NdcerModel.ndcerResponse400,
      401: NdcerModel.ndcerResponse401,
      404: NdcerModel.ndcerResponse404,
      500: NdcerModel.ndcerResponse500,
      502: NdcerModel.ndcerResponse502,
      503: NdcerModel.ndcerResponse503,
      504: NdcerModel.ndcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'No Dues/ Objection Certificate',
      description: 'API to verify No Dues/ Objection Certificate.',
      operationId: 'ndcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
