import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { PfdawModel } from './model'

export const pfdaw = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/pfdaw/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: PfdawModel.pfdawBody,
    response: {
      200: t.Void(),
      400: PfdawModel.pfdawResponse400,
      401: PfdawModel.pfdawResponse401,
      404: PfdawModel.pfdawResponse404,
      500: PfdawModel.pfdawResponse500,
      502: PfdawModel.pfdawResponse502,
      503: PfdawModel.pfdawResponse503,
      504: PfdawModel.pfdawResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Permission/ Certificate for Well',
      description: 'API to verify Permission/ Certificate for Well.',
      operationId: 'pfdaw',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
