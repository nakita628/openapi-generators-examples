import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { TwipcModel } from './model'

export const twipc = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/twipc/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: TwipcModel.twipcBody,
    response: {
      200: t.Void(),
      400: TwipcModel.twipcResponse400,
      401: TwipcModel.twipcResponse401,
      404: TwipcModel.twipcResponse404,
      500: TwipcModel.twipcResponse500,
      502: TwipcModel.twipcResponse502,
      503: TwipcModel.twipcResponse503,
      504: TwipcModel.twipcResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Insurance Policy - Two Wheeler',
      description: 'API to verify Insurance Policy - Two Wheeler.',
      operationId: 'twipc',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
