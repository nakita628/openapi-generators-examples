import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { EtcerModel } from './model'

export const etcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/etcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: EtcerModel.etcerBody,
    response: {
      200: t.Void(),
      400: EtcerModel.etcerResponse400,
      401: EtcerModel.etcerResponse401,
      404: EtcerModel.etcerResponse404,
      500: EtcerModel.etcerResponse500,
      502: EtcerModel.etcerResponse502,
      503: EtcerModel.etcerResponse503,
      504: EtcerModel.etcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Enlistment Certificate',
      description: 'API to verify Enlistment Certificate.',
      operationId: 'etcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
