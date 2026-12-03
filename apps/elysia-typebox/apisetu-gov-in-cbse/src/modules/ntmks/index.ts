import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { NtmksModel } from './model'

export const ntmks = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/ntmks/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: NtmksModel.ntmksBody,
    response: {
      200: t.Void(),
      400: NtmksModel.ntmksResponse400,
      401: NtmksModel.ntmksResponse401,
      404: NtmksModel.ntmksResponse404,
      500: NtmksModel.ntmksResponse500,
      502: NtmksModel.ntmksResponse502,
      503: NtmksModel.ntmksResponse503,
      504: NtmksModel.ntmksResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'NEET Marksheet',
      description: 'API to verify NEET Marksheet.',
      operationId: 'ntmks',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
