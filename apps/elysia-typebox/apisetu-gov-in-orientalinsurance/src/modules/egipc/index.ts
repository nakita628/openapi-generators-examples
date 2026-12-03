import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { EgipcModel } from './model'

export const egipc = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/egipc/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: EgipcModel.egipcBody,
    response: {
      200: t.Void(),
      400: EgipcModel.egipcResponse400,
      401: EgipcModel.egipcResponse401,
      404: EgipcModel.egipcResponse404,
      500: EgipcModel.egipcResponse500,
      502: EgipcModel.egipcResponse502,
      503: EgipcModel.egipcResponse503,
      504: EgipcModel.egipcResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Insurance Policy - Engineering',
      description: 'API to verify Insurance Policy - Engineering.',
      operationId: 'egipc',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
