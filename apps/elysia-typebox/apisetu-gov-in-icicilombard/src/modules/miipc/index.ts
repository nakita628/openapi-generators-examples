import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { MiipcModel } from './model'

export const miipc = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/miipc/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: MiipcModel.miipcBody,
    response: {
      200: t.Void(),
      400: MiipcModel.miipcResponse400,
      401: MiipcModel.miipcResponse401,
      404: MiipcModel.miipcResponse404,
      500: MiipcModel.miipcResponse500,
      502: MiipcModel.miipcResponse502,
      503: MiipcModel.miipcResponse503,
      504: MiipcModel.miipcResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Insurance Policy - Miscellaneous',
      description: 'API to verify Insurance Policy - Miscellaneous.',
      operationId: 'miipc',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
