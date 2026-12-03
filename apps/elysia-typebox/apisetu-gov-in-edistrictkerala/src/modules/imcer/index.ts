import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { ImcerModel } from './model'

export const imcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/imcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: ImcerModel.imcerBody,
    response: {
      200: t.Void(),
      400: ImcerModel.imcerResponse400,
      401: ImcerModel.imcerResponse401,
      404: ImcerModel.imcerResponse404,
      500: ImcerModel.imcerResponse500,
      502: ImcerModel.imcerResponse502,
      503: ImcerModel.imcerResponse503,
      504: ImcerModel.imcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Inter-Caste Marriage Certificate',
      description: 'API to verify Inter-Caste Marriage Certificate.',
      operationId: 'imcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
