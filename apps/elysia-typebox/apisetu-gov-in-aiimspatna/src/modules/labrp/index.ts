import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { LabrpModel } from './model'

export const labrp = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/labrp/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: LabrpModel.labrpBody,
    response: {
      200: t.Void(),
      400: LabrpModel.labrpResponse400,
      401: LabrpModel.labrpResponse401,
      404: LabrpModel.labrpResponse404,
      500: LabrpModel.labrpResponse500,
      502: LabrpModel.labrpResponse502,
      503: LabrpModel.labrpResponse503,
      504: LabrpModel.labrpResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Clinical Laboratory Report',
      description: 'API to verify Clinical Laboratory Report.',
      operationId: 'labrp',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
