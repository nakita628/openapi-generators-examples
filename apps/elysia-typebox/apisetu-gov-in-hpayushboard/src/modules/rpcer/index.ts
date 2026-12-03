import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { RpcerModel } from './model'

export const rpcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/rpcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: RpcerModel.rpcerBody,
    response: {
      200: t.Void(),
      400: RpcerModel.rpcerResponse400,
      401: RpcerModel.rpcerResponse401,
      404: RpcerModel.rpcerResponse404,
      500: RpcerModel.rpcerResponse500,
      502: RpcerModel.rpcerResponse502,
      503: RpcerModel.rpcerResponse503,
      504: RpcerModel.rpcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Pharmacist Renewal certificate',
      description: 'API to verify Pharmacist Renewal certificate.',
      operationId: 'rpcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
