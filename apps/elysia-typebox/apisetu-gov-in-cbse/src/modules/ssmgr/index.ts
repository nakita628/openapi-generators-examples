import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { SsmgrModel } from './model'

export const ssmgr = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/ssmgr/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: SsmgrModel.ssmgrBody,
    response: {
      200: t.Void(),
      400: SsmgrModel.ssmgrResponse400,
      401: SsmgrModel.ssmgrResponse401,
      404: SsmgrModel.ssmgrResponse404,
      500: SsmgrModel.ssmgrResponse500,
      502: SsmgrModel.ssmgrResponse502,
      503: SsmgrModel.ssmgrResponse503,
      504: SsmgrModel.ssmgrResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Class X Migration Certificate',
      description: 'API to verify Class X Migration Certificate.',
      operationId: 'ssmgr',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
