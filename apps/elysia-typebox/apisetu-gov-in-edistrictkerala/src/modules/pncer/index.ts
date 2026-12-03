import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { PncerModel } from './model'

export const pncer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/pncer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: PncerModel.pncerBody,
    response: {
      200: t.Void(),
      400: PncerModel.pncerResponse400,
      401: PncerModel.pncerResponse401,
      404: PncerModel.pncerResponse404,
      500: PncerModel.pncerResponse500,
      502: PncerModel.pncerResponse502,
      503: PncerModel.pncerResponse503,
      504: PncerModel.pncerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Possession and Non-Attachment Certificate',
      description: 'API to verify Possession and Non-Attachment Certificate.',
      operationId: 'pncer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
