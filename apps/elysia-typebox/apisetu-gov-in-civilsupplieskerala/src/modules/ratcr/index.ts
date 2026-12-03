import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { RatcrModel } from './model'

export const ratcr = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/ratcr/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: RatcrModel.ratcrBody,
    response: {
      200: t.Void(),
      400: RatcrModel.ratcrResponse400,
      401: RatcrModel.ratcrResponse401,
      404: RatcrModel.ratcrResponse404,
      500: RatcrModel.ratcrResponse500,
      502: RatcrModel.ratcrResponse502,
      503: RatcrModel.ratcrResponse503,
      504: RatcrModel.ratcrResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Ration Card',
      description: 'API to verify Ration Card.',
      operationId: 'ratcr',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
