import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { LhcerModel } from './model'

export const lhcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/lhcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: LhcerModel.lhcerBody,
    response: {
      200: t.Void(),
      400: LhcerModel.lhcerResponse400,
      401: LhcerModel.lhcerResponse401,
      404: LhcerModel.lhcerResponse404,
      500: LhcerModel.lhcerResponse500,
      502: LhcerModel.lhcerResponse502,
      503: LhcerModel.lhcerResponse503,
      504: LhcerModel.lhcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Legal Heir Certificate',
      description: 'API to verify Legal Heir Certificate.',
      operationId: 'lhcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
