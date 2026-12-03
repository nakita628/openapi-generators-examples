import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { RdcerModel } from './model'

export const rdcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/rdcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: RdcerModel.rdcerBody,
    response: {
      200: t.Void(),
      400: RdcerModel.rdcerResponse400,
      401: RdcerModel.rdcerResponse401,
      404: RdcerModel.rdcerResponse404,
      500: RdcerModel.rdcerResponse500,
      502: RdcerModel.rdcerResponse502,
      503: RdcerModel.rdcerResponse503,
      504: RdcerModel.rdcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Copy of Registered Deed',
      description: 'API to verify Copy of Registered Deed.',
      operationId: 'rdcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
