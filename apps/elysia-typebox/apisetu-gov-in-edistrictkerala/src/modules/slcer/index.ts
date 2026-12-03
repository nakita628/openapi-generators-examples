import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { SlcerModel } from './model'

export const slcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/slcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: SlcerModel.slcerBody,
    response: {
      200: t.Void(),
      400: SlcerModel.slcerResponse400,
      401: SlcerModel.slcerResponse401,
      404: SlcerModel.slcerResponse404,
      500: SlcerModel.slcerResponse500,
      502: SlcerModel.slcerResponse502,
      503: SlcerModel.slcerResponse503,
      504: SlcerModel.slcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Solvency Certificate',
      description: 'API to verify Solvency Certificate.',
      operationId: 'slcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
