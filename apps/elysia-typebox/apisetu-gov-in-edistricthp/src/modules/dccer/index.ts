import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { DccerModel } from './model'

export const dccer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/dccer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: DccerModel.dccerBody,
    response: {
      200: t.Void(),
      400: DccerModel.dccerResponse400,
      401: DccerModel.dccerResponse401,
      404: DccerModel.dccerResponse404,
      500: DccerModel.dccerResponse500,
      502: DccerModel.dccerResponse502,
      503: DccerModel.dccerResponse503,
      504: DccerModel.dccerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Dogra Class Certificate',
      description: 'API to verify Dogra Class Certificate.',
      operationId: 'dccer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
