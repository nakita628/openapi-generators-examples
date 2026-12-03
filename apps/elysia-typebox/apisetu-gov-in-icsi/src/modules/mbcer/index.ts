import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { MbcerModel } from './model'

export const mbcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/mbcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: MbcerModel.mbcerBody,
    response: {
      200: t.Void(),
      400: MbcerModel.mbcerResponse400,
      401: MbcerModel.mbcerResponse401,
      404: MbcerModel.mbcerResponse404,
      500: MbcerModel.mbcerResponse500,
      502: MbcerModel.mbcerResponse502,
      503: MbcerModel.mbcerResponse503,
      504: MbcerModel.mbcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Membership Certificate',
      description: 'API to verify Membership Certificate.',
      operationId: 'mbcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
