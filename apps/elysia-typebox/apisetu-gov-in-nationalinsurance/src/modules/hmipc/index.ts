import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { HmipcModel } from './model'

export const hmipc = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/hmipc/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: HmipcModel.hmipcBody,
    response: {
      200: t.Void(),
      400: HmipcModel.hmipcResponse400,
      401: HmipcModel.hmipcResponse401,
      404: HmipcModel.hmipcResponse404,
      500: HmipcModel.hmipcResponse500,
      502: HmipcModel.hmipcResponse502,
      503: HmipcModel.hmipcResponse503,
      504: HmipcModel.hmipcResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Insurance Policy - Home',
      description: 'API to verify Insurance Policy - Home.',
      operationId: 'hmipc',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
