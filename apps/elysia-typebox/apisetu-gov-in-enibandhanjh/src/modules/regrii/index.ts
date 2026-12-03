import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { RegriiModel } from './model'

export const regrii = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/regrii/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: RegriiModel.regriiBody,
    response: {
      200: t.Void(),
      400: RegriiModel.regriiResponse400,
      401: RegriiModel.regriiResponse401,
      404: RegriiModel.regriiResponse404,
      500: RegriiModel.regriiResponse500,
      502: RegriiModel.regriiResponse502,
      503: RegriiModel.regriiResponse503,
      504: RegriiModel.regriiResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'ROR Register 2',
      description: 'API to verify ROR Register 2.',
      operationId: 'regrii',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
