import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { EwcerModel } from './model'

export const ewcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/ewcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: EwcerModel.ewcerBody,
    response: {
      200: t.Void(),
      400: EwcerModel.ewcerResponse400,
      401: EwcerModel.ewcerResponse401,
      404: EwcerModel.ewcerResponse404,
      500: EwcerModel.ewcerResponse500,
      502: EwcerModel.ewcerResponse502,
      503: EwcerModel.ewcerResponse503,
      504: EwcerModel.ewcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Economically Weaker Section Certificate',
      description: 'API to verify Economically Weaker Section Certificate.',
      operationId: 'ewcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
