import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { LlcerModel } from './model'

export const llcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/llcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: LlcerModel.llcerBody,
    response: {
      200: t.Void(),
      400: LlcerModel.llcerResponse400,
      401: LlcerModel.llcerResponse401,
      404: LlcerModel.llcerResponse404,
      500: LlcerModel.llcerResponse500,
      502: LlcerModel.llcerResponse502,
      503: LlcerModel.llcerResponse503,
      504: LlcerModel.llcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Leave and License Certificate',
      description: 'API to verify Leave and License Certificate.',
      operationId: 'llcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
