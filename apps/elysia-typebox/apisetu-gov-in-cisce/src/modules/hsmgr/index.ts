import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { HsmgrModel } from './model'

export const hsmgr = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/hsmgr/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: HsmgrModel.hsmgrBody,
    response: {
      200: t.Void(),
      400: HsmgrModel.hsmgrResponse400,
      401: HsmgrModel.hsmgrResponse401,
      404: HsmgrModel.hsmgrResponse404,
      500: HsmgrModel.hsmgrResponse500,
      502: HsmgrModel.hsmgrResponse502,
      503: HsmgrModel.hsmgrResponse503,
      504: HsmgrModel.hsmgrResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Class XII Migration Certificate',
      description: 'API to verify Class XII Migration Certificate.',
      operationId: 'hsmgr',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
