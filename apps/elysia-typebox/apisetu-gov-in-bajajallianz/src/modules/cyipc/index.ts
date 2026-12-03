import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { CyipcModel } from './model'

export const cyipc = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/cyipc/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: CyipcModel.cyipcBody,
    response: {
      200: t.Void(),
      400: CyipcModel.cyipcResponse400,
      401: CyipcModel.cyipcResponse401,
      404: CyipcModel.cyipcResponse404,
      500: CyipcModel.cyipcResponse500,
      502: CyipcModel.cyipcResponse502,
      503: CyipcModel.cyipcResponse503,
      504: CyipcModel.cyipcResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Insurance Policy - Cyber',
      description: 'API to verify Insurance Policy - Cyber.',
      operationId: 'cyipc',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
