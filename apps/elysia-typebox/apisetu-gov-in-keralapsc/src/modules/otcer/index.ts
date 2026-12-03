import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { OtcerModel } from './model'

export const otcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/otcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: OtcerModel.otcerBody,
    response: {
      200: t.Void(),
      400: OtcerModel.otcerResponse400,
      401: OtcerModel.otcerResponse401,
      404: OtcerModel.otcerResponse404,
      500: OtcerModel.otcerResponse500,
      502: OtcerModel.otcerResponse502,
      503: OtcerModel.otcerResponse503,
      504: OtcerModel.otcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'OTV Certificate',
      description: 'API to verify OTV Certificate.',
      operationId: 'otcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
