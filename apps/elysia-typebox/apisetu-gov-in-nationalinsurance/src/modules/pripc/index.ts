import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { PripcModel } from './model'

export const pripc = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/pripc/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: PripcModel.pripcBody,
    response: {
      200: t.Void(),
      400: PripcModel.pripcResponse400,
      401: PripcModel.pripcResponse401,
      404: PripcModel.pripcResponse404,
      500: PripcModel.pripcResponse500,
      502: PripcModel.pripcResponse502,
      503: PripcModel.pripcResponse503,
      504: PripcModel.pripcResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Insurance Policy - Property',
      description: 'API to verify Insurance Policy - Property.',
      operationId: 'pripc',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
