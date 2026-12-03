import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { CmcerModel } from './model'

export const cmcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/cmcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: CmcerModel.cmcerBody,
    response: {
      200: t.Void(),
      400: CmcerModel.cmcerResponse400,
      401: CmcerModel.cmcerResponse401,
      404: CmcerModel.cmcerResponse404,
      500: CmcerModel.cmcerResponse500,
      502: CmcerModel.cmcerResponse502,
      503: CmcerModel.cmcerResponse503,
      504: CmcerModel.cmcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Community Certificate',
      description: 'API to verify Community Certificate.',
      operationId: 'cmcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
