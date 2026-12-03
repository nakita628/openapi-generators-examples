import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { BknocModel } from './model'

export const bknoc = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/bknoc/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: BknocModel.bknocBody,
    response: {
      200: t.Void(),
      400: BknocModel.bknocResponse400,
      401: BknocModel.bknocResponse401,
      404: BknocModel.bknocResponse404,
      500: BknocModel.bknocResponse500,
      502: BknocModel.bknocResponse502,
      503: BknocModel.bknocResponse503,
      504: BknocModel.bknocResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'NOC For Banks',
      description: 'API to verify NOC For Banks.',
      operationId: 'bknoc',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
