import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { CvipcModel } from './model'

export const cvipc = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/cvipc/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: CvipcModel.cvipcBody,
    response: {
      200: t.Void(),
      400: CvipcModel.cvipcResponse400,
      401: CvipcModel.cvipcResponse401,
      404: CvipcModel.cvipcResponse404,
      500: CvipcModel.cvipcResponse500,
      502: CvipcModel.cvipcResponse502,
      503: CvipcModel.cvipcResponse503,
      504: CvipcModel.cvipcResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Insurance Policy - Commercial Vehicle',
      description: 'API to verify Insurance Policy - Commercial Vehicle.',
      operationId: 'cvipc',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
