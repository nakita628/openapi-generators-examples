import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { SkcerModel } from './model'

export const skcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/skcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: SkcerModel.skcerBody,
    response: {
      200: t.Void(),
      400: SkcerModel.skcerResponse400,
      401: SkcerModel.skcerResponse401,
      404: SkcerModel.skcerResponse404,
      500: SkcerModel.skcerResponse500,
      502: SkcerModel.skcerResponse502,
      503: SkcerModel.skcerResponse503,
      504: SkcerModel.skcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Skill Certificate',
      description: 'API to verify Skill Certificate.',
      operationId: 'skcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
