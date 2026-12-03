import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { AlsfcModel } from './model'

export const alsfc = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/alsfc/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: AlsfcModel.alsfcBody,
    response: {
      200: t.Void(),
      400: AlsfcModel.alsfcResponse400,
      401: AlsfcModel.alsfcResponse401,
      404: AlsfcModel.alsfcResponse404,
      500: AlsfcModel.alsfcResponse500,
      502: AlsfcModel.alsfcResponse502,
      503: AlsfcModel.alsfcResponse503,
      504: AlsfcModel.alsfcResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Application/ License for Factory',
      description: 'API to verify Application/ License for Factory.',
      operationId: 'alsfc',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
