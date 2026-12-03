import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { DscerModel } from './model'

export const dscer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/dscer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: DscerModel.dscerBody,
    response: {
      200: t.Void(),
      400: DscerModel.dscerResponse400,
      401: DscerModel.dscerResponse401,
      404: DscerModel.dscerResponse404,
      500: DscerModel.dscerResponse500,
      502: DscerModel.dscerResponse502,
      503: DscerModel.dscerResponse503,
      504: DscerModel.dscerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Destitute Certificate',
      description: 'API to verify Destitute Certificate.',
      operationId: 'dscer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
