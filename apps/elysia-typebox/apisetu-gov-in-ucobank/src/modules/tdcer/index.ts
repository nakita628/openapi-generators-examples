import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { TdcerModel } from './model'

export const tdcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/tdcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: TdcerModel.tdcerBody,
    response: {
      200: t.Void(),
      400: TdcerModel.tdcerResponse400,
      401: TdcerModel.tdcerResponse401,
      404: TdcerModel.tdcerResponse404,
      500: TdcerModel.tdcerResponse500,
      502: TdcerModel.tdcerResponse502,
      503: TdcerModel.tdcerResponse503,
      504: TdcerModel.tdcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'TDS Certificate',
      description: 'API to verify TDS Certificate.',
      operationId: 'tdcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
