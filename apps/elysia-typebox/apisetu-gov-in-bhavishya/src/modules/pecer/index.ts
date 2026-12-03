import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { PecerModel } from './model'

export const pecer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/pecer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: PecerModel.pecerBody,
    response: {
      200: t.Void(),
      400: PecerModel.pecerResponse400,
      401: PecerModel.pecerResponse401,
      404: PecerModel.pecerResponse404,
      500: PecerModel.pecerResponse500,
      502: PecerModel.pecerResponse502,
      503: PecerModel.pecerResponse503,
      504: PecerModel.pecerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Pension Certificate',
      description: 'API to verify Pension Certificate.',
      operationId: 'pecer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
