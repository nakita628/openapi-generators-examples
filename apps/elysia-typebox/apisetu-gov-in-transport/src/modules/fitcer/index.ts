import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { FitcerModel } from './model'

export const fitcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/fitcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: FitcerModel.fitcerBody,
    response: {
      200: t.Void(),
      400: FitcerModel.fitcerResponse400,
      401: FitcerModel.fitcerResponse401,
      404: FitcerModel.fitcerResponse404,
      500: FitcerModel.fitcerResponse500,
      502: FitcerModel.fitcerResponse502,
      503: FitcerModel.fitcerResponse503,
      504: FitcerModel.fitcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Fitness Certificate',
      description: 'API to verify Fitness Certificate.',
      operationId: 'fitcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
