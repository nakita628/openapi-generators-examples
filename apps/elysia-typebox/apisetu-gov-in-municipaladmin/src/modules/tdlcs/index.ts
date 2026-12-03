import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { TdlcsModel } from './model'

export const tdlcs = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/tdlcs/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: TdlcsModel.tdlcsBody,
    response: {
      200: t.Void(),
      400: TdlcsModel.tdlcsResponse400,
      401: TdlcsModel.tdlcsResponse401,
      404: TdlcsModel.tdlcsResponse404,
      500: TdlcsModel.tdlcsResponse500,
      502: TdlcsModel.tdlcsResponse502,
      503: TdlcsModel.tdlcsResponse503,
      504: TdlcsModel.tdlcsResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Trade License/ Certificate',
      description: 'API to verify Trade License/ Certificate.',
      operationId: 'tdlcs',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
