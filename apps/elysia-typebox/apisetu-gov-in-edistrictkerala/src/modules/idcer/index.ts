import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { IdcerModel } from './model'

export const idcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/idcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: IdcerModel.idcerBody,
    response: {
      200: t.Void(),
      400: IdcerModel.idcerResponse400,
      401: IdcerModel.idcerResponse401,
      404: IdcerModel.idcerResponse404,
      500: IdcerModel.idcerResponse500,
      502: IdcerModel.idcerResponse502,
      503: IdcerModel.idcerResponse503,
      504: IdcerModel.idcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Identification Certificate',
      description: 'API to verify Identification Certificate.',
      operationId: 'idcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
