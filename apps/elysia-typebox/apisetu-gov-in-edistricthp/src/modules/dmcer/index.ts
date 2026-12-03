import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { DmcerModel } from './model'

export const dmcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/dmcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: DmcerModel.dmcerBody,
    response: {
      200: t.Void(),
      400: DmcerModel.dmcerResponse400,
      401: DmcerModel.dmcerResponse401,
      404: DmcerModel.dmcerResponse404,
      500: DmcerModel.dmcerResponse500,
      502: DmcerModel.dmcerResponse502,
      503: DmcerModel.dmcerResponse503,
      504: DmcerModel.dmcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Domicile Certificate',
      description: 'API to verify Domicile Certificate.',
      operationId: 'dmcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
