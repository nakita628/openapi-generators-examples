import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { ShcerModel } from './model'

export const shcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/shcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: ShcerModel.shcerBody,
    response: {
      200: t.Void(),
      400: ShcerModel.shcerResponse400,
      401: ShcerModel.shcerResponse401,
      404: ShcerModel.shcerResponse404,
      500: ShcerModel.shcerResponse500,
      502: ShcerModel.shcerResponse502,
      503: ShcerModel.shcerResponse503,
      504: ShcerModel.shcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'SC/ST  Certificate',
      description: 'API to verify SC/ST  Certificate.',
      operationId: 'shcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
