import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { CripcModel } from './model'

export const cripc = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/cripc/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: CripcModel.cripcBody,
    response: {
      200: t.Void(),
      400: CripcModel.cripcResponse400,
      401: CripcModel.cripcResponse401,
      404: CripcModel.cripcResponse404,
      500: CripcModel.cripcResponse500,
      502: CripcModel.cripcResponse502,
      503: CripcModel.cripcResponse503,
      504: CripcModel.cripcResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Insurance Policy - Car',
      description: 'API to verify Insurance Policy - Car.',
      operationId: 'cripc',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
