import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { TripcModel } from './model'

export const tripc = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/tripc/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: TripcModel.tripcBody,
    response: {
      200: t.Void(),
      400: TripcModel.tripcResponse400,
      401: TripcModel.tripcResponse401,
      404: TripcModel.tripcResponse404,
      500: TripcModel.tripcResponse500,
      502: TripcModel.tripcResponse502,
      503: TripcModel.tripcResponse503,
      504: TripcModel.tripcResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Insurance Policy - Travel',
      description: 'API to verify Insurance Policy - Travel.',
      operationId: 'tripc',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
