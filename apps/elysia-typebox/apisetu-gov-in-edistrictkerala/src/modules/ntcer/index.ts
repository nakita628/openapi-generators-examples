import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { NtcerModel } from './model'

export const ntcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/ntcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: NtcerModel.ntcerBody,
    response: {
      200: t.Void(),
      400: NtcerModel.ntcerResponse400,
      401: NtcerModel.ntcerResponse401,
      404: NtcerModel.ntcerResponse404,
      500: NtcerModel.ntcerResponse500,
      502: NtcerModel.ntcerResponse502,
      503: NtcerModel.ntcerResponse503,
      504: NtcerModel.ntcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Nativity Certificate',
      description: 'API to verify Nativity Certificate.',
      operationId: 'ntcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
