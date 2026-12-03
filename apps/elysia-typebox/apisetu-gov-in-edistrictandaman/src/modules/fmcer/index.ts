import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { FmcerModel } from './model'

export const fmcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/fmcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: FmcerModel.fmcerBody,
    response: {
      200: t.Void(),
      400: FmcerModel.fmcerResponse400,
      401: FmcerModel.fmcerResponse401,
      404: FmcerModel.fmcerResponse404,
      500: FmcerModel.fmcerResponse500,
      502: FmcerModel.fmcerResponse502,
      503: FmcerModel.fmcerResponse503,
      504: FmcerModel.fmcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Family Membership Certificate',
      description: 'API to verify Family Membership Certificate.',
      operationId: 'fmcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
