import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { CemstModel } from './model'

export const cemst = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/cemst/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: CemstModel.cemstBody,
    response: {
      200: t.Void(),
      400: CemstModel.cemstResponse400,
      401: CemstModel.cemstResponse401,
      404: CemstModel.cemstResponse404,
      500: CemstModel.cemstResponse500,
      502: CemstModel.cemstResponse502,
      503: CemstModel.cemstResponse503,
      504: CemstModel.cemstResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Class VIII Marksheet',
      description: 'API to verify Class VIII Marksheet.',
      operationId: 'cemst',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
