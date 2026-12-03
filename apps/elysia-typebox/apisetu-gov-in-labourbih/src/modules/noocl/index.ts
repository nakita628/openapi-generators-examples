import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { NooclModel } from './model'

export const noocl = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/noocl/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: NooclModel.nooclBody,
    response: {
      200: t.Void(),
      400: NooclModel.nooclResponse400,
      401: NooclModel.nooclResponse401,
      404: NooclModel.nooclResponse404,
      500: NooclModel.nooclResponse500,
      502: NooclModel.nooclResponse502,
      503: NooclModel.nooclResponse503,
      504: NooclModel.nooclResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Notice of Closure',
      description: 'API to verify Notice of Closure.',
      operationId: 'noocl',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
