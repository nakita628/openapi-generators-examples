import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { AemtwModel } from './model'

export const aemtw = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/aemtw/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: AemtwModel.aemtwBody,
    response: {
      200: t.Void(),
      400: AemtwModel.aemtwResponse400,
      401: AemtwModel.aemtwResponse401,
      404: AemtwModel.aemtwResponse404,
      500: AemtwModel.aemtwResponse500,
      502: AemtwModel.aemtwResponse502,
      503: AemtwModel.aemtwResponse503,
      504: AemtwModel.aemtwResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Application for Renewal of Motor Transport Worker Registration',
      description: 'API to verify Application for Renewal of Motor Transport Worker Registration.',
      operationId: 'aemtw',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
