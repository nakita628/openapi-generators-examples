import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { SmcerModel } from './model'

export const smcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/smcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: SmcerModel.smcerBody,
    response: {
      200: t.Void(),
      400: SmcerModel.smcerResponse400,
      401: SmcerModel.smcerResponse401,
      404: SmcerModel.smcerResponse404,
      500: SmcerModel.smcerResponse500,
      502: SmcerModel.smcerResponse502,
      503: SmcerModel.smcerResponse503,
      504: SmcerModel.smcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Surviving Member Certificate',
      description: 'API to verify Surviving Member Certificate.',
      operationId: 'smcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
