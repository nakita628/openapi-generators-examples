import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { LfcerModel } from './model'

export const lfcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/lfcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: LfcerModel.lfcerBody,
    response: {
      200: t.Void(),
      400: LfcerModel.lfcerResponse400,
      401: LfcerModel.lfcerResponse401,
      404: LfcerModel.lfcerResponse404,
      500: LfcerModel.lfcerResponse500,
      502: LfcerModel.lfcerResponse502,
      503: LfcerModel.lfcerResponse503,
      504: LfcerModel.lfcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Life Certificate',
      description: 'API to verify Life Certificate.',
      operationId: 'lfcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
