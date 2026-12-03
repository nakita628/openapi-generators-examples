import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { HlipcModel } from './model'

export const hlipc = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/hlipc/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: HlipcModel.hlipcBody,
    response: {
      200: t.Void(),
      400: HlipcModel.hlipcResponse400,
      401: HlipcModel.hlipcResponse401,
      404: HlipcModel.hlipcResponse404,
      500: HlipcModel.hlipcResponse500,
      502: HlipcModel.hlipcResponse502,
      503: HlipcModel.hlipcResponse503,
      504: HlipcModel.hlipcResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Insurance Policy - Health',
      description: 'API to verify Insurance Policy - Health.',
      operationId: 'hlipc',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
