import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { SrcerModel } from './model'

export const srcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/srcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: SrcerModel.srcerBody,
    response: {
      200: t.Void(),
      400: SrcerModel.srcerResponse400,
      401: SrcerModel.srcerResponse401,
      404: SrcerModel.srcerResponse404,
      500: SrcerModel.srcerResponse500,
      502: SrcerModel.srcerResponse502,
      503: SrcerModel.srcerResponse503,
      504: SrcerModel.srcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Registration Certificate of Shops And Commercial Establishment',
      description: 'API to verify Registration Certificate of Shops And Commercial Establishment.',
      operationId: 'srcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
