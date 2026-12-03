import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { BrlcsModel } from './model'

export const brlcs = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/brlcs/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: BrlcsModel.brlcsBody,
    response: {
      200: t.Void(),
      400: BrlcsModel.brlcsResponse400,
      401: BrlcsModel.brlcsResponse401,
      404: BrlcsModel.brlcsResponse404,
      500: BrlcsModel.brlcsResponse500,
      502: BrlcsModel.brlcsResponse502,
      503: BrlcsModel.brlcsResponse503,
      504: BrlcsModel.brlcsResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Bar License',
      description: 'API to verify Bar License.',
      operationId: 'brlcs',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
