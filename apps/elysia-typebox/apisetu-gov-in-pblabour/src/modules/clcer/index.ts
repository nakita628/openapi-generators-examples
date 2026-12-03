import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { ClcerModel } from './model'

export const clcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/clcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: ClcerModel.clcerBody,
    response: {
      200: t.Void(),
      400: ClcerModel.clcerResponse400,
      401: ClcerModel.clcerResponse401,
      404: ClcerModel.clcerResponse404,
      500: ClcerModel.clcerResponse500,
      502: ClcerModel.clcerResponse502,
      503: ClcerModel.clcerResponse503,
      504: ClcerModel.clcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Registration Certificate for Contract Labour License',
      description: 'API to verify Registration Certificate for Contract Labour License.',
      operationId: 'clcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
