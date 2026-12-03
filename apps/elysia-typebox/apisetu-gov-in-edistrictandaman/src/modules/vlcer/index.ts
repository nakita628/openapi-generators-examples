import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { VlcerModel } from './model'

export const vlcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/vlcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: VlcerModel.vlcerBody,
    response: {
      200: t.Void(),
      400: VlcerModel.vlcerResponse400,
      401: VlcerModel.vlcerResponse401,
      404: VlcerModel.vlcerResponse404,
      500: VlcerModel.vlcerResponse500,
      502: VlcerModel.vlcerResponse502,
      503: VlcerModel.vlcerResponse503,
      504: VlcerModel.vlcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Valuation Certificate',
      description: 'API to verify Valuation Certificate.',
      operationId: 'vlcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
