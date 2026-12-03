import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { CfmstModel } from './model'

export const cfmst = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/cfmst/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: CfmstModel.cfmstBody,
    response: {
      200: t.Void(),
      400: CfmstModel.cfmstResponse400,
      401: CfmstModel.cfmstResponse401,
      404: CfmstModel.cfmstResponse404,
      500: CfmstModel.cfmstResponse500,
      502: CfmstModel.cfmstResponse502,
      503: CfmstModel.cfmstResponse503,
      504: CfmstModel.cfmstResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Class V Marksheet',
      description: 'API to verify Class V Marksheet.',
      operationId: 'cfmst',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
