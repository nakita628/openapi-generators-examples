import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { CvcerModel } from './model'

export const cvcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/cvcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: CvcerModel.cvcerBody,
    response: {
      200: t.Void(),
      400: CvcerModel.cvcerResponse400,
      401: CvcerModel.cvcerResponse401,
      404: CvcerModel.cvcerResponse404,
      500: CvcerModel.cvcerResponse500,
      502: CvcerModel.cvcerResponse502,
      503: CvcerModel.cvcerResponse503,
      504: CvcerModel.cvcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Caste Validity Certificate',
      description: 'API to verify Caste Validity Certificate.',
      operationId: 'cvcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
