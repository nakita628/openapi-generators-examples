import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { MnrgaModel } from './model'

export const mnrga = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/mnrga/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: MnrgaModel.mnrgaBody,
    response: {
      200: t.Void(),
      400: MnrgaModel.mnrgaResponse400,
      401: MnrgaModel.mnrgaResponse401,
      404: MnrgaModel.mnrgaResponse404,
      500: MnrgaModel.mnrgaResponse500,
      502: MnrgaModel.mnrgaResponse502,
      503: MnrgaModel.mnrgaResponse503,
      504: MnrgaModel.mnrgaResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'MNREGA Job Card',
      description: 'API to verify MNREGA Job Card.',
      operationId: 'mnrga',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
