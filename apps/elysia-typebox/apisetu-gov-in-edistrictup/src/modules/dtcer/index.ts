import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { DtcerModel } from './model'

export const dtcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/dtcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: DtcerModel.dtcerBody,
    response: {
      200: t.Void(),
      400: DtcerModel.dtcerResponse400,
      401: DtcerModel.dtcerResponse401,
      404: DtcerModel.dtcerResponse404,
      500: DtcerModel.dtcerResponse500,
      502: DtcerModel.dtcerResponse502,
      503: DtcerModel.dtcerResponse503,
      504: DtcerModel.dtcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Death Certificate',
      description: 'API to verify Death Certificate.',
      operationId: 'dtcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
