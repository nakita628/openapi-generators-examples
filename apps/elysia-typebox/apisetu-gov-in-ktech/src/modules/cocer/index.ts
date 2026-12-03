import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { CocerModel } from './model'

export const cocer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/cocer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: CocerModel.cocerBody,
    response: {
      200: t.Void(),
      400: CocerModel.cocerResponse400,
      401: CocerModel.cocerResponse401,
      404: CocerModel.cocerResponse404,
      500: CocerModel.cocerResponse500,
      502: CocerModel.cocerResponse502,
      503: CocerModel.cocerResponse503,
      504: CocerModel.cocerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Company Related Certificate',
      description: 'API to verify Company Related Certificate.',
      operationId: 'cocer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
