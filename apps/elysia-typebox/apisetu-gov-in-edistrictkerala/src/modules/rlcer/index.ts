import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { RlcerModel } from './model'

export const rlcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/rlcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: RlcerModel.rlcerBody,
    response: {
      200: t.Void(),
      400: RlcerModel.rlcerResponse400,
      401: RlcerModel.rlcerResponse401,
      404: RlcerModel.rlcerResponse404,
      500: RlcerModel.rlcerResponse500,
      502: RlcerModel.rlcerResponse502,
      503: RlcerModel.rlcerResponse503,
      504: RlcerModel.rlcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Relationship Certificate',
      description: 'API to verify Relationship Certificate.',
      operationId: 'rlcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
