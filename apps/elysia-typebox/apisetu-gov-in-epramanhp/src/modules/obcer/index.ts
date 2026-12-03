import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { ObcerModel } from './model'

export const obcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/obcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: ObcerModel.obcerBody,
    response: {
      200: t.Void(),
      400: ObcerModel.obcerResponse400,
      401: ObcerModel.obcerResponse401,
      404: ObcerModel.obcerResponse404,
      500: ObcerModel.obcerResponse500,
      502: ObcerModel.obcerResponse502,
      503: ObcerModel.obcerResponse503,
      504: ObcerModel.obcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'OBC Certificate',
      description: 'API to verify OBC Certificate.',
      operationId: 'obcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
