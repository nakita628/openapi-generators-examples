import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { ApmclModel } from './model'

export const apmcl = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/apmcl/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApmclModel.apmclBody,
    response: {
      200: t.Void(),
      400: ApmclModel.apmclResponse400,
      401: ApmclModel.apmclResponse401,
      404: ApmclModel.apmclResponse404,
      500: ApmclModel.apmclResponse500,
      502: ApmclModel.apmclResponse502,
      503: ApmclModel.apmclResponse503,
      504: ApmclModel.apmclResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Agriculture Produce Market Committee License',
      description: 'API to verify Agriculture Produce Market Committee License.',
      operationId: 'apmcl',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
