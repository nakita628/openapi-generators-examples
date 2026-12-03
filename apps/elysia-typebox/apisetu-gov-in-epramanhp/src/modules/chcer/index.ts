import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { ChcerModel } from './model'

export const chcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/chcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: ChcerModel.chcerBody,
    response: {
      200: t.Void(),
      400: ChcerModel.chcerResponse400,
      401: ChcerModel.chcerResponse401,
      404: ChcerModel.chcerResponse404,
      500: ChcerModel.chcerResponse500,
      502: ChcerModel.chcerResponse502,
      503: ChcerModel.chcerResponse503,
      504: ChcerModel.chcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Character Certificate',
      description: 'API to verify Character Certificate.',
      operationId: 'chcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
