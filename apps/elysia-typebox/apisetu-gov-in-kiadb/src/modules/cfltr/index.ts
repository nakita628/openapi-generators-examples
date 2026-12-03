import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { CfltrModel } from './model'

export const cfltr = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/cfltr/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: CfltrModel.cfltrBody,
    response: {
      200: t.Void(),
      400: CfltrModel.cfltrResponse400,
      401: CfltrModel.cfltrResponse401,
      404: CfltrModel.cfltrResponse404,
      500: CfltrModel.cfltrResponse500,
      502: CfltrModel.cfltrResponse502,
      503: CfltrModel.cfltrResponse503,
      504: CfltrModel.cfltrResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Confirmatory Letter',
      description: 'API to verify Confirmatory Letter.',
      operationId: 'cfltr',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
