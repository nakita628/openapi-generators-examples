import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { GovidModel } from './model'

export const govid = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/govid/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: GovidModel.govidBody,
    response: {
      200: t.Void(),
      400: GovidModel.govidResponse400,
      401: GovidModel.govidResponse401,
      404: GovidModel.govidResponse404,
      500: GovidModel.govidResponse500,
      502: GovidModel.govidResponse502,
      503: GovidModel.govidResponse503,
      504: GovidModel.govidResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'ID Card',
      description: 'API to verify ID Card.',
      operationId: 'govid',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
