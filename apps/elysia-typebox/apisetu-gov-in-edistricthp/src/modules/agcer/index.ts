import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { AgcerModel } from './model'

export const agcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/agcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: AgcerModel.agcerBody,
    response: {
      200: t.Void(),
      400: AgcerModel.agcerResponse400,
      401: AgcerModel.agcerResponse401,
      404: AgcerModel.agcerResponse404,
      500: AgcerModel.agcerResponse500,
      502: AgcerModel.agcerResponse502,
      503: AgcerModel.agcerResponse503,
      504: AgcerModel.agcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Agriculture/ Agriculturist Certificate',
      description: 'API to verify Agriculture/ Agriculturist Certificate.',
      operationId: 'agcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
