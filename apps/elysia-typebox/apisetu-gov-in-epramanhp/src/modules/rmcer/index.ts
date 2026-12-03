import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { RmcerModel } from './model'

export const rmcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/rmcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: RmcerModel.rmcerBody,
    response: {
      200: t.Void(),
      400: RmcerModel.rmcerResponse400,
      401: RmcerModel.rmcerResponse401,
      404: RmcerModel.rmcerResponse404,
      500: RmcerModel.rmcerResponse500,
      502: RmcerModel.rmcerResponse502,
      503: RmcerModel.rmcerResponse503,
      504: RmcerModel.rmcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Marriage Certificate',
      description: 'API to verify Marriage Certificate.',
      operationId: 'rmcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
