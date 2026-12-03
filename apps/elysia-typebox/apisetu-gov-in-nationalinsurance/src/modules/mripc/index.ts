import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { MripcModel } from './model'

export const mripc = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/mripc/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: MripcModel.mripcBody,
    response: {
      200: t.Void(),
      400: MripcModel.mripcResponse400,
      401: MripcModel.mripcResponse401,
      404: MripcModel.mripcResponse404,
      500: MripcModel.mripcResponse500,
      502: MripcModel.mripcResponse502,
      503: MripcModel.mripcResponse503,
      504: MripcModel.mripcResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Insurance Policy - Marine',
      description: 'API to verify Insurance Policy - Marine.',
      operationId: 'mripc',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
