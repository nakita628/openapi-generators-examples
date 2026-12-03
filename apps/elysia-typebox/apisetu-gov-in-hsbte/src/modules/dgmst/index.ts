import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { DgmstModel } from './model'

export const dgmst = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/dgmst/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: DgmstModel.dgmstBody,
    response: {
      200: t.Void(),
      400: DgmstModel.dgmstResponse400,
      401: DgmstModel.dgmstResponse401,
      404: DgmstModel.dgmstResponse404,
      500: DgmstModel.dgmstResponse500,
      502: DgmstModel.dgmstResponse502,
      503: DgmstModel.dgmstResponse503,
      504: DgmstModel.dgmstResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Degree/ Diploma Marksheet',
      description: 'API to verify Degree/ Diploma Marksheet.',
      operationId: 'dgmst',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
